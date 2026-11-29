# -*- coding: utf-8 -*-
"""페이지에서 params를 먼저 읽고 tx(locale)을 호출하게 순서를 바꾼다."""
import re
from pathlib import Path

pat = re.compile(
    r"const \{ t, loc \} = await tx\(\);\n"
    r"(  const \{ locale(?:, slug)? \} = await params;\n)"
    r"(  setRequestLocale\(locale\);\n)?"
)

def repl(m):
    params = m.group(1)
    setloc = m.group(2) or ""
    return params + setloc + "  const { t, loc } = await tx(locale);\n"

n = 0
for path in Path("src/app").rglob("page.tsx"):
    text = path.read_text(encoding="utf-8")
    new, c = pat.subn(repl, text)
    if c:
        path.write_text(new, encoding="utf-8")
        print(path, c)
        n += c
print("total", n)
