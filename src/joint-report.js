// Keep the same hole identifiers and measurements on paper and at the bench.
globalThis.JointReport = (() => {
  const escape = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  const board = (id) => "B" + String(id).padStart(2, "0");
  const label = (j) =>
    "J" +
    String(j.id).padStart(2, "0") +
    " · " +
    board(j.entry) +
    " → " +
    board(j.receiver);
  const mm = (value) =>
    Number.isFinite(value) ? +value.toFixed(6) + " mm" : "—";
  const source = (joint) => {
    const spec = Hardware.get(joint.screw);
    return [
      spec?.source || "Unknown fastener",
      joint.method === "pocket"
        ? (joint.jig ?? "k4") === "k4"
          ? spec?.source?.includes(Hardware.k4.source)
            ? null
            : Hardware.k4.source
          : "Unverified jig"
        : null,
    ]
      .filter(Boolean)
      .join(" · ");
  };
  const issues = (results) =>
    results
      .filter((r) => r.status !== "Fits")
      .map((r) => {
        const failed = r.holes.filter((h) => h.status === "Does not fit");
        // Report every failing hole before the general catalog reminders.
        const reasons = failed.length
          ? failed.map((h) => h.issues[0])
          : [r.issues[0]];
        return [label(r.joint), r.status, ...new Set(reasons)]
          .filter(Boolean)
          .join(" · ");
      });
  function breakdown(r) {
    const j = r.joint;
    const spec = Hardware.get(j.screw);
    const pocket = j.method === "pocket";
    const jig = pocket && (j.jig ?? "k4") === "k4" ? Hardware.k4 : null;
    const flags = r.issues.filter(
      (reason) => !r.holes.some((h) => h.issues.includes(reason)),
    );
    const jigText = pocket
      ? jig
        ? jig.label + " · " + jig.angle + "°"
        : "Unsupported jig"
      : "Straight";
    return `<div class="joint-record">
      <strong>${label(j)} · Stage ${r.stage}</strong>
      <b class="joint-state" data-pass="${r.status === "Fits"}">${escape(r.status)}</b>
      <p>Geometry · ${escape(r.geometry)}</p>
      <p>${escape(jigText)} · ${escape(r.face || "Check entry face")}<br>
      ${j.count} × ${escape(spec?.label || j.screw)}</p>
      <p>${escape(r.datum || "Check the contact before measuring.")} · Across ${mm(r.across ?? j.across)}</p>
      <p>${pocket ? "Stepped bore" : "Clearance"} Ø${mm(j.bore)} × ${mm(j.depth)}${pocket ? " · Reduced step Ø" + mm(j.pilot) : ""} · Receiver pilot ${j.pilot && j.pilotDepth ? "Ø" + mm(j.pilot) + " × " + mm(j.pilotDepth) : "none"}</p>
      ${flags.length ? '<ul class="joint-flags">' + flags.map((f) => "<li>" + escape(f) + "</li>").join("") + "</ul>" : ""}
      <ol class="hole-list">${r.holes.map((h) => `<li><b>${escape(h.id)}</b> · ${mm(h.position)}${h.issues.length ? " — " + h.issues.map(escape).join(" · ") : ""}</li>`).join("")}</ol>
      <small>${escape(source(j))}</small>
    </div>`;
  }
  function html(results) {
    if (!results.length) return "";
    const totals = new Map();
    for (const { joint } of results)
      totals.set(joint.screw, (totals.get(joint.screw) || 0) + joint.count);
    return `<div class="joint-report">
      <h2>Drilling &amp; hardware</h2>
      ${Array.from(totals, ([id, count]) => `<div>${count} × ${escape(Hardware.get(id)?.label || id)}</div>`).join("")}
      <p>Check the actual stock and hardware before drilling. Fit covers geometry only. Resolve flagged holes before use.</p>
      ${[...results]
        .sort((a, b) => a.stage - b.stage)
        .map(breakdown)
        .join("")}
    </div>`;
  }
  return { html, issues, source, label };
})();
