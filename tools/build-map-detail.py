"""Builds map-detail.json: state/province borders, lakes and rivers for zoomed-in maps.

Source: Natural Earth 1:10m (public domain), downloaded into a folder:
  ne_10m_admin_1_states_provinces_lines, ne_10m_lakes, ne_10m_rivers_lake_centerlines (.geojson)
from https://github.com/nvkelso/natural-earth-vector/tree/master/geojson

Lines are simplified (Douglas-Peucker) and stored as integer hundredths of a degree,
delta-encoded: [x0, y0, dx1, dy1, ...]. Run: python3 tools/build-map-detail.py ~/ne-src
"""
import json, sys, math

SRC = sys.argv[1] if len(sys.argv) > 1 else "."
TOL = {"a": 0.04, "l": 0.02, "r": 0.03}  # degrees


def dp(pts, tol):
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        i, j = stack.pop()
        (x1, y1), (x2, y2) = pts[i], pts[j]
        dx, dy = x2 - x1, y2 - y1
        n = math.hypot(dx, dy)
        best, k = -1, -1
        for m in range(i + 1, j):
            x, y = pts[m]
            d = abs(dy * (x - x1) - dx * (y - y1)) / n if n else math.hypot(x - x1, y - y1)
            if d > best:
                best, k = d, m
        if best > tol:
            keep[k] = True
            stack += [(i, k), (k, j)]
    return [p for p, f in zip(pts, keep) if f]


def enc(pts):
    out, px, py = [], 0, 0
    for x, y in pts:
        ix, iy = round(x * 100), round(y * 100)
        if out and ix == px and iy == py:
            continue
        out += [ix - px, iy - py] if out else [ix, iy]
        px, py = ix, iy
    return out if len(out) >= 4 else None


def lines(geom):
    t, c = geom["type"], geom["coordinates"]
    if t == "LineString": return [c]
    if t == "MultiLineString": return c
    if t == "Polygon": return c
    if t == "MultiPolygon": return [r for p in c for r in p]
    return []


def layer(name, keep, key):
    feats = json.load(open(f"{SRC}/{name}.geojson"))["features"]
    out = []
    for f in feats:
        if f["geometry"] and keep(f["properties"]):
            for ln in lines(f["geometry"]):
                e = enc(dp([tuple(p[:2]) for p in ln], TOL[key]))
                if e:
                    out.append(e)
    return out


detail = {
    # a: state/province/county borders, l: lakes (outlines), r: big rivers
    "a": layer("ne_10m_admin_1_states_provinces_lines", lambda p: p["FEATURECLA"] == "Admin-1 boundary" and p["MIN_ZOOM"] <= 7, "a"),
    "l": layer("ne_10m_lakes", lambda p: p["scalerank"] <= 5 and p["featurecla"] != "Reservoir", "l"),
    "r": layer("ne_10m_rivers_lake_centerlines", lambda p: p["scalerank"] <= 5 and p["featurecla"] == "River", "r"),
}
s = json.dumps(detail, separators=(",", ":"))
open("map-detail.json", "w").write(s)
print({k: len(v) for k, v in detail.items()}, round(len(s) / 1024), "KB")
