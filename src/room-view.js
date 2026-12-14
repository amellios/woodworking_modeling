// Orthographic projection of the same joined polygons used for fit checks.
globalThis.createRoomView = function createRoomView(container) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const mm = (value) => +Math.abs(value).toFixed(4) + " mm";
  const origin = [0, 0];
  let model, room, spatial, drag, cursor, scale, ox, oy;
  let yaw,
    pitch = 0.49;
  const drawing = () => !spatial && container.dataset.drawing === "true";
  container.append(canvas);
  canvas.style.cssText = "display:block;position:absolute;inset:0;width:100%;height:100%;touch-action:none";
  canvas.setAttribute("role", "img");

  function path(points, stroke, width = 1, fill) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = width;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }
  function dot([x, y], color, r = 3) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function render() {
    const w = container.clientWidth,
      h = container.clientHeight;
    if (!model || w < 10 || h < 10) return;
    const dpr = Math.min(2, window.devicePixelRatio);
    if (canvas.width !== Math.round(w * dpr)) canvas.width = Math.round(w * dpr);
    if (canvas.height !== Math.round(h * dpr)) canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const compact = w < 460 || h < 300;
    const dark = document.body.classList.contains("night");
    const ink = dark ? "#f2f2f3" : "#292b2e",
      soft = dark ? "#b6b6b9" : "#63676c";
    const accent = dark ? "#ff8051" : "#ea5926";
    const alert = dark ? "#ff9382" : "#ba351d";
    ctx.fillStyle = dark ? "#1a1b1e" : "#f7f7f5";
    ctx.fillRect(0, 0, w, h);
    canvas.style.cursor = spatial ? (drag ? "grabbing" : "grab") : drawing() ? "crosshair" : "default";

    const walls = room.visible ? model.walls : [];
    const solids = [
      ...walls.map((wall, i) => ({ ...wall, wall: true, bottom: 0, top: room.walls[i].height })),
      ...model.footprints,
    ];
    const cos = spatial ? Math.cos(yaw) : 1,
      sin = spatial ? Math.sin(yaw) : 0;
    const rise = spatial ? Math.sin(pitch) : 1,
      lift = spatial ? Math.cos(pitch) : 0;
    const depth = ([x, y]) => sin * x - cos * y;
    const project = (p, z = 0) => [
      ox + scale * (cos * p[0] + sin * p[1]),
      oy + scale * (rise * depth(p) - lift * z),
    ];

    // Fit the entire assembly. Leave space beyond the last point when drawing.
    scale = 1;
    ox = oy = 0;
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    function include(p, z) {
      const [x, y] = project(p, z);
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
    for (const { polygon, top, bottom } of solids)
      for (const p of polygon) {
        include(p, top);
        include(p, bottom);
      }
    const tip = walls.at(-1)?.end || origin;
    if (drawing() || !solids.length) {
      include(origin);
      for (const sign of [-1, 1]) include([tip[0] + sign * 2500, tip[1] + sign * 1400]);
    }
    const pad = compact ? 36 : 62;
    scale = Math.max(
      1e-8,
      Math.min((w - pad * 2) / Math.max(1, maxX - minX), (h - pad * 2) / Math.max(1, maxY - minY)),
    );
    ox = (w - scale * (minX + maxX)) / 2;
    oy = (h - scale * (minY + maxY)) / 2 + (spatial ? 12 : 0);

    // World-space grid on the shared floor plane.
    const base = 10 ** Math.floor(Math.log10(45 / scale));
    const step = [1, 2, 5, 10, 20].find((n) => n * base * scale >= 45) * base;
    const range = Math.ceil(Math.hypot(w, h) / (rise * scale * step));
    const cx = (w / 2 - ox) / scale,
      cy = (h / 2 - oy) / (scale * rise);
    for (const axis of [0, 1]) {
      const center = Math.round((axis ? sin * cx - cos * cy : cos * cx + sin * cy) / step);
      const along = axis ? cos * cx + sin * cy : sin * cx - cos * cy;
      for (let i = center - range; i <= center + range; i++) {
        const segment = [-1, 1].map((s) => {
          const t = along + s * step * range;
          return project(axis ? [t, i * step] : [i * step, t]);
        });
        path(segment, i ? (dark ? "#292b2e" : "#e7e8e6") : dark ? "#414345" : "#d5d7d5", 0.8);
      }
    }

    for (const obj of solids) {
      const floor = obj.polygon.map((p) => project(p));
      ctx.shadowColor = "#43332a40";
      ctx.shadowBlur = 12 * dpr;
      ctx.shadowOffsetY = 3 * dpr;
      path(floor, null, 0, "#46352214");
      ctx.shadowColor = "transparent";
    }
    // Render back to front. Separate height ranges establish shelf order.
    const centerDepth = (obj) => obj.polygon.reduce((sum, p) => sum + depth(p), 0) / obj.polygon.length;
    solids.sort((a, b) =>
      a.wall !== b.wall
        ? a.wall
          ? -1
          : 1
        : a.top <= b.bottom
          ? -1
          : b.top <= a.bottom
            ? 1
            : centerDepth(a) - centerDepth(b),
    );
    for (const { polygon, top, bottom, wall, gap } of solids) {
      const overlap = gap < -1e-6;
      const outline = overlap ? alert : wall ? "#858b8e" : "#986336";
      const cap = polygon.map((p) => project(p, top));
      if (spatial) {
        const winding = Math.sign(
          polygon.reduce((area, [x, y], i) => {
            const next = polygon[(i + 1) % polygon.length];
            return area + x * next[1] - y * next[0];
          }, 0),
        );
        if (polygon.length > 4) {
          // Paint a continuous band around rods and curved board edges.
          const front = new Set();
          cap.forEach(([x], i) => {
            const next = (i + 1) % cap.length;
            if (winding * (cap[next][0] - x) > 0) front.add(i).add(next);
          });
          const ids = [...front].sort((a, b) => cap[a][0] - cap[b][0]);
          const left = cap[ids[0]][0],
            right = cap[ids.at(-1)][0];
          const band = ctx.createLinearGradient(left, 0, right, 0);
          band.addColorStop(0, "#aa6934");
          band.addColorStop(0.37, "#e3ad71");
          band.addColorStop(1, "#9f622e");
          const rim = ids.map((i) => cap[i]);
          path([...rim, ...ids.reverse().map((i) => project(polygon[i], bottom))], outline, 0.75, band);
        } else
          polygon.forEach((p, i) => {
            const next = (i + 1) % polygon.length,
              q = polygon[next];
            if (winding * (cap[next][0] - cap[i][0]) <= 0) return;
            const dx = q[0] - p[0],
              dy = q[1] - p[1];
            const shaded = winding * (cos * dy - sin * dx) > 0;
            const shade = ctx.createLinearGradient(0, cap[i][1], 0, project(p, bottom)[1]);
            const colors = overlap
              ? ["#f7d1c7", "#e0a194"]
              : wall
                ? shaded
                  ? ["#d0d3d4", "#b5b9bb"]
                  : ["#e0e2e3", "#cbcecf"]
                : shaded
                  ? ["#bf844c", "#9f6635"]
                  : ["#e4ad70", "#c98e50"];
            shade.addColorStop(0, colors[0]);
            shade.addColorStop(1, colors[1]);
            path([cap[i], cap[next], project(q, bottom), project(p, bottom)], outline, 0.75, shade);
          });
      }
      path(cap, outline, 0.9, overlap ? "#f7c4b7" : wall ? (spatial ? "#f3f4f4" : "#cbd0d2") : "#ecc08a");
    }

    const font = (size, bold = 550) => {
      ctx.font = bold + " " + size + "px Inter, system-ui, sans-serif";
    };
    const labels = [];
    function tag(x, y, text, sub, color) {
      font(compact ? 10 : 11, 620);
      const width = Math.max(ctx.measureText(text).width, ctx.measureText(sub).width) + 18;
      const height = sub ? 38 : 24;
      x = clamp(x, width / 2 + 5, w - width / 2 - 5);
      y = clamp(y, height / 2 + 5, h - height / 2 - 5);
      const fits = (v) =>
        labels.every(
          (l) =>
            Math.abs(l.y - v) >= (l.height + height) / 2 + 4 ||
            Math.abs(l.x - x) >= (l.width + width) / 2 + 4,
        );
      for (const dy of [0, 42, -42, 84, -84]) {
        if (y + dy > height / 2 && y + dy < h - height / 2 && fits(y + dy)) {
          y += dy;
          break;
        }
      }
      labels.push({ x, y, width, height });
      ctx.beginPath();
      ctx.roundRect(x - width / 2, y - height / 2, width, height, 7);
      ctx.fillStyle = dark ? "#292b2f" : "#ffffff";
      ctx.shadowColor = "#0000001a";
      ctx.shadowBlur = 6 * dpr;
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = dark ? "#46484b" : "#dcdddb";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.fillText(text, x, y - (sub ? 7 : 0));
      ctx.fillStyle = color;
      font(compact ? 10 : 11);
      ctx.fillText(sub, x, y + 7);
    }
    walls.forEach(({ start, end, gap }, i) => {
      const { length, height, thickness } = room.walls[i];
      const a = project(start, height),
        b = project(end, height);
      const touch = gap != null && Math.abs(gap) < 1e-6;
      const color = touch ? accent : gap < 0 ? alert : dark ? "#7acbb3" : "#196954";
      path([a, b], gap == null ? soft : color, gap < -1e-6 ? 3 : 2);
      if (!spatial)
        for (const p of [a, b]) {
          dot(p, ink, 4);
          dot(p, "#fff", 2.5);
        }
      const offset =
        (room.side * (thickness * scale + 31 + (Math.abs(b[1] - a[1]) / (length * scale)) * 26)) /
        (length * scale);
      const x = (a[0] + b[0]) / 2 - (spatial ? 0 : (b[1] - a[1]) * offset);
      const y = (a[1] + b[1]) / 2 + (spatial ? -32 : (b[0] - a[0]) * offset);
      const fit = gap == null ? "" : touch ? "Touch" : mm(gap) + (gap < 0 ? " overlap" : " gap");
      tag(x, y, "W" + (i + 1) + "  ·  " + mm(length), fit, color);
    });
    if (!solids.length && !drawing()) {
      dot(project(origin), accent, 4);
      font(11);
      ctx.fillStyle = soft;
      ctx.fillText("0, 0", ox, oy + 17);
    }
    if (drawing()) {
      dot(project(origin), ink, 5);
      dot(project(tip), accent, 6);
      dot(project(tip), "#fff", 3);
      if (cursor) {
        const point = project(cursor);
        ctx.setLineDash([5, 4]);
        path([project(tip), point], accent, 2);
        ctx.setLineDash([]);
        dot(point, accent, 4);
        tag(
          point[0],
          point[1] - 26,
          Math.round(Math.hypot(tip[0] - cursor[0], tip[1] - cursor[1])) + " mm",
          "",
          accent,
        );
      }
    }
    font(10);
    ctx.fillStyle = soft;
    if (!spatial) {
      path(
        [
          [17, 33],
          [17, 16],
          [13, 22],
          [17, 16],
          [21, 22],
        ],
        soft,
        1.3,
      );
      ctx.fillText("N", 17, 44);
      const right = 16 + step * scale;
      path(
        [
          [16, h - 19],
          [16, h - 14],
          [right, h - 14],
          [right, h - 19],
        ],
        soft,
        1.2,
      );
      ctx.fillText(mm(step), (16 + right) / 2, h - 27);
    }
  }
  function endpoint(event) {
    const box = canvas.getBoundingClientRect();
    const dx = event.clientX - box.left - ox,
      dy = event.clientY - box.top - oy;
    return Math.hypot(dx, dy) <= 10 ? [0, 0] : [dx / scale, -dy / scale];
  }
  canvas.onclick = (event) => {
    if (!drawing()) return;
    cursor = null;
    container.dispatchEvent(new CustomEvent("endpoint", { detail: endpoint(event) }));
  };
  canvas.onpointerdown = (event) => {
    if (!spatial || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = event;
  };
  canvas.onpointermove = (event) => {
    if (drawing()) cursor = endpoint(event);
    else if (drag && spatial && event.pointerId === drag.pointerId) {
      yaw -= (event.clientX - drag.clientX) * 0.011;
      pitch = clamp(pitch + (event.clientY - drag.clientY) * 0.008, 0.18, 1.48);
      drag = event;
    } else return;
    render();
  };
  canvas.onpointerleave = () => {
    if (cursor) {
      cursor = null;
      render();
    }
  };
  canvas.onlostpointercapture = () => {
    drag = null;
    render();
  };
  const resize = new ResizeObserver(render);
  resize.observe(container);
  return {
    update(nextModel, nextRoom, mode) {
      model = nextModel;
      room = nextRoom;
      spatial = mode === "3d";
      yaw ??= (room.side === 1 ? Math.PI : 0) + 0.42;
      cursor = drag = null;
      canvas.setAttribute(
        "aria-label",
        (spatial ? "Room in 3D. Drag to orbit." : "Room plan. North is up.") +
          (room.visible
            ? room.walls.map((wall, i) => " W" + (i + 1) + " " + mm(wall.length)).join(".")
            : " Walls hidden."),
      );
      render();
    },
    destroy() {
      resize.disconnect();
      canvas.remove();
    },
  };
};
