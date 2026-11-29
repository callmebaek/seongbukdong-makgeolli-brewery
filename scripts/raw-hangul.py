# -*- coding: utf-8 -*-
"""t()/tr() 밖에 남은 한글 줄을 찾는다. data 파일은 제외."""
import re
from pathlib import Path

skip_dirs = {"data", "dict"}
for path in Path("src").rglob("*.tsx"):
    if any(p in skip_dirs for p in path.parts):
        continue
    for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not re.search(r"[가-힣]", line):
            continue
        if re.search(r"\b(t|tr|fill)\(", line):
            continue
        if line.strip().startswith("//") or line.strip().startswith("*") or line.strip().startswith("/*"):
            continue
        if "import " in line:
            continue
        print(f"{path}:{i}: {line.strip()[:160]}")
