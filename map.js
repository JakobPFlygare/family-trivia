/*
 * World map for map questions: Natural Earth countries (world-atlas, via jsDelivr),
 * drawn as SVG in the Equal Earth projection. No libraries. World views use the
 * 1:110m countries; zoomed-in views use 1:50m coastlines plus map-detail.json
 * (state/province borders, lakes and rivers, built by tools/build-map-detail.py)
 * and a faint grid, so places are easier to pin down. The country data is
 * fetched once and kept in localStorage, so later games work offline.
 */
window.WorldMap = (() => {
  const SRC = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
  const KEY = "familyTrivia.world";
  const SRC50 = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";
  const KEY50 = "familyTrivia.world50";
  const DETAIL = "map-detail.json?v=1";
  const ZOOMED = 100; // views narrower than this many degrees of longitude get the detail
  let countries = null, fine = null, detail = null;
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
      const all = rings.flat();
      const b = [Math.min(...all.map((p) => p[0])), Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[0])), Math.max(...all.map((p) => p[1]))];
      return { name: g.properties.name, d, c, b, rings };
    });
  }

  // map-detail.json: { a: borders, l: lakes, r: rivers }, each line delta-encoded
  // hundredths of a degree [x0, y0, dx, dy, ...].
  function decodeDetail(j) {
    const layer = (lines, cls, close) => lines.map((e) => {
      let x = 0, y = 0;
      const pts = [];
      for (let i = 0; i < e.length; i += 2) pts.push([(x += e[i]) / 100, (y += e[i + 1]) / 100]);
      const b = [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))];
      return { cls, b, d: "M" + pts.map(([lon, lat]) => project(lon, lat).map((v) => v.toFixed(2)).join(",")).join("L") + (close ? "Z" : "") };
    });
    return [...layer(j.l || [], "lake", true), ...layer(j.r || [], "river", false), ...layer(j.a || [], "adm", false)];
  }

  async function cached(src, key) {
    let text = null;
    try { text = localStorage.getItem(key); } catch { /* ignore */ }
    if (!text) {
      const r = await fetch(src);
      if (!r.ok) throw new Error("map " + r.status);
      text = await r.text();
      try { localStorage.setItem(key, text); } catch { /* storage full: fetch again next time */ }
    }
    return text;
  }
  const land = (list) => list.filter((c) => c.name !== "Antarctica" && c.name !== "Fr. S. Antarctic Lands");

  function load() {
    if (countries) return Promise.resolve(countries);
    if (loading) return loading;
    loading = (async () => {
      // The finer coastlines and the detail layer are extras: without them maps still draw.
      const [main, f50, det] = await Promise.all([
        cached(SRC, KEY),
        cached(SRC50, KEY50).catch(() => null),
        fetch(DETAIL).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      ]);
      countries = land(decode(JSON.parse(main)));
      try { fine = f50 && land(decode(JSON.parse(f50))); } catch { fine = null; }
      try { detail = det && decodeDetail(det); } catch { detail = null; }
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
   * route: [from, to] ({ lat, lon }) draws the shortest way between two places.
   * head: extra room at the top, as a share of the height, for pins near the edge.
   * tag is drawn inside the pin; label (answer) is drawn beside it. Zone countries get
   * the zone's class (its colour); boxes are drawn as tinted outlines over the land.
   */
  // The country a point lies in (ray casting over its rings), or null at sea.
  function countryAt(lon, lat) {
    const list = fine || countries || [];
    for (const c of list) {
      if (lon < c.b[0] || lon > c.b[2] || lat < c.b[1] || lat > c.b[3]) continue;
      let inside = false;
      for (const r of c.rings)
        for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
          const [xi, yi] = r[i], [xj, yj] = r[j];
          if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
        }
      if (inside) return c.name;
    }
    return null;
  }

  // The shortest way between two points, about every 25 km, as [lon, lat].
  function path(a, b) {
    const rad = Math.PI / 180;
    const vec = (p) => [Math.cos(p.lat * rad) * Math.cos(p.lon * rad), Math.cos(p.lat * rad) * Math.sin(p.lon * rad), Math.sin(p.lat * rad)];
    const A = vec(a), B = vec(b), w = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]), n = Math.ceil((w * 6371) / 25);
    return Array.from({ length: n + 1 }, (_, i) => {
      const s = Math.sin((1 - i / n) * w) / Math.sin(w), e = Math.sin((i / n) * w) / Math.sin(w);
      const [x, y, z] = A.map((v, k) => s * v + e * B[k]);
      return [Math.atan2(y, x) / rad, Math.asin(z) / rad];
    });
  }
  // The countries that path crosses.
  const crossed = (a, b) => [...new Set(path(a, b).map(([lon, lat]) => countryAt(lon, lat) || countryAt(lon + 360, lat)).filter(Boolean))];
  // A view that holds the whole path, at least as wide as high.
  function frame(a, b) {
    const p = path(a, b), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
    const y0 = Math.min(...ys), y1 = Math.max(...ys), pad = Math.max(5, (y1 - y0) * 0.09);
    const s = Math.max(-57, y0 - pad), n = Math.min(84, y1 + pad);
    const mid = (Math.min(...xs) + Math.max(...xs)) / 2, half = Math.max((Math.max(...xs) - Math.min(...xs)) / 2 + 10, (n - s) * 0.5);
    return [Math.max(-170, mid - half), s, Math.min(180, mid + half), n];
  }

  function svg({ view = [-170, -57, 180, 80], highlight = [], pins = [], zones = [], route = null, head = 0, boxW = 800, boxH = 600 }) {
    let [vx, vy, vw, vh] = viewBox(view);
    vy -= vh * head;
    vh *= 1 + head;
    const hl = new Set(highlight);
    const span = view[2] - view[0];
    const zoomed = span <= ZOOMED;
    const near = (b) => b[2] >= view[0] - 3 && b[0] <= view[2] + 3 && b[3] >= view[1] - 3 && b[1] <= view[3] + 3;
    const zoneOf = new Map(zones.flatMap((z) => members(z).map((c) => [c, z.cls])));
    // Pins keep a fixed on-screen size (≈13 px phone, ≈17 px iPad) whatever the zoom.
    const shownW = Math.min(boxW, (boxH * vw) / vh);
    const r = (vw / shownW) * (boxW >= 700 ? 17 : 13);
    // No <title> on countries: a hover tooltip would give the answer away.
    const shapes = zoomed && fine ? fine.filter((c) => near(c.b)) : countries;
    const landPaths = shapes
      .map((c) => `<path d="${c.d}" class="${hl.has(c.name) ? "hl" : zoneOf.get(c.name) || ""}"/>`)
      .join("");
    // State/province borders only help to tell cities apart inside one country; on maps
    // about several countries they look like extra countries, so those get country borders only.
    const inOne = (() => {
      if (highlight.length || zones.length || pins.length < 2) return false;
      // Coastal cities can fall just offshore of the simplified outline: skip those.
      const homes = pins.map((p) => countryAt(p.lon, p.lat)).filter((h) => h != null);
      return homes.length >= 2 && homes.every((h) => h === homes[0]);
    })();
    const extra = zoomed && detail
      ? detail.filter((x) => near(x.b) && (x.cls !== "adm" || inOne)).map((x) => `<path class="${x.cls}" d="${x.d}"/>`).join("")
      : "";
    // Faint latitude/longitude grid, drawn under the land.
    const step = span > ZOOMED ? 30 : span > 40 ? 10 : 5;
    let grat = "";
    const la0 = Math.max(-85, Math.floor(view[1] / step) * step - step), la1 = Math.min(85, Math.ceil(view[3] / step) * step + step);
    const lo0 = Math.floor(view[0] / step) * step - step, lo1 = Math.ceil(view[2] / step) * step + step;
    const line = (pts) => "M" + pts.map(([a, b]) => project(a, b).map((v) => v.toFixed(2)).join(",")).join("L");
    for (let lo = lo0; lo <= lo1; lo += step) grat += line(Array.from({ length: 21 }, (_, i) => [lo, la0 + ((la1 - la0) * i) / 20]));
    for (let la = la0; la <= la1; la += step) grat += line(Array.from({ length: 41 }, (_, i) => [lo0 + ((lo1 - lo0) * i) / 40, la]));
    const boxes = zones
      .filter((z) => z.box || z.circle)
      .map((z) => `<path class="zbox ${z.cls}" d="${z.box ? boxPath(z.box) : circlePath(z.circle)}"/>`)
      .join("");
    const way = route ? `<path class="route" d="${line(path(...route))}"/>` : "";
    // Pins are teardrops: the lettered head floats above and the point touches the exact
    // spot, so the place itself stays visible. Zone markers are big round discs.
    const pts = pins.map((p) => {
      const [x, y] = project(p.lon, p.lat);
      const zone = /zpin/.test(p.cls || "");
      const pr = zone ? r * 1.5 : r;
      const cy = zone ? y : y - r * 1.9;
      return { ...p, x, y, cy, pr, zone, box: [x - pr, cy - pr, x + pr, zone ? cy + pr : y] };
    });
    const marks = pts
      .map(({ x, y, cy, pr, zone, tag, cls }) => {
        const head = zone
          ? `<circle cx="${x}" cy="${cy}" r="${pr}"/>`
          : `<path class="tip" d="M${x},${y}L${x - pr * 0.85},${cy + pr * 0.53}A${pr},${pr} 0 1 1 ${x + pr * 0.85},${cy + pr * 0.53}Z"/>`;
        return `<g class="pin ${cls || ""}">${head}
          <text x="${x}" y="${cy + pr * 0.42}" font-size="${pr * 1.15}" text-anchor="middle">${esc(tag)}</text></g>`;
      })
      .join("");

    // Answer labels (only where there is room for them): try right, left, above,
    // below each pin and keep the first spot that overlaps no pin or earlier label.
    let labels = "";
    if (boxW >= 600) {
      const fs = r * 1.25;
      const taken = pts.map((p) => p.box);
      const hit = (b) => taken.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
      const inside = (b) => b[0] >= vx && b[2] <= vx + vw && b[1] >= vy && b[3] <= vy + vh;
      for (const { x, cy, box, label } of pts.filter((p) => p.label)) {
        const w = String(label).length * fs * 0.6, h = fs * 1.1;
        const spots = [
          [x + r * 1.4, cy - h / 2],
          [x - r * 1.4 - w, cy - h / 2],
          [x - w / 2, box[1] - r * 0.2 - h],
          [x - w / 2, box[3] + r * 0.2],
        ];
        const boxes = spots.map(([lx, ly]) => [lx, ly, lx + w, ly + h]);
        const b = boxes.find((bx) => inside(bx) && !hit(bx)) || boxes.find(inside) || boxes[0];
        taken.push(b);
        labels += `<text class="pin-label" x="${b[0]}" y="${b[1] + h * 0.8}" font-size="${fs}" stroke-width="${r * 0.35}">${esc(label)}</text>`;
      }
    }
    return `<svg viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid meet" role="img">
      <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" class="sea"/><path class="grat" d="${grat}"/>${landPaths}${extra}${boxes}${way}${marks}${labels}</svg>`;
  }

  // Countries as one plain path in any projection: xy([lon, lat]) gives the point to draw.
  // Used to outline a country on a satellite picture. "" when none of them is known.
  function outline(list, xy) {
    return (fine || countries || []).filter((c) => list.includes(c.name))
      .map((c) => c.rings.map((r) => "M" + r.map((p) => xy(p).map((v) => v.toFixed(1)).join(",")).join("L") + "Z").join("")).join("");
  }

  const names = () => (countries || []).map((c) => c.name);
  return { load, svg, outline, names, members, crossed, frame, sources: [SRC, SRC50, DETAIL] };
})();
