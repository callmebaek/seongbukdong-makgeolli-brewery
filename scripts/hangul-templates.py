# -*- coding: utf-8 -*-
"""백틱 문자열 안에 한글이 있는 줄을 출력한다."""
from pathlib import Path
import re

for path in Path("src").rglob("*.tsx"):
    text = path.read_text(encoding="utf-8")
    for m in re.finditer(r"`(?:\\.|[^`\\])*`", text, re.S):
        if re.search(r"[가-힣]", m.group(0)):
            line = text[: m.start()].count("\n") + 1
            s = m.group(0).replace("\n", " ")
            print(f"{path}:{line}: {s[:220]}")
