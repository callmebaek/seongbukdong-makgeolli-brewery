# -*- coding: utf-8 -*-
import json
from pathlib import Path
items = json.loads(Path("src/content/catalog.json").read_text(encoding="utf-8"))
lens = sorted(len(s) for s in items)
print("count", len(items))
print("chars", sum(lens))
print("min", lens[0], "median", lens[len(lens)//2], "p90", lens[int(len(lens)*0.9)], "max", lens[-1])
buckets = {"<=12": 0, "13-40": 0, "41-120": 0, "121+": 0}
for n in lens:
    if n <= 12: buckets["<=12"] += 1
    elif n <= 40: buckets["13-40"] += 1
    elif n <= 120: buckets["41-120"] += 1
    else: buckets["121+"] += 1
print(buckets)
longs = [s for s in items if len(s) > 80]
print("long samples", len(longs))
for s in longs[:8]:
    print("---", len(s))
    print(s[:180])
