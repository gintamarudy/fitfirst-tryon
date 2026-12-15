// FitFirst size-confidence engine — shared by browser + tests (UMD).
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.FitEngine = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
  // Chest (cm) centre per size for regular-fit tops; category shifts applied below.
  var CHEST = { XS: 84, S: 90, M: 96, L: 102, XL: 108, XXL: 116 };
  var CATEGORY_SHIFT = { "batik-shirt": 2, "kebaya-top": -3, "thrift-jacket": 4, "linen-shirt": 1, "dress": -2, "hoodie": 6 };

  function estimateChest(heightCm, weightKg, usualSize) {
    // BMI-anchored estimate, nudged toward the shopper's usual size.
    var bmi = weightKg / Math.pow(heightCm / 100, 2);
    var chest = 62 + bmi * 1.55 + (heightCm - 165) * 0.12;
    if (usualSize && CHEST[usualSize]) chest = chest * 0.65 + CHEST[usualSize] * 0.35;
    return Math.round(chest * 10) / 10;
  }

  function recommend(input) {
    var heightCm = Number(input.heightCm), weightKg = Number(input.weightKg);
    if (!(heightCm >= 130 && heightCm <= 210)) throw new Error("heightCm out of range");
    if (!(weightKg >= 35 && weightKg <= 180)) throw new Error("weightKg out of range");
    var shift = CATEGORY_SHIFT[input.category] || 0;
    var ease = input.fitPreference === "slim" ? -2 : input.fitPreference === "relaxed" ? 3 : 0;
    var chest = estimateChest(heightCm, weightKg, input.usualSize);
    var target = chest + shift + ease;
    var best = SIZES[0], bestDiff = Infinity;
    SIZES.forEach(function (s) {
      var d = Math.abs(CHEST[s] - target);
      if (d < bestDiff) { bestDiff = d; best = s; }
    });
    var idx = SIZES.indexOf(best);
    var between = bestDiff >= 2.4; // near a size boundary
    var confidence = Math.max(52, Math.min(96, Math.round(96 - bestDiff * 9 - (input.usualSize ? 0 : 6))));
    var returnRisk = confidence >= 85 ? "low" : confidence >= 68 ? "medium" : "high";
    return {
      size: best,
      alternative: between ? (target > CHEST[best] && idx < SIZES.length - 1 ? SIZES[idx + 1] : idx > 0 ? SIZES[idx - 1] : null) : null,
      estimatedChestCm: chest,
      confidence: confidence,
      returnRisk: returnRisk,
      note: between
        ? "Between sizes — the try-on photo decides. Size up for layering, down for a tailored look."
        : "Clear match for this category's cut."
    };
  }

  // Seller maths: what returns cost, and what a try-on lift is worth (IDR).
  function returnsMath(input) {
    var orders = Number(input.ordersPerMonth) || 0;
    var returnRate = Math.min(0.9, Math.max(0, Number(input.returnRatePct) / 100 || 0));
    var costPerReturn = Number(input.costPerReturnIdr) || 0;
    var lift = Math.min(0.9, Math.max(0, Number(input.returnReductionPct) / 100 || 0));
    var monthlyReturns = Math.round(orders * returnRate);
    var monthlyCost = monthlyReturns * costPerReturn;
    var saved = Math.round(monthlyCost * lift);
    return { monthlyReturns: monthlyReturns, monthlyCostIdr: monthlyCost, savedPerMonthIdr: saved, savedPerYearIdr: saved * 12 };
  }

  return { SIZES: SIZES, recommend: recommend, returnsMath: returnsMath, estimateChest: estimateChest };
});
