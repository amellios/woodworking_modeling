(() => {
  const woods = {
    Oak: ["#d69c62", "#ebba81", "#a56834", "#654021"],
    Walnut: ["#945836", "#b47b54", "#64391f", "#381f12"],
    Maple: ["#e7cda3", "#fae6c2", "#bc996e", "#836647"],
  };
  const defaults = { width: 1440, material: "Walnut", profile: "Fluted" };
  const minWidth = 1200;
  const maxWidth = 1800;
  const widthStep = 20;
  const depth = 400;
  const height = 660;

  function create({
    width = defaults.width,
    material = defaults.material,
    profile = defaults.profile,
  } = {}) {
    const b = [];
    function add(name, d, p, o = [1, 2, 3]) {
      b.push({ id: b.length + 1, name, d, p, o, r: [0, 0, 0, 0], material });
    }

    const side = width / 2 - 12;
    const divider = width / 2 - 474;
    const door = width / 2 - 244;
    const leg = width / 2 - 96;
    const upright = () => [2, -1, 3];
    add("Base", [width, depth, 24], [0, 192, 0]);
    add("Top", [width, depth, 24], [0, 648, 0]);
    add("Left side", [432, depth, 24], [-side, 420, 0], upright());
    add("Right side", [432, depth, 24], [side, 420, 0], upright());
    add("Left divider", [432, 378, 20], [-divider, 420, -11], upright());
    add("Right divider", [432, 378, 20], [divider, 420, -11], upright());
    add("Center shelf", [width - 968, 378, 20], [0, 420, -11]);
    add(
      `Left door · ${profile}`,
      [436, 426, 20],
      [-door, 420, 190],
      [1, 3, -2],
    );
    add(
      `Right door · ${profile}`,
      [436, 426, 20],
      [door, 420, 190],
      [1, 3, -2],
    );
    add("Front left leg", [180, 48, 48], [-leg, 90, 134], upright());
    add("Front right leg", [180, 48, 48], [leg, 90, 134], upright());
    add("Back left leg", [180, 48, 48], [-leg, 90, -134], upright());
    add("Back right leg", [180, 48, 48], [leg, 90, -134], upright());

    const links = [
      ...[3, 4, 5, 6].flatMap((id) => [
        [id, 1, 2],
        [2, id, 2],
      ]),
      [7, 5, 1],
      [7, 6, -1],
      ...[10, 11, 12, 13].map((id) => [1, id, 2]),
    ];
    return { name: "Koto console", next: b.length + 1, b, links };
  }

  let artCount = 0;
  function preview({
    width = defaults.width,
    material = defaults.material,
    profile = defaults.profile,
    front = false,
  } = {}) {
    const uid = `kotoArt${++artCount}-`;
    const [base, light, shade, deep] = woods[material];
    const slope = front ? 0 : 0.125;
    const depthX = front ? 0 : 0.48;
    const depthY = front ? 0 : -0.325;
    const point = (x, y, z) => [x + depthX * z, y + x * slope + depthY * z];
    const polygon = (points) =>
      points.map((p) => point(...p).join(",")).join(" ");
    const box = front
      ? [-170, -165, width + 340, 990]
      : [-170, -362, width + 530, 1200 + width * slope];

    // A seeded grain pattern keeps the wood stable as settings change.
    let seed = 125;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    let grain = "";
    for (let i = 0; i < 100; i++) {
      const x = random() * 2000 - 500;
      const y = random() * 500;
      grain += `<path d="M${x} ${y}q130 ${random() * 15 - 7} 300 0t400 0" fill="none" stroke="${i % 2 ? deep : light}" stroke-width="${1 + random() * 3}" opacity="${random() * 0.22}"/>`;
    }
    const grainFill = `url(#${uid}grain)`;
    const faceFill = `url(#${uid}face)`;
    const topFill = `url(#${uid}top)`;
    const shadow = front
      ? `<ellipse cx="${width / 2}" cy="656" rx="${width * 0.45}" ry="18"`
      : `<polygon points="${polygon([
          [40, 660, 0],
          [width, 660, 0],
          [width, 660, 390],
          [40, 660, 390],
        ])}"`;
    let svg = `<svg role="img" aria-label="Koto console preview" viewBox="${box.join(" ")}">
      <defs>
        <pattern id="${uid}grain" patternUnits="userSpaceOnUse" width="1800" height="500">${grain}</pattern>
        <linearGradient id="${uid}face" x2=".16" y2="1"><stop stop-color="${shade}"/><stop offset=".33" stop-color="${base}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
        <linearGradient id="${uid}top"><stop stop-color="${light}"/><stop offset="1" stop-color="${base}"/></linearGradient>
        <filter id="${uid}blur" x="-60%" y="-100%" height="300%" width="220%"><feGaussianBlur stdDeviation="26"/></filter>
      </defs>
      ${shadow} fill="#160d06" opacity=".38" filter="url(#${uid}blur)"/>`;

    function face(matrix, w, h, color) {
      return `<g transform="matrix(${matrix.join(" ")})">
        <rect width="${w}" height="${h}" fill="${color}" stroke="${deep}" stroke-width="1.4"/>
        <rect width="${w}" height="${h}" fill="${grainFill}" opacity=".83"/>
      </g>`;
    }
    function board(x, y, z, w, h, d, { vertical = false, door = false } = {}) {
      const anchor = point(x, y, z);
      if (!front) {
        svg += face([1, slope, depthX, depthY, ...anchor], w, d, topFill);
        svg += face([0, 1, depthX, depthY, ...point(x + w, y, z)], h, d, shade);
      }
      svg += vertical
        ? face([0, 1, 1, slope, ...anchor], h, w, faceFill)
        : face([1, slope, 0, 1, ...anchor], w, h, faceFill);
      if (door) {
        svg += `<g transform="matrix(1 ${slope} 0 1 ${anchor.join(" ")})">`;
        if (profile === "Fluted") {
          for (let j = 8; j < w - 4; j += 14) {
            svg += `<path d="M${j} 3v${h - 6}" stroke="${deep}" opacity=".85" stroke-width="5"/><path d="M${j + 4} 3v${h - 6}" stroke="${light}" opacity=".65" stroke-width="2"/>`;
          }
        }
        svg += `<rect x="${x < width / 2 ? w - 43 : 27}" y="132" width="14" height="150" rx="6" fill="#352a20" stroke="#c49b62" stroke-width="3"/></g>`;
      }
    }

    for (const z of [310, 42]) {
      for (const x of [72, width - 120])
        board(x, 480, z, 48, 180, 48, { vertical: true });
    }
    // The recess is open at the back. Shade the opening behind the boards.
    svg += `<polygon points="${polygon([
      [464, 24, 399],
      [width - 464, 24, 399],
      [width - 464, 456, 399],
      [464, 456, 399],
    ])}" fill="${deep}" opacity=".18"/>`;
    board(0, 456, 0, width, 24, depth);
    for (const x of [0, width - 24])
      board(x, 24, 0, 24, 432, depth, { vertical: true });
    board(484, 230, 22, width - 968, 20, 378);
    for (const x of [464, width - 484])
      board(x, 24, 22, 20, 432, 378, { vertical: true });
    for (const x of [26, width - 462])
      board(x, 27, 0, 436, 426, 20, { vertical: true, door: true });
    board(0, 0, 0, width, 24, depth);
    return svg + "</svg>";
  }

  function openCollectionBuilder(commit) {
    let dialog = document.getElementById("collectionBuilder");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "collectionBuilder";
      dialog.setAttribute("aria-labelledby", "collectionBuilderTitle");
      document.body.append(dialog);
    }
    if (dialog.open) return;

    const state = { ...defaults, front: false, review: false };
    const select = (name) => dialog.querySelector(`[data-builder="${name}"]`);
    const summary = () => [
      ["Wood", state.material],
      ["Doors", state.profile],
      ["Overall width", `${state.width} mm`],
      ["Center shelf", `${state.width - 968} mm`],
      ["Pieces", "13"],
    ];

    function paintPreview() {
      select("figure").textContent =
        `Fig. 01 / ${state.material} · ${state.profile}`;
      select("size").textContent = `${state.width} × ${depth} × ${height} mm`;
      select("view").textContent = state.front ? "Perspective" : "Front view";
      select("art").innerHTML = preview(state);
    }

    function configure() {
      const swatches = Object.entries(woods)
        .map(
          ([material, [base, light, shade]], index) => `
        <button type="button" data-material="${material}" aria-pressed="${state.material === material}">
          <i aria-hidden="true" style="background: repeating-linear-gradient(${3 + index * 4}deg,${base},${light} 2px,${base} 4px,${shade} 7px,${base} 8px)"></i>${material}
        </button>`,
        )
        .join("");
      const profiles = ["Fluted", "Flat"]
        .map(
          (profile) =>
            `<button type="button" data-profile="${profile}" aria-pressed="${state.profile === profile}">${profile}</button>`,
        )
        .join("");
      return `
        <p>A low media cabinet with adjustable width and a recessed shelf.</p>
        <div class="builder-rule"></div>
        <div class="builder-split"><b id="kotoWoodLabel">Wood species</b><span data-builder="species">${state.material}</span></div>
        <div class="builder-swatches" role="group" aria-labelledby="kotoWoodLabel">${swatches}</div>
        <div class="builder-split"><label for="kotoWidth">Overall width</label><output for="kotoWidth">${state.width} mm</output></div>
        <input id="kotoWidth" type="range" min="${minWidth}" max="${maxWidth}" step="${widthStep}" value="${state.width}" aria-valuetext="${state.width} millimeters">
        <div class="builder-split builder-range"><small>1,200 mm</small><small>1,800 mm</small></div>
        <div class="builder-rule"></div>
        <b id="kotoProfileLabel">Door profile</b>
        <div class="builder-options" role="group" aria-labelledby="kotoProfileLabel">${profiles}</div>
        <button type="button" class="main builder-primary" data-builder="review">Review design <span aria-hidden="true">→</span></button>`;
    }

    function review() {
      return `
        <p>Review your design before you prepare the stock.</p>
        <div class="builder-rule"></div>
        <dl>${summary()
          .map(
            ([label, value]) =>
              `<div class="builder-split"><dt>${label}</dt><dd>${value}</dd></div>`,
          )
          .join("")}</dl>
        <p class="builder-note">The grooves and handles in the illustration are decorative. Cut both door blanks flat.</p>
        <div class="builder-options"><button type="button" data-builder="back">Edit design</button></div>
        <button type="button" class="main builder-primary" data-builder="create">Create project <span aria-hidden="true">→</span></button>`;
    }

    function paintStep() {
      select("step").textContent = state.review
        ? "02 / 02 — Review"
        : "01 / 02 — Customize";
      select("settings").innerHTML = state.review ? review() : configure();
    }

    dialog.innerHTML = `
      <div class="builder-layout">
        <section class="builder-plate" aria-label="Furniture preview">
          <small class="builder-figure" data-builder="figure"></small>
          <div class="builder-art" data-builder="art"></div>
          <div class="builder-split builder-caption">
            <small data-builder="size"></small>
            <button type="button" data-builder="view"></button>
          </div>
        </section>
        <section class="builder-config">
          <div class="builder-split builder-topline">
            <small class="builder-step" data-builder="step"></small>
            <button type="button" data-builder="cancel">Cancel</button>
          </div>
          <h2 id="collectionBuilderTitle" tabindex="-1">Koto console</h2>
          <div data-builder="settings"></div>
        </section>
      </div>`;
    paintPreview();
    paintStep();
    const title = dialog.querySelector("h2");

    dialog.oninput = (event) => {
      if (event.target.id !== "kotoWidth") return;
      state.width = +event.target.value;
      event.target.setAttribute("aria-valuetext", `${state.width} millimeters`);
      dialog.querySelector("output").value = `${state.width} mm`;
      paintPreview();
    };
    dialog.onclick = (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      const { material, profile, builder } = button.dataset;
      if (material || profile) {
        const key = material ? "material" : "profile";
        state[key] = material || profile;
        for (const option of dialog.querySelectorAll(`[data-${key}]`)) {
          option.setAttribute("aria-pressed", String(option === button));
        }
        if (material) select("species").textContent = material;
        paintPreview();
      } else if (builder === "view") {
        state.front = !state.front;
        paintPreview();
      } else if (builder === "review" || builder === "back") {
        state.review = builder === "review";
        paintStep();
        title.focus({ preventScroll: true });
        select("step").scrollIntoView({ block: "start" });
      } else if (builder === "cancel") {
        dialog.close();
      } else if (builder === "create" && state.review) {
        const project = create(state);
        dialog.close();
        commit(project);
      }
    };
    dialog.addEventListener(
      "close",
      () => {
        if (!dialog.open) {
          dialog.onclick = null;
          dialog.oninput = null;
        }
      },
      { once: true },
    );
    dialog.showModal();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }

  globalThis.CollectionConsole = { preview, create };
  globalThis.openCollectionBuilder = openCollectionBuilder;
})();
