# -*- coding: utf-8 -*-
"""화면과 데이터에 쓰이는 한글 문자열을 번역 키로 모은다."""
import json
import re
from pathlib import Path

LIT = re.compile(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'')
HANGUL = re.compile(r"[가-힣]")
keys = []
seen = set()

def add(raw: str):
    if raw[:1] in "\"'":
        try:
            value = json.loads(raw) if raw[0] == '"' else None
        except json.JSONDecodeError:
            value = None
        if value is None:
            # 작은따옴표 문자열
            inner = raw[1:-1]
            inner = inner.replace("\\'", "'").replace('\\"', '"').replace("\\\\", "\\")
            value = inner
    else:
        value = raw
    if not isinstance(value, str) or not HANGUL.search(value):
        return
    if value not in seen:
        seen.add(value)
        keys.append(value)

for path in Path("src").rglob("*"):
    if path.suffix not in {".ts", ".tsx"}:
        continue
    if "dict" in path.parts or "content\\catalog" in str(path):
        continue
    text = path.read_text(encoding="utf-8")
    for m in LIT.finditer(text):
        add(m.group(0))

Path("src/content/keys.json").write_text(json.dumps(keys, ensure_ascii=False, indent=2), encoding="utf-8")
print("keys", len(keys), "chars", sum(len(k) for k in keys))
