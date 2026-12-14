globalThis.createFastenerView = function createFastenerView({
  scene,
  Group,
  Mesh,
  CylinderGeometry,
  Material,
  Vector3,
  GreaterDepth = 6,
}) {
  const colors = {
    Fits: 0x14746c,
    Review: 0xaa6100,
    "Does not fit": 0xbf3155,
  };
  const layer = new Group();
  layer.name = "Fastener paths";
  scene.add(layer);

  const up = new Vector3(0, 1, 0);
  const geometries = new Map();
  const materials = new Map();
  const placements = [];
  const ignoreRaycast = () => {};

  function getGeometry(shape) {
    if (!geometries.has(shape)) {
      const top = shape === "tip" ? 0 : 1;
      const bottom = shape === "head" ? 0.62 : 1;
      geometries.set(shape, new CylinderGeometry(top, bottom, 1, 12));
    }
    return geometries.get(shape);
  }

  function getMaterials(status, drill) {
    const key = status + (drill ? " bore" : " screw");
    if (!materials.has(key)) {
      const settings = {
        color: colors[status],
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      };
      materials.set(key, [
        // The first pass shows only fragments behind the opaque furniture.
        new Material({
          ...settings,
          opacity: drill ? 0.19 : 0.52,
          depthFunc: GreaterDepth,
        }),
        new Material({ ...settings, opacity: drill ? 0.27 : 0.91 }),
      ]);
    }
    return materials.get(key);
  }

  function segment(group, label, shape, start, end, radius, style, order) {
    const axis = new Vector3().subVectors(end, start);
    const length = axis.length();
    if (!(length > 0 && radius > 0)) return;
    axis.divideScalar(length);
    for (const [pass, material] of style.entries()) {
      const mesh = new Mesh(getGeometry(shape), material);
      mesh.name = label;
      mesh.position.addVectors(start, end).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(up, axis);
      mesh.scale.set(radius, length, radius);
      mesh.renderOrder = order + pass;
      mesh.raycast = ignoreRaycast;
      group.add(mesh);
    }
  }

  function addHole(group, hole, status) {
    const {
      entry,
      exit,
      seat,
      tip,
      boreEnd,
      pilotEnd,
      headDiameter,
      screwDiameter,
    } = hole;
    const screw = getMaterials(status, false);
    const drill = getMaterials(status, true);
    const boreRadius = (hole.boreDiameter ?? screwDiameter) / 2;
    const pilotRadius = (hole.pilotDiameter ?? screwDiameter * 0.66) / 2;
    if (entry && boreEnd) {
      segment(
        group,
        "Bore",
        "cylinder",
        new Vector3(...entry),
        new Vector3(...boreEnd),
        boreRadius,
        drill,
        10,
      );
    }
    const pilotStart = hole.pilotStart ?? exit;
    if (pilotStart && pilotEnd) {
      segment(
        group,
        "Pilot hole",
        "cylinder",
        new Vector3(...pilotStart),
        new Vector3(...pilotEnd),
        pilotRadius,
        drill,
        10,
      );
    }
    if (!seat || !tip) return;
    const base = new Vector3(...seat);
    const point = new Vector3(...tip);
    const axis = new Vector3().subVectors(point, base);
    const length = axis.length();
    if (!(length > 0)) return;
    axis.divideScalar(length);
    const tipLength = Math.min(length * 0.25, screwDiameter * 1.2);
    const tipBase = point.clone().addScaledVector(axis, -tipLength);
    const headTop = base.clone().addScaledVector(axis, -headDiameter * 0.24);
    const shankRadius = screwDiameter * 0.27;
    segment(
      group,
      "Screw shank",
      "cylinder",
      base,
      tipBase,
      shankRadius,
      screw,
      12,
    );
    segment(group, "Screw tip", "tip", tipBase, point, shankRadius, screw, 12);
    segment(
      group,
      "Screw head",
      "head",
      base,
      headTop,
      headDiameter / 2,
      screw,
      12,
    );
  }

  function clear() {
    layer.clear();
    placements.length = 0;
    for (const geometry of geometries.values()) geometry.dispose();
    for (const pair of materials.values())
      for (const material of pair) material.dispose();
    geometries.clear();
    materials.clear();
  }

  function syncPositions() {
    for (const { group, entryMesh, assembledPosition } of placements) {
      group.position.subVectors(entryMesh.position, assembledPosition);
    }
  }

  function update(results, meshes, mode, step) {
    clear();
    if (!results.length) return;
    const byId = new Map(meshes.map((mesh) => [mesh.userData.id, mesh]));
    for (const result of results) {
      if (mode === "Steps" && result.stage !== step) continue;
      const entryMesh = byId.get(result.joint.entry);
      if (
        !entryMesh ||
        !byId.has(result.joint.receiver) ||
        !result.holes.length
      )
        continue;
      const group = new Group();
      const assembledPosition = entryMesh.userData.assembledPosition;
      for (const hole of result.holes) addHole(group, hole, result.status);
      layer.add(group);
      placements.push({
        group,
        entryMesh,
        assembledPosition: assembledPosition
          ? new Vector3(...assembledPosition)
          : entryMesh.position.clone(),
      });
    }
    syncPositions();
  }

  update.syncPositions = syncPositions;
  return update;
};
