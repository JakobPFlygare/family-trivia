#!/usr/bin/env python3
"""Builds img/sat/<day|night>-<id>.jpg for the Satellite questions in questions-countries.js.

Each picture is stitched from free map tiles around the question's `box` (west, south, east,
north), with a little margin and widened to the picture's shape (1200 x 750):
  day    Sentinel-2 cloudless 2023 by EOX (s2maps.eu), CC BY-NC-SA 4.0, contains modified
         Copernicus Sentinel data 2023 (the 2016 release has streaks over Ireland and India)
  night  NASA Black Marble 2016 via NASA GIBS, public domain
Tiles are cached in ~/.cache/family-trivia-tiles, so changing a box and running again is quick.

  python3 tools/build-sat-pictures.py                  # build missing pictures
  python3 tools/build-sat-pictures.py --force day-japan night-iran   # rebuild some
"""
import math
import pathlib
import re
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = pathlib.Path.home() / ".cache" / "family-trivia-tiles"
W, H = 1200, 750
MARGIN = 1.12
SOURCES = {  # tile URL, deepest zoom
    "day": ("https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2023_3857/default/g/{z}/{y}/{x}.jpg", 14),
    "night": ("https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png", 8),
}


def merc(lon, lat):
    r = math.radians(lat)
    return (lon + 180) / 360, (1 - math.log(math.tan(r) + 1 / math.cos(r)) / math.pi) / 2


def tile(kind, z, x, y):
    n = 2 ** z
    if not 0 <= y < n:
        return None
    x %= n
    path = CACHE / ("day-2023" if kind == "day" else kind) / f"{z}-{x}-{y}"
    if not path.exists():
        url = SOURCES[kind][0].format(z=z, x=x, y=y)
        req = urllib.request.Request(url, headers={"User-Agent": "family-trivia-builder"})
        for attempt in range(4):
            try:
                data = urllib.request.urlopen(req, timeout=30).read()
                break
            except Exception:
                if attempt == 3:
                    raise
                time.sleep(2 * (attempt + 1))
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    im = Image.open(path).convert("RGB")
    return im if im.size == (256, 256) else im.resize((256, 256))


def build(kind, name, box):
    w, s, e, n = box
    x0, y1 = merc(w, s)
    x1, y0 = merc(e, n)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    fw = max(x1 - x0, (y1 - y0) * W / H) * MARGIN
    fh = fw * H / W
    z = min(SOURCES[kind][1], max(1, math.ceil(math.log2(W / (fw * 256)))))
    scale = 256 * 2 ** z
    px0, py0, pw, ph = (cx - fw / 2) * scale, (cy - fh / 2) * scale, fw * scale, fh * scale
    tx0, ty0 = math.floor(px0 / 256), math.floor(py0 / 256)
    tx1, ty1 = math.floor((px0 + pw) / 256), math.floor((py0 + ph) / 256)
    canvas = Image.new("RGB", ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256))
    jobs = [(tx, ty) for tx in range(tx0, tx1 + 1) for ty in range(ty0, ty1 + 1)]
    with ThreadPoolExecutor(4) as pool:
        for (tx, ty), im in zip(jobs, pool.map(lambda j: tile(kind, z, *j), jobs)):
            if im:
                canvas.paste(im, ((tx - tx0) * 256, (ty - ty0) * 256))
    ox, oy = px0 - tx0 * 256, py0 - ty0 * 256
    pic = canvas.crop((round(ox), round(oy), round(ox + pw), round(oy + ph))).resize((W, H), Image.LANCZOS)
    out = ROOT / "img" / "sat" / f"{kind}-{name}.jpg"
    out.parent.mkdir(parents=True, exist_ok=True)
    pic.save(out, quality=82, optimize=True, progressive=True)
    return out, z, len(jobs), pw


def main():
    args = sys.argv[1:]
    force = "--force" in args
    only = {a for a in args if not a.startswith("--")}
    src = (ROOT / "questions-countries.js").read_text(encoding="utf-8")
    items = re.findall(r'sat\("(day|night)", "([a-z-]+)", \d, "[^"]+", \[([-\d., ]+)\]', src)
    for kind, name, box in items:
        key = f"{kind}-{name}"
        if only and key not in only:
            continue
        out = ROOT / "img" / "sat" / f"{key}.jpg"
        if out.exists() and not (force or only):
            continue
        path, z, tiles, pw = build(kind, name, [float(v) for v in box.split(",")])
        print(f"{key}: z{z}, {tiles} tiles, {pw:.0f} px wide before resizing, {path.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
