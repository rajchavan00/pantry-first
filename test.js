const assert = require("node:assert/strict");
const plan = require("./model");
const stock = Object.fromEntries(["Spinach","Paneer","Tomato","Dal","Roti","Rice"]
  .map((item,i) => [item, {count:1, by:i+1}]));
const before = JSON.stringify(stock);
const result = plan(stock, 3);
assert.equal(result.meals.length, 3);
assert.equal(result.used, 6);
assert.equal(JSON.stringify(stock), before);
assert.equal(plan({}, 2).meals.length, 0);
assert.throws(() => plan(stock, 6));
for (const item of Object.values(stock)) item.by = 1;
assert.equal(plan(stock, 3).meals.length, 1);
