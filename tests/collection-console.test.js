import test from "node:test";
import assert from "node:assert/strict";
import "../src/joints.js";
import "../src/stock.js";
import "../src/collection-console.js";

const { create, preview } = globalThis.CollectionConsole;
const { Joints, StockPlanner } = globalThis;

function dimensions({ d, o }) {
  const world = [];
  const local = [d[0], d[2], d[1]];
  o.forEach((axis, index) => (world[Math.abs(axis) - 1] = local[index]));
  return world;
}

function bounds(board) {
  const half = dimensions(board).map((size) => size / 2);
  return {
    min: board.p.map((center, axis) => center - half[axis]),
    max: board.p.map((center, axis) => center + half[axis]),
  };
}

function boardGroups(project) {
  const named = (pattern) => project.b.filter(({ name }) => pattern.test(name));
  const byX = (boards) => boards.sort((left, right) => left.p[0] - right.p[0]);
  const [base] = named(/\bbase\b/i);
  const [top] = named(/\btop\b/i);
  const [shelf] = named(/\bshelf\b/i);
  const sides = byX(named(/\bside\b/i));
  const dividers = byX(named(/\bdivider\b/i));
  const doors = byX(named(/\bdoor\b/i));
  const legs = named(/\bleg\b/i);
  assert.equal(
    new Set([base, top, shelf, ...sides, ...dividers, ...doors, ...legs]).size,
    13,
  );
  assert.equal(sides.length, 2);
  assert.equal(dividers.length, 2);
  assert.equal(doors.length, 2);
  assert.equal(legs.length, 4);
  return { base, top, shelf, sides, dividers, doors, legs };
}

for (const width of [1200, 1440, 1800]) {
  test(`Koto's ${width} mm cabinet has fitted cut pieces and consistent attachments`, () => {
    const project = width === 1440 ? create() : create({ width });
    assert.equal(project.name, "Koto console");
    assert.equal(project.b.length, 13);
    const byId = new Map(project.b.map((board) => [board.id, board]));
    assert.equal(byId.size, 13);
    assert.equal(project.next, 14);
    assert.equal(Math.max(...byId.keys()) + 1, project.next);
    const { base, top, shelf, sides, dividers, doors, legs } =
      boardGroups(project);
    const expectBoard = (board, center, blank, orientation) => {
      assert.deepEqual(board.p, center);
      assert.deepEqual(board.d, blank);
      assert.deepEqual(board.o, orientation);
    };
    expectBoard(base, [0, 192, 0], [width, 400, 24], [1, 2, 3]);
    expectBoard(top, [0, 648, 0], [width, 400, 24], [1, 2, 3]);
    expectBoard(shelf, [0, 420, -11], [width - 968, 378, 20], [1, 2, 3]);
    for (const [index, sign] of [-1, 1].entries()) {
      expectBoard(
        sides[index],
        [sign * (width / 2 - 12), 420, 0],
        [432, 400, 24],
        [2, -1, 3],
      );
      expectBoard(
        dividers[index],
        [sign * (width / 2 - 474), 420, -11],
        [432, 378, 20],
        [2, -1, 3],
      );
      expectBoard(
        doors[index],
        [sign * (width / 2 - 244), 420, 190],
        [436, 426, 20],
        [1, 3, -2],
      );
      const door = bounds(doors[index]);
      const [left, right] =
        index === 0 ? [sides[0], dividers[0]] : [dividers[1], sides[1]];
      assert.equal(door.min[0] - bounds(left).max[0], 2);
      assert.equal(bounds(right).min[0] - door.max[0], 2);
      assert.equal(door.min[1] - bounds(base).max[1], 3);
      assert.equal(bounds(top).min[1] - door.max[1], 3);
      assert.equal(door.max[2], bounds(base).max[2]);
    }
    assert.equal(bounds(shelf).min[0], bounds(dividers[0]).max[0]);
    assert.equal(bounds(shelf).max[0], bounds(dividers[1]).min[0]);

    const legQuadrants = new Set();
    for (const leg of legs) {
      expectBoard(leg, [leg.p[0], 90, leg.p[2]], [180, 48, 48], [2, -1, 3]);
      assert.equal(bounds(leg).max[1], bounds(base).min[1]);
      legQuadrants.add(`${Math.sign(leg.p[0])},${Math.sign(leg.p[2])}`);
    }
    assert.deepEqual(legQuadrants, new Set(["-1,-1", "-1,1", "1,-1", "1,1"]));
    for (const [index, first] of project.b.entries()) {
      const a = bounds(first);
      assert.deepEqual(first.r, [0, 0, 0, 0]);
      assert.equal(first.material, "Walnut");
      for (const second of project.b.slice(index + 1)) {
        const b = bounds(second);
        const overlaps = a.min.every(
          (min, axis) => min < b.max[axis] && b.min[axis] < a.max[axis],
        );
        assert.equal(overlaps, false, `${first.name} overlaps ${second.name}`);
      }
    }

    const contacts = new Set(
      Joints.pairs(project)
        .filter(({ method }) => method === "straight")
        .map(({ entry, receiver }) =>
          [entry, receiver].sort((a, b) => a - b).join(","),
        ),
    );
    const attached = new Set();
    for (const [from, to, direction] of project.links) {
      const key = [from, to].sort((a, b) => a - b).join(",");
      assert.ok(contacts.has(key), "attachment requires a shared mating face");
      assert.equal(attached.has(key), false, "one attachment per pair");
      attached.add(key);
      assert.ok([-3, -2, -1, 1, 2, 3].includes(direction));
      const axis = Math.abs(direction) - 1;
      const a = bounds(byId.get(from));
      const b = bounds(byId.get(to));
      const [fromFace, toFace] =
        direction > 0 ? [a.min, b.max] : [a.max, b.min];
      assert.equal(fromFace[axis], toFace[axis]);
    }
    assert.deepEqual(attached, contacts);
  });
}

test("Koto options survive project JSON and feed the cut planner", () => {
  for (const material of ["Oak", "Walnut", "Maple"]) {
    for (const profile of ["Flat", "Fluted"]) {
      const options = { width: 1560, material, profile };
      const project = create(options);
      const restored = JSON.parse(JSON.stringify(project));
      assert.deepEqual(restored, project);
      assert.doesNotThrow(() => Joints.validate(restored));
      const { doors } = boardGroups(restored);
      for (const door of doors) {
        assert.match(door.name, new RegExp(profile, "i"));
        assert.deepEqual(door.d, [436, 426, 20]);
      }
      const { orders } = StockPlanner.plan(restored.b);
      assert.ok(orders.every((order) => order.material === material));
      const plannedIds = orders.flatMap((order) =>
        order.parts.map((part) => part.id),
      );
      assert.deepEqual(
        plannedIds.sort((a, b) => a - b),
        restored.b.map((part) => part.id).sort((a, b) => a - b),
      );
      assert.deepEqual(create(options), restored);
    }
  }
});

test("Koto preview represents the selected width, wood, door profile and view", () => {
  const colors = new Set();
  for (const [width, material] of [
    [1200, "Oak"],
    [1440, "Walnut"],
    [1800, "Maple"],
  ]) {
    const options = { width, material, profile: "Flat" };
    const project = create(options);
    const { top, shelf, doors } = boardGroups(project);
    const flat = preview(options);
    const fluted = preview({ ...options, profile: "Fluted" });
    const front = preview({ ...options, front: true });
    for (const svg of [flat, fluted, front]) {
      assert.match(svg, /^<svg\b[^>]*role="img"[^>]*aria-label="[^"]+"/i);
      assert.match(
        svg,
        new RegExp(`<rect width="${top.d[0]}" height="${top.d[2]}"`),
      );
      assert.match(
        svg,
        new RegExp(`<rect width="${shelf.d[0]}" height="${shelf.d[2]}"`),
      );
      assert.match(
        svg,
        new RegExp(`<rect width="${doors[0].d[1]}" height="${doors[0].d[0]}"`),
      );
      const ids = new Set(
        Array.from(svg.matchAll(/\bid="([^"]+)"/g), (match) => match[1]),
      );
      for (const [, reference] of svg.matchAll(/url\(#([^)]+)\)/g)) {
        assert.ok(
          ids.has(reference),
          "SVG paint and filter references must resolve",
        );
      }
    }
    assert.notEqual(
      flat.match(/viewBox="([^"]+)"/)[1],
      front.match(/viewBox="([^"]+)"/)[1],
    );
    const groove = new RegExp(`<path d="M\\d+ 3v${doors[0].d[1] - 6}"`, "g");
    assert.equal(Array.from(flat.matchAll(groove)).length, 0);
    assert.ok(Array.from(fluted.matchAll(groove)).length > 2);
    colors.add(flat.match(/<stop offset="\.33" stop-color="([^"]+)"/)[1]);
  }
  assert.equal(colors.size, 3);
  const normalize = (svg) => svg.replace(/kotoArt\d+-/g, "kotoArt-");
  assert.equal(
    normalize(preview()),
    normalize(preview({ width: 1440, material: "Walnut", profile: "Fluted" })),
  );
});
