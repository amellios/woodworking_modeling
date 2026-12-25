import test from "node:test";
import assert from "node:assert/strict";
import "../src/stock.js";

const rail = (length, width = 88.9, thickness = 38.1, material = "Pine") => ({
  d: [length, width, thickness],
  material,
});
const { plan } = StockPlanner;
test("Four rails fit one 8 foot 2×4 and exceeding actual dimensions requires different stock", () => {
  const { orders } = plan(Array.from({ length: 4 }, () => rail(600)));
  assert.equal(orders.length, 1);
  assert.equal(orders[0].stock.name, "2×4");
  assert.equal(orders[0].stock.feet, 8);
  assert.equal(orders[0].remaining, 29.4);
  assert.equal(plan([rail(800, 90)]).orders[0].stock.name, "2×6");
  assert.ok(plan([rail(800, 90)], { crosscutsOnly: true }).orders[0].custom);
  assert.ok(plan([rail(5000)]).orders[0].custom);
  assert.ok(plan([rail(800, 500, 19)]).orders[0].custom);
});
test("Kerf, stock length limits, species and diameter constrain shared stock", () => {
  const parts = [rail(1200), rail(1235)];
  assert.equal(plan(parts).orders[0].stock.feet, 8);
  assert.equal(plan(parts, { kerf: 4 }).orders[0].stock.feet, 10);
  assert.equal(plan(parts, { kerf: 4, maxFeet: 8 }).orders.length, 2);
  const dowel = (d) => ({ ...rail(400, d, d), rod: true });
  assert.equal(
    plan([
      rail(500),
      rail(500, 88.9, 38.1, "Oak"),
      dowel(12),
      dowel(15),
      dowel(12),
    ]).orders.length,
    4,
  );
});
test("Choose smaller separate sections when a single oversize purchase wastes more lumber", () => {
  const parts = [rail(1500, 285.75), rail(1500, 38.1, 19.05)];
  assert.equal(plan(parts).orders.length, 2);
  const same = plan([rail(900), rail(850, 38.1, 88.9)]);
  assert.equal(same.orders.length, 1);
  assert.equal(same.orders[0].stock.feet, 6);
});
test("Large projects assign each piece once and never overfill a stick", () => {
  for (const mixed of [false, true]) {
    const pieces = Array.from({ length: 250 }, (_, i) =>
      rail(mixed ? 200 + i : 610),
    );
    const { orders, approximate } = plan(pieces);
    assert.equal(approximate, mixed);
    assert.deepEqual(new Set(orders.flatMap((o) => o.parts)), new Set(pieces));
    assert.equal(orders.flatMap((o) => o.parts).length, 250);
    for (const o of orders) assert.ok(o.remaining >= 0);
  }
});
