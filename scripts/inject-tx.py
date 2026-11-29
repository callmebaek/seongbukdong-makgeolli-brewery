# -*- coding: utf-8 -*-
"""t()를 쓰는데 tx()가 없는 함수 본문에 tx()를 넣는다. getTranslations의 t는 제외."""
import re
from pathlib import Path
import importlib.util

spec = importlib.util.spec_from_file_location("rewrap", "scripts/rewrap-tr.py")
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

root = Path("src")
for path in list(root.rglob("*.tsx")) + list(root.rglob("*.ts")):
    text = path.read_text(encoding="utf-8")
    if "t(" not in text:
        continue
    if text.startswith("'use client'"):
        continue
    bodies = mod.function_bodies(text)
    inserts = []
    for a, b in bodies:
        body = text[a:b]
        if "await tx()" in body or "getTranslations" in body:
            continue
        if re.search(r"(?<![\w.])t\(", body):
            inserts.append(a + 1)
    if not inserts:
        continue
    if "from '@/content/localize'" not in text:
        text = "import { tx } from '@/content/localize';\n" + text
        # 위치가 한 줄 밀리므로 다시 계산
        bodies = mod.function_bodies(text)
        inserts = []
        for a, b in bodies:
            body = text[a:b]
            if "await tx()" in body or "getTranslations" in body:
                continue
            if re.search(r"(?<![\w.])t\(", body):
                inserts.append(a + 1)
    for pos in sorted(inserts, reverse=True):
        text = text[:pos] + "\n  const { t, loc } = await tx();" + text[pos:]
    path.write_text(text, encoding="utf-8")
    print("injected", path.relative_to(root), len(inserts))
