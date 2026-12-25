// A shop crosscuts each length first, then trims its width and thickness.
// Dimensions are actual millimetres, with the first axis along the grain.
(() => {
  "use strict";
  const round = (n) => Number(n.toFixed(6));
  const widths = [
    [2, 1.5],
    [3, 2.5],
    [4, 3.5],
    [6, 5.5],
    [8, 7.25],
    [10, 9.25],
    [12, 11.25],
  ];
  const sections = [1, 2].flatMap((nominal) =>
    widths.map(([name, inches]) => ({
      name: nominal + "×" + name,
      width: round(inches * 25.4),
      thickness: nominal === 1 ? 19.05 : 38.1,
    })),
  );
  sections.push({ name: "4×4", width: 88.9, thickness: 88.9 });

  function sizes(piece, maxFeet) {
    const [, w, t] = piece.d;
    const profiles = piece.rod
      ? [{ name: "Ø" + w + " mm dowel", width: w, thickness: t }]
      : sections;
    const lengths = piece.rod ? [3, 4, 6, 8] : [6, 8, 10, 12, 16];
    return profiles
      .flatMap((profile) =>
        lengths
          .filter((feet) => feet <= maxFeet)
          .map((feet) => {
            const length = round(304.8 * feet);
            return {
              ...profile,
              feet,
              length,
              volume: length * profile.width * profile.thickness,
            };
          }),
      )
      .sort((a, b) => a.volume - b.volume || a.length - b.length);
  }

  function fits(stock, piece, crosscutsOnly) {
    if (piece.rod) return true; // Dowels are grouped by exact diameter.
    const [, w, t] = piece.d;
    const width = Math.max(w, t),
      thickness = Math.min(w, t);
    return crosscutsOnly
      ? stock.width === width && stock.thickness === thickness
      : stock.width >= width && stock.thickness >= thickness;
  }

  // Enumerate feasible subsets on one stick, then partition the group.
  // Requiring the first remaining part avoids permutations of the same plan.
  function optimal(parts, catalog, kerf, crosscutsOnly) {
    const count = 1 << parts.length;
    const options = new Array(count);
    const best = [{ volume: 0, sticks: 0 }];
    for (let mask = 1; mask < count; mask++) {
      const first = mask & -mask;
      const piece = parts[Math.log2(first)];
      const rest = options[mask ^ first];
      const used = round(piece.d[0] + (rest ? rest.used + kerf : 0));
      const candidates = (rest ? rest.candidates : catalog).filter(
        (s) => s.length >= used && fits(s, piece, crosscutsOnly),
      );
      const stock = candidates[0];
      options[mask] = { used, candidates };
      if (stock) best[mask] = { volume: stock.volume, sticks: 1, subset: mask };
      for (let sub = (mask - 1) & mask; sub; sub = (sub - 1) & mask) {
        if (!(sub & first)) continue;
        const choice = options[sub].candidates[0];
        if (!choice) continue;
        const tail = best[mask ^ sub];
        const volume = choice.volume + tail.volume;
        const sticks = tail.sticks + 1;
        const current = best[mask];
        if (
          !current ||
          volume < current.volume - 1e-5 ||
          (Math.abs(volume - current.volume) < 1e-5 && sticks < current.sticks)
        )
          best[mask] = { volume, sticks, subset: sub };
      }
    }
    const plan = [];
    for (let mask = count - 1; mask;) {
      const { subset } = best[mask];
      const { used, candidates } = options[subset];
      plan.push({
        stock: candidates[0],
        used,
        parts: parts.filter((_, i) => subset & (1 << i)),
      });
      mask ^= subset;
    }
    return plan;
  }

  // Repeated cuts only need a count, so even a large batch can be solved exactly.
  function repeated(parts, catalog, kerf, crosscutsOnly) {
    const sizes = catalog.filter((s) => fits(s, parts[0], crosscutsOnly));
    const best = [{ volume: 0, sticks: 0 }];
    for (let n = 1; n <= parts.length; n++) {
      for (let qty = 1; qty <= n; qty++) {
        const used = round(qty * parts[0].d[0] + (qty - 1) * kerf);
        const stock = sizes.find((s) => s.length >= used);
        if (!stock) break;
        const tail = best[n - qty];
        const volume = stock.volume + tail.volume;
        const sticks = 1 + tail.sticks;
        if (
          !best[n] ||
          volume < best[n].volume - 1e-5 ||
          (Math.abs(volume - best[n].volume) < 1e-5 && sticks < best[n].sticks)
        )
          best[n] = { volume, sticks, qty, used, stock };
      }
    }
    const plan = [];
    for (let n = parts.length; n;) {
      const { qty, used, stock } = best[n];
      plan.push({ stock, used, parts: parts.slice(n - qty, n) });
      n -= qty;
    }
    return plan.reverse();
  }

  // Bound interactive work for large groups. Re-evaluate the purchase size
  // when adding a part, including the option of starting a new board.
  function greedy(parts, catalog, kerf, crosscutsOnly) {
    const plan = [];
    for (const part of [...parts].sort((a, b) => b.d[0] - a.d[0])) {
      let target,
        next,
        cost = Infinity;
      for (const stick of [...plan, null]) {
        const used = round(part.d[0] + (stick ? stick.used + kerf : 0));
        const candidates = (stick?.candidates || catalog).filter(
          (s) => s.length >= used && fits(s, part, crosscutsOnly),
        );
        const stock = candidates[0];
        if (!stock) continue;
        const extra = stock.volume - (stick?.stock.volume || 0);
        if (extra < cost) {
          cost = extra;
          target = stick;
          next = { stock, used, candidates };
        }
      }
      if (!target) {
        target = { parts: [] };
        plan.push(target);
      }
      Object.assign(target, next);
      target.parts.push(part);
    }
    return plan;
  }

  function plan(
    pieces,
    { kerf = 3, maxFeet = 16, crosscutsOnly = false } = {},
  ) {
    const groups = new Map(),
      orders = [];
    let approximate = false;
    for (const piece of pieces) {
      const material = piece.material || "Unspecified";
      const key = JSON.stringify([material, piece.rod ? piece.d[1] : null]);
      if (!groups.has(key)) groups.set(key, { material, parts: [] });
      groups.get(key).parts.push(piece);
    }
    for (const { material, parts } of groups.values()) {
      const sample = parts[0];
      const catalog = sizes(sample, maxFeet);
      const standard = parts.filter((p) => {
        if (
          catalog.some((s) => s.length >= p.d[0] && fits(s, p, crosscutsOnly))
        )
          return true;
        orders.push({ material, parts: [p], custom: true, used: p.d[0] });
        return false;
      });
      if (!standard.length) continue;
      const identical = standard.every((p) =>
        p.d.every((v, i) => v === standard[0].d[i]),
      );
      const solve = identical
        ? repeated
        : standard.length > 12
          ? greedy
          : optimal;
      approximate ||= solve === greedy;
      for (const { stock, used, parts: cuts } of solve(
        standard,
        catalog,
        kerf,
        crosscutsOnly,
      ))
        orders.push({
          material,
          stock,
          used,
          parts: cuts,
          remaining: round(stock.length - used),
        });
    }
    return { orders, approximate };
  }
  globalThis.StockPlanner = Object.freeze({ plan });
})();
