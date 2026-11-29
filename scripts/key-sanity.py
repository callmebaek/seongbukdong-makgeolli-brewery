# -*- coding: utf-8 -*-
import json
from pathlib import Path
keys = json.loads(Path("src/content/keys.json").read_text(encoding="utf-8"))
bad = [k for k in keys if "\\" in k or k != k.strip() or "\n" in k]
print("bad", len(bad))
for k in bad[:20]:
    print(repr(k)[:200])
print("--- short ---")
for k in keys:
    if len(k) <= 2:
        print(repr(k))
