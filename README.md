# FitFirst — see it on you, size it right

**HackTheFashion Global'26 · Track: Try-On Commerce**

Online fashion is guesswork, and returns eat small sellers alive. FitFirst pairs a
**Clothsy AI virtual try-on** with a **size-confidence engine** built for the pieces
big platforms ignore: batik, modern kebaya, and one-of-one thrift — where a wrong
size is not an exchange, it is a lost sale.

## What it does

1. **Pick a piece** from a small-seller catalogue (batik, kebaya, thrift, linen, dress, hoodie) with IDR pricing and honest stock notes ("one piece only — no size swap").
2. **Size confidence, not a size chart.** Height, weight, usual size and fit preference feed a category-aware engine (a kebaya top and an oversize hoodie are *not* sized the same) that returns a recommended size, an alternative when you are between sizes, a confidence %, and a return-risk band. If your size is not stocked for that piece, it says so plainly.
3. **See it on you.** Upload a photo, tick explicit adult consent, and the server runs a real Clothsy AI try-on: `POST /images` → `POST /tryons` → poll `GET /tryons/:id`. The API key never reaches the browser, and garment images come only from the server catalogue — never from a browser-supplied URL — so credits cannot be spent on arbitrary images.
4. **Seller returns calculator.** Orders, return rate and cost-per-return become a yearly saving figure in IDR, so a small seller can see what try-on + size confidence is worth before paying for credits.

## Run it

```bash
npm install
npm test                      # size-engine unit tests
node server.js                # http://localhost:3000 — DEMO mode, no key needed
CLOTHSY_API_KEY=clothsy_live_... node server.js   # live Clothsy try-ons
```

Demo mode is clearly labelled in the UI and returns a placeholder result, so
judges can test the complete flow free. With `CLOTHSY_API_KEY` set (server env
only — see `.env.example`), the same flow calls the real Clothsy AI API via the
official `clothsy-ai` SDK, with idempotency keys so a double click never starts
(or charges) two try-ons.

## Responsible use

- Try-ons require an explicit consent checkbox: adult photo, agreed to processing.
- Uploaded photo ids stop working after 24 hours; files are deleted automatically.
- Results are labelled AI-generated in the UI.
- No minors, no deceptive content — by design and by consent gate.

## Stack

Node.js + Express + Multer + official `clothsy-ai` SDK; zero-build vanilla
frontend; shared size engine (`public/fit.js`) unit-tested in Node.

## Licence

MIT — see `LICENSE`.
