import assert from "node:assert/strict";
import test from "node:test";
import "../src/room.js";

const { compute, align } = globalThis.RoomGeometry;
const wall = (length, turn, thickness = 100) => ({
  length,
  height: 2400,
  thickness,
  turn,
});
const alcove = {
  side: 1,
  visible: true,
  x: 1200,
  y: 250,
  angle: 0,
  walls: [wall(2400, 0), wall(1200, 45)],
};
function board(id, d, p, o = [1, 2, 3], r = [0, 0, 0, 0]) {
  return { id, d, p, o, r };
}
const cabinet = [
  board(1, [600, 450, 19], [0, 9.5, 0]),
  board(2, [762, 450, 19], [-290.5, 400, 0], [2, -1, 3]),
  board(3, [762, 450, 19], [290.5, 400, 0], [2, -1, 3]),
  board(4, [562, 440, 19], [0, 540, -5], [1, 2, 3], [0, 0, 18, 18]),
  board(5, [600, 450, 19], [0, 790.5, 0], [1, 2, 3], [0, 0, 36, 36]),
];
function near(actual, expected) {
  assert.ok(
    Math.abs(actual - expected) < 1e-6,
    `Expected ${actual} near ${expected}`,
  );
}

test("the angled alcove shares the endpoint and miter with the requested interior angle", () => {
  const { walls, footprints } = compute(alcove, cabinet);
  assert.deepEqual(walls[0].start, [0, 0]);
  assert.deepEqual(walls[0].end, [2400, 0]);
  assert.deepEqual(walls[0].end, walls[1].start);
  assert.deepEqual(walls[0].polygon[2], walls[1].polygon[3]);
  near(walls[1].end[0], 3248.528137423857);
  near(walls[1].end[1], 848.528137423857);
  assert.equal(walls[0].height, 2400);
  assert.equal(walls[0].thickness, 100);
  assert.equal(walls[0].interior, null);
  assert.equal(walls[1].interior, 135);
  assert.equal(walls[1].heading, 45);
  assert.equal(walls[0].gap, 25);
  assert.equal(walls[1].gap, null);
  assert.deepEqual(
    footprints.map(({ id }) => id),
    [1, 2, 3, 4, 5],
  );
});

test("wall alignment centers and rotates the full cabinet at a gap, touch, or overlap", () => {
  const original = structuredClone(cabinet);
  for (const [index, heading] of [
    [0, 0],
    [1, 45],
  ]) {
    for (const gap of [25, 0, -5]) {
      const pose = align(alcove, cabinet, index, gap);
      const result = compute({ ...alcove, ...pose }, cabinet);
      const selected = result.walls[index];
      assert.equal(pose.angle, heading);
      near(selected.gap, gap);
      const theta = (heading * Math.PI) / 180;
      const along = ([x, y]) => x * Math.cos(theta) + y * Math.sin(theta);
      const vertices = result.footprints.flatMap(({ polygon }) =>
        polygon.map(along),
      );
      near(
        (Math.max(...vertices) + Math.min(...vertices)) / 2,
        (along(selected.start) + along(selected.end)) / 2,
      );
    }
  }
  assert.deepEqual(cabinet, original);
});

test("edits the far endpoint around a fixed join and keeps hidden geometry available", () => {
  const old = compute(alcove, cabinet);
  const edited = { ...alcove, walls: [alcove.walls[0], wall(1200, 30)] };
  const updated = compute(edited, cabinet);
  assert.deepEqual(updated.walls[1].start, old.walls[1].start);
  assert.notDeepEqual(updated.walls[1].end, old.walls[1].end);
  near(updated.walls[1].end[1], 600);
  assert.equal(updated.walls[1].interior, 150);
  assert.deepEqual(compute({ ...edited, visible: false }, cabinet), updated);
  assert.deepEqual(compute({ ...alcove, walls: [] }, []).walls, []);
});

test("supports right-hand rooms, reflex angles and closed joined walls", () => {
  const right = compute({ ...alcove, side: -1 }, []);
  assert.equal(right.walls[1].interior, 225);
  near(right.walls[0].polygon[2][1], 100);
  assert.deepEqual(right.walls[0].polygon[2], right.walls[1].polygon[3]);

  const room = {
    ...alcove,
    walls: [wall(1200, 0), wall(1200, 90), wall(1200, 90), wall(1200, 90)],
  };
  const perimeter = compute(room, []).walls;
  assert.deepEqual(perimeter[0].start, perimeter[3].end);
  assert.deepEqual(perimeter[0].polygon[3], perimeter[3].polygon[2]);
  assert.deepEqual(
    perimeter.map(({ interior }) => interior),
    [90, 90, 90, 90],
  );
});

test("rejects crossings, reversing joins and invalid wall dimensions", () => {
  const bad = {
    ...alcove,
    walls: [wall(2400, 0), wall(1200, 90), wall(1200, 90), wall(2000, 90)],
  };
  assert.throws(() => compute(bad, cabinet), /Walls 1 and 4 cross or overlap/);
  assert.throws(
    () => compute({ ...alcove, walls: [wall(2400, 0), wall(1200, 180)] }, []),
    /less than 180/,
  );
  assert.throws(
    () => compute({ ...alcove, walls: [wall(2400, 0, 0)] }, []),
    /thickness/,
  );
  assert.throws(() => align(alcove, cabinet, 2, 25), /Choose a wall/);
  assert.throws(() => align(alcove, [], 1, 25), /Add furniture/);
});

test("reports both walls at a corner and clips clearance to each finite face", () => {
  const corner = {
    ...alcove,
    x: 2175,
    y: 225,
    walls: [wall(2400, 0), wall(1200, 90)],
  };
  const base = board(1, [450, 450, 19], [0, 9.5, 0]);
  assert.deepEqual(
    compute(corner, [base]).walls.map(({ gap }) => gap),
    [0, 0],
  );

  const outside = {
    ...alcove,
    x: -70,
    y: 200,
    angle: 45,
    walls: [wall(2400, 0)],
  };
  const square = board(2, [200, 200, 19], [0, 9.5, 0]);
  near(compute(outside, [square]).walls[0].gap, 270 - 100 * Math.SQRT2);
  assert.equal(compute({ ...outside, x: -200 }, [square]).walls[0].gap, null);
  assert.equal(
    compute(outside, [{ ...square, p: [0, 2500, 0] }]).walls[0].gap,
    null,
  );
});

test("reads rounded boards and vertical rods in Studio's world coordinates", () => {
  const disc = board(
    1,
    [301, 301, 19],
    [0, 9.5, 0],
    [1, 2, 3],
    [150.5, 150.5, 150.5, 150.5],
  );
  const rod = {
    ...board(2, [440, 48, 48], [200, 220, 0], [2, -1, 3]),
    rod: true,
  };
  const model = compute({ ...alcove, y: 175.5, angle: 45 }, [disc, rod]);
  near(model.walls[0].gap, 25);
  assert.equal(model.footprints[0].bottom, 0);
  assert.equal(model.footprints[0].top, 19);
  assert.equal(model.footprints[1].bottom, 0);
  assert.equal(model.footprints[1].top, 440);
});
