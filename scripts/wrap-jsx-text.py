# -*- coding: utf-8 -*-
"""함수 본문의 JSX 텍스트 노드(한글)를 t()로 감싼다. 라벨 일러스트는 제외."""
import re
from pathlib import Path
import importlib.util

spec = importlib.util.spec_from_file_location("rewrap", "scripts/rewrap-tr.py")
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

SKIP = {
    "src/components/brand/LabelArt.tsx",
    "src/components/layout/Header.tsx",
    "src/app/not-found.tsx",
    "src/app/menu-start/MenuStartGate.tsx",
    "src/app/menu-start/layout.tsx",
    "src/app/menu-start/page.tsx",
}
TEXT = re.compile(r">(\s*[^<>{}\n]*[가-힣][^<>{}]*\s*)<", re.S)
# 여러 줄 텍스트도 허용하되 태그·표현식은 넘지 않는다
TEXT = re.compile(r">([^<>{}]*[가-힣][^<>{}]*)<", re.S)


def wrap(text: str) -> str:
    bodies = mod.function_bodies(text)
    pieces = []
    last = 0
    changed = False
    for m in TEXT.finditer(text):
        if not any(a < m.start() < b for a, b in bodies):
            continue
        raw = m.group(1)
        collapsed = re.sub(r"\s+", " ", raw).strip()
        if not collapsed or "t(" in raw:
            continue
        # 이미 표현식 바로 앞의 짧은 조사만 있는 경우는 그대로 둔다
        pieces.append(text[last : m.start()])
        pieces.append(">{t(" + repr(collapsed) + ")}<")
        last = m.end()
        changed = True
    if not changed:
        return text
    pieces.append(text[last:])
    return "".join(pieces)


root = Path("src")
for path in root.rglob("*.tsx"):
    rel = path.as_posix().replace("\\", "/")
    # Path on windows
    rel = str(path).replace("\\", "/")
    if any(rel.endswith(s) for s in SKIP):
        continue
    text = path.read_text(encoding="utf-8")
    if "await tx(" not in text and "function" not in text:
        continue
    new = wrap(text)
    if new != text:
        path.write_text(new, encoding="utf-8")
        print(rel)
