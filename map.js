/*
 * World map for map questions: Natural Earth 1:110m countries (world-atlas,
 * via jsDelivr), drawn as SVG in the Equal Earth projection. No libraries.
 * The data is fetched once and kept in localStorage, so later games work
 * offline.
 */
window.WorldMap = (() => {
  const SRC = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
  const KEY = "familyTrivia.world";
  let countries = null;
  let loading = null;

  // Equal Earth projection (Šavrič, Patterson & Jenny 2018). Output y grows downward.
  const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2;
  function project(lon, lat) {
    const l = (lon * Math.PI) / 180;
    const t = Math.asin(M * Math.sin((lat * Math.PI) / 180));
    const t2 = t * t, t6 = t2 * t2 * t2;
    const x = (l * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)));
    const y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
    return [x * 100, -y * 100];
  }

  // Minimal TopoJSON decoder for the countries object.
  function decode(topo) {
    const [sx, sy] = topo.transform.scale;
    const [tx, ty] = topo.transform.translate;
    const arcs = topo.arcs.map((arc) => {
      let x = 0, y = 0;
      return arc.map(([dx, dy]) => [(x += dx) * sx + tx, (y += dy) * sy + ty]);
    });
    const ring = (ids) => {
      const pts = [];
      ids.forEach((i, k) => {
        const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i];
        a.forEach((p, j) => { if (j > 0 || k === 0) pts.push(p); });
      });
      return pts;
    };
    return topo.objects.countries.geometries.map((g) => {
      const polys = g.type === "Polygon" ? [g.arcs] : g.type === "MultiPolygon" ? g.arcs : [];
      // Rings that straddle the 180° meridian (Fiji, eastern Russia) would draw a line
      // across the whole map; shift their western half east of 180° instead.
      const rings = polys.flatMap((poly) => poly.map(ring)).map((r) =>
        r.some((p, i) => i > 0 && Math.abs(p[0] - r[i - 1][0]) > 180) ? r.map(([lon, lat]) => [lon < 0 ? lon + 360 : lon, lat]) : r
      );
      const d = rings
        .map((r) => "M" + r.map(([lon, lat]) => project(lon, lat).map((v) => v.toFixed(2)).join(",")).join("L") + "Z")
        .join("");
      // Rough centre (mean of the biggest ring), used to pick the countries inside a zone's area.
      const big = rings.reduce((a, r) => (r.length > a.length ? r : a), []);
      const c = big.length ? [big.reduce((s, p) => s + p[0], 0) / big.length, big.reduce((s, p) => s + p[1], 0) / big.length] : [0, 0];
      return { name: g.properties.name, d, c };
    });
  }

  function load() {
    if (countries) return Promise.resolve(countries);
    if (loading) return loading;
    loading = (async () => {
      let text = null;
      try { text = localStorage.getItem(KEY); } catch { /* ignore */ }
      if (!text) {
        const r = await fetch(SRC);
        if (!r.ok) throw new Error("map " + r.status);
        text = await r.text();
        try { localStorage.setItem(KEY, text); } catch { /* storage full: fetch again next time */ }
      }
      countries = decode(JSON.parse(text)).filter((c) => c.name !== "Antarctica" && c.name !== "Fr. S. Antarctic Lands");
      return countries;
    })();
    loading.catch(() => (loading = null));
    return loading;
  }

  // view = [lonMin, latMin, lonMax, latMax]; samples the edges because the projection curves.
  function viewBox(view) {
    const [x0, y0, x1, y1] = view;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (let i = 0; i <= 20; i++) {
      const lon = x0 + ((x1 - x0) * i) / 20, lat = y0 + ((y1 - y0) * i) / 20;
      for (const [a, b] of [[lon, y0], [lon, y1], [x0, lat], [x1, lat]]) {
        const [x, y] = project(a, b);
        minX = Math.min(minX, x); maxX = Math.max(maxX, x);
        minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      }
    }
    return [minX, minY, maxX - minX, maxY - minY];
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // A lon/lat box as a projected outline; edges are sampled because the projection curves them.
  function boxPath([w, s, e, n]) {
    const pts = [];
    for (let i = 0; i <= 24; i++) pts.push(project(w + ((e - w) * i) / 24, n));
    for (let i = 0; i <= 24; i++) pts.push(project(e, n + ((s - n) * i) / 24));
    for (let i = 0; i <= 24; i++) pts.push(project(e + ((w - e) * i) / 24, s));
    for (let i = 0; i <= 24; i++) pts.push(project(w, s + ((n - s) * i) / 24));
    return "M" + pts.map((p) => p.map((v) => v.toFixed(2)).join(",")).join("L") + "Z";
  }

  // A circle of radius km around [lon, lat], following the Earth's curve.
  function circlePath([lon0, lat0, km]) {
    const R = 6371, d = km / R, la = (lat0 * Math.PI) / 180, lo = (lon0 * Math.PI) / 180, pts = [];
    for (let i = 0; i <= 120; i++) {
      const b = (i / 120) * 2 * Math.PI;
      const lat = Math.asin(Math.sin(la) * Math.cos(d) + Math.cos(la) * Math.sin(d) * Math.cos(b));
      const lon = lo + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(la), Math.cos(d) - Math.sin(la) * Math.sin(lat));
      pts.push(project((lon * 180) / Math.PI, (lat * 180) / Math.PI));
    }
    return "M" + pts.map((p) => p.map((v) => v.toFixed(2)).join(",")).join("L") + "Z";
  }

  // The countries a zone colours: its list, plus every country centred inside `within`
  // ([lonW, latS, lonE, latN]), plus `add`, minus `drop`.
  function members(z) {
    const set = new Set(z.countries || []);
    if (z.within) {
      const [w, s, e, n] = z.within;
      for (const c of countries || []) if (c.c[0] >= w && c.c[0] <= e && c.c[1] >= s && c.c[1] <= n) set.add(c.name);
    }
    (z.add || []).forEach((n) => set.add(n));
    (z.drop || []).forEach((n) => set.delete(n));
    return [...set];
  }

  /*
   * opts: view, highlight (array of country names), pins: [{ lat, lon, tag, label, cls }],
   * zones: [{ countries?, within?, add?, drop?, box?: [lonW, latS, lonE, latN], circle?: [lon, lat, km], cls }].
   * tag is drawn inside the pin; label (answer) is drawn beside it. Zone countries get
   * the zone's class (its colour); boxes are drawn as tinted outlines over the land.
   */
  function svg({ view = [-170, -57, 180, 80], highlight = [], pins = [], zones = [], boxW = 800, boxH = 600 }) {
    const [vx, vy, vw, vh] = viewBox(view);
    const hl = new Set(highlight);
    const zoneOf = new Map(zones.flatMap((z) => members(z).map((c) => [c, z.cls])));
    // Pins keep a fixed on-screen size (≈13 px phone, ≈17 px iPad) whatever the zoom.
    const shownW = Math.min(boxW, (boxH * vw) / vh);
    const r = (vw / shownW) * (boxW >= 700 ? 17 : 13);
    const land = countries
      .map((c) => `<path d="${c.d}" class="${hl.has(c.name) ? "hl" : zoneOf.get(c.name) || ""}"><title>${esc(c.name)}</title></path>`)
      .join("");
    const boxes = zones
      .filter((z) => z.box || z.circle)
      .map((z) => `<path class="zbox ${z.cls}" d="${z.box ? boxPath(z.box) : circlePath(z.circle)}"/>`)
      .join("");
    const pts = pins.map((p) => ({ ...p, xy: project(p.lon, p.lat) }));
    const marks = pts
      .map(({ xy: [x, y], tag, cls }) => {
        const pr = /zpin/.test(cls || "") ? r * 1.5 : r; // zone markers are bigger than pins
        return `<g class="pin ${cls || ""}"><circle cx="${x}" cy="${y}" r="${pr}"/>
          <text x="${x}" y="${y + pr * 0.42}" font-size="${pr * 1.15}" text-anchor="middle">${esc(tag)}</text></g>`;
      })
      .join("");

    // Answer labels (only where there is room for them): try right, left, above,
    // below each pin and keep the first spot that overlaps no pin or earlier label.
    let labels = "";
    if (boxW >= 600) {
      const fs = r * 1.25;
      const taken = pts.map(({ xy: [x, y], cls }) => { const pr = /zpin/.test(cls || "") ? r * 1.5 : r; return [x - pr, y - pr, x + pr, y + pr]; });
      const hit = (b) => taken.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
      const inside = (b) => b[0] >= vx && b[2] <= vx + vw && b[1] >= vy && b[3] <= vy + vh;
      for (const { xy: [x, y], label } of pts.filter((p) => p.label)) {
        const w = String(label).length * fs * 0.6, h = fs * 1.1;
        const spots = [
          [x + r * 1.9, y - h / 2],
          [x - r * 1.9 - w, y - h / 2],
          [x - w / 2, y - r * 1.2 - h],
          [x - w / 2, y + r * 1.2],
        ];
        const boxes = spots.map(([lx, ly]) => [lx, ly, lx + w, ly + h]);
        const b = boxes.find((bx) => inside(bx) && !hit(bx)) || boxes.find(inside) || boxes[0];
        taken.push(b);
        labels += `<text class="pin-label" x="${b[0]}" y="${b[1] + h * 0.8}" font-size="${fs}" stroke-width="${r * 0.35}">${esc(label)}</text>`;
      }
    }
    return `<svg viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid meet" role="img">
      <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" class="sea"/>${land}${boxes}${marks}${labels}</svg>`;
  }

  const names = () => (countries || []).map((c) => c.name);
  return { load, svg, names, members };
})();
