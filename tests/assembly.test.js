import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { existsSync } from "node:fs";

let browser;
before(async () => {
  browser = await chromium.launch({
    executablePath:
      process.env.CHROMIUM_PATH ||
      (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    args: ["--enable-unsafe-swiftshader"],
  });
});
after(async () => browser?.close());

async function open(t, sample) {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  p.setDefaultTimeout(10000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  t.after(async () => {
    await p.close();
    assert.deepEqual(errors, []);
  });
  await p.route("http://localhost/", (route) =>
    route.fulfill({
      path: "dist/Woodworks-Studio.html",
      contentType: "text/html",
    }),
  );
  await p.addInitScript(() => {
    window.printCount = 0;
    window.print = () => ++window.printCount;
  });
  await p.goto("http://localhost/");
  await p.waitForSelector("#state", { state: "attached" });
  if (sample) await p.selectOption("#projects", { label: sample });
  return p;
}

const project = (p) =>
  p.evaluate(() => {
    const workspace = JSON.parse(localStorage.getItem("woodworks.study.v3"));
    return workspace.projects[workspace.at];
  });
const action = (p, id) => p.click('[data-a="' + id + '"]');
async function enter(p, selector, value) {
  await p.fill(selector, String(value));
  await p.press(selector, "Enter");
}
async function command(p, name) {
  await p.keyboard.press("/");
  await enter(p, "#search", name);
}
async function blank(p, name) {
  await p.keyboard.press("n");
  await enter(p, "#title", name);
  assert.deepEqual((await project(p)).b, []);
  await action(p, "add");
}

test("P05 search, panel visibility, keyboard commands and text entry keep selection", async (t) => {
  const p = await open(t, "Rounded bench");
  await p.fill(".studio-search", "leg");
  assert.equal(await p.locator("#left .item:visible").count(), 2);
  await action(p, "choose:2");
  for (const visible of [false, true]) {
    await p.click('[data-studio="widths"]');
    await p.click('[data-studio="panel:right"]');
    await p.click("#studioPanels form button");
    assert.equal(await p.isVisible("#right"), visible);
  }
  assert.equal(await p.inputValue("#name"), "Right leg");
  await p.focus("#name");
  await p.keyboard.press("Control+a");
  await p.keyboard.type("CW leg");
  await p.keyboard.press("Enter");
  assert.equal((await project(p)).b[1].name, "CW leg");
  for (const [key, view] of [
    ["c", "cuts"],
    ["w", "workshop"],
  ]) {
    await p.keyboard.press(key);
    assert.equal(await p.getAttribute("body", "data-studio-view"), view);
    await p.keyboard.press(key);
  }
  await p.keyboard.press("Space");
  assert.ok(await p.isVisible("body.focus"));
  await p.keyboard.press("Escape");
  assert.equal(await p.inputValue("#name"), "CW leg");
});

test("G01 copies receive unique IDs and deleting a leg removes its link and assembly step", async (t) => {
  const p = await open(t, "Audio cabinet");
  await action(p, "choose:2");
  await action(p, "dup");
  await enter(p, "#d2", 22);
  const copy = await project(p);
  assert.equal(copy.b.at(-1).d[2], 22);
  assert.equal(copy.b[1].d[2], 19);
  await action(p, "del");
  assert.equal((await project(p)).b.length, 5);
  await action(p, "dup");
  assert.ok((await project(p)).b.at(-1).id > copy.b.at(-1).id);
  await action(p, "del");
  await p.selectOption("#projects", { label: "Round-leg table" });
  await command(p, "Duplicate project");
  await enter(p, "#title", "Four pieces");
  await p.keyboard.press("Delete");
  const table = await project(p);
  assert.deepEqual(
    table.b.map((b) => b.id),
    [1, 2, 3, 4],
  );
  assert.deepEqual(table.links, [
    [2, 1, -2],
    [3, 1, -2],
    [4, 1, -2],
  ]);
  await action(p, "mode:Steps");
  assert.equal(await p.locator('#tray [data-a^="choose:"]').count(), 4);
  await p.selectOption("#projects", { label: "Round-leg table" });
  assert.equal((await project(p)).b.length, 5);
});

test("G02 exact measurements in inspector, canvas and batch, invalid entry and cancelled handle drag", async (t) => {
  const p = await open(t);
  await blank(p, "Units");
  await action(p, "measure");
  await enter(p, "#d2", "19.05");
  assert.equal((await project(p)).b[0].d[2], 19.05);
  await p.click('[data-studio="dim:0"]');
  await enter(p, "#studioSizeValue", "2 ft");
  assert.equal((await project(p)).b[0].d[0], 609.6);
  const before = await project(p);
  for (const value of ["1/0 in", 0, -1, "50001 mm"]) {
    await enter(p, "#d0", value);
    assert.equal(await p.inputValue("#d0"), "609.6");
    assert.deepEqual(await project(p), before);
  }
  const handle = p.locator('.studio-handle[title$="length"]');
  await handle.hover();
  await p.mouse.down();
  const box = await handle.boundingBox();
  await p.mouse.move(box.x + 40, box.y + 10);
  const proposal = await handle.locator("output").innerText();
  assert.match(proposal, /^\d+ mm$/);
  assert.notEqual(proposal, "609.6 mm");
  await p.keyboard.press("Escape");
  await p.mouse.up();
  assert.deepEqual(await project(p), before);
  await action(p, "dup");
  await enter(p, "#d2", 22);
  await action(p, "check:1");
  await action(p, "check:2");
  await p.fill("#batch2", '3/4"');
  await enter(p, "#batch1", "1 1/2 in");
  for (const board of (await project(p)).b)
    assert.deepEqual(board.d, [609.6, 38.1, 19.05]);
});

test("G03–04 local corner values survive rotation and respect adjacent arc limits", async (t) => {
  const p = await open(t);
  await blank(p, "Local corners");
  await p.click(".studio-inspector summary");
  const dot = p.locator("#c0");
  await dot.hover();
  const start = await dot.boundingBox();
  await p.mouse.down();
  await p.mouse.move(start.x + 120, start.y + 40);
  await p.mouse.up();
  assert.equal(await p.inputValue("#exact"), "150");
  await p.press("#radius", "Home");
  assert.deepEqual((await project(p)).b[0].r, [0, 0, 0, 0]);
  await enter(p, "#exact", 150);
  await enter(p, "#exact", 151);
  assert.match(await p.textContent("#toast"), /0 to 150/);
  assert.deepEqual((await project(p)).b[0].r, [150, 150, 150, 150]);
  await action(p, "zero");
  await action(p, "sel:3");
  await enter(p, "#exact", 300);
  assert.deepEqual((await project(p)).b[0].r, [0, 0, 0, 300]);
  await action(p, "all");
  await enter(p, "#exact", 30);
  await action(p, "sel:3");
  await enter(p, "#exact", 75);
  await action(p, "all");
  assert.equal(await p.inputValue("#exact"), "");
  await action(p, "tab:Position");
  await action(p, "rot:1");
  await action(p, "tab:Shape");
  const board = (await project(p)).b[0];
  assert.deepEqual(board.o, [-3, 2, 1]);
  assert.deepEqual(board.r, [30, 30, 30, 75]);
  assert.deepEqual(board.d, [600, 300, 19]);
  assert.equal(await p.textContent("#r3"), "R75");
});

test("G05 rod uses smaller cross-section and undo restores board profile", async (t) => {
  const p = await open(t);
  await blank(p, "Stock");
  await p.click(".studio-inspector summary");
  for (const [index, value] of [440, 60, 48].entries())
    await enter(p, "#d" + index, value);
  await enter(p, "#exact", 12);
  const board = await project(p);
  await action(p, "roundShape");
  const rod = await project(p);
  assert.equal(rod.b[0].rod, true);
  assert.deepEqual(rod.b[0].d, [440, 48, 48]);
  for (const direction of [1, 2]) {
    await action(p, "axis:" + direction);
    const part = (await project(p)).b[0];
    assert.equal(part.o[0], direction + 1);
    assert.deepEqual(part.d, [440, 48, 48]);
    await action(p, "undo");
    assert.deepEqual(await project(p), rod);
  }
  await action(p, "undo");
  assert.deepEqual(await project(p), board);
});

async function dragOnCanvas(p, from, to) {
  const canvas = await p.locator("#view canvas").boundingBox();
  const move = ([x, y]) =>
    p.mouse.move(canvas.x + canvas.width * x, canvas.y + canvas.height * y);
  await move(from);
  await p.mouse.down();
  await move(to);
}

async function snapPracticePoints(p) {
  const { width, height } = await p.locator("#view canvas").boundingBox();
  // The fitted sample scales with the stage height on desktop. Measure both
  // offsets from the canvas centre in those units so widening the stage
  // doesn't shift the clicks away from the pieces.
  const point = (x, y) => [0.5 + (x * height) / width, 0.5 + y];
  return {
    divider: point(0.216, 0.062),
    baseTop: point(-0.059, 0.051),
    clearOfBase: point(0.31, 0.062),
  };
}

test("A01 snap preview cancels, attaches once or leaves a free piece", async (t) => {
  const p = await open(t, "Snap practice");
  const before = await project(p);
  const { divider, baseTop, clearOfBase } = await snapPracticePoints(p);
  const move = () => dragOnCanvas(p, divider, baseTop);
  await move();
  assert.match(await p.innerText("#snapNote"), /Above.*Base.*centred/);
  await p.keyboard.press("Escape");
  await p.mouse.up();
  assert.deepEqual(await project(p), before);
  await move();
  await p.mouse.up();
  const snapped = await project(p);
  assert.deepEqual(snapped.links, [[2, 1, 2]]);
  assert.deepEqual(snapped.b[1].p, [-150, 160, 0]);
  assert.equal(await p.textContent("#warning"), "");
  await action(p, "undo");
  assert.deepEqual(await project(p), before);
  await action(p, "snap");
  await move();
  assert.doesNotMatch(await p.innerText("#snapNote"), /Release to attach/);
  await p.mouse.up();
  assert.deepEqual((await project(p)).links, []);
  await dragOnCanvas(p, divider, clearOfBase);
  await p.mouse.up();
  const free = await project(p);
  assert.deepEqual(free.links, []);
  assert.notDeepEqual(free.b[1].p, before.b[1].p);
});

test("A02 the second shelf contact preserves offsets, group movement and detachment", async (t) => {
  const p = await open(t, "Audio cabinet");
  await action(p, "choose:4");
  await action(p, "tab:Position");
  await action(p, "free");
  await enter(p, "#xyz1", 350);
  await action(p, "tab:Attach");
  await p.selectOption("#target", "2");
  await p.selectOption("#dir", "1");
  await enter(p, "#off1", 140);
  await enter(p, "#off2", -5);
  await action(p, "confirm");
  const one = await project(p);
  assert.deepEqual(one.b[3].p, [0, 540, -5]);
  await action(p, "tab:Attach");
  await p.selectOption("#target", "3");
  await p.selectOption("#dir", "-1");
  assert.match(await p.innerText("#check"), /current contact/);
  await action(p, "confirm");
  const both = await project(p);
  assert.deepEqual(both.b, one.b);
  assert.deepEqual(both.links.slice(-2), [
    [4, 2, 1],
    [4, 3, -1],
  ]);
  await p.reload();
  assert.deepEqual(await project(p), both);
  await action(p, "choose:4");
  await action(p, "tab:Position");
  await enter(p, "#xyz0", 20);
  const moved = await project(p);
  assert.deepEqual(moved.links, both.links);
  assert.equal(await p.textContent("#warning"), "");
  for (const [i, b] of both.b.entries())
    assert.deepEqual(moved.b[i].p, [b.p[0] + 20, ...b.p.slice(1)]);
  await action(p, "free");
  await action(p, "fit");
  await p.keyboard.down("Shift");
  await dragOnCanvas(p, [0.456, 0.407], [0.456, 0.37]);
  await p.mouse.up();
  await p.keyboard.up("Shift");
  const loose = await project(p);
  assert.equal(loose.links.length, 4);
  assert.ok(loose.b[3].p[1] > 540);
  for (const i of [0, 1, 2, 4]) assert.deepEqual(loose.b[i], moved.b[i]);
});

test("A03 batch change previews dependent positions and preserves unedited dimensions", async (t) => {
  const p = await open(t, "Audio cabinet");
  const initial = await project(p);
  await action(p, "check:2");
  await action(p, "check:3");
  await enter(p, "#batch0", 782);
  const preview = await p.innerText("#dialog");
  assert.match(preview, /Receiver shelf.*560/);
  assert.match(preview, /Top panel.*810\.5/);
  assert.deepEqual(await project(p), initial);
  await p.click("#acceptFit");
  const fitted = await project(p);
  assert.deepEqual(fitted.b[0], initial.b[0]);
  for (const side of fitted.b.slice(1, 3))
    assert.deepEqual(side.d, [782, 450, 19]);
  assert.equal(fitted.b[4].p[1], 810.5);
  assert.deepEqual(fitted.links, initial.links);
  assert.equal(await p.textContent("#warning"), "");
  await action(p, "undo");
  assert.deepEqual(await project(p), initial);
});

test("A04 widening a connected base previews all changes and commits as one undoable edit", async (t) => {
  const p = await open(t, "Audio cabinet");
  await action(p, "choose:1");
  const initial = await project(p);
  await enter(p, "#d0", 620);
  const preview = await p.innerText("#dialog");
  assert.match(preview, /Receiver shelf.*582/);
  assert.match(preview, /Top panel.*620/);
  await p.getByRole("button", { name: "Cancel" }).click();
  assert.deepEqual(await project(p), initial);
  await enter(p, "#d0", 620);
  await p.click("#acceptFit");
  const wide = await project(p);
  assert.deepEqual(
    wide.b.map((b) => b.d[0]),
    [620, 762, 762, 582, 620],
  );
  assert.deepEqual(wide.links, initial.links);
  assert.equal(await p.textContent("#warning"), "");
  await action(p, "undo");
  assert.deepEqual(await project(p), initial);
  await action(p, "redo");
  assert.deepEqual(await project(p), wide);
  assert.equal(await p.textContent("#warning"), "");
  await enter(p, "#d0", 30);
  assert.deepEqual(await project(p), wide);
  assert.ok(await p.textContent("#toast"));
});

test("A05 only flat rod ends attach, and gaps and overlaps require draft acknowledgement", async (t) => {
  const p = await open(t);
  const table = await project(p);
  await p.fill(".studio-search", "Back left");
  await action(p, "choose:2");
  await action(p, "tab:Position");
  await action(p, "free");
  await action(p, "tab:Attach");
  assert.deepEqual(await p.locator("#dir option").allTextContents(), [
    "Above",
    "Below",
  ]);
  await p.selectOption("#dir", "-2");
  await enter(p, "#off0", -300);
  await enter(p, "#off2", -158);
  await action(p, "confirm");
  assert.deepEqual((await project(p)).b, table.b);
  assert.deepEqual((await project(p)).links.at(-1), [2, 1, -2]);
  for (const [delta, issue] of [
    [-5, /B02.*B01.*lost contact/],
    [5, /B02 overlaps B01/],
  ]) {
    const damaged = structuredClone(table);
    damaged.b[1].p[1] += delta;
    await p.setInputFiles("#upload", {
      name: "contact.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(damaged)),
    });
    await p.waitForFunction(
      (re) =>
        new RegExp(re).test(document.querySelector("#warning")?.textContent),
      issue.source,
    );
    const before = await p.evaluate(() => window.printCount);
    await action(p, "cut");
    await p.click('[data-studio="print"]');
    assert.match(await p.innerText("#dialog"), issue);
    assert.equal(await p.evaluate(() => window.printCount), before);
    await p.keyboard.press("Escape");
    assert.equal(await p.evaluate(() => window.printCount), before);
    await p.click('[data-studio="print"]');
    await p.click("#confirmDraft");
    await p.waitForFunction((n) => window.printCount === n + 1, before);
    assert.match(await p.textContent("#guide .draft-warning"), /draft/i);
    assert.match(await p.textContent("#guide"), issue);
    await action(p, "mode:Design");
  }
  const before = await p.evaluate(() => window.printCount);
  await command(p, "Print assembly guide");
  assert.equal(await p.evaluate(() => window.printCount), before);
  await p.click("#confirmDraft");
  await p.waitForFunction((n) => window.printCount === n + 1, before);
  assert.match(
    await p.textContent("#guide .draft-warning"),
    /B02 overlaps B01/,
  );
  assert.equal(await p.locator("#guide .sheet .draft-label").count(), 2);
});

// Decode the generated illustrations. Distinct URLs alone cannot rule out
// an empty canvas or a stage with no highlighted part.
async function checkGuide(p, expected) {
  const before = await p.evaluate(() => window.printCount);
  await command(p, "Print assembly guide");
  await p.waitForFunction((n) => window.printCount === n + 1, before);
  const pictures = await p
    .locator("#guide .sheet section img")
    .evaluateAll(async (images) => {
      const canvas = document.createElement("canvas");
      canvas.width = 160;
      canvas.height = 160;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      const highlights = [];
      for (const image of images) {
        await image.decode();
        context.clearRect(0, 0, 160, 160);
        context.drawImage(image, 0, 0, 160, 160);
        const pixels = context.getImageData(0, 0, 160, 160).data;
        let blue = 0;
        for (let i = 0; i < pixels.length; i += 4) {
          if (pixels[i + 3] > 127 && pixels[i + 2] > pixels[i] + 30) blue++;
        }
        highlights.push(blue);
      }
      return { count: new Set(images.map((img) => img.src)).size, highlights };
    });
  assert.equal(pictures.count, expected.b.length);
  assert.ok(
    pictures.highlights.every((count) => count > 10),
    JSON.stringify(pictures),
  );
  const stages = p.locator("#guide .sheet section");
  assert.deepEqual(
    await stages.locator("h3").allTextContents(),
    expected.b.map((b) => "B0" + b.id + " · " + b.name),
  );
  assert.deepEqual(await project(p), expected);
  return stages;
}

test("P01/W03 a blank-start bench produces three illustrated stages and an independent copy", async (t) => {
  const p = await open(t, "Audio cabinet");
  const cabinet = await project(p);
  await blank(p, "Simple bench");
  await p.click(".studio-inspector summary");
  await enter(p, "#name", "Seat");
  for (const [i, value] of [1000, 390, 36].entries())
    await enter(p, "#d" + i, value);
  await action(p, "sel:2");
  await action(p, "sel:3");
  await enter(p, "#exact", 105);
  await action(p, "tab:Position");
  await enter(p, "#xyz1", 432);
  await action(p, "add");
  await enter(p, "#name", "Left leg");
  for (const [i, value] of [414, 320, 36].entries())
    await enter(p, "#d" + i, value);
  await action(p, "tab:Position");
  await action(p, "rot:2");
  for (const x of [-390, 390]) {
    if (x === 390) {
      await action(p, "dup");
      await enter(p, "#name", "Right leg");
    }
    await action(p, "tab:Attach");
    await p.selectOption("#dir", "-2");
    await enter(p, "#off0", x);
    await action(p, "confirm");
  }
  const bench = await project(p);
  assert.deepEqual(bench.b[0].r, [0, 0, 105, 105]);
  assert.deepEqual(
    bench.b.map((b) => b.p),
    [
      [0, 432, 0],
      [-390, 207, 0],
      [390, 207, 0],
    ],
  );
  assert.deepEqual(bench.links, [
    [2, 1, -2],
    [3, 1, -2],
  ]);
  await checkGuide(p, bench);
  await command(p, "Duplicate project");
  await enter(p, "#title", "Bench copy");
  await command(p, "Rename project");
  await enter(p, "#title", "Single leg");
  await action(p, "del");
  assert.equal((await project(p)).b.length, 2);
  await p.reload();
  for (const saved of [cabinet, bench]) {
    await p.selectOption("#projects", { label: saved.name });
    assert.deepEqual(await project(p), saved);
  }
  await p.selectOption("#projects", { label: "Single leg" });
  assert.equal((await project(p)).b.length, 2);
});

test("W01–03 cabinet assembly, Workshop and illustrated guide keep the same reordered steps", async (t) => {
  const p = await open(t, "Audio cabinet");
  const first = await project(p);
  await action(p, "mode:Exploded");
  await p.press("#spread", "ArrowRight");
  assert.equal(await p.textContent("#amount"), "46%");
  await action(p, "mode:Steps");
  assert.equal(await p.textContent("#right h2"), first.b[0].name);
  for (const [step, index] of [1, 2, 3, 4, 3, 2, 1, 0].entries()) {
    await action(p, step < 4 ? "next" : "prev");
    assert.equal(await p.textContent("#right h2"), first.b[index].name);
    assert.equal(await p.locator("#tray .complete").count(), index);
  }
  await action(p, "mode:Design");
  assert.deepEqual(await project(p), first);
  await action(p, "mode:Steps");
  await action(p, "next");
  await action(p, "later");
  const ordered = await project(p);
  assert.deepEqual(
    ordered.b.map((b) => b.id),
    [1, 3, 2, 4, 5],
  );
  await p.reload();
  assert.deepEqual(await project(p), ordered);
  await p.keyboard.press("w");
  await p.click('[data-studio="workshop-assembly"]');
  for (const id of [1, 3, 2, 4]) {
    if (id !== 1) await p.click('[data-studio="next"]');
    assert.match(await p.innerText(".workshop-part"), new RegExp("B0" + id));
  }
  const shelf = await p.innerText("#studioPane");
  assert.match(shelf, /B02/);
  assert.match(shelf, /B03/);
  assert.doesNotMatch(shelf, /B05/);
  await p.click('[data-studio="design"]');
  const stages = await checkGuide(p, ordered);
  const page = await stages.nth(3).textContent();
  assert.match(page, /B02/);
  assert.match(page, /B03/);
  assert.doesNotMatch(page, /B05/);
});

test("Pan moves the camera over a piece and Escape restores editing", async (t) => {
  const p = await open(t);
  const before = await project(p);
  assert.equal(await p.isVisible("#studioDimensions"), false);
  assert.equal(await p.isVisible("#exact"), false);
  assert.equal(await p.isVisible(".linkList"), false);
  await action(p, "collapse");
  assert.equal(await p.isVisible(".linkList"), true);
  await action(p, "measure");
  const handle = p.locator(".studio-handle").first();
  const start = await handle.boundingBox();
  const pan = p.locator("[data-studio=pan]");
  await pan.click();
  assert.equal(await pan.getAttribute("aria-pressed"), "true");
  assert.equal(await handle.isVisible(), false);
  await dragOnCanvas(p, [0.5, 0.35], [0.6, 0.35]);
  await p.mouse.up();
  await p.keyboard.press("Escape");
  assert.equal(await pan.getAttribute("aria-pressed"), "false");
  const end = await handle.boundingBox();
  const canvas = await p.locator("#view canvas").boundingBox();
  assert.ok(Math.abs(end.x - start.x - canvas.width * 0.1) < 2);
  assert.ok(Math.abs(end.y - start.y) < 2);
  assert.deepEqual(await project(p), before);
});

test("Pinch takes over a piece drag without committing a move", async (t) => {
  const p = await open(t);
  const before = await project(p);
  const cdp = await p.context().newCDPSession(p);
  const { x, y, width, height } = await p.locator("#view canvas").boundingBox();
  const touch = (type, ...positions) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: positions.map((fraction, id) => ({
        id,
        x: x + fraction * width,
        y: y + 0.35 * height,
      })),
    });
  await touch("touchStart", 0.5);
  await touch("touchMove", 0.45);
  await touch("touchStart", 0.45, 0.65);
  await touch("touchMove", 0.4, 0.7);
  await touch("touchEnd");
  await p.waitForFunction(
    () => parseInt(document.querySelector("#zoom").textContent) > 130,
  );
  assert.deepEqual(await project(p), before);
});

test("Dragging a multi-selection keeps the spacing of unlinked pieces", async (t) => {
  const p = await open(t, "Snap practice");
  await action(p, "check:1");
  await action(p, "check:2");
  const before = await project(p);
  const { divider, clearOfBase } = await snapPracticePoints(p);
  await dragOnCanvas(p, divider, clearOfBase);
  await p.mouse.up();
  const after = await project(p);
  const offsets = after.b.map((part, index) =>
    part.p.map((v, axis) => v - before.b[index].p[axis]),
  );
  assert.ok(offsets[0].some((v) => Math.abs(v) > 1));
  assert.ok(
    offsets[0].every((v, axis) => Math.abs(v - offsets[1][axis]) < 0.001),
  );
  await action(p, "undo");
  assert.deepEqual(await project(p), before);
});

test("Wheel zoom keeps the model anchored to the pointer", async (t) => {
  const p = await open(t);
  await action(p, "measure");
  const handle = p.locator(".studio-handle").first();
  const start = await handle.boundingBox();
  // Offset from the handle so the canvas receives the wheel event.
  const x = Math.round(start.x - 22);
  const y = Math.round(start.y - 22);
  await p.mouse.move(x, y);
  await p.mouse.wheel(0, -300);
  await p.waitForFunction(
    () => document.querySelector("#zoom").textContent === "135%",
  );
  const end = await handle.boundingBox();
  for (const [key, anchor] of [
    ["x", x],
    ["y", y],
  ]) {
    const distance = start[key] + start.width / 2 - anchor;
    const expected = anchor + distance * Math.exp(0.3);
    assert.ok(Math.abs(end[key] + end.width / 2 - expected) < 2);
  }
});
