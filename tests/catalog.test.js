import assert from "node:assert/strict";
import test from "node:test";
import "../src/catalog.js";

const { check, get, list, k4 } = globalThis.Hardware;
const pocket = { method: "pocket", jig: "k4", screw: "SML-F125" };
const wood = {
  entryThickness: 19.05,
  material: "Oak",
  travel: 15,
  available: 19,
};
const straight = {
  method: "straight",
  screw: "din7996-4x30",
  bore: 4.5,
  pilot: 3,
  pilotDepth: 0,
};
const boards = { travel: 19, available: 19, material: "Maple" };

test("J03 fixture E retains the K4 chart's exact inch dimensions and source", () => {
  assert.equal(k4.thickness, 19.05);
  assert.equal(k4.length, 31.75);
  assert.match(k4.url, /K4_2025\.pdf#page=5$/);
  for (const screw of list("pocket")) {
    assert.equal(screw.length, k4.length);
    assert.match(screw.source, /3\/4 in stock and setting → 1-1\/4 in/);
    assert.ok(screw.headDia < k4.bore && screw.headDia > k4.pilot);
  }
  const match = check(pocket, wood);
  assert.equal(match.geometry, "Fits");
  assert.equal(match.status, "Review");
  assert.doesNotMatch(match.review.join(" "), /limited to/);
  assert.match(match.review.join(" "), /tool clearance/);
  assert.equal(match.embedment, 13);
  assert.equal(match.clearance, 2.25);
});

test("J03 rejects an incompatible family, head, bore or thread", () => {
  const errors = (joint, stock = boards) =>
    check(joint, stock).errors.join(" ");
  assert.match(errors({ ...straight, screw: pocket.screw }), /family/);
  assert.match(errors({ ...straight, bore: 4 }), /shank/);
  assert.match(errors({ ...straight, bore: 8 }), /bearing/);
  assert.match(errors({ ...pocket, bore: 8 }, wood), /narrower/);
  assert.match(errors({ ...pocket, pilot: 9 }, wood), /stepped bore/);
  assert.match(errors({ ...pocket, screw: "SML-C125" }, wood), /fine thread/);
  assert.match(errors(pocket, { ...wood, material: "Pine" }), /coarse thread/);
  assert.deepEqual(
    check({ ...pocket, screw: "SML-C125" }, { ...wood, material: "Pine" })
      .errors,
    [],
  );
});

test("J03 board length alone never changes the geometrically eligible screw sizes", () => {
  function candidates(length, available) {
    return list("straight")
      .filter(
        ({ id }) =>
          check({ ...straight, screw: id }, { ...boards, length, available })
            .geometry === "Fits",
      )
      .map(({ length }) => length)
      .sort((a, b) => a - b);
  }
  assert.deepEqual(candidates(350, 19), [30, 35]);
  assert.deepEqual(candidates(950, 19), [30, 35]);
  assert.deepEqual(candidates(950, 11), []);
  const thin = check(pocket, { ...wood, available: 12 });
  assert.equal(thin.status, "Does not fit");
  assert.match(thin.errors.join(" "), /Tip protrudes 4.75 mm/);
  assert.equal(thin.embedment, 11.25);
  assert.match(
    check(straight, { ...boards, available: 11 }).errors.join(" "),
    /no clearance/,
  );
});

test("J03 embedment excludes neck, point, protrusion and oversized receiving pilot", () => {
  assert.equal(check(straight, boards).embedment, 8);
  assert.equal(
    check(straight, { ...boards, travel: 5, available: 50 }).embedment,
    15,
  );
  const short = check({ ...straight, screw: "din7996-4x25" }, boards);
  assert.equal(short.embedment, 3);
  assert.match(short.errors.join(" "), /Insufficient thread embedment/);
  assert.equal(check({ ...straight, pilot: 5 }, boards).embedment, 8);
  const pilot = check({ ...straight, pilot: 5, pilotDepth: 3 }, boards);
  assert.equal(pilot.embedment, 5);
  assert.equal(pilot.status, "Does not fit");
});

test("J03 incomplete stock or hardware information stays under review", () => {
  for (const [joint, measurements, issue] of [
    [{ ...pocket, jig: "other" }, wood, /Unsupported jig/],
    [pocket, { ...wood, entryThickness: 19 }, /19.05 mm/],
    [pocket, { ...wood, material: "Unspecified" }, /material/],
    [pocket, { ...wood, travel: NaN }, /seated travel/],
    [{ ...pocket, screw: "obsolete" }, wood, /No catalog profile/],
    [straight, boards, /DIN 7996/],
  ]) {
    const result = check(joint, measurements);
    assert.equal(result.status, "Review");
    assert.match(result.review.join(" "), issue);
  }
});

test("J03 screw IDs resolve to immutable, sourced profiles across project transfers", () => {
  const entries = [...list("straight"), ...list("pocket")];
  assert.equal(entries.length, new Set(entries.map(({ id }) => id)).size);
  for (const entry of entries) {
    assert.equal(get(entry.id), entry);
    assert.ok(Object.isFrozen(entry));
    assert.match(entry.url, /^https:\/\//);
    assert.match(entry.source, /provisional/);
  }
  assert.equal(get("obsolete"), undefined);
});
