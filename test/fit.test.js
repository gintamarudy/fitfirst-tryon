"use strict";
const assert = require("assert");
const Fit = require("../public/fit.js");

// Clear M shopper, regular linen shirt
let r = Fit.recommend({ heightCm: 165, weightKg: 58, usualSize: "M", fitPreference: "regular", category: "linen-shirt" });
assert.ok(["S", "M"].includes(r.size), "expected S/M, got " + r.size);
assert.ok(r.confidence >= 52 && r.confidence <= 96);

// Oversize hoodie shifts up vs kebaya top for the same body
const body = { heightCm: 170, weightKg: 75, usualSize: "L", fitPreference: "regular" };
const hoodie = Fit.recommend({ ...body, category: "hoodie" });
const kebaya = Fit.recommend({ ...body, category: "kebaya-top" });
assert.ok(Fit.SIZES.indexOf(hoodie.size) >= Fit.SIZES.indexOf(kebaya.size), "hoodie should size >= kebaya");

// Relaxed preference never sizes below slim
const slim = Fit.recommend({ ...body, category: "batik-shirt", fitPreference: "slim" });
const relaxed = Fit.recommend({ ...body, category: "batik-shirt", fitPreference: "relaxed" });
assert.ok(Fit.SIZES.indexOf(relaxed.size) >= Fit.SIZES.indexOf(slim.size));

// Validation
assert.throws(() => Fit.recommend({ heightCm: 90, weightKg: 58 }));
assert.throws(() => Fit.recommend({ heightCm: 165, weightKg: 500 }));

// Returns maths: 300 orders, 22% returns, Rp45k each, 30% reduction
const m = Fit.returnsMath({ ordersPerMonth: 300, returnRatePct: 22, costPerReturnIdr: 45000, returnReductionPct: 30 });
assert.strictEqual(m.monthlyReturns, 66);
assert.strictEqual(m.monthlyCostIdr, 66 * 45000);
assert.strictEqual(m.savedPerMonthIdr, Math.round(66 * 45000 * 0.3));
assert.strictEqual(m.savedPerYearIdr, m.savedPerMonthIdr * 12);

console.log("fit.test.js: all assertions passed");
