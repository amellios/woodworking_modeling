(() => {
  const tolerance = 0.01;
  const contactTolerance = 0.05;
  const maxHoles = 24;
  const methods = ["straight", "pocket"];
  const faceNames = [
    ["Left", "Right"],
    ["Bottom", "Top"],
    ["Back", "Front"],
  ];
  const dimensions = (piece) => [piece.d[0], piece.d[2], piece.d[1]];
  const add = (a, b) => a.map((value, index) => value + b[index]);
  const subtract = (a, b) => a.map((value, index) => value - b[index]);
  const scale = (vector, amount) => vector.map((value) => value * amount);
  const dot = (a, b) =>
    a.reduce((sum, value, index) => sum + value * b[index], 0);
  const norm = (vector) => Math.hypot(...vector);
  const unit = (axis, sign = 1) =>
    [0, 1, 2].map((index) => (index === axis ? sign : 0));
  const along = (origin, direction, distance) =>
    add(origin, scale(direction, distance));
  const clamp = (value, lower, upper) =>
    Math.max(lower, Math.min(upper, value));
  const cross = ([x, y, z], [u, v, w]) => [
    y * w - z * v,
    z * u - x * w,
    x * v - y * u,
  ];
  const round = (value) => Number(value.toFixed(4));
  const partName = (id) => "B" + String(id).padStart(2, "0");
  const holeName = (id, index) =>
    "J" +
    String(id).padStart(2, "0") +
    "-H" +
    String(index + 1).padStart(2, "0");
  const faceName = (axis, sign) => faceNames[axis][sign > 0 ? 1 : 0];
  const hardware = () => globalThis.Hardware;

  function solid(piece) {
    const half = dimensions(piece).map((n) => n / 2);
    const axes = piece.o.map((axis) => Math.abs(axis) - 1);
    const signs = piece.o.map(Math.sign);
    const worldHalf = [0, 0, 0];
    axes.forEach((axis, index) => (worldHalf[axis] = half[index]));
    return {
      piece,
      half,
      axes,
      signs,
      min: subtract(piece.p, worldHalf),
      max: add(piece.p, worldHalf),
    };
  }

  function faceBounds(body, normal, sign) {
    const bounds = { min: body.min.slice(), max: body.max.slice() };
    const local = body.axes.indexOf(normal);
    if (local === 1) return bounds;
    const positive = sign * body.signs[local] > 0;
    const profile = body.piece.r;
    const [low, high] =
      local === 0
        ? positive
          ? [profile[1], profile[2]]
          : [profile[0], profile[3]]
        : positive
          ? [profile[3], profile[2]]
          : [profile[0], profile[1]];
    const other = local === 0 ? 2 : 0;
    const axis = body.axes[other];
    bounds.min[axis] += body.signs[other] > 0 ? low : high;
    bounds.max[axis] -= body.signs[other] > 0 ? high : low;
    return bounds;
  }

  function bodyDistance(body, point) {
    const relative = subtract(point, body.piece.p);
    const [x, y, z] = body.axes.map(
      (axis, index) => relative[axis] * body.signs[index],
    );
    const [a, b, c] = body.half;
    if (body.piece.rod)
      return extrusionDistance(Math.hypot(y, z) - b, Math.abs(x) - a);
    let profile = extrusionDistance(Math.abs(x) - a, Math.abs(z) - c);
    body.piece.r.forEach((radius, index) => {
      if (!radius) return;
      const localX = x * (index === 0 || index === 3 ? -1 : 1) - (a - radius);
      const localZ = z * (index < 2 ? -1 : 1) - (c - radius);
      if (localX > 0 && localZ > 0)
        profile = Math.hypot(localX, localZ) - radius;
    });
    return extrusionDistance(profile, Math.abs(y) - b);
  }

  function extrusionDistance(profile, axis) {
    return (
      Math.hypot(Math.max(0, profile), Math.max(0, axis)) +
      Math.min(0, Math.max(profile, axis))
    );
  }

  function contact(entry, receiver, method) {
    if (!entry || !receiver || entry.piece.rod || receiver.piece.rod)
      return null;
    let best = null;
    for (const normal of [0, 1, 2]) {
      if (method === "pocket" && normal === entry.axes[1]) continue;
      const sign = Math.sign(receiver.piece.p[normal] - entry.piece.p[normal]);
      if (!sign) continue;
      const plane = sign > 0 ? entry.max[normal] : entry.min[normal];
      const receiverPlane =
        sign > 0 ? receiver.min[normal] : receiver.max[normal];
      if (Math.abs(plane - receiverPlane) > contactTolerance) continue;
      const first = faceBounds(entry, normal, sign);
      const second = faceBounds(receiver, normal, -sign);
      const min = first.min.map((value, axis) =>
        Math.max(value, second.min[axis]),
      );
      const max = first.max.map((value, axis) =>
        Math.min(value, second.max[axis]),
      );
      const tangents = entry.axes.filter((axis) => axis !== normal);
      if (tangents.some((axis) => max[axis] - min[axis] <= tolerance)) continue;
      const [long, across] =
        method === "pocket"
          ? [tangents.find((axis) => axis !== entry.axes[1]), entry.axes[1]]
          : tangents.sort((a, b) => max[b] - min[b] - (max[a] - min[a]));
      const span = max[long] - min[long];
      const width = max[across] - min[across];
      const hasSharedFace = [0.05, 0.25, 0.5, 0.75, 0.95].some((u) =>
        [0.05, 0.25, 0.5, 0.75, 0.95].some((v) => {
          const point = [0, 0, 0];
          point[normal] = (plane + receiverPlane) / 2;
          point[long] = min[long] + u * span;
          point[across] = min[across] + v * width;
          return (
            bodyDistance(entry, point) <= contactTolerance &&
            bodyDistance(receiver, point) <= contactTolerance
          );
        }),
      );
      if (hasSharedFace && (!best || span * width > best.span * best.width)) {
        const longSign = entry.signs[entry.axes.indexOf(long)];
        const acrossSign = entry.signs[entry.axes.indexOf(across)];
        best = {
          normal,
          sign,
          plane,
          receiverPlane,
          long,
          across,
          span,
          width,
          min,
          max,
          longSign,
          acrossSign,
        };
      }
    }
    return best;
  }

  function pairs(project) {
    const bodies = project.b.map(solid);
    const result = [];
    for (const entry of bodies) {
      for (const receiver of bodies) {
        if (entry === receiver) continue;
        for (const method of methods) {
          if (contact(entry, receiver, method))
            result.push({
              entry: entry.piece.id,
              receiver: receiver.piece.id,
              method,
            });
        }
      }
    }
    return result;
  }

  function defaults(project, entryId, receiverId, method) {
    const entryPiece = project.b.find(({ id }) => id === entryId);
    const receiverPiece = project.b.find(({ id }) => id === receiverId);
    const entry = entryPiece && solid(entryPiece);
    const receiver = receiverPiece && solid(receiverPiece);
    const jointContact =
      methods.includes(method) && contact(entry, receiver, method);
    if (!jointContact)
      throw new Error("Choose two boards with a shared face for this joint.");
    const { normal, span, width } = jointContact;
    const pocket = method === "pocket";
    const stock = entry.half[1] * 2;
    const angle = ((hardware()?.k4?.angle ?? 15) * Math.PI) / 180;
    const options = hardware()?.list(method) || [];
    const material = receiverPiece.material;
    const preferred = ["Pine", "Fir", "Spruce"].includes(material)
      ? /coarse/i
      : /fine/i;
    let screw =
      options.find(({ thread }) => preferred.test(thread)) || options[0];
    const exit =
      (jointContact.min[jointContact.across] +
        jointContact.max[jointContact.across]) /
      2;
    const outer = (entry.signs[1] > 0 ? entry.max : entry.min)[
      jointContact.across
    ];
    const pocketTravel = Math.abs(exit - outer) / Math.sin(angle);
    const receiverTravel =
      (receiver.max[normal] - receiver.min[normal]) / Math.cos(angle);
    const seatTravel = Math.max(
      13,
      (screw?.length ?? 31.75) - receiverTravel + 2,
    );
    const joint = {
      id: Math.max(0, ...(project.joints || []).map(({ id }) => id)) + 1,
      entry: entryId,
      receiver: receiverId,
      method,
      ...(pocket ? { jig: "k4" } : {}),
      flip: false,
      count: 1,
      offset: round(span / 2),
      spacing: round(Math.max(1, span / 3)),
      across: round(width / 2),
      bore: pocket
        ? (hardware()?.k4?.bore ?? 9.525)
        : Math.max(4.5, screw?.diameter ?? 0),
      depth: pocket
        ? round(clamp(pocketTravel - seatTravel, 1, stock / Math.sin(angle)))
        : Number((entry.max[normal] - entry.min[normal]).toFixed(6)),
      pilot: pocket ? (hardware()?.k4?.pilot ?? 3.175) : 3,
      pilotDepth: 0,
      screw: screw?.id ?? "",
    };
    if (!pocket) {
      const path = pathAt(entry, jointContact, joint, joint.offset, 0);
      const travel = dot(subtract(path.receiverEntry, path.seat), path.axis);
      const available = receiverDepth(receiver, path.receiverEntry, path.axis);
      screw =
        options.find(
          ({ id }) =>
            !hardware().check(
              { ...joint, screw: id },
              {
                entryThickness: stock,
                travel,
                available,
                material,
              },
            ).errors.length,
        ) || screw;
      joint.screw = screw?.id ?? "";
    }
    return joint;
  }

  function validate(project) {
    if (project.joints === undefined) return;
    if (!Array.isArray(project.joints) || project.joints.length > 100)
      throw new Error("A project can contain up to 100 drilled joints.");
    const ids = new Set(project.b.map(({ id }) => id));
    const joints = new Set();
    for (const [index, joint] of project.joints.entries()) {
      const label = "Drilled joint " + (index + 1);
      if (
        !joint ||
        !Number.isSafeInteger(joint.id) ||
        joint.id < 1 ||
        joints.has(joint.id)
      )
        throw new Error(label + " has an invalid or repeated ID.");
      joints.add(joint.id);
      if (
        !ids.has(joint.entry) ||
        !ids.has(joint.receiver) ||
        joint.entry === joint.receiver
      )
        throw new Error(label + " needs two different existing piece IDs.");
      if (
        !methods.includes(joint.method) ||
        typeof joint.flip !== "boolean" ||
        typeof joint.screw !== "string" ||
        (joint.jig !== undefined && typeof joint.jig !== "string")
      )
        throw new Error(label + " has an invalid method or hardware setting.");
      if (
        !Number.isInteger(joint.count) ||
        joint.count < 1 ||
        joint.count > maxHoles
      )
        throw new Error(label + " needs between 1 and 24 holes.");
      for (const field of [
        "offset",
        "spacing",
        "across",
        "bore",
        "depth",
        "pilot",
        "pilotDepth",
      ]) {
        const value = joint[field];
        const positive =
          field === "spacing" || field === "bore" || field === "depth";
        if (
          !Number.isFinite(value) ||
          value < 0 ||
          value > 50000 ||
          (positive && value === 0)
        )
          throw new Error(label + " has an invalid " + field + " measurement.");
      }
    }
  }

  function pathAt(entry, jointContact, joint, position, angle) {
    const {
      normal,
      sign,
      plane,
      receiverPlane,
      long,
      across,
      width,
      min,
      max,
      longSign,
      acrossSign,
    } = jointContact;
    const exit = [0, 0, 0];
    const pocket = joint.method === "pocket";
    const measuredAcross =
      !pocket && joint.flip ? width - joint.across : joint.across;
    exit[normal] = plane;
    exit[long] = (longSign > 0 ? min[long] : max[long]) + longSign * position;
    exit[across] =
      (acrossSign > 0 ? min[across] : max[across]) +
      acrossSign * measuredAcross;
    const entryNormal = pocket ? across : normal;
    const entrySign = pocket ? entry.signs[1] * (joint.flip ? -1 : 1) : -sign;
    const entryPlane =
      entrySign > 0 ? entry.max[entryNormal] : entry.min[entryNormal];
    const axis = pocket
      ? add(
          unit(normal, sign * Math.cos(angle)),
          unit(across, -entrySign * Math.sin(angle)),
        )
      : unit(normal, sign);
    const entryTravel = (exit[entryNormal] - entryPlane) / axis[entryNormal];
    const start = along(exit, axis, -entryTravel);
    const receiverEntry = along(
      exit,
      axis,
      (receiverPlane - plane) / axis[normal],
    );
    const seat = pocket ? along(start, axis, joint.depth) : start;
    return {
      exit,
      start,
      axis,
      seat,
      receiverEntry,
      entryTravel,
      entryNormal,
      entrySign,
      entryPlane,
    };
  }

  function receiverDepth(receiver, start, axis) {
    if (bodyDistance(receiver, start) > contactTolerance) return 0;
    let lower = 0;
    let upper = norm(dimensions(receiver.piece));
    for (let iteration = 0; iteration < 32; iteration++) {
      const middle = (lower + upper) / 2;
      if (bodyDistance(receiver, along(start, axis, middle)) <= 0)
        lower = middle;
      else upper = middle;
    }
    return lower;
  }

  function envelopeInside(body, start, end, axis, radius, openFaces = []) {
    const first = cross(axis, Math.abs(axis[0]) > 0.8 ? unit(1) : unit(0));
    const u = scale(first, 1 / norm(first));
    const v = cross(axis, u);
    const distance = norm(subtract(end, start));
    const rings = clamp(Math.ceil(distance / Math.max(1, radius)), 1, 64);
    const rim = Array.from({ length: radius ? 16 : 1 }, (_, index) => {
      const angle = (index * Math.PI) / 8;
      return add(
        scale(u, radius * Math.cos(angle)),
        scale(v, radius * Math.sin(angle)),
      );
    });
    for (let index = 0; index <= rings; index++) {
      const center = along(start, subtract(end, start), index / rings);
      for (const offset of rim) {
        const point = add(center, offset);
        for (const [faceAxis, faceSign, plane] of openFaces) {
          if ((point[faceAxis] - plane) * faceSign > 0) point[faceAxis] = plane;
        }
        if (bodyDistance(body, point) > contactTolerance) return false;
      }
    }
    return true;
  }

  function segmentHits(body, start, end, radius) {
    if (
      body.min.some(
        (value, axis) =>
          Math.max(start[axis], end[axis]) + radius < value ||
          Math.min(start[axis], end[axis]) - radius > body.max[axis],
      )
    )
      return false;
    const distance = norm(subtract(end, start));
    const hits = (a, b, length) => {
      const middle = scale(add(a, b), 0.5);
      const separation = bodyDistance(body, middle) - radius;
      if (separation < -tolerance) return true;
      if (separation > length / 2 || length < 0.25) return false;
      return hits(a, middle, length / 2) || hits(middle, b, length / 2);
    };
    return hits(start, end, distance);
  }

  function solve(project, bodies, joint) {
    const entryIndex = project.b.findIndex(({ id }) => id === joint.entry);
    const receiverIndex = project.b.findIndex(
      ({ id }) => id === joint.receiver,
    );
    const stage = Math.max(entryIndex, receiverIndex) + 1;
    const entry = bodies[entryIndex];
    const receiver = bodies[receiverIndex];
    const pair = contact(entry, receiver, joint.method);
    const pocket = joint.method === "pocket";
    const catalog = hardware();
    const profile =
      pocket && catalog && joint.jig === catalog.k4.id ? catalog.k4 : null;
    const angle = pocket ? (profile?.angle ?? 15) : 0;
    const label = partName(joint.entry) + " → " + partName(joint.receiver);
    const result = {
      joint,
      stage,
      span: pair?.span ?? 0,
      width: pair?.width ?? 0,
      face: "",
      datum: "",
      across: joint.across,
      angle,
      candidates: [],
      revision: null,
      holes: [],
      issues: [],
      status: "Fits",
      geometry: "Fits",
    };
    if (!pair) {
      result.issues.push(
        label + ": the boards no longer share a usable mating face.",
      );
      result.holes = Array.from({ length: joint.count }, (_, index) => ({
        id: holeName(joint.id, index),
        position: joint.offset + index * joint.spacing,
        issues: result.issues.slice(),
        status: "Does not fit",
        geometry: "Does not fit",
      }));
      result.status = result.geometry = "Does not fit";
      return result;
    }
    const firstPath = pathAt(
      entry,
      pair,
      joint,
      joint.offset,
      (angle * Math.PI) / 180,
    );
    result.face = faceName(firstPath.entryNormal, firstPath.entrySign);
    result.datum =
      "From the " +
      faceName(pair.long, -pair.longSign).toLowerCase() +
      " end of the shared strip toward " +
      faceName(pair.long, pair.longSign).toLowerCase() +
      "; across from " +
      faceName(
        pair.across,
        !pocket && joint.flip ? pair.acrossSign : -pair.acrossSign,
      ).toLowerCase() +
      ".";
    const screw = catalog?.get(joint.screw);
    const diameter = Math.max(joint.bore, joint.pilot, screw?.headDia ?? 0);
    const margin = diameter / 2;
    const minSpacing = Math.max(diameter, 1);
    if (
      pair.span >= 2 * margin + (joint.count - 1) * minSpacing &&
      pair.width >= 2 * margin
    ) {
      const spacing =
        joint.count > 1
          ? clamp(
              joint.spacing,
              minSpacing,
              (pair.span - 2 * margin) / (joint.count - 1),
            )
          : joint.spacing;
      const offset = clamp(
        joint.offset,
        margin,
        pair.span - margin - (joint.count - 1) * spacing,
      );
      const across = clamp(joint.across, margin, pair.width - margin);
      if (
        Math.abs(spacing - joint.spacing) > tolerance ||
        Math.abs(offset - joint.offset) > tolerance ||
        Math.abs(across - joint.across) > tolerance
      )
        result.revision = {
          spacing: round(spacing),
          offset: round(offset),
          across: round(across),
        };
    }
    result.holes = Array.from({ length: joint.count }, (_, index) => {
      const position = joint.offset + index * joint.spacing;
      const id = holeName(joint.id, index);
      const errors = [];
      const review = [];
      const fail = (message) => errors.push(label + " " + id + ": " + message);
      const reconsider = (message) =>
        review.push(label + " " + id + ": " + message);
      const path = pathAt(
        entry,
        pair,
        joint,
        position,
        (angle * Math.PI) / 180,
      );
      const {
        start,
        exit,
        seat,
        receiverEntry,
        axis,
        entryTravel,
        entryNormal,
        entrySign,
        entryPlane,
      } = path;
      const boreEnd = along(start, axis, joint.depth);
      const pilotEnd = along(receiverEntry, axis, joint.pilotDepth);
      const travel = dot(subtract(receiverEntry, seat), axis);
      const available = receiverDepth(receiver, receiverEntry, axis);
      const tip = screw ? along(seat, axis, screw.length) : null;
      const toolLength = pocket ? profile?.toolLength : undefined;
      const toolDiameter = pocket ? profile?.toolDiameter : undefined;
      const toolStart = toolLength ? along(start, axis, -toolLength) : null;
      const entryOpen = [
        [entryNormal, entrySign, entryPlane],
        [pair.normal, pair.sign, pair.plane],
      ];
      const receiverOpen = [[pair.normal, -pair.sign, pair.receiverPlane]];
      if (position < 0 || position > pair.span || joint.across > pair.width)
        fail("The hole center is outside the shared strip.");
      if (
        position < margin - tolerance ||
        position > pair.span - margin + tolerance
      )
        fail("There is too little end margin for the drilled envelope.");
      if (joint.count > 1 && joint.spacing < minSpacing - tolerance)
        fail(
          "The hole spacing lets neighboring drill or head envelopes overlap.",
        );
      if (
        pocket &&
        (entryTravel <= 0 || joint.depth >= entryTravel - tolerance)
      )
        fail(
          "The pocket seat must remain in the entry board before the mating face.",
        );
      if (!pocket && Math.abs(joint.depth - entryTravel) > contactTolerance)
        fail(
          "The clearance bore must reach the mating face without entering the receiver.",
        );
      if (
        !envelopeInside(entry, start, boreEnd, axis, joint.bore / 2, entryOpen)
      )
        fail(
          "The clearance bore breaks through an entry-board edge or rounded corner.",
        );
      if (
        pocket &&
        !envelopeInside(entry, seat, exit, axis, joint.pilot / 2, entryOpen)
      )
        fail(
          "The stepped bore breaks through an entry-board edge or rounded corner.",
        );
      if (pocket && (joint.pilot <= 0 || joint.pilot >= joint.bore))
        fail("The stepped bore needs a smaller, positive pilot diameter.");
      if (pocket && !profile)
        reconsider(
          "Tool access and settings for this jig have no verified profile.",
        );
      if (
        pocket &&
        profile &&
        (Math.abs(joint.bore - profile.bore) > tolerance ||
          Math.abs(joint.pilot - profile.pilot) > tolerance)
      )
        reconsider("The selected bore dimensions differ from the jig profile.");
      if (joint.pilotDepth > 0) {
        if (joint.pilot <= 0)
          fail("Specify a pilot diameter to drill a receiving pilot.");
        else if (
          !envelopeInside(
            receiver,
            receiverEntry,
            pilotEnd,
            axis,
            joint.pilot / 2,
            receiverOpen,
          )
        )
          fail("The receiving pilot exits the board or crosses an edge.");
      }
      let geometry = screw && (!pocket || profile) ? "Fits" : "Review";
      if (screw) {
        if (
          pocket &&
          !envelopeInside(
            entry,
            along(seat, axis, -screw.headHeight),
            seat,
            axis,
            screw.headDia / 2,
          )
        )
          fail("The screw head cannot seat fully inside the pocket.");
        if (
          pocket &&
          !envelopeInside(
            entry,
            seat,
            exit,
            axis,
            screw.diameter / 2,
            entryOpen,
          )
        )
          fail("The screw shank exits the entry board outside the joint.");
        if (
          available <= tolerance ||
          bodyDistance(receiver, receiverEntry) > contactTolerance
        )
          fail("The screw does not enter the receiving face.");
        if (dot(subtract(tip, receiverEntry), axis) > tolerance) {
          const shaftEnd = along(
            seat,
            axis,
            Math.max(travel, screw.length - (screw.tip ?? 0)),
          );
          if (
            !envelopeInside(
              receiver,
              receiverEntry,
              shaftEnd,
              axis,
              screw.diameter / 2,
              receiverOpen,
            ) ||
            bodyDistance(receiver, tip) > contactTolerance
          )
            fail("The screw tip or shaft breaks through the receiving board.");
        }
        const rule = catalog?.check(joint, {
          entryThickness: entry.half[1] * 2,
          travel,
          available,
          material: receiver.piece.material,
        });
        rule?.errors.forEach(fail);
        rule?.review.forEach(reconsider);
        if (rule?.geometry === "Review") geometry = "Review";
      } else {
        reconsider(
          "Choose a documented screw to check head seating and embedment.",
        );
      }
      const segments = [
        { start, end: boreEnd, radius: joint.bore / 2, type: "Drill" },
        ...(pocket
          ? [
              {
                start: seat,
                end: pilotEnd,
                radius: joint.pilot / 2,
                type: "Drill",
              },
            ]
          : []),
        ...(!pocket && joint.pilotDepth > 0
          ? [
              {
                start: receiverEntry,
                end: pilotEnd,
                radius: joint.pilot / 2,
                type: "Drill",
              },
            ]
          : []),
        ...(tip
          ? [
              {
                start: seat,
                end: tip,
                radius: screw.diameter / 2,
                type: "Screw",
              },
            ]
          : []),
        ...(screw
          ? [
              {
                start: along(seat, axis, -screw.headHeight),
                end: seat,
                radius: screw.headDia / 2,
                type: "Head",
              },
            ]
          : []),
        ...(toolStart
          ? [
              {
                start: toolStart,
                end: start,
                radius: toolDiameter / 2,
                type: "Tool",
              },
            ]
          : []),
      ];
      for (const [index, obstacle] of bodies.entries()) {
        if (obstacle === entry) continue;
        for (const segment of segments) {
          const installed = segment.type === "Head" || segment.type === "Screw";
          if (index + 1 > stage && !installed) continue;
          if (
            obstacle === receiver &&
            segment.type !== "Tool" &&
            segment.type !== "Head"
          )
            continue;
          if (segmentHits(obstacle, segment.start, segment.end, segment.radius))
            fail(
              segment.type +
                " collides with " +
                partName(obstacle.piece.id) +
                " at stage " +
                Math.max(stage, index + 1) +
                ".",
            );
        }
      }
      return {
        id,
        position,
        across: joint.across,
        entry: start,
        exit,
        seat,
        tip,
        axis,
        boreEnd,
        pilotEnd,
        toolStart,
        pilotStart: pocket ? seat : receiverEntry,
        boreDiameter: joint.bore,
        pilotDiameter: joint.pilot,
        bore: joint.bore,
        pilot: joint.pilot,
        headDiameter: screw?.headDia ?? 0,
        headHeight: screw?.headHeight ?? 0,
        screwDiameter: screw?.diameter ?? 0,
        tipLength: screw?.tip ?? 0,
        toolDiameter: toolDiameter ?? 0,
        travel,
        available,
        screwLength: screw?.length ?? 0,
        issues: [...errors, ...review],
        status: errors.length
          ? "Does not fit"
          : review.length
            ? "Review"
            : "Fits",
        geometry: errors.length ? "Does not fit" : geometry,
        segments,
      };
    });
    updateStatus(result);
    return result;
  }

  function updateStatus(result) {
    result.issues = [...new Set(result.holes.flatMap(({ issues }) => issues))];
    result.status = result.holes.some(({ status }) => status === "Does not fit")
      ? "Does not fit"
      : result.holes.some(({ status }) => status === "Review")
        ? "Review"
        : "Fits";
    result.geometry = result.holes.some(
      ({ geometry }) => geometry === "Does not fit",
    )
      ? "Does not fit"
      : result.holes.some(({ geometry }) => geometry === "Review")
        ? "Review"
        : "Fits";
  }

  function segmentDistance(first, second) {
    const u = subtract(first.end, first.start);
    const v = subtract(second.end, second.start);
    const w = subtract(first.start, second.start);
    const a = dot(u, u),
      b = dot(u, v),
      c = dot(v, v),
      d = dot(u, w),
      e = dot(v, w);
    const determinant = a * c - b * b;
    const pointSegment = (point, segment, vector, lengthSquared) =>
      norm(
        subtract(
          point,
          along(
            segment.start,
            vector,
            lengthSquared > 0
              ? clamp(
                  dot(subtract(point, segment.start), vector) / lengthSquared,
                  0,
                  1,
                )
              : 0,
          ),
        ),
      );
    let distance = Math.min(
      pointSegment(first.start, second, v, c),
      pointSegment(first.end, second, v, c),
      pointSegment(second.start, first, u, a),
      pointSegment(second.end, first, u, a),
    );
    if (determinant > 1e-8) {
      const s = (b * e - c * d) / determinant;
      const t = (a * e - b * d) / determinant;
      if (s > 0 && s < 1 && t > 0 && t < 1)
        distance = Math.min(
          distance,
          norm(subtract(along(first.start, u, s), along(second.start, v, t))),
        );
    }
    return distance;
  }

  function positionedHoles(result) {
    return result.holes
      .filter(({ segments }) => segments)
      .map((hole) => ({ result, hole }));
  }

  function holesIntersect(first, second) {
    const sameStage = first.result.stage === second.result.stage;
    const earlier = first.result.stage <= second.result.stage ? first : second;
    const later = earlier === first ? second : first;
    return earlier.hole.segments.some((installed) =>
      later.hole.segments.some((operation) => {
        const permanent = (segment) =>
          segment.type === "Screw" || segment.type === "Head";
        if (
          !permanent(installed) &&
          !(sameStage && permanent(operation)) &&
          !(installed.type === "Drill" && operation.type === "Drill")
        )
          return false;
        const clearance = installed.radius + operation.radius;
        if (
          installed.start.some(
            (value, axis) =>
              Math.max(value, installed.end[axis]) + clearance <
                Math.min(operation.start[axis], operation.end[axis]) ||
              Math.min(value, installed.end[axis]) - clearance >
                Math.max(operation.start[axis], operation.end[axis]),
          )
        )
          return false;
        return segmentDistance(installed, operation) < clearance - tolerance;
      }),
    );
  }

  function markIntersection(one, other) {
    const { entry, receiver } = one.result.joint;
    one.hole.issues.unshift(
      partName(entry) +
        " → " +
        partName(receiver) +
        " " +
        one.hole.id +
        ": the drilled or screw envelope intersects " +
        other.hole.id +
        ".",
    );
    one.hole.status = one.hole.geometry = "Does not fit";
  }

  function evaluate(
    project,
    joints = project.joints || [],
    { candidates = true } = {},
  ) {
    const bodies = project.b.map(solid);
    const results = joints.map((joint) => solve(project, bodies, joint));
    const installed = results.flatMap(positionedHoles);
    for (const [index, first] of installed.entries()) {
      for (let j = index + 1; j < installed.length; j++) {
        const second = installed[j];
        if (!holesIntersect(first, second)) continue;
        markIntersection(first, second);
        markIntersection(second, first);
      }
    }
    for (const result of results) {
      updateStatus(result);
      if (candidates && result.span > 0) {
        result.candidates = (hardware()?.list(result.joint.method) || []).map(
          ({ id }) => {
            if (id === result.joint.screw)
              return {
                id,
                status: result.status,
                geometry: result.geometry,
                issues: result.issues,
              };
            const alternative = solve(project, bodies, {
              ...result.joint,
              screw: id,
            });
            if (alternative.geometry !== "Does not fit") {
              for (const preview of positionedHoles(alternative)) {
                for (const other of installed) {
                  if (other.result !== result && holesIntersect(preview, other))
                    markIntersection(preview, other);
                }
              }
              updateStatus(alternative);
            }
            return {
              id,
              status: alternative.status,
              geometry: alternative.geometry,
              issues: alternative.issues,
            };
          },
        );
      }
    }
    for (const { hole } of installed) delete hole.segments;
    return results;
  }

  globalThis.Joints = { pairs, defaults, validate, evaluate };
})();
