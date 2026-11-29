# -*- coding: utf-8 -*-
from pathlib import Path

files = [
    "src/app/[locale]/about/page.tsx",
    "src/app/[locale]/contact/page.tsx",
    "src/app/[locale]/visit/page.tsx",
    "src/app/[locale]/location/page.tsx",
    "src/app/[locale]/privacy/page.tsx",
    "src/app/[locale]/makgeolli/page.tsx",
]
key = "  const { t, loc } = await tx(locale);\n"
for rel in files:
    path = Path(rel)
    text = path.read_text(encoding="utf-8")
    if "const info = loc(businessInfo)" not in text:
        idx = text.rfind(key)
        if idx < 0:
            print("NO TX", rel)
            continue
        extra = "  const info = loc(businessInfo);\n"
        if rel.endswith("makgeolli/page.tsx"):
            extra += "  const brew = loc(makgeolliData);\n"
        text = text[: idx + len(key)] + extra + text[idx + len(key) :]
    text = text.replace("businessInfo.", "info.")
    if rel.endswith("makgeolli/page.tsx"):
        text = text.replace("makgeolliData.", "brew.")
    path.write_text(text, encoding="utf-8")
    print("bound", rel)
