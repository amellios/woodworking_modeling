(() => {
  const epsilon = 1e-7;
  const radians = Math.PI / 180;
  const add = ([x, y], [u, v]) => [x + u, y + v];
  const subtract = ([x, y], [u, v]) => [x - u, y - v];
  const scale = ([x, y], factor) => [x * factor, y * factor];
  const dot = ([x, y], [u, v]) => x * u + y * v;
  const cross = ([x, y], [u, v]) => x * v - y * u;
  const left = ([x, y]) => [-y, x];
  const signedDegrees = (angle) => (((angle % 360) + 540) % 360) - 180;
  const validSize = (value) =>
    Number.isFinite(value) && value >= 1 && value <= 50000;
  const validPosition = (value) =>
    Number.isFinite(value) && Math.abs(value) < 1e6;

  function direction(angle) {
    const theta = signedDegrees(angle) * radians;
    return [Math.cos(theta), Math.sin(theta)].map((value) =>
      Math.abs(value) < 1e-15 ? 0 : value,
    );
  }

  function wallGeometry(room) {
    if (!room || (room.side !== 1 && room.side !== -1))
      throw new Error(
        "Choose the left or right side of the wall path for the room.",
      );
    if (!Array.isArray(room.walls) || room.walls.length > 100)
      throw new Error("A room can contain up to 100 walls.");
    if (
      !validPosition(room.x) ||
      !validPosition(room.y) ||
      !Number.isFinite(room.angle)
    )
      throw new Error("Enter a valid room position and rotation.");
    if (typeof room.visible !== "boolean")
      throw new Error("The room visibility setting must be true or false.");

    let start = [0, 0];
    let heading = 0;
    const walls = room.walls.map((wall, index) => {
      const label = `Wall ${index + 1}`;
      if (!wall || ![wall.length, wall.thickness, wall.height].every(validSize))
        throw new Error(
          `${label} needs a length, thickness and height between 1 and 50,000 mm.`,
        );
      const { length, thickness, height, turn } = wall;
      if (!Number.isFinite(turn) || (index && Math.abs(turn) >= 180))
        throw new Error(
          `${label} needs a finite angle and must turn less than 180° at a join.`,
        );
      heading = signedDegrees(heading + turn);
      const axis = direction(heading);
      const inward = scale(left(axis), room.side);
      const end = add(start, scale(axis, length));
      const offset = scale(inward, -thickness);
      const segment = {
        start,
        end,
        axis,
        inward,
        length,
        height,
        thickness,
        heading,
        interior: index ? 180 - room.side * turn : null,
        outerStart: add(start, offset),
        outerEnd: add(end, offset),
      };
      start = end;
      return segment;
    });

    for (let index = 1; index < walls.length; index++) {
      joinWalls(walls[index - 1], walls[index]);
    }
    const first = walls[0];
    const last = walls.at(-1);
    const closed = walls.length >= 3 && Math.hypot(...last.end) < epsilon;
    if (closed) {
      last.outerEnd = add(last.outerEnd, subtract(first.start, last.end));
      last.end = first.start;
      first.interior =
        180 - room.side * signedDegrees(first.heading - last.heading);
      joinWalls(last, first);
    }

    for (const [index, wall] of walls.entries()) {
      if (dot(subtract(wall.outerEnd, wall.outerStart), wall.axis) <= epsilon)
        throw new Error(
          `Wall ${index + 1} is too short for the adjoining corners and thicknesses.`,
        );
      wall.polygon = [wall.start, wall.end, wall.outerEnd, wall.outerStart];
    }
    for (let firstIndex = 0; firstIndex < walls.length; firstIndex++) {
      for (
        let secondIndex = firstIndex + 1;
        secondIndex < walls.length;
        secondIndex++
      ) {
        const adjacent =
          secondIndex - firstIndex === 1 ||
          (closed && firstIndex === 0 && secondIndex === walls.length - 1);
        if (
          polygonsMeet(
            walls[firstIndex].polygon,
            walls[secondIndex].polygon,
            adjacent,
          )
        )
          throw new Error(
            `Walls ${firstIndex + 1} and ${secondIndex + 1} cross or overlap.`,
          );
      }
    }
    return walls;
  }

  function joinWalls(previous, next) {
    const determinant = cross(previous.axis, next.axis);
    if (Math.abs(determinant) < 1e-12) {
      if (dot(previous.axis, next.axis) < 0)
        throw new Error("Walls cannot turn back on themselves at a corner.");
      return;
    }
    const offset = subtract(next.outerStart, previous.outerEnd);
    const distance = cross(offset, next.axis) / determinant;
    const corner = add(previous.outerEnd, scale(previous.axis, distance));
    previous.outerEnd = corner;
    next.outerStart = corner;
  }

  function polygonsMeet(first, second, allowSharedBoundary) {
    for (const polygon of [first, second]) {
      for (const [index, point] of polygon.entries()) {
        const edge = subtract(polygon[(index + 1) % polygon.length], point);
        const axis = scale(left(edge), 1 / Math.hypot(...edge));
        const a = first.map((vertex) => dot(vertex, axis));
        const b = second.map((vertex) => dot(vertex, axis));
        const overlap =
          Math.min(Math.max(...a), Math.max(...b)) -
          Math.max(Math.min(...a), Math.min(...b));
        if (allowSharedBoundary ? overlap <= epsilon : overlap < -epsilon)
          return false;
      }
    }
    return true;
  }

  function piecePoints(piece) {
    const [length, width, thickness] = piece.d;
    if (piece.rod) {
      return Array.from({ length: 64 }, (_, index) => {
        const [y, z] = scale(direction((index * 360) / 64), width / 2);
        return [
          [-length / 2, y, z],
          [length / 2, y, z],
        ];
      }).flat();
    }

    return piece.r.flatMap((radius, index) => {
      const x = (index === 0 || index === 3 ? -1 : 1) * (length / 2 - radius);
      const z = (index < 2 ? -1 : 1) * (width / 2 - radius);
      const steps = radius ? 16 : 0;
      return Array.from({ length: steps + 1 }, (_, step) => {
        const [dx, dz] = scale(
          direction(180 + 90 * (index + step / 16)),
          radius,
        );
        return [
          [x + dx, -thickness / 2, z + dz],
          [x + dx, thickness / 2, z + dz],
        ];
      }).flat();
    });
  }

  function convexHull(points) {
    const sorted = points.slice().sort(([x, y], [u, v]) => x - u || y - v);
    const unique = sorted.filter(
      ([x, y], index) =>
        index === 0 || x !== sorted[index - 1][0] || y !== sorted[index - 1][1],
    );
    const half = (vertices) => {
      const hull = [];
      for (const point of vertices) {
        while (
          hull.length > 1 &&
          cross(
            subtract(hull.at(-1), hull.at(-2)),
            subtract(point, hull.at(-1)),
          ) <= epsilon
        )
          hull.pop();
        hull.push(point);
      }
      return hull.slice(0, -1);
    };
    return [...half(unique), ...half(unique.slice().reverse())];
  }

  function modelFootprints(pieces, angle, position) {
    if (!Array.isArray(pieces))
      throw new Error("The furniture piece list is invalid.");
    const [cos, sin] = direction(angle);
    return pieces.map((piece) => {
      const validVector = (value, size, check) =>
        Array.isArray(value) && value.length === size && value.every(check);
      if (
        !piece ||
        !validVector(piece.d, 3, validSize) ||
        !validVector(piece.p, 3, validPosition) ||
        !validVector(
          piece.r,
          4,
          (radius) => Number.isFinite(radius) && radius >= 0,
        ) ||
        !validVector(
          piece.o,
          3,
          (axis) =>
            Number.isInteger(axis) &&
            Math.abs(axis) >= 1 &&
            Math.abs(axis) <= 3,
        ) ||
        new Set(piece.o.map(Math.abs)).size !== 3
      )
        throw new Error(
          "A furniture piece has invalid dimensions, position or orientation.",
        );
      const invalidProfile = piece.rod
        ? piece.rod !== true ||
          piece.d[1] !== piece.d[2] ||
          piece.r.some((radius) => radius !== 0)
        : piece.r.some(
            (radius, index) =>
              radius + piece.r[(index + 1) % 4] > piece.d[index % 2] + epsilon,
          );
      if (invalidProfile)
        throw new Error("A furniture piece has an invalid profile.");

      let bottom = Infinity;
      let top = -Infinity;
      const projected = piecePoints(piece).map((point) => {
        const world = piece.p.slice();
        piece.o.forEach((axis, index) => {
          world[Math.abs(axis) - 1] += Math.sign(axis) * point[index];
        });
        const [east, height, z] = world;
        bottom = Math.min(bottom, height);
        top = Math.max(top, height);
        return add(position, [cos * east + sin * z, sin * east - cos * z]);
      });
      return { id: piece.id, polygon: convexHull(projected), bottom, top };
    });
  }

  function faceDepth(wall, footprints) {
    let depth = Infinity;
    for (const footprint of footprints) {
      if (footprint.top <= epsilon || footprint.bottom >= wall.height - epsilon)
        continue;
      const projected = footprint.polygon.map((point) => {
        const relative = subtract(point, wall.start);
        return [dot(relative, wall.axis), dot(relative, wall.inward)];
      });
      for (const [index, [along, normal]] of projected.entries()) {
        if (along >= -epsilon && along <= wall.length + epsilon)
          depth = Math.min(depth, normal);
        const [nextAlong, nextNormal] =
          projected[(index + 1) % projected.length];
        for (const cap of [0, wall.length]) {
          if (
            cap > Math.min(along, nextAlong) &&
            cap < Math.max(along, nextAlong)
          ) {
            const t = (cap - along) / (nextAlong - along);
            depth = Math.min(depth, normal + t * (nextNormal - normal));
          }
        }
      }
    }
    return Number.isFinite(depth)
      ? Math.abs(depth) <= epsilon
        ? 0
        : depth
      : null;
  }

  function compute(room, pieces) {
    const walls = wallGeometry(room);
    const footprints = modelFootprints(pieces, room.angle, [room.x, room.y]);
    return {
      walls: walls.map((wall) => {
        const { start, end, polygon, heading, interior, height, thickness } =
          wall;
        return {
          start,
          end,
          polygon,
          heading,
          interior,
          height,
          thickness,
          gap: faceDepth(wall, footprints),
        };
      }),
      footprints,
    };
  }

  function align(room, pieces, index, gap) {
    const wall = wallGeometry(room)[index];
    if (!Number.isInteger(index) || !wall)
      throw new Error("Choose a wall for alignment.");
    if (!Number.isFinite(gap))
      throw new Error("Enter a finite wall clearance.");
    const footprints = modelFootprints(pieces, wall.heading, [0, 0]);
    if (!footprints.length)
      throw new Error("Add furniture before aligning it to a wall.");
    const extents = footprints.flatMap(({ polygon }) =>
      polygon.map((point) => dot(point, wall.axis)),
    );
    const center = (Math.min(...extents) + Math.max(...extents)) / 2;
    const position = add(
      wall.start,
      scale(wall.axis, wall.length / 2 - center),
    );
    const centered = footprints.map((footprint) => ({
      ...footprint,
      polygon: footprint.polygon.map((point) => add(point, position)),
    }));
    const depth = faceDepth(wall, centered);
    if (depth === null)
      throw new Error("The furniture does not reach the selected wall face.");
    const [x, y] = add(position, scale(wall.inward, gap - depth));
    if (!validPosition(x) || !validPosition(y))
      throw new Error(
        "The aligned furniture position is outside the supported room range.",
      );
    return { x, y, angle: wall.heading };
  }

  globalThis.RoomGeometry = { compute, align };
})();
