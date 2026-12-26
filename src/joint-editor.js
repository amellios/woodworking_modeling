(() => {
  const board = (id) => "B" + String(id).padStart(2, "0");
  const number = (n) => +n.toFixed(3);
  const distance = (n) => number(n) + " mm";
  const fit = (status) =>
    status === "Fits" ? "pass" : status === "Review" ? "review" : "fail";
  const escape = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  const svg = (
    description,
    content,
  ) => `<svg role="img" aria-label="${escape(description)}" viewBox="0 0 620 350">
    <defs>
      <pattern id="jointGrain" width="220" height="24" patternUnits="userSpaceOnUse">
        <path d="M0 5 Q45 2 112 5 T220 5 M0 11 Q67 17 142 12 T220 11 M34 20 Q84 16 161 20 T 220 20"
          stroke="#906238" stroke-width="1.3" fill="none" opacity=".22"/>
      </pattern>
    </defs>${content}</svg>`;
  const wood = (
    x,
    y,
    w,
    h,
    color = "#f3c58d",
  ) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" stroke="#99643d" stroke-width="1.2"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#jointGrain)"/>`;

  // Draw through the selected hole in a coordinate system normal to the shared face.
  function section(project, result, hole) {
    const { joint } = result;
    const pocket = joint.method === "pocket";
    const { axis, exit, entry, seat, tip, boreEnd, pilotEnd, bore, pilot } =
      hole;
    const screw = Hardware.get(joint.screw);
    const dims = (id) => {
      const part = project.b.find((p) => p.id === id);
      const size = [];
      part.o.forEach(
        (axis, i) => (size[Math.abs(axis) - 1] = part.d[[0, 2, 1][i]]),
      );
      return size.map((length, i) => [
        part.p[i] - exit[i] - length / 2,
        part.p[i] - exit[i] + length / 2,
      ]);
    };
    const a = dims(joint.entry),
      b = dims(joint.receiver);
    const axes = [0, 1, 2].sort(
      (u, v) => Math.abs(axis[v]) - Math.abs(axis[u]),
    );
    const down = axes[0],
      dir = Math.sign(axis[down]);
    const across = pocket
      ? axes[1]
      : (axes
          .slice(1)
          .find(
            (i) =>
              Math.abs(
                Math.min(a[i][1], b[i][1]) -
                  Math.max(a[i][0], b[i][0]) -
                  result.width,
              ) < 1e-5,
          ) ?? axes[1]);
    const local = (p) => [
      p[across] - exit[across],
      (p[down] - exit[down]) * dir,
    ];
    const along = (p) =>
      axis.reduce((sum, n, i) => sum + n * (p[i] - exit[i]), 0);
    const points = [entry, seat, exit, tip, boreEnd, pilotEnd]
      .filter(Boolean)
      .map(local);
    const extra = Math.max(bore, hole.headDiameter || 0, 5);
    const min = Math.min(...points.map((p) => p[1])) - extra;
    const max = Math.max(...points.map((p) => p[1])) + extra;
    const scale = Math.min(
      282 / (max - min),
      130 / (Math.max(...points.map((p) => Math.abs(p[0]))) + extra),
    );
    const cy = 175 - (scale * (min + max)) / 2;
    const X = (x) => 310 + scale * x,
      Y = (y) => cy + scale * y;
    function panel(bounds, color) {
      const [left, right] = bounds[across].map(X);
      const [up, low] = bounds[down]
        .map((v) => Y(dir * v))
        .sort((x, y) => x - y);
      return wood(left, up, right - left, low - up, color);
    }
    const line = (from, to, d, color, stroke) => {
      if (!from || !to || !d) return "";
      const length = (along(to) - along(from)) * scale;
      if (length <= 0) return "";
      return `<rect x="${(-d * scale) / 2}" y="${along(from) * scale}" width="${d * scale}" height="${length}" fill="${color}" stroke="${stroke}"/>`;
    };
    const head = along(seat) * scale;
    const angle =
      (-Math.atan2(axis[across], Math.abs(axis[down])) * 180) / Math.PI;
    let screwPath = "";
    if (tip && screw) {
      const r = (hole.screwDiameter * scale) / 2,
        h = (hole.headDiameter * scale) / 2,
        end = along(tip) * scale;
      const shank = end - screw.tip * scale,
        top = head - screw.headHeight * scale;
      let thread = "";
      for (
        let y = Math.max(head, end - screw.threadLength * scale);
        y < shank;
        y += Math.max(3, r * 0.84)
      )
        thread += `M${-r} ${y}l${r * 2} ${Math.min(r * 0.6, shank - y)}`;
      screwPath = `<path d="M${-r * 0.72} ${head}V${shank}L0 ${end}L${r * 0.72} ${shank}V${head}Z" fill="#676f76" stroke="#343e45"/>
        <path d="${thread}" stroke="#39444a" stroke-width="1.8"/>
        <path d="M${-h} ${head}V${top + 2}Q0 ${top - 2} ${h} ${top + 2}V${head}Z" fill="#505b64" stroke="#2b353c"/>
        <path d="M${-h * 0.3} ${top}h${h * 0.6}" stroke="#a9b4ba" stroke-width="4"/>`;
    }
    const label = (point, text, side, y) => {
      const [x0, y0] = local(point);
      const x = side ? 495 : 126;
      return `<path d="M${X(x0)} ${Y(y0)} L${x + (side ? -18 : 18)} ${y}H${x}" stroke="var(--soft)" fill="none"/>
        <circle cx="${X(x0)}" cy="${Y(y0)}" r="2.7" fill="var(--accent)"/>
        <text x="${x + (side ? 7 : -7)}" y="${y + 5}" text-anchor="${side ? "start" : "end"}">${text}</text>`;
    };
    const middle = (p, q) => p.map((n, i) => (n + q[i]) / 2);
    const hasPilot = pilotEnd && pilot > 0 && joint.pilotDepth > 0;
    const pilotPath =
      (pocket ? line(boreEnd, exit, pilot, "#95c9e9", "#507f9d") : "") +
      (hasPilot ? line(exit, pilotEnd, pilot, "#95c9e9", "#507f9d") : "");
    return svg(
      hole.id + " section, entry and receiving boards",
      `
      <clipPath id="sectionArea"><rect x="145" y="11" width="330" height="328" rx="5"/></clipPath>
      <g clip-path="url(#sectionArea)">
        ${panel(a, "#f5cf9c")}${panel(b, "#e9b478")}
        <g transform="translate(310 ${cy}) rotate(${angle})">
          ${pocket && joint.jig === "k4" && hole.toolStart ? line(hole.toolStart, entry, hole.toolDiameter, "#ec8a4c24", "#da672c") : ""}
          ${line(entry, boreEnd, bore, "#d3eafa", "#507f9d")}
          ${pilotPath}
          <path d="M0 -600 V600" stroke="#717b80" stroke-dasharray="5 5"/>
          ${screwPath}
          <clipPath id="pilotCutaway"><rect x="0" y="-500" width="500" height="1000"/></clipPath>
          <g clip-path="url(#pilotCutaway)" opacity=".94">${pilotPath}</g>
        </g>
      </g>
      <g font-size="15" font-weight="580" fill="var(--ink)">
        ${label(entry, board(joint.entry) + " entry", false, 62)}
        ${label(middle(entry, boreEnd), "Ø" + number(bore) + " bore", false, 139)}
        ${label(exit, board(joint.receiver) + " face", false, 230)}
        ${label(seat, "Head seat", true, 62)}
        ${pocket ? label(middle(boreEnd, exit), "Ø" + number(pilot) + " step", true, 138) : ""}
        ${hasPilot ? label(middle(exit, pilotEnd), "Ø" + number(pilot) + " pilot", true, 212) : ""}
        ${tip ? label(tip, "Screw tip", true, 291) : ""}
      </g>`,
    );
  }

  function pattern(result, index) {
    const { span, width, holes } = result;
    const start = Math.min(0, ...holes.map((h) => h.position));
    const end = Math.max(span, ...holes.map((h) => h.position));
    const scale = 520 / Math.max(1, end - start);
    const x = (n) => 50 + (n - start) * scale;
    const height = Math.max(52, Math.min(135, width * scale));
    const y0 = 174 - height / 2;
    const y = (value) => y0 + (height * value) / width;
    const guide = (
      from,
      to,
      cy,
      text,
    ) => `<path d="M${x(from)} ${cy}H${x(to)}m0 -5v10 M${x(from)} ${cy - 5}v10" fill="none" stroke="var(--soft)"/>
      <text x="${x((from + to) / 2)}" y="${cy - 12}">${text}</text>`;
    const marks = holes
      .map((h, i) => {
        const cx = x(h.position),
          cy = Math.max(93, Math.min(255, y(h.across)));
        const color = h.status === "Does not fit" ? "#bc3918" : "#156959";
        const line = i % 2 ? 274 : 82;
        return `<path d="M${cx} ${line}V${cy}" stroke="${color}" stroke-dasharray="4 3"/>
        <circle cx="${cx}" cy="${cy}" r="${i === index ? 10 : 6}" fill="${color}" stroke="white" stroke-width="2"/>
        ${i === index || holes.length <= 12 ? `<text x="${cx}" y="${line + (i % 2 ? 17 : -7)}" font-weight="650" fill="${color}">${escape(h.id.split("-").at(-1))}</text>` : ""}`;
      })
      .join("");
    return svg(
      "Hole pattern on the shared edge",
      `
      <g font-size="15" fill="var(--ink)" text-anchor="middle">
      ${guide(0, span, 44, "Available span " + distance(span))}
      ${wood(x(0), y0, span * scale, height)}
      <path d="M${x(0)} 49V${y0 + height} M${x(span)} 49V${y0 + height}" stroke="var(--soft)" stroke-dasharray="3 5"/>
      ${marks}
      <text x="310" y="328">Strip width ${distance(width)} · Across ${distance(holes[index].across)}</text>
      </g>`,
    );
  }

  globalThis.openJointEditor = function openJointEditor(project, commit, index = 0) {
    const pairs = Joints.pairs(project);
    const joints = structuredClone(project.joints || []);
    let nextID = Math.max(
      project.nextJoint || 1,
      ...joints.map((j) => j.id + 1),
    );
    if (!joints[index]) index = 0;
    let holeIndex = 0,
      mode = "section",
      result;
    const dialog = document.createElement("dialog");
    dialog.id = "jointEditor";
    dialog.setAttribute("aria-labelledby", "jointTitle");
    const field = (key, label, min = 0) =>
      `<label>${label}<input required type="number" name="${key}" min="${min}" step="${key === "count" ? 1 : "any"}" max="${key === "count" ? 24 : 50000}"></label>`;
    dialog.innerHTML = `
      <header class="joint-bar">
        <h2 id="jointTitle">Screw joints</h2>
        <select id="jointIndex" aria-label="Selected joint"></select>
        <button id="addJoint">+ Add joint</button>
        <button id="removeJoint">Remove</button>
      </header>
      <div class="joint-body">
        <div class="joint-stage">
          <div class="joint-view">
            <div class="joint-group"><button id="jointSection">Section</button><button id="jointPattern">Pattern</button></div>
            <div id="jointDrawing"></div>
            <p id="jointCaption"></p>
            <div id="jointHoles" aria-label="Inspect hole"></div>
          </div>
          <div id="jointReport" aria-live="polite"></div>
        </div>
        <div class="joint-settings">
          <section>
            <h3>Boards</h3>
            <label>Method<select name="method"></select></label>
            <label>Entry board<select name="entry"></select></label>
            <label>Receiving board<select name="receiver"></select></label>
            <div class="joint-row"><span id="jointFace"></span><button id="flipJoint">Flip face</button></div>
            <p id="jointDatum"></p>
          </section>
          <section>
            <h3>Hole pattern <small>mm</small></h3>
            <div class="joint-fields">${field("count", "Hole count", 1)}${field("offset", "First offset")}${field("spacing", "Spacing", 0.001)}${field("across", "Across")}</div>
            <p id="jointSpan"></p>
            <div id="jointRevision"><p></p><button>Use revised layout</button></div>
          </section>
          <section>
            <h3>Drilling <small>mm</small></h3>
            <div id="jointJig">
              <label>Jig profile<select name="jig"><option value="k4">Kreg K4 · 3/4 in</option><option value="other">Other jig</option></select></label>
              <p></p>
            </div>
            <div class="joint-fields" id="jointDrill">${field("bore", "Bore diameter", 0.001)}${field("depth", "Bore depth", 0.001)}${field("pilot", "Pilot diameter")}${field("pilotDepth", "Pilot depth")}</div>
          </section>
          <section>
            <h3>Hardware</h3>
            <label>Screw<select name="screw"></select></label>
            <p id="screwDetails"></p>
            <details id="jointRules"><summary>Sizes &amp; rules</summary><div></div></details>
          </section>
        </div>
      </div>
      <footer class="joint-bar">
        <span id="jointSummary"></span>
        <button id="jointCancel">Cancel</button><button class="main" id="jointApply">Apply</button>
      </footer>`;
    const get = (id) => dialog.querySelector("#" + id);
    const control = (name) => dialog.querySelector('[name="' + name + '"]');
    const joint = () => joints[index];
    const name = (id) =>
      board(id) +
      " · " +
      (project.b.find((b) => b.id === id)?.name || "Missing board");
    const methodLabel = (method) =>
      method === "straight" ? "Straight" : "Pocket";
    function options(select, values, value, label) {
      const items = [...new Set(values)];
      if (!items.includes(value)) items.push(value);
      select.replaceChildren(
        ...items.map((item) => new Option(label(item), item)),
      );
      select.value = value;
    }
    function make(pair, id) {
      const draft = {
        ...Joints.defaults(project, pair.entry, pair.receiver, pair.method),
        id,
      };
      const check = Joints.evaluate(project, [draft])[0];
      const match = check.candidates.find((c) => c.geometry === "Fits");
      if (match) draft.screw = match.id;
      return draft;
    }
    function nextPair() {
      const unused = pairs.filter(
        (p) =>
          !joints.some(
            (j) =>
              j.entry === p.entry &&
              j.receiver === p.receiver &&
              j.method === p.method,
          ),
      );
      const longest = Math.max(
        ...Hardware.list("straight").map((s) => s.length),
      );
      return (
        unused.find(
          (p) =>
            p.method === "straight" &&
            Joints.defaults(project, p.entry, p.receiver, p.method).depth <
              longest,
        ) ||
        unused.find((p) => p.method === "pocket") ||
        unused[0] ||
        pairs[0]
      );
    }
    function draw() {
      const hole = result?.holes[holeIndex];
      get("jointSection").setAttribute("aria-pressed", mode === "section");
      get("jointPattern").setAttribute("aria-pressed", mode === "pattern");
      get("jointHoles").replaceChildren(
        ...(result?.holes || []).map((h, i) => {
          const button = document.createElement("button");
          button.textContent = h.id + " · " + distance(h.position);
          button.dataset.issue = String(h.status === "Does not fit");
          button.setAttribute("aria-pressed", holeIndex === i);
          button.onclick = () => {
            holeIndex = i;
            render();
            get("jointHoles").children[i].focus();
          };
          return button;
        }),
      );
      const preview = get("jointDrawing");
      if (!hole || !hole.axis || !hole.exit) {
        preview.textContent = result
          ? "Restore contact between the two boards to inspect this joint."
          : "No contact between boards";
        get("jointCaption").textContent = "";
        return;
      }
      preview.innerHTML =
        mode === "section"
          ? section(project, result, hole)
          : pattern(result, holeIndex);
      get("jointCaption").textContent =
        mode === "section"
          ? hole.id +
            " · Seat to joint " +
            distance(hole.travel) +
            " · Receiving path " +
            distance(hole.available)
          : hole.id +
            " · " +
            distance(hole.position) +
            " from start · " +
            result.datum;
    }
    const link = (item) =>
      item.url
        ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${escape(item.source)} ↗</a>`
        : escape(item.source);
    function hardware(j) {
      const pocket = j.method === "pocket";
      for (const key of ["bore", "pilot"])
        control(key).readOnly = pocket && j.jig === "k4";
      get("jointJig").hidden = !pocket;
      if (pocket) {
        control("jig").value = j.jig === "k4" ? "k4" : "other";
        const k = Hardware.k4;
        get("jointJig").querySelector("p").innerHTML =
          j.jig === "k4"
            ? `${k.angle}° · Ø${k.bore} to Ø${k.pilot} mm · Studio v1 tool envelope Ø${k.toolDiameter} × ${k.toolLength} mm. ${link(k)}`
            : "Indicative 15° section only. Verify jig dimensions and access before drilling.";
      }
      const items = Hardware.list(j.method);
      const candidate = (id) => result.candidates?.find((c) => c.id === id);
      options(
        control("screw"),
        items.map((s) => s.id),
        j.screw,
        (id) => {
          const screw = Hardware.get(id);
          return screw
            ? screw.label + " · " + (candidate(id)?.status || "Review")
            : "Unknown screw";
        },
      );
      const chosen = Hardware.get(j.screw);
      get("screwDetails").innerHTML = chosen
        ? `${escape(chosen.head)} · ${escape(chosen.thread)} · ${distance(chosen.length)}<br>${link(chosen)}`
        : "Select a screw with published dimensions.";
      get("jointRules").querySelector("div").innerHTML =
        items
          .map((s) => {
            const c = candidate(s.id);
            return `<p><b>${escape(s.label)}</b> · ${c?.status || "Review"}<br>${escape(c?.issues?.join(" ") || "")}</p>`;
          })
          .join("") +
        "<p>" +
        escape(Hardware.rules) +
        "</p>";
    }
    function render() {
      const j = joint();
      const results = Joints.evaluate(project, joints);
      const pending = !j && pairs.length;
      result = j
        ? results[index]
        : pending
          ? Joints.evaluate(project, [make(nextPair(), nextID)])[0]
          : null;
      holeIndex = Math.min(
        holeIndex,
        Math.max(0, (result?.holes.length || 0) - 1),
      );
      get("addJoint").disabled = !pairs.length || joints.length >= 100;
      get("removeJoint").disabled = !j;
      get("jointIndex").hidden = !j;
      get("jointApply").disabled = !joints.length && !project.joints?.length;
      dialog.querySelector(".joint-settings").hidden = !j;
      dialog.querySelector(".joint-body").classList.toggle("joint-empty", !j);
      get("jointSummary").textContent = j
        ? joints.length +
          " joint" +
          (joints.length === 1 ? "" : "s") +
          " · " +
          results.filter((r) => r.status !== "Fits").length +
          " to check"
        : "";
      draw();
      const report = get("jointReport");
      if (!j) {
        report.innerHTML = pending
          ? "<h3>Preview a " +
            methodLabel(result.joint.method).toLowerCase() +
            " joint</h3><p>Choose Add joint to select boards, change the method and check the screw size.</p>"
          : "<h3>Start with two boards</h3><p>Place two boards in flat face contact in Design. Rods cannot receive screw joints. Try the rounded bench or audio cabinet.</p>";
        return;
      }
      options(
        get("jointIndex"),
        joints.map((_, i) => i),
        index,
        (i) => {
          const r = results[i];
          return (
            "J" +
            String(r.joint.id).padStart(2, "0") +
            " · " +
            board(r.joint.entry) +
            " → " +
            board(r.joint.receiver) +
            " · " +
            r.status
          );
        },
      );
      options(
        control("method"),
        pairs.map((p) => p.method),
        j.method,
        methodLabel,
      );
      const matches = pairs.filter((p) => p.method === j.method);
      options(
        control("entry"),
        matches.map((p) => p.entry),
        j.entry,
        name,
      );
      options(
        control("receiver"),
        matches.filter((p) => p.entry === j.entry).map((p) => p.receiver),
        j.receiver,
        name,
      );
      get("jointFace").textContent = result.face || "No contact";
      get("flipJoint").textContent =
        j.method === "pocket" ? "Flip face" : "Flip across";
      get("flipJoint").setAttribute("aria-pressed", j.flip);
      get("jointDatum").textContent = result.datum || "";
      for (const input of dialog.querySelectorAll("input")) {
        input.value = j[input.name] ?? "";
      }
      get("jointSpan").textContent = result.span
        ? "Available span " +
          distance(result.span) +
          " · Strip width " +
          distance(result.width)
        : "No shared strip";
      const revision = result.revision;
      get("jointRevision").hidden = !revision;
      if (revision)
        get("jointRevision").querySelector("p").textContent =
          "Keep " +
          j.count +
          (j.count === 1 ? " hole." : " holes.") +
          " Try offset " +
          distance(revision.offset) +
          ", spacing " +
          distance(revision.spacing) +
          " and across " +
          distance(revision.across) +
          ".";
      hardware(j);
      const hole = result.holes[holeIndex];
      const problems = [...new Set(hole?.issues || result.issues)];
      const other = result.holes
        .filter((h) => h !== hole && h.status === "Does not fit")
        .map((h) => h.id);
      if (other.length) problems.push("Also check " + other.join(", ") + ".");
      report.innerHTML = `<h3><span class="joint-status" data-fit="${fit(result.status)}">${result.status}</span> ${board(j.entry)} → ${board(j.receiver)} · Stage ${result.stage || "—"}</h3>
        <p>Geometry · ${result.geometry || result.status}</p>
        ${problems.length ? "<ul>" + problems.map((p) => "<li>" + escape(p) + "</li>").join("") + "</ul>" : ""}
        <p>Checks cover modeled geometry and selected rules. Verify strength, loads and tool access independently.</p>`;
    }
    dialog.onkeydown = (event) => {
      if (event.key === "Enter" && event.target.type === "number")
        event.target.blur();
    };
    dialog.onchange = (event) => {
      const input = event.target,
        key = input.name;
      if (!key || !input.reportValidity()) return;
      const j = joint();
      if (["method", "entry", "receiver"].includes(key)) {
        const choices = pairs.filter(
          (p) => p.method === control("method").value,
        );
        const pair =
          choices.find(
            (p) =>
              p.entry === +control("entry").value &&
              p.receiver === +control("receiver").value,
          ) ||
          (key === "method" &&
            choices.find(
              (p) => p.entry === j.receiver && p.receiver === j.entry,
            )) ||
          choices.find((p) => p.entry === +control("entry").value) ||
          choices[0];
        if (!pair) return;
        joints[index] = { ...make(pair, j.id), count: j.count };
        holeIndex = 0;
      } else {
        j[key] = input.type === "number" ? input.valueAsNumber : input.value;
        if (key === "jig" && j.jig === "k4") {
          j.bore = Hardware.k4.bore;
          j.pilot = Hardware.k4.pilot;
        }
      }
      render();
    };
    get("jointIndex").onchange = (event) => {
      index = +event.target.value;
      holeIndex = 0;
      render();
    };
    get("addJoint").onclick = () => {
      const pair = nextPair();
      if (!pair) return;
      index = joints.push(make(pair, nextID++)) - 1;
      holeIndex = 0;
      render();
      dialog.querySelector(".joint-settings").scrollTop = 0;
    };
    get("removeJoint").onclick = () => {
      joints.splice(index, 1);
      index = Math.max(0, Math.min(index, joints.length - 1));
      holeIndex = 0;
      render();
    };
    get("flipJoint").onclick = () => {
      joint().flip = !joint().flip;
      render();
    };
    get("jointRevision").querySelector("button").onclick = () => {
      const { offset, spacing, across } = result.revision;
      Object.assign(joint(), { offset, spacing, across });
      mode = "pattern";
      render();
    };
    get("jointPattern").onclick = () => {
      mode = "pattern";
      draw();
    };
    get("jointSection").onclick = () => {
      mode = "section";
      draw();
    };
    get("jointCancel").onclick = () => dialog.close();
    get("jointApply").onclick = () => {
      if (
        joint() &&
        ![...dialog.querySelectorAll("input")].every((input) =>
          input.reportValidity(),
        )
      )
        return;
      dialog.close();
      commit(joints);
    };
    dialog.onclose = () => dialog.remove();
    render();
    document.body.append(dialog);
    dialog.showModal();
  };
})();
