# -*- coding: utf-8 -*-
"""한 줄에 닫히지 않는 t("...") 를 찾는다."""
from pathlib import Path
import re

for path in Path("src").rglob("*.tsx"):
    lines = path.read_text(encoding="utf-8").splitlines()
    for i, line in enumerate(lines, 1):
        # t(" 가 있고 같은 줄에 닫는 ") 가 없으면
        if re.search(r't\(\s*"[^"]*$', line) or re.search(r"t\(\s*'[^']*$", line):
            print(f"{path}:{i}: {line.strip()[:120]}")
