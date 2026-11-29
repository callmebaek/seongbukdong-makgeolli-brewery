import json
import pathlib
import re

root = pathlib.Path("src")
lits: list[str] = []
templates: list[str] = []
lit_re = re.compile(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'')
tpl_re = re.compile(r"`([^`]*)`")
hangul = re.compile(r"[가-힣]")

for path in root.rglob("*"):
    if path.suffix not in {".ts", ".tsx"}:
        continue
    text = path.read_text(encoding="utf-8")
    for match in lit_re.finditer(text):
        raw = match.group(0)[1:-1]
        value = bytes(raw, "utf-8").decode("unicode_escape") if "\\u" in raw else raw
        # keep the source text; unescape only common sequences
        value = raw.replace("\\n", "\n").replace("\\'", "'").replace('\\"', '"')
        if hangul.search(value) and len(value) > 1:
            lits.append(value)
    for match in tpl_re.finditer(text):
        body = match.group(1)
        if hangul.search(body):
            templates.append(f"{path.relative_to(root)} :: {body[:220].replace(chr(10), ' ')}")

uniq = sorted(set(lits), key=lambda s: (len(s), s))
out = pathlib.Path("src/content")
out.mkdir(exist_ok=True)
(out / "catalog.json").write_text(json.dumps(uniq, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"literals {len(lits)} unique {len(uniq)} chars {sum(len(s) for s in uniq)}")
print(f"templates {len(templates)}")
for line in templates:
    print(line)
