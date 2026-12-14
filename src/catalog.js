// All lengths are millimetres measured along the screw axis, from under the head.
// Keep this catalog independent of the 3D renderer and of part orientation.
(() => {
  "use strict";
  const version = "studio-1";
  const inch = (n) => Number((n * 25.4).toFixed(6));

  // Woodworks Predevelopment, fixture E, p. 16 quotes the following chart row.
  // Only the stock, setting and screw length are taken from that row.
  const k4 = Object.freeze({
    id: "k4",
    label: "Kreg K4 · 3/4 in",
    source:
      "Kreg K4 manual (2025), p. 5 · 3/4 in stock and setting → 1-1/4 in screw",
    url: "https://www.kregtool.com/on/demandware.static/-/Library-Sites-RefArchSharedLibrary/default/dw1618c780/manuals/K4_2025.pdf#page=5",
    thickness: inch(3 / 4),
    length: inch(1 + 1 / 4),
    // Provisional section for the stepped drill. Verify with the physical jig.
    angle: 15,
    bore: inch(3 / 8),
    pilot: inch(1 / 8),
    // Studio v1 approach cylinder, not a model of a particular drill or guide.
    toolLength: 150,
    toolDiameter: 50,
  });

  const rules =
    "Studio v1 estimates head, point and thread profiles. Its provisional minimum embedment is two screw diameters of full thread. Verify on scrap before drilling.";
  const straight = [30, 20, 25, 35, 40, 45, 50].map((length) => ({
    id: "din7996-4x" + length,
    method: "straight",
    label: `4 × ${length} mm · Round head`,
    source:
      "DIN 7996 · Cross-recessed round head wood screw · provisional Studio v1 profile",
    url: "https://www.fasteners.eu/standards/DIN/7996/",
    length,
    diameter: 4,
    head: "Round",
    headDia: 8,
    headHeight: 3.1,
    thread: "Wood",
    threadLength: 0.6 * length,
    tip: 3,
  }));
  const pocket = [
    ["SML-F125", 7, 3.84, "fine", "hardwood"],
    ["SML-C125", 8, 4.17, "coarse", "softwood"],
  ].map(([id, gauge, diameter, thread, material]) => ({
    id,
    method: "pocket",
    label: `#${gauge} × 1-1/4 in · ${thread} · Maxi-Loc`,
    source: `${k4.source} · ${id} · provisional Studio v1 profile`,
    url: k4.url,
    length: k4.length,
    diameter,
    head: "Maxi-Loc washer",
    headDia: 9,
    headHeight: 3,
    thread,
    material,
    threadLength: 16,
    tip: 3,
  }));

  const catalog = [...straight, ...pocket].map(Object.freeze);
  function get(id) {
    return catalog.find((screw) => screw.id === id);
  }
  function list(method) {
    return catalog.filter((screw) => screw.method === method);
  }

  // travel runs from the head seat to the near face of the receiver.
  // available is the distance through that solid, measured along the same ray.
  // The receiving board's *length* and the pattern span are intentionally absent.
  function check(joint, { entryThickness, travel, available, material } = {}) {
    const errors = [];
    const review = [];
    const screw = get(joint.screw);
    let embedment = null;
    let clearance = null;
    let geometry = "Review";
    function result() {
      if (errors.length) geometry = "Does not fit";
      return {
        errors,
        review,
        geometry,
        embedment,
        clearance,
        status: errors.length
          ? "Does not fit"
          : review.length
            ? "Review"
            : geometry,
      };
    }
    if (!screw) {
      review.push("No catalog profile for this screw.");
      return result();
    }
    if (joint.method !== screw.method) {
      errors.push(`${screw.head} head is outside the selected joint family.`);
      return result();
    }
    const stock = ["Oak", "Maple", "Walnut"].includes(material)
      ? "hardwood"
      : ["Pine", "Fir", "Spruce"].includes(material)
        ? "softwood"
        : null;
    if (!stock) review.push("Confirm the receiving material and thread type.");
    else if (screw.material && screw.material !== stock)
      errors.push(
        `Choose ${stock === "hardwood" ? "fine" : "coarse"} thread for ${material}.`,
      );

    const isPocket = joint.method === "pocket";
    const knownJig = !isPocket || joint.jig === k4.id;
    if (isPocket) {
      if (!knownJig) {
        review.push(
          "Unsupported jig. Verify the bit, seat and tool access separately.",
        );
      } else {
        if (
          !Number.isFinite(entryThickness) ||
          Math.abs(entryThickness - k4.thickness) > 1e-6
        )
          review.push(
            "K4 chart coverage is limited to 3/4 in (19.05 mm) entry stock.",
          );
        review.push(
          `Verify the modeled step, seat, screw and Ø${k4.toolDiameter} × ${k4.toolLength} mm tool clearance.`,
        );
      }
    } else {
      review.push("Verify the DIN 7996 profile and pilot size on scrap.");
    }

    const bore = joint.bore ?? (isPocket ? k4.bore : undefined);
    const pilot = joint.pilot ?? (isPocket ? k4.pilot : undefined);
    const knownBore = Number.isFinite(bore) && bore > 0;
    if (!knownBore) review.push("Missing bore diameter.");
    else if (isPocket && bore < screw.headDia)
      errors.push("Pocket is narrower than the screw head.");
    else if (isPocket && (!(pilot > 0) || pilot >= screw.headDia))
      errors.push("The pocket needs a smaller stepped bore to seat the head.");
    else if (!isPocket && bore <= screw.diameter)
      errors.push("Clearance bore must exceed the shank diameter.");
    else if (!isPocket && bore >= screw.headDia)
      errors.push("No bearing surface remains under the head.");
    const oversizePilot = joint.pilotDepth > 0 && pilot >= screw.diameter;
    if (oversizePilot)
      review.push(
        "The oversized receiving pilot cannot engage threads along its depth.",
      );

    if (
      !Number.isFinite(travel) ||
      travel < 0 ||
      !Number.isFinite(available) ||
      available < 0
    ) {
      review.push("Measure seated travel and receiving depth.");
      return result();
    }
    if (knownBore && knownJig) geometry = "Fits";
    clearance = travel + available - screw.length;
    if (clearance < -1e-6)
      errors.push(
        `Tip protrudes ${(-clearance).toFixed(2)} mm beyond the receiver.`,
      );
    else if (clearance <= 1e-6)
      errors.push("Tip reaches the outer surface with no clearance.");

    // Intersect the usable thread interval with the receiver. A long unthreaded
    // neck, the tapered tip and any protrusion do not count toward engagement.
    const start = Math.max(
      travel + (oversizePilot ? joint.pilotDepth : 0),
      screw.length - screw.threadLength,
    );
    const end = Math.min(travel + available, screw.length - screw.tip);
    embedment = Math.max(0, end - start);
    const minimum = 2 * screw.diameter;
    if (embedment < minimum - 1e-6)
      errors.push(
        `Insufficient thread embedment · ${embedment.toFixed(2)} mm of ${minimum.toFixed(2)} mm required by Studio v1.`,
      );
    return result();
  }

  globalThis.Hardware = Object.freeze({ version, list, get, check, k4, rules });
})();
