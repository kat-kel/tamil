"""
Draws the Kaveri and every river that flows into it or out of it, for the band at the top of the
home pages, from OpenStreetMap's rivers as Overture Maps publishes them. It writes
src/data/kaveri.ts, which is checked in, so this only needs running again to redraw the river.

    python3 -m venv .venv && .venv/bin/pip install pyarrow shapely
    .venv/bin/python tools/kaveri.py

It reads only the parts of Overture's water files that cover south India, a few hundred megabytes,
and keeps them in tools/.kaveri-cache.parquet for the next run.
"""

import os
from concurrent.futures import ThreadPoolExecutor
from math import cos, radians

import numpy as np
import pyarrow as pa
import pyarrow.compute as pc
import pyarrow.fs as pafs
import pyarrow.parquet as pq
import shapely
from shapely.strtree import STRtree

RELEASE = "2026-12-16.0"
WATER = f"overturemaps-us-west-2/release/{RELEASE}/theme=base/type=water"
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, ".kaveri-cache.parquet")
OUT = os.path.join(HERE, "..", "src", "data", "kaveri.ts")

# West, east, south and north: the whole basin, from Kodagu to the delta.
W, E, S, N = 75.3, 79.95, 10.15, 13.6

# Rivers of the basins next door, which can touch the Kaveri's where they meet near the coast.
OTHER_BASINS = {
    "Palar", "Palar River", "Vellar", "Vellar River", "Ponnaiyar", "Pennar", "Vaigai", "Agniaru",
    "Cheyyāru", "Dakshina Pinakini", "Bharathapuzha", "Periyar", "periyar river", "Arani",
    "Kosasthalaiyar River", "Netravati", "Tunga", "Bhadra", "Manimutha River", "Ponnai River",
}
# Drawn thickest: the river itself, and the Kollidam, which takes half of it at Srirangam.
MAIN = {"Kaveri", "Kāveri", "Kollidam"}

# Units of the drawing to a degree of latitude, and the most a line can move when simplified.
SCALE = 250
TOLERANCE = 0.6


def download():
    """Every river line in the box, read from the row groups whose bounding boxes overlap it."""
    s3 = pafs.S3FileSystem(anonymous=True, region="us-west-2")
    files = [f.path for f in s3.get_file_info(pafs.FileSelector(WATER)) if f.path.endswith(".parquet")]

    def overlaps(row_group):
        stats = {}
        for i in range(row_group.num_columns):
            column = row_group.column(i)
            stats[column.path_in_schema] = column.statistics
        return (
            stats["bbox.xmin"].min < E
            and stats["bbox.xmax"].max > W
            and stats["bbox.ymin"].min < N
            and stats["bbox.ymax"].max > S
        )

    def read(path):
        file = pq.ParquetFile(path, filesystem=s3)
        tables = []
        for r in range(file.metadata.num_row_groups):
            if not overlaps(file.metadata.row_group(r)):
                continue
            table = file.read_row_group(r, columns=["names", "class", "geometry", "bbox"])
            box = table["bbox"]
            inside = pc.and_(
                pc.and_(pc.less(pc.struct_field(box, "xmin"), E), pc.greater(pc.struct_field(box, "xmax"), W)),
                pc.and_(pc.less(pc.struct_field(box, "ymin"), N), pc.greater(pc.struct_field(box, "ymax"), S)),
            )
            table = table.filter(pc.and_(inside, pc.equal(table["class"], "river")))
            tables.append(table.select(["names", "geometry"]))
        return tables

    with ThreadPoolExecutor(8) as pool:
        tables = [t for ts in pool.map(read, files) for t in ts]
    pq.write_table(pa.concat_tables(tables), CACHE)


def lines_of(geometry):
    return list(geometry.geoms) if geometry.geom_type.startswith("Multi") else [geometry]


def kaveri_network():
    """The lines named Kaveri, and every river line joined to them, one through another."""
    rows = pq.read_table(CACHE).to_pylist()
    names, geoms = [], []
    for row in rows:
        geometry = shapely.from_wkb(row["geometry"])
        if "Line" in geometry.geom_type:  # Not the outlines of wide stretches of river.
            names.append((row["names"] or {}).get("primary") or "")
            geoms.append(geometry)

    tree = STRtree(geoms)
    found = {i for i, name in enumerate(names) if name == "Kaveri"}
    todo = list(found)
    while todo:
        near = geoms[todo.pop()].buffer(0.003)
        for j in map(int, tree.query(near)):
            x0, y0, x1, y1 = geoms[j].bounds
            if j in found or names[j] in OTHER_BASINS or x0 < W or x1 > E or y0 < S or y1 > N:
                continue
            if near.intersects(geoms[j]):
                found.add(j)
                todo.append(j)
    return [(names[i], geoms[i]) for i in found]


def path_of(lines):
    """One SVG path for all the lines, in whole units, each step relative to the one before."""
    parts = []
    for line in lines:
        points = [(round(x), round(y)) for x, y in line.coords]
        points = [p for i, p in enumerate(points) if i == 0 or p != points[i - 1]]
        if len(points) < 2:
            continue
        steps = [f"M{points[0][0]} {points[0][1]}l"]
        for (ax, ay), (bx, by) in zip(points, points[1:]):
            dx, dy = bx - ax, by - ay
            steps.append(f"{dx}" + (f" {dy}" if dy >= 0 else f"{dy}") + " ")
        parts.append("".join(steps).rstrip().replace(" -", "-").replace("l ", "l"))
    return "".join(parts)


def main():
    if not os.path.exists(CACHE):
        download()
    across = cos(radians((S + N) / 2))
    project = lambda c: np.column_stack([(c[:, 0] - W) * across * SCALE, (N - c[:, 1]) * SCALE])
    kinds = {"main": [], "named": [], "minor": []}
    for name, geometry in kaveri_network():
        kind = "main" if name in MAIN else "named" if name else "minor"
        drawn = shapely.transform(geometry, project).simplify(TOLERANCE)
        kinds[kind].extend(lines_of(drawn))
    width, height = round((E - W) * across * SCALE), round((N - S) * SCALE)
    with open(OUT, "w") as out:
        out.write(
            "// Made by tools/kaveri.py from OpenStreetMap's rivers, as Overture Maps publishes them.\n"
            "// The Kaveri and every river joined to it, in a drawing where north is up and a degree of\n"
            f"// latitude is {SCALE} across, from {W}°E, {N}°N at the top left.\n\n"
            f"export const viewBox = '0 0 {width} {height}'\n\n"
            "/** The Kaveri, and the Kollidam, which splits from it at Srirangam. */\n"
            f"export const main =\n  '{path_of(kinds['main'])}'\n\n"
            "/** The other rivers with names, which flow into it or, in the delta, out of it. */\n"
            f"export const named =\n  '{path_of(kinds['named'])}'\n\n"
            "/** The streams without names. */\n"
            f"export const minor =\n  '{path_of(kinds['minor'])}'\n"
        )
    print(f"{OUT}: {os.path.getsize(OUT) // 1024} KB")


if __name__ == "__main__":
    main()
