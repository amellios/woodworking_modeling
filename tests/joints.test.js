import assert from "node:assert/strict";
import test from "node:test";
import "../src/catalog.js";
import "../src/joints.js";

const { defaults, evaluate, pairs, validate } = globalThis.Joints;
const board = (id, d, p, r = [0, 0, 0, 0]) => ({
  id,
  d,
  p,
  r,
  o: [1, 2, 3],
  material: "Oak",
});
const layered = () => ({
  b: [
    board(1, [400, 200, 19.05], [0, 28.575, 0]),
    board(2, [400, 200, 19.05], [0, 9.525, 0]),
  ],
});
const edge = () => ({
  b: [
    board(1, [400, 200, 19.05], [0, 9.525, -100]),
    board(2, [400, 19.05, 19.05], [0, 9.525, 9.525]),
  ],
});
const near = (a, b) =>
  assert.ok(Math.abs(a - b) < 0.00001, a + " differs from " + b);
const nearPoint = (a, b) => a.forEach((value, index) => near(value, b[index]));
const seatGap = (a, b) =>
  Math.hypot(...a.map((value, index) => value - b[index]));

test("detects shared board faces and gives a straight clearance bore and receiving pilot", () => {
  const project = layered();
  assert.deepEqual(pairs(project), [
    { entry: 1, receiver: 2, method: "straight" },
    { entry: 2, receiver: 1, method: "straight" },
  ]);
  const joint = { ...defaults(project, 1, 2, "straight"), pilotDepth: 8 };
  assert.equal(joint.screw, "din7996-4x35");
  const result = evaluate(project, [joint])[0];
  const [hole] = result.holes;
  assert.equal(result.geometry, "Fits");
  assert.equal(result.status, "Review");
  assert.equal(result.face, "Top");
  assert.equal(result.stage, 2);
  assert.equal(hole.id, "J01-H01");
  assert.equal(hole.position, 200);
  assert.deepEqual(hole.axis, [0, -1, 0]);
  nearPoint(hole.entry, [0, 38.1, 0]);
  nearPoint(hole.seat, hole.entry);
  nearPoint(hole.boreEnd, hole.exit);
  near(seatGap(hole.pilotEnd, hole.exit), 8);
  near(hole.available, 19.05);
  near(seatGap(hole.tip, hole.seat), 35);
});

test("rotating the assembly preserves local hole coordinates and IDs", () => {
  const project = layered();
  const joint = {
    ...defaults(project, 1, 2, "straight"),
    offset: 87,
    across: 22,
    pilotDepth: 6,
  };
  const before = evaluate(project, [joint])[0];
  const rotatePoint = ([x, y, z]) => [200 - y, x + 500, z - 20];
  const rotateAxis = (axis) => Math.sign(axis) * [2, -1, 3][Math.abs(axis) - 1];
  const rotatedProject = {
    b: project.b.map((piece) => ({
      ...piece,
      p: rotatePoint(piece.p),
      o: piece.o.map(rotateAxis),
    })),
  };
  const after = evaluate(rotatedProject, [joint])[0];
  assert.equal(after.face, "Left");
  assert.equal(after.geometry, "Fits");
  assert.equal(after.holes[0].id, before.holes[0].id);
  for (const name of ["entry", "exit", "seat", "tip", "boreEnd", "pilotEnd"]) {
    nearPoint(after.holes[0][name], rotatePoint(before.holes[0][name]));
  }
});

test("the supported K4 3/4 in fixture has a stepped path and can drill from either wide face", () => {
  const project = edge();
  assert.ok(
    pairs(project).some(
      ({ entry, receiver, method }) =>
        entry === 1 && receiver === 2 && method === "pocket",
    ),
  );
  const joint = defaults(project, 1, 2, "pocket");
  assert.equal(joint.jig, "k4");
  assert.equal(joint.screw, "SML-F125");
  const result = evaluate(project, [joint])[0];
  const flipped = evaluate(project, [{ ...joint, flip: true }])[0];
  assert.equal(result.face, "Top");
  assert.equal(flipped.face, "Bottom");
  assert.equal(result.geometry, "Fits");
  assert.equal(flipped.geometry, "Fits");
  assert.equal(result.angle, 15);
  const [hole] = result.holes;
  near(hole.screwLength, 31.75);
  near(hole.bore, 9.525);
  near(hole.pilot, 3.175);
  assert.ok(hole.entry[1] > hole.seat[1] && hole.seat[1] > hole.exit[1]);
  assert.ok(hole.entry[2] < hole.seat[2] && hole.seat[2] < hole.exit[2]);
  nearPoint(hole.exit, flipped.holes[0].exit);
  near(hole.axis[1], -flipped.holes[0].axis[1]);
  assert.ok(hole.toolStart);
  const unsupported = evaluate(project, [{ ...joint, jig: "other" }])[0];
  assert.equal(unsupported.status, "Review");
  assert.equal(unsupported.geometry, "Review");
  assert.equal(unsupported.holes[0].toolStart, null);
  const shallow = evaluate(project, [{ ...joint, depth: 2 }])[0];
  assert.match(
    shallow.issues.join(" "),
    /head cannot seat fully inside the pocket/,
  );
  const noStep = evaluate(project, [{ ...joint, pilot: 0 }])[0];
  assert.match(noStep.issues.join(" "), /smaller, positive pilot diameter/);
});

test("an installed obstruction blocks the pocket tool, a later board does not", () => {
  const project = edge();
  const obstruction = board(3, [35, 30, 15], [0, 45, -110]);
  const joint = defaults(project, 1, 2, "pocket");
  const blocked = evaluate({ ...project, b: [obstruction, ...project.b] }, [
    joint,
  ])[0];
  assert.equal(blocked.stage, 3);
  assert.equal(blocked.geometry, "Does not fit");
  assert.match(
    blocked.issues.join(" "),
    /B01.*B02.*Tool collides with B03 at stage 3/,
  );
  const clear = evaluate({ ...project, b: [...project.b, obstruction] }, [
    joint,
  ])[0];
  assert.equal(clear.stage, 2);
  assert.equal(clear.geometry, "Fits");

  const straight = layered();
  const straightJoint = defaults(straight, 1, 2, "straight");
  straight.b.push(board(3, [35, 35, 19.05], [0, 47.625, 0]));
  const coversHead = evaluate(straight, [straightJoint])[0];
  assert.equal(coversHead.stage, 2);
  assert.match(
    coversHead.issues.join(" "),
    /Head collides with B03 at stage 3/,
  );
});

test("rejects short and protruding screws and a bore crossing the rounded profile", () => {
  const project = layered();
  const joint = defaults(project, 1, 2, "straight");
  const short = evaluate(project, [{ ...joint, screw: "din7996-4x20" }])[0];
  const long = evaluate(project, [{ ...joint, screw: "din7996-4x50" }])[0];
  assert.equal(short.geometry, "Does not fit");
  assert.match(short.issues.join(" "), /Insufficient thread embedment/);
  assert.equal(long.geometry, "Does not fit");
  assert.match(long.issues.join(" "), /Tip protrudes/);
  project.b[0].r = [40, 0, 0, 0];
  const rounded = evaluate(project, [{ ...joint, offset: 12, across: 10 }])[0];
  assert.equal(rounded.geometry, "Does not fit");
  assert.match(
    rounded.issues.join(" "),
    /clearance bore breaks through an entry-board edge or rounded corner/,
  );
});

test("does not change count or hardware eligibility for a length change within the pattern span", () => {
  const project = layered();
  const joint = {
    ...defaults(project, 1, 2, "straight"),
    count: 3,
    offset: 30,
    spacing: 100,
  };
  const initial = evaluate(project, [joint])[0];
  const resized = (length) => ({
    b: project.b.map((piece) => ({
      ...piece,
      d: [length, ...piece.d.slice(1)],
    })),
  });
  const longer = evaluate(resized(480), [joint])[0];
  assert.deepEqual(
    longer.candidates.map(({ id, geometry }) => [id, geometry]),
    initial.candidates.map(({ id, geometry }) => [id, geometry]),
  );
  assert.deepEqual(
    longer.holes.map(({ position }) => position),
    [30, 130, 230],
  );
  const shorter = evaluate(resized(130), [joint])[0];
  assert.equal(shorter.holes.length, 3);
  assert.equal(shorter.geometry, "Does not fit");
  assert.match(
    shorter.issues.join(" "),
    /hole center is outside the shared strip/,
  );
  assert.ok(shorter.revision);
  assert.equal(
    evaluate(resized(130), [{ ...joint, ...shorter.revision }])[0].geometry,
    "Fits",
  );
  const thinner = { b: [project.b[0], board(2, [400, 200, 6], [0, 16.05, 0])] };
  assert.ok(
    evaluate(thinner, [joint])[0].candidates.every(
      ({ geometry }) => geometry === "Does not fit",
    ),
  );
});

test("marks both joints if hardware intersects and retains IDs if contact is lost", () => {
  const project = layered();
  const joint = defaults(project, 1, 2, "straight");
  const duplicates = evaluate(project, [joint, { ...joint, id: 2 }]);
  assert.deepEqual(
    duplicates.map(({ geometry }) => geometry),
    ["Does not fit", "Does not fit"],
  );
  assert.match(duplicates[0].issues.join(" "), /intersects J02-H01/);
  assert.match(duplicates[1].issues.join(" "), /intersects J01-H01/);
  assert.ok(
    duplicates[0].candidates.every(
      ({ geometry }) => geometry === "Does not fit",
    ),
  );
  project.b[1].p[1] -= 20;
  const result = evaluate(project, [joint])[0];
  assert.equal(result.holes[0].id, "J01-H01");
  assert.equal(result.holes[0].entry, undefined);
  assert.match(result.issues[0], /no longer share/);
});

test("validated project files retain measured holes for rechecking and reject bad IDs", () => {
  const project = layered();
  const joint = { ...defaults(project, 1, 2, "straight"), count: 3 };
  assert.doesNotThrow(() => validate(project));
  assert.doesNotThrow(() =>
    validate({ ...project, joints: [{ ...joint, offset: 900 }] }),
  );
  assert.throws(
    () => validate({ ...project, joints: [joint, joint] }),
    /repeated ID/,
  );
  assert.throws(
    () => validate({ ...project, joints: [{ ...joint, receiver: 99 }] }),
    /existing piece IDs/,
  );
  assert.throws(
    () => validate({ ...project, joints: [{ ...joint, count: 25 }] }),
    /between 1 and 24/,
  );
});
