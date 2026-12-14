// All changes are private to this dialog until Apply commits one project edit.
globalThis.openRoomEditor = function openRoomEditor(project, commit) {
  const { compute, align } = RoomGeometry;
  const empty = { walls: [], x: 0, y: 0, angle: 0, side: 1, visible: true };
  const initial = project.room ?? empty;
  let room = structuredClone(initial);
  let model = compute(room, project.b);
  let index = 0,
    mode = "plan",
    drawing = false;
  const undo = [],
    redo = [];
  const dialog = document.createElement("dialog");
  dialog.id = "roomEditor";
  dialog.setAttribute("aria-labelledby", "roomTitle");
  const field = (key, label, unit = "mm") =>
    `<label>${label}<span><input type="number" step="any" aria-label="${label}" name="${key}" required><small>${unit}</small></span></label>`;
  dialog.innerHTML = `
    <div class="room-bar">
      <h2 id="roomTitle">Room &amp; fit</h2>
      <div class="room-switch"><button id="plan">Plan</button><button id="volume">3D</button></div>
      <label><input type="checkbox" id="wallsVisible">Show walls</label>
    </div>
    <div class="room-body">
      <div class="room-left">
        <div id="roomPreview"></div>
        <div id="roomHint"></div>
        <div id="clearances" aria-label="Wall clearances"></div>
      </div>
      <div class="room-settings">
        <section>
          <h3>Wall path</h3>
          <div class="room-row"><button id="addWall">+ Add wall</button><button id="drawWall">Draw</button></div>
          <button id="alcove">Try angled alcove</button>
          <div id="wallOptions">
            <div class="room-row">
              <select id="wallIndex" aria-label="Selected wall"></select>
              <select id="roomSide" aria-label="Room side"><option value="1">Inside left</option><option value="-1">Inside right</option></select>
            </div>
            <div class="room-fields">
              ${field("length", "Length")}${field("turn", "Turn", "°")}
              ${field("height", "Height")}${field("thickness", "Thickness")}
            </div>
            <p id="joinInfo"></p>
            <button id="removeWall">Remove last wall</button>
          </div>
        </section>
        <section>
          <h3>Furniture position</h3>
          <div class="room-fields pose">${field("x", "East")}${field("y", "North")}${field("angle", "Rotation", "°")}</div>
          <div class="room-row" id="placement">${field("gap", "Target gap")}<button id="alignWall">Align to wall</button></div>
          <p>Moves the entire assembly. Use a negative gap to check overlap.</p>
        </section>
      </div>
    </div>
    <div id="roomError" role="alert"></div>
    <div class="room-bar room-foot">
      <button id="wallUndo">Undo</button><button id="wallRedo">Redo</button>
      <button id="roomCancel">Cancel</button><button class="main" id="roomApply">Apply</button>
    </div>`;
  document.body.append(dialog);
  dialog.showModal();
  const byId = (id) => dialog.querySelector("#" + id);
  const input = (key) => dialog.querySelector('[name="' + key + '"]');
  const host = byId("roomPreview");
  const view = createRoomView(host);
  const rounded = (n) => Number(n.toFixed(4));
  const current = () => room.walls[index];
  const wallKeys = ["length", "height", "turn", "thickness"];
  input("gap").value = "25";
  function report(message = "") {
    byId("roomError").textContent = message;
  }
  // A closed path has an incoming corner at its first wall.
  const closed = (geometry) => geometry.walls[0]?.interior != null;
  function render() {
    const count = room.walls.length;
    index = Math.max(0, Math.min(index, count - 1));
    if (closed(model)) drawing = false;
    byId("drawWall").disabled = byId("addWall").disabled = closed(model);
    byId("plan").setAttribute("aria-pressed", mode === "plan");
    byId("volume").setAttribute("aria-pressed", mode === "3d");
    byId("wallsVisible").checked = room.visible;
    byId("wallUndo").disabled = !undo.length;
    byId("wallRedo").disabled = !redo.length;
    byId("alcove").hidden = !!count;
    byId("wallOptions").hidden = !count;
    byId("placement").hidden = !count || !project.b.length;
    byId("drawWall").textContent = drawing ? "Finish" : "Draw";
    byId("drawWall").setAttribute("aria-pressed", drawing);
    host.dataset.drawing = String(drawing);
    byId("roomHint").textContent = drawing
      ? "Choose the next endpoint in plan. Walls join automatically."
      : mode === "3d"
        ? "Drag to orbit · Furniture visible through walls · Floor at 0 mm"
        : "North is up · Positive angles turn counterclockwise";
    for (const key of ["x", "y", "angle"])
      input(key).value = rounded(room[key]);
    if (count) {
      byId("wallIndex").replaceChildren(
        ...room.walls.map((_, i) => new Option("Wall W" + (i + 1), i)),
      );
      byId("wallIndex").value = index;
      byId("roomSide").value = room.side;
      for (const key of wallKeys) input(key).value = rounded(current()[key]);
      const turn = index ? "Turn" : "Heading";
      input("turn").closest("label").firstChild.textContent = turn;
      input("turn").setAttribute("aria-label", turn);
      const { interior, end } = model.walls[index];
      byId("joinInfo").textContent =
        (interior == null ? "" : rounded(interior) + "° interior · ") +
        "End (" +
        end.map(rounded).join(", ") +
        ") mm. " +
        (closed(model)
          ? "Closed path."
          : index < count - 1
            ? "Later walls follow this endpoint."
            : "Start point fixed.");
      byId("alignWall").textContent = "Align to W" + (index + 1);
    }
    const strip = byId("clearances");
    strip.replaceChildren();
    if (!count)
      strip.textContent =
        "Add a wall or try the two-wall alcove to measure fit.";
    for (const [i, wall] of model.walls.entries()) {
      const gap = wall.gap;
      const chip = document.createElement("button");
      chip.textContent =
        "W" +
        (i + 1) +
        " · " +
        (gap == null
          ? "Out of span"
          : Math.abs(gap) < 1e-6
            ? "Touch"
            : (gap < 0 ? "Overlap " : "Gap ") + rounded(Math.abs(gap)) + " mm");
      chip.dataset.overlap = gap < -1e-6;
      chip.setAttribute("aria-pressed", i === index);
      chip.onclick = () => {
        index = i;
        render();
      };
      strip.append(chip);
    }
    view.update(model, room, mode);
  }
  function change(edit) {
    const draft = structuredClone(room);
    try {
      edit(draft);
      const next = compute(draft, project.b);
      if (
        closed(model) &&
        draft.walls.length >= room.walls.length &&
        !closed(next)
      ) {
        throw new Error(
          "That would open a closed corner. Remove the last wall first.",
        );
      }
      if (JSON.stringify(draft) !== JSON.stringify(room)) {
        undo.push(room);
        if (undo.length > 100) undo.shift();
        redo.length = 0;
      }
      if (draft.walls.length > room.walls.length)
        index = draft.walls.length - 1;
      room = draft;
      model = next;
      report();
    } catch (error) {
      report(error.message + " Previous layout retained.");
    }
    render();
  }
  function history(from, to) {
    if (!from.length) return;
    to.push(room);
    room = from.pop();
    model = compute(room, project.b);
    drawing = false;
    report();
    render();
  }
  function append(draft, props) {
    draft.visible = true;
    draft.walls.push({
      length: 2400,
      height: 2400,
      thickness: 100,
      turn: draft.walls.length ? 90 : 0,
      ...props,
    });
  }
  byId("addWall").onclick = () => change((d) => append(d, {}));
  byId("removeWall").onclick = () => change((d) => d.walls.pop());
  byId("alcove").onclick = () =>
    change((d) => {
      append(d, { turn: 0 });
      append(d, { length: 1200, turn: 45 });
      if (project.b.length) Object.assign(d, align(d, project.b, 0, 25));
    });
  byId("drawWall").onclick = () => {
    drawing = !drawing;
    mode = "plan";
    if (drawing && !room.visible) change((d) => (d.visible = true));
    else render();
  };
  host.addEventListener("endpoint", ({ detail: [x, y] }) => {
    if (!drawing) return;
    const previous = model.walls.at(-1);
    const [sx, sy] = previous?.end ?? [0, 0];
    const degrees =
      (Math.atan2(y - sy, x - sx) * 180) / Math.PI - (previous?.heading ?? 0);
    const closing = x === 0 && y === 0;
    const length = Math.hypot(y - sy, x - sx);
    change((d) =>
      append(d, {
        length: closing ? length : Math.round(length),
        turn: (((degrees % 360) + 540) % 360) - 180,
      }),
    );
  });
  byId("plan").onclick = () => {
    mode = "plan";
    render();
  };
  byId("volume").onclick = () => {
    mode = "3d";
    drawing = false;
    render();
  };
  byId("wallIndex").onchange = (e) => {
    index = Number(e.target.value);
    render();
  };
  byId("roomSide").onchange = (e) =>
    change((d) => (d.side = Number(e.target.value)));
  byId("wallsVisible").onchange = (e) => {
    drawing = false;
    change((d) => (d.visible = e.target.checked));
  };
  for (const key of [...wallKeys, "x", "y", "angle"]) {
    input(key).onchange = (e) =>
      change((d) => {
        const target = wallKeys.includes(key) ? d.walls[index] : d;
        target[key] = e.target.valueAsNumber;
      });
  }
  byId("alignWall").onclick = () =>
    change((d) => {
      if (!input("gap").checkValidity())
        throw new Error("Enter a target gap in millimetres.");
      Object.assign(d, align(d, project.b, index, input("gap").valueAsNumber));
    });
  byId("wallUndo").onclick = () => history(undo, redo);
  byId("wallRedo").onclick = () => history(redo, undo);
  byId("roomCancel").onclick = () => dialog.close();
  byId("roomApply").onclick = () => {
    dialog.close();
    if (JSON.stringify(initial) !== JSON.stringify(room)) commit(room);
  };
  dialog.onkeydown = (e) => {
    if (e.key === "Enter" && e.target.matches("input")) e.target.blur();
    if (
      (e.ctrlKey || e.metaKey) &&
      e.key.toLowerCase() === "z" &&
      !e.target.matches("input")
    ) {
      e.preventDefault();
      byId(e.shiftKey ? "wallRedo" : "wallUndo").click();
    }
  };
  dialog.onclose = () => {
    view.destroy();
    dialog.remove();
  };
  render();
};
