import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "playwright";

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

async function openStudio(t, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.route("http://localhost/", (route) =>
    route.fulfill({
      path: "dist/Woodworks-Studio.html",
      contentType: "text/html",
    }),
  );
  await page.goto("http://localhost/");
  await page.locator("#collectionModelHeading h1").waitFor();
  return page;
}

const workspace = (page) =>
  page.getByRole("navigation", { name: "Workspace", exact: true });

async function box(locator) {
  const bounds = await locator.boundingBox();
  assert.ok(bounds?.width && bounds.height, "Element has visible geometry");
  return bounds;
}

async function fitsViewport(page, view) {
  const { available, actual } = await page.evaluate(() => ({
    available: document.documentElement.clientWidth,
    actual: document.documentElement.scrollWidth,
  }));
  assert.ok(actual <= available, `${view}: ${actual}px exceeds ${available}px`);
}

async function fitsHorizontally(locator, container, label) {
  const element = await box(locator);
  assert.ok(
    element.x >= container.x - 1 &&
      element.x + element.width <= container.x + container.width + 1,
    `${label} stays inside its container`,
  );
}

test("Collection shell and live editor preserve their desktop and mobile layouts", async (t) => {
  const page = await openStudio(t, 1440, 900);
  const heading = page.locator("#collectionModelHeading h1");
  const brand = page.getByRole("button", { name: "Woodworks projects" });
  const nav = workspace(page);
  const stages = ["Projects", "Design", "Planning", "Workshop"];
  assert.deepEqual(await nav.getByRole("button").allTextContents(), stages);
  const design = nav.getByRole("button", { name: "Design", exact: true });
  assert.equal(await design.getAttribute("aria-current"), "page");

  const style = await page.evaluate(() => ({
    page: getComputedStyle(document.body).backgroundColor,
    brand: getComputedStyle(document.querySelector("#brand")).fontFamily,
    inspector: getComputedStyle(document.querySelector("#right"))
      .backgroundColor,
  }));
  assert.equal(style.page, "rgb(244, 240, 231)");
  assert.match(style.brand, /Georgia/i);
  assert.equal(
    await design.evaluate((el) => getComputedStyle(el).borderBottomColor),
    "rgb(166, 59, 32)",
  );
  assert.equal(style.inspector, "rgb(255, 253, 248)");
  assert.match(
    await heading.evaluate((el) => getComputedStyle(el).fontFamily),
    /Georgia/i,
  );
  assert.ok(
    await heading.evaluate(
      (el) => parseFloat(getComputedStyle(el).fontSize) >= 44,
    ),
  );

  const stage = page.locator("#stage");
  const inspector = page.locator("#right");
  const tray = page.locator("#left");
  assert.match(
    await stage.evaluate((el) => getComputedStyle(el).backgroundImage),
    /gradient/,
  );
  await stage.locator("canvas").waitFor();
  const stageBox = await box(stage);
  const inspectorBox = await box(inspector);
  const trayBox = await box(tray);
  const headingBox = await box(heading);
  assert.ok(headingBox.y + headingBox.height <= stageBox.y);
  assert.ok(
    stageBox.width >= 1.5 * inspectorBox.width && stageBox.height >= 400,
  );
  assert.ok(stageBox.x + stageBox.width <= inspectorBox.x);
  assert.ok(Math.abs(stageBox.y - inspectorBox.y) < 3);
  assert.ok(
    trayBox.y >=
      Math.max(
        stageBox.y + stageBox.height,
        inspectorBox.y + inspectorBox.height,
      ),
  );
  assert.ok(trayBox.width >= stageBox.width + inspectorBox.width);

  for (const width of [1440, 1024, 768, 600, 390, 320]) {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    await fitsViewport(page, `Design at ${width}px`);
    const header = await box(page.locator("#head"));
    await fitsHorizontally(brand, header, "Woodworks mark");
    for (const label of stages) {
      await fitsHorizontally(
        nav.getByRole("button", { name: label }),
        header,
        label,
      );
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileStage = await box(stage);
  const mobileHeading = await box(heading);
  const tabs = page.locator("#mobileTabs");
  const mobileTabs = await box(tabs);
  assert.ok(
    mobileHeading.width >= 200 &&
      mobileHeading.y + mobileHeading.height <= mobileStage.y,
  );
  assert.ok(mobileStage.width >= 350 && mobileStage.height >= 330);
  assert.ok(mobileTabs.y >= mobileStage.y + mobileStage.height);
  const add = page
    .locator("#collectionModelHeading")
    .getByRole("button", { name: "Add board" });
  assert.ok((await box(add)).height >= 30);
  await add.click({ trial: true });
  assert.ok(await inspector.isVisible());
  await tabs.getByRole("button", { name: "Pieces" }).click();
  assert.ok(await tray.isVisible());
  assert.ok(!(await inspector.isVisible()));
  await tabs.getByRole("button", { name: "Properties" }).click();
  assert.ok(await inspector.isVisible());
  await fitsViewport(page, "Mobile properties");
});

test("Collection Projects configures, reviews and creates a buildable editor project", async (t) => {
  const page = await openStudio(t, 1440, 900);
  const nav = workspace(page);
  const projects = nav.getByRole("button", { name: "Projects", exact: true });
  const customize = page.getByRole("button", { name: "Customize Koto" });
  const activeProject = page.locator("#projects option:checked");
  const initialProject = await activeProject.textContent();
  const initialCount = await page.locator("#projects option").count();
  await projects.click();
  assert.equal(await projects.getAttribute("aria-current"), "page");
  await page.getByRole("heading", { name: "Projects", exact: true }).waitFor();
  const feature = page.locator(".collection-project-feature");
  const art = feature.locator(".collection-feature-art");
  const details = feature.locator(".collection-feature-info");
  await art.locator("svg").waitFor();
  assert.ok((await box(art)).width > (await box(details)).width);
  assert.ok(
    (await box(art)).x + (await box(art)).width <= (await box(details)).x + 1,
  );
  assert.equal(
    await page.getByRole("button", { name: "Open in editor" }).count(),
    initialCount,
  );

  await page.getByRole("button", { name: "Open in editor" }).first().click();
  await page
    .getByRole("heading", { name: initialProject, exact: true })
    .waitFor();
  await projects.click();

  const builder = page.locator("#collectionBuilder");
  const slider = builder.getByRole("slider", { name: /overall width/i });
  const review = builder.getByRole("button", { name: "Review design" });
  const create = builder.getByRole("button", { name: "Create project" });
  async function assertMaterialSwatches() {
    const swatches = builder.getByRole("group", { name: "Wood species" });
    assert.equal(await swatches.getByRole("button").count(), 3);
    for (const material of ["Oak", "Walnut", "Maple"]) {
      const sample = swatches
        .getByRole("button", { name: material, exact: true })
        .locator("i");
      await sample.waitFor();
      const bounds = await box(sample);
      assert.ok(bounds.width >= 35, `${material} swatch has usable width`);
      assert.match(
        await sample.evaluate((el) => getComputedStyle(el).backgroundImage),
        /repeating-linear-gradient/,
      );
    }
  }
  await customize.click();
  await builder.waitFor();
  await assertMaterialSwatches();
  await review.click();
  await create.waitFor();
  await builder.getByRole("button", { name: "Cancel", exact: true }).click();
  await builder.waitFor({ state: "hidden" });
  assert.equal(await activeProject.textContent(), initialProject);
  assert.equal(await page.locator("#projects option").count(), initialCount);
  assert.equal(await projects.getAttribute("aria-current"), "page");

  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(
    (await box(details)).y >= (await box(art)).y + (await box(art)).height - 1,
  );
  await fitsViewport(page, "Mobile Projects");
  await customize.click();
  await assertMaterialSwatches();
  assert.equal(await slider.inputValue(), "1440");
  await slider.fill("1600");
  const maple = builder.getByRole("button", { name: "Maple", exact: true });
  const flat = builder.getByRole("button", { name: "Flat", exact: true });
  await maple.click();
  await flat.click();
  await review.click();
  await builder.getByRole("button", { name: "Edit design" }).click();
  assert.equal(await slider.inputValue(), "1600");
  assert.equal(await maple.getAttribute("aria-pressed"), "true");
  assert.equal(await flat.getAttribute("aria-pressed"), "true");
  await review.click();
  await create.waitFor();
  assert.match(await builder.innerText(), /1[,.\s]?600/);
  assert.match(await builder.innerText(), /Maple/i);
  assert.match(await builder.innerText(), /Flat/i);
  await fitsViewport(page, "Mobile Koto review");
  await fitsHorizontally(builder, { x: 0, width: 390 }, "Koto dialog");

  await create.click();
  await builder.waitFor({ state: "hidden" });
  await page
    .getByRole("heading", { name: "Koto console", exact: true })
    .waitFor();
  assert.equal(
    await page.locator("#projects option").count(),
    initialCount + 1,
  );
  assert.equal(await activeProject.textContent(), "Koto console");
  await page.locator("#stage canvas").waitFor();

  await nav.getByRole("button", { name: "Planning" }).click();
  await page.getByRole("heading", { name: "Cut list", exact: true }).waitFor();
  const rows = page
    .getByRole("table", { name: "Grouped cuts" })
    .locator("tbody tr");
  const quantities = await rows.locator("td:nth-child(2)").allTextContents();
  assert.equal(
    quantities.reduce((total, quantity) => total + Number(quantity), 0),
    13,
  );
  const dimensions = await rows.locator("td:nth-child(3)").allTextContents();
  assert.ok(dimensions.some((value) => /1[,.\s]?600/.test(value)));
  const materials = await rows.locator("td:nth-child(4)").allTextContents();
  assert.deepEqual([...new Set(materials)], ["Maple"]);
  await fitsViewport(page, "Mobile Planning");

  const cutPreview = page.locator("#cutPreview");
  const editorCanvas = page.locator("main #stage canvas");
  await page.getByRole("button", { name: "Locate in 3D" }).click();
  await cutPreview.locator("#stage canvas").waitFor();
  assert.equal(await editorCanvas.count(), 0);
  await fitsHorizontally(cutPreview, { x: 0, width: 390 }, "Cut preview");
  await cutPreview.getByRole("button", { name: "Back to cuts" }).click();
  await cutPreview.waitFor({ state: "hidden" });
  await editorCanvas.waitFor({ state: "attached" });
  await page.getByRole("table", { name: "Grouped cuts" }).waitFor();

  await nav.getByRole("button", { name: "Workshop" }).click();
  await page.getByRole("heading", { name: "Cutting bench" }).waitFor();
  const checklist = page.locator(".workshop-checklist").getByRole("checkbox");
  assert.equal(await checklist.count(), 13);
  const first = checklist.first();
  await first.check();
  assert.ok(await first.isChecked());
  await fitsViewport(page, "Mobile Workshop");
  await page.reload();
  await workspace(page).getByRole("button", { name: "Workshop" }).click();
  assert.ok(await first.isChecked());
  await nav.getByRole("button", { name: "Design", exact: true }).click();
  await page
    .getByRole("heading", { name: "Koto console", exact: true })
    .waitFor();
  await editorCanvas.waitFor();
});

test("Workshop prints illustrated assembly stages and preserves the current stage", async (t) => {
  const page = await openStudio(t, 1440, 900);
  const nav = workspace(page);
  const assembly = page
    .getByRole("navigation", { name: "Workshop", exact: true })
    .getByRole("button", { name: "Assembly", exact: true });
  const step = page.locator("[data-collection-stage]").nth(1);
  const print = page.getByRole("button", { name: "Illustrated guide" });
  const guideImages = page.locator("#guide .sheet section img");
  await page.evaluate(() => {
    window.printCount = 0;
    window.print = () => window.printCount++;
  });

  async function openSecondStage() {
    await nav.getByRole("button", { name: "Workshop" }).click();
    await assembly.click();
    await step.click();
  }

  async function assertSecondStage() {
    assert.equal(await assembly.getAttribute("aria-pressed"), "true");
    assert.equal(await step.getAttribute("aria-current"), "step");
  }

  await openSecondStage();
  const stageCount = await page.locator("[data-collection-stage]").count();
  assert.ok(stageCount > 1);
  await print.click();
  await page.waitForFunction(() => window.printCount === 1);
  await assertSecondStage();

  await page.emulateMedia({ media: "print" });
  assert.equal(await guideImages.count(), stageCount);
  for (const image of await guideImages.all()) {
    await image.waitFor();
    const highlighted = await image.evaluate(async (img) => {
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 160;
      const context = canvas.getContext("2d");
      context.drawImage(img, 0, 0, 160, 160);
      const pixels = context.getImageData(0, 0, 160, 160).data;
      let count = 0;
      for (let index = 0; index < pixels.length; index += 4) {
        if (pixels[index + 3] > 127 && pixels[index + 2] > pixels[index] + 30)
          count++;
      }
      return count;
    });
    assert.ok(highlighted > 10, "Printed stage shows a highlighted piece");
  }
  await page.emulateMedia({ media: null });

  const draft = await page.evaluate(() => {
    const workspace = JSON.parse(localStorage.getItem("woodworks.study.v3"));
    return workspace.projects[workspace.at];
  });
  draft.b[1].p[1] -= 5;
  await page.setInputFiles("#upload", {
    name: "unresolved-contact.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(draft)),
  });
  await page.waitForFunction(() =>
    /lost contact/i.test(document.querySelector("#warning")?.textContent),
  );
  await openSecondStage();
  await print.click();
  const warning = page
    .getByRole("dialog")
    .filter({ hasText: "Review before printing" });
  await warning.getByRole("button", { name: "Cancel", exact: true }).click();
  await warning.waitFor({ state: "hidden" });
  assert.equal(await page.evaluate(() => window.printCount), 1);
  await assertSecondStage();
});
