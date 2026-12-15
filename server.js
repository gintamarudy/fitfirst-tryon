// FitFirst server — Clothsy AI try-on proxy + size-confidence API.
// The CLOTHSY_API_KEY lives only here (server env), never in browser code.
// Without a key the app runs in clearly-labelled DEMO mode so judges can
// test the full experience free; with a key it calls the real Clothsy API:
//   POST /images (upload shopper photo) -> POST /tryons -> GET /tryons/:id
"use strict";
const express = require("express");
const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
const { PRODUCTS, byId } = require("./catalogue");
const Fit = require("./public/fit.js");

const app = express();
const PORT = process.env.PORT || 3000;
const HAS_KEY = Boolean(process.env.CLOTHSY_API_KEY);
let clothsy = null;
if (HAS_KEY) {
  const { Clothsy } = require("clothsy-ai");
  clothsy = new Clothsy(); // reads CLOTHSY_API_KEY
}
const upload = multer({ limits: { fileSize: 4 * 1024 * 1024 } }); // Clothsy limit
app.use(express.json({ limit: "64kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => res.json({ ok: true, mode: HAS_KEY ? "live-clothsy" : "demo", products: PRODUCTS.length }));
app.get("/api/products", (_req, res) => res.json(PRODUCTS.map(({ imageUrl, ...p }) => p)));

app.post("/api/fit", (req, res) => {
  try {
    const product = byId(req.body.productId);
    if (!product) return res.status(404).json({ message: "Unknown product." });
    const rec = Fit.recommend({ ...req.body, category: product.category });
    const available = product.sizes.includes(rec.size);
    res.json({ ...rec, productId: product.id, available, sizes: product.sizes,
      warning: available ? null : `Recommended ${rec.size} is not stocked for this piece (${product.sizes.join("/")}). ${product.stockNote}.` });
  } catch (e) { res.status(400).json({ message: e.message }); }
});

app.post("/api/returns-math", (req, res) => res.json(Fit.returnsMath(req.body || {})));

// Demo results: deterministic placeholder so the flow is testable without credits.
const demoJobs = new Map();
function startDemo(product) {
  const id = "demo_" + crypto.randomUUID();
  demoJobs.set(id, { readyAt: Date.now() + 2500, product });
  return id;
}

app.post("/tryon", upload.single("photo"), async (req, res) => {
  const product = byId(req.body.productId);
  if (!product) return res.status(400).json({ message: "Missing product." });
  if (req.body.consent !== "true") return res.status(400).json({ message: "Consent is required: adult photo, agreed to try-on processing." });
  if (!/^[A-Za-z0-9_-]{8,128}$/.test(req.body.requestId || "")) return res.status(400).json({ message: "Missing request id." });
  if (!req.file) return res.status(400).json({ message: "Missing photo (JPEG/PNG, max 4 MB)." });
  if (!HAS_KEY) return res.status(202).json({ id: startDemo(product), mode: "demo" });
  try {
    const photo = await clothsy.images.upload(req.file.buffer, {
      filename: "photo.jpg", contentType: req.file.mimetype || "image/jpeg",
    });
    const tryon = await clothsy.tryons.create({
      person: { imageId: photo.id },
      garment: { url: product.imageUrl }, // catalogue only — never browser-supplied
      title: product.title,
      consent: true,
      idempotencyKey: req.body.requestId,
    });
    res.status(202).json({ id: tryon.id, mode: "live-clothsy" });
  } catch (error) {
    console.error("Clothsy error:", error && error.code, error && error.message);
    res.status(error.status || 502).json({ message: "Virtual try-on isn't available right now. Please try again later." });
  }
});

app.get("/tryon/:id", async (req, res) => {
  const demo = demoJobs.get(req.params.id);
  if (demo) {
    if (Date.now() < demo.readyAt) return res.json({ status: "pending", mode: "demo" });
    return res.json({ status: "success", mode: "demo", resultUrl: null,
      message: `DEMO result for ${demo.product.title} — set CLOTHSY_API_KEY for the real AI try-on image.` });
  }
  if (!HAS_KEY) return res.status(404).json({ message: "Unknown try-on." });
  try {
    const t = await clothsy.tryons.retrieve(req.params.id);
    res.json({ status: t.status, resultUrl: t.resultUrl, message: t.message, mode: "live-clothsy" });
  } catch (error) {
    res.status(error.status || 502).json({ message: "Could not fetch the try-on result." });
  }
});

if (require.main === module) app.listen(PORT, () => console.log(`FitFirst on http://localhost:${PORT} (${HAS_KEY ? "live Clothsy" : "DEMO mode — no CLOTHSY_API_KEY"})`));
module.exports = app;
