import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";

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

async function open(t, width = 1440) {
  const p = await browser.newPage({ viewport: { width, height: 900 } });
  p.setDefaultTimeout(6000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  t.after(async () => {
    await p.close();
    assert.deepEqual(errors, []);
  });
  await p.route("http://localhost/", (r) =>
    r.fulfill({ path: "dist/Woodworks-Studio.html", contentType: "text/html" }),
  );
  await p.goto("http://localhost/");
  await p.waitForSelector("#state", { state: "attached" });
  return p;
}
const upload = (p, data) =>
  p.setInputFiles("#upload", {
    name: "test.json",
    mimeType: "application/json",
    buffer: Buffer.from(typeof data === "string" ? data : JSON.stringify(data)),
  });
const workspace = (p) =>
  p.evaluate(() => JSON.parse(localStorage.getItem("woodworks.study.v3")));
async function download(p) {
  const pending = p.waitForEvent("download");
  await p.click(".fileSave");
  return JSON.parse(await readFile(await (await pending).path(), "utf8"));
}
const disc = {
  name: "Disc",
  next: 2,
  b: [
    {
      id: 1,
      name: "Seat",
      d: [301, 301, 19],
      r: [0, 0, 0, 0],
      p: [0, 9.5, 0],
      o: [1, 2, 3],
      material: "Oak",
    },
  ],
  links: [],
};

test("P03/G04 fractional corners survive export, reload, import and print", async (t) => {
  const p = await open(t);
  await upload(p, disc);
  await p.waitForSelector("#projects option:nth-child(5)", {
    state: "attached",
  });
  await p.click(".studio-inspector summary");
  const exact = p.locator("#exact");
  await exact.fill("150.5");
  await exact.press("Tab");
  const saved = await download(p);
  assert.deepEqual(saved.b[0].r, Array(4).fill(150.5));
  await exact.fill("151");
  await exact.press("Tab");
  assert.equal(await exact.inputValue(), "150.5");
  await p.reload();
  assert.equal(await exact.inputValue(), "150.5");
  await upload(p, saved);
  await p.waitForSelector("#projects option:nth-child(6)", {
    state: "attached",
  });
  assert.equal(await exact.inputValue(), "150.5");
  await p.evaluate(() => (window.print = () => {}));
  await p.click(".cut");
  await p.click("[data-studio=print]");
  const row = await p.locator("#guide table tr").nth(1).innerText();
  assert.match(row, /Oak/);
  assert.match(row, /150\.5/);
});
test("P04 failed imports preserve the entire workspace", async (t) => {
  const p = await open(t);
  const initial = await workspace(p);
  for (const [data, message] of [
    ["{", /JSON/],
    [
      { ...disc, b: [...disc.b, ...disc.b] },
      /duplicate|already|repeated|same/i,
    ],
    [{ ...disc, links: [[1, 2, 1]] }, /missing/],
    [" ".repeat(2000001), /limit/],
  ]) {
    await p.evaluate(() => (document.querySelector("#toast").textContent = ""));
    await upload(p, data);
    await p.waitForFunction(() => document.querySelector("#toast").textContent);
    assert.match(await p.textContent("#toast"), message);
    assert.deepEqual(await workspace(p), initial);
  }
});
test("P02 mobile storage failure leaves edits downloadable", async (t) => {
  const p = await open(t, 390);
  assert.ok(
    await p.locator("#head").evaluate((el) => el.clientHeight < 65),
    "Header fits one row",
  );
  await p.evaluate(
    () =>
      (Storage.prototype.setItem = () => {
        throw new DOMException("Full", "QuotaExceededError");
      }),
  );
  await upload(p, disc);
  await p.waitForSelector("#state[data-unsaved=true]");
  assert.match((await download(p)).name, /Disc/);
});
test("W04 mobile workshop identifies pieces and saves progress", async (t) => {
  const p = await open(t, 390);
  assert.ok(
    await p.locator("#head").evaluate((el) => el.clientHeight < 65),
    "Header fits one row",
  );
  await p.click("[data-studio=workshop]");
  await p.check('[data-cut-check="1"]');
  await p.reload();
  await p.click("[data-studio=workshop]");
  assert.ok(await p.isChecked('[data-cut-check="1"]'));
  await p.click("[data-studio=workshop-assembly]");
  assert.match(await p.innerText(".workshop-part"), /B01/);
  await p.click("[data-studio=next]");
  assert.match(await p.innerText(".workshop-part"), /B02/);
  await p.click("[data-studio=design]");
  await p.click(".cut");
  assert.ok(
    await p
      .locator(".studio-scroll")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  );
});

test("W05 copying a cut piece or reverting its radius does not complete a new cut", async (t) => {
  const p = await open(t);
  await upload(p, disc);
  await p.waitForSelector("#projects option:nth-child(5)", {
    state: "attached",
  });
  await p.click("[data-studio=workshop]");
  await p.check('[data-cut-check="1"]');
  await p.click("[data-studio=design]");
  await p.click("[data-a=dup]");
  const copy = await download(p);
  assert.ok(copy.b[0].cutFor);
  assert.equal(copy.b[1].cutFor, undefined);
  await p.click('[data-a="choose:1"]');
  await p.click(".studio-inspector summary");
  for (const radius of ["12", "0"]) {
    await p.fill("#exact", radius);
    await p.press("#exact", "Tab");
  }
  await p.reload();
  await p.click("[data-studio=workshop]");
  assert.equal(await p.isChecked('[data-cut-check="1"]'), false);
});

test("E01–05 cabinet alcove edits, fit and portable project history", async (t) => {
  const p = await open(t);
  await p.selectOption("#projects", { label: "Audio cabinet" });
  const before = await download(p);
  const room = () => p.click('[data-a="room"]');
  const set = async (name, value) => {
    const el = p.locator('#roomEditor [name="' + name + '"]');
    await el.fill(String(value));
    await el.press("Enter");
  };
  await room();
  await p.click("#alcove");
  assert.match(await p.innerText("#joinInfo"), /135° interior.*3248.528/);
  assert.match(await p.innerText("#clearances"), /W1 · Gap 25 mm/);
  await set("turn", 30);
  assert.match(await p.innerText("#joinInfo"), /150°/);
  await p.click("#wallUndo");
  await p.click("#wallRedo");
  assert.match(await p.innerText("#joinInfo"), /150°/);
  await p.click("#roomCancel");
  assert.deepEqual(await download(p), before);
  await room();
  await p.click("#alcove");
  for (const [gap, status] of [
    [25, "Gap 25 mm"],
    [0, "Touch"],
    [-5, "Overlap 5 mm"],
  ]) {
    await set("gap", gap);
    await p.click("#alignWall");
    assert.ok((await p.innerText("#clearances")).includes("W2 · " + status));
  }
  await p.click("#volume");
  await p.uncheck("#wallsVisible");
  await p.click("#roomApply");
  const saved = await download(p);
  assert.deepEqual(saved.b, before.b);
  assert.deepEqual(saved.links, before.links);
  assert.equal(saved.room.visible, false);
  assert.equal(saved.room.angle, 45);
  await p.click("[data-a=undo]");
  assert.deepEqual(await download(p), before);
  await p.click("[data-a=redo]");
  await p.reload();
  assert.deepEqual(await download(p), saved);
  await upload(p, saved);
  await p.waitForSelector("#projects option:nth-child(5)", {
    state: "attached",
  });
  assert.deepEqual((await download(p)).room, saved.room);
  const snapshot = await workspace(p);
  saved.room.walls[0].length = -1;
  await upload(p, saved);
  await p.waitForFunction(() =>
    document.querySelector("#toast").textContent.includes("Invalid room"),
  );
  assert.deepEqual(await workspace(p), snapshot);
});

test("E01–03 narrow-screen drawing and invalid turn recovery", async (t) => {
  const p = await open(t, 390);
  await p.click('[data-a="room"]');
  await p.click("#drawWall");
  const canvas = p.locator("#roomPreview canvas");
  const box = await canvas.boundingBox();
  await canvas.click({ position: { x: box.width * 0.8, y: box.height / 2 } });
  await p.click("#drawWall");
  await p.click("#addWall");
  assert.equal(await p.locator("#wallIndex option").count(), 2);
  await p.fill("#roomEditor [name=turn]", "180");
  await p.press("#roomEditor [name=turn]", "Enter");
  assert.match(await p.innerText("#roomError"), /180/);
  assert.equal(await p.inputValue("#roomEditor [name=turn]"), "90");
  assert.ok(
    await p
      .locator("#roomEditor")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  );
  await p.keyboard.press("Escape");
  await p.waitForSelector("#roomEditor", { state: "detached" });
  assert.equal((await download(p)).room, undefined);
});

test("E03 a closed room stays joined until its last wall is removed", async (t) => {
  const p = await open(t);
  await p.click('[data-a="room"]');
  for (let i = 0; i < 4; i++) await p.click("#addWall");
  assert.ok(await p.isDisabled("#drawWall"));
  const length = p.locator("#roomEditor [name=length]");
  await length.fill("2100");
  await length.press("Enter");
  assert.match(await p.innerText("#roomError"), /closed corner/);
  assert.equal(await length.inputValue(), "2400");
  await p.click("#removeWall");
  assert.ok(await p.isEnabled("#drawWall"));
  await p.click("#addWall");
  assert.match(await p.innerText("#joinInfo"), /Closed path/);
});

test("J01–06 rotate, revise and transfer a two-method assembly without losing drill warnings", async (t) => {
  const p = await open(t);
  p.setDefaultTimeout(15000);
  await p.keyboard.press("/");
  await p.fill("#search", "New joinery example");
  await p.press("#search", "Enter");
  const saved = await download(p);
  assert.equal(saved.name, "Joinery study");
  assert.ok(saved.joints.every((j) => j.ruleSource && j.ruleVersion));
  const geometry = () =>
    p.evaluate(() => {
      const w = JSON.parse(localStorage.getItem("woodworks.study.v3"));
      return Joints.evaluate(w.projects[w.at]).map((r) => [
        r.geometry,
        r.status,
        r.holes.map((h) => h.id),
      ]);
    });
  const checks = await geometry();
  assert.deepEqual(checks, [
    ["Fits", "Review", ["J01-H01"]],
    ["Fits", "Review", ["J02-H01", "J02-H02", "J02-H03"]],
  ]);
  await p.click('[data-a="tab:Position"]');
  await p.click('[data-a="rotateGroup:1"]');
  assert.deepEqual(await geometry(), checks);
  await p.click("[data-a=undo]");
  assert.deepEqual(await download(p), saved);
  await p.click('[data-a="joinery:1"]');
  assert.equal(await p.inputValue("#jointIndex"), "1");
  assert.equal(await p.inputValue("#jointEditor [name=method]"), "pocket");
  await p.click("#jointPattern");
  await p.click("#flipJoint");
  await p.click("#jointApply");
  const failed = await download(p);
  assert.equal((await geometry())[0][0], "Does not fit");
  await p.reload();
  await upload(p, failed);
  await p.waitForSelector("#projects option:nth-child(6)", {
    state: "attached",
  });
  assert.deepEqual((await download(p)).joints, failed.joints);
  await p.click(".cut");
  assert.match(
    await p.innerText("#studioPane .joint-report"),
    /Reduced step Ø3.175 mm/,
  );
  await p.evaluate(() => {
    window.print = () => {
      window.printed = true;
    };
  });
  await p.click('[data-studio="print"]');
  assert.match(await p.innerText("#dialog"), /intersects J02-H02/);
  await p.click("#confirmDraft");
  assert.ok(await p.evaluate(() => window.printed));
  assert.match(await p.textContent("#guide .joint-report"), /J02-H02/);
  await p.click('[data-studio="workshop"]');
  await p.click('[data-studio="workshop-assembly"]');
  await p.click('[data-studio="next"]');
  assert.match(await p.innerText("#studioPane"), /J01-H01/);
  await p.click('[data-studio="next"]');
  assert.match(await p.innerText("#studioPane"), /J02-H02/);
  assert.equal(await p.textContent("#guide"), "");
  const old = await workspace(p);
  failed.joints[0].receiver = 999;
  await upload(p, failed);
  await p.waitForFunction(() =>
    document.querySelector("#toast").textContent.includes("existing piece"),
  );
  assert.deepEqual(await workspace(p), old);
});

test("C01–05 material groups, rod stock, kerf limits and legacy CSV", async (t) => {
  const p = await open(t);
  const table = await download(p);
  table.b.forEach((piece) => (piece.material = "Oak"));
  table.b[1].name = 'Rear, "left"';
  table.b[1].d[0] = 440.00000001;
  await upload(p, table);
  await p.waitForSelector("#projects option:nth-child(5)", {
    state: "attached",
  });
  await p.click(".cut");
  assert.equal(await p.locator(".studio-scroll tbody tr").count(), 2);
  await p.click('[data-studio="cut:2"]');
  for (const [kerf, total] of [
    [3, 1769],
    [0, 1760],
    [25, 1835],
    [-1, 1835],
    [26, 1835],
  ]) {
    await p.fill("#studioKerf", String(kerf));
    await p.press("#studioKerf", "Tab");
    assert.equal(await p.innerText(".studio-stock strong"), total + " mm");
  }
  const file = p.waitForEvent("download");
  await p.click('[data-a="csv"]');
  const rows = (await readFile(await (await file).path(), "utf8"))
    .trim()
    .split(/\r?\n/);
  assert.equal(rows.length, 6);
  assert.equal(rows[0].split(",").length, 11);
  assert.match(rows[2], /B02,"Rear, ""left"""/);
  await p.click('[data-a="mode:Design"]');
  await p.click('[data-a="choose:2"]');
  await p.selectOption("#studioMaterial", "Maple");
  await p.click(".cut");
  assert.deepEqual(
    await p
      .locator(".studio-scroll tbody tr td:first-of-type")
      .allTextContents(),
    ["1", "1", "3"],
  );
});

test("Shop list combines precuts, responds to kerf and prints part assignments", async (t) => {
  const p = await open(t, 390);
  const b = [1200, 1235].map((length, i) => ({
    ...disc.b[0],
    id: i + 1,
    d: [length, 88.9, 38.1],
    p: [0, 19.05, i * 200],
    name: "Rail " + (i + 1),
    material: "Pine",
  }));
  await upload(p, { name: "Rails", next: 3, b, links: [] });
  await p.waitForSelector("#projects option:nth-child(5)", {
    state: "attached",
  });
  await p.click(".cut");
  const plan = p.locator("#studioPane .shop-plan");
  assert.match(await plan.innerText(), /1 × 2×4 × 8 ft/);
  await plan.locator(".shop-line summary").click();
  assert.match(await plan.innerText(), /0.4 mm spare/);
  assert.match(await plan.innerText(), /B02 Rail 2/);
  await p.fill("#studioKerf", "4");
  await p.press("#studioKerf", "Tab");
  assert.match(await plan.innerText(), /1 × 2×4 × 10 ft/);
  await p.selectOption("#shopLength", "8");
  assert.match(await plan.innerText(), /2 × 2×4 × 6 ft/);
  assert.ok(await plan.evaluate((el) => el.scrollWidth <= el.clientWidth));
  await p.evaluate(() => (window.print = () => {}));
  await p.click("[data-studio=print]");
  assert.match(await p.textContent("#guide .shop-plan"), /B02 Rail 2/);
});
