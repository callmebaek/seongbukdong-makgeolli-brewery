# -*- coding: utf-8 -*-
"""함수 밖에 들어간 t()를 되돌리고, t()를 쓰는 함수에는 tx()를 넣는다."""
import re
from pathlib import Path

HANGUL = re.compile(r"[가-힣]")
CALL = re.compile(r"t\((\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*')\)")


def scan_functions(text: str):
    """function / => 의 본문 { } 구간을 반환한다."""
    spans = []
    i = 0
    n = len(text)
    while i < n:
        if text.startswith("function", i) and (i == 0 or not text[i - 1].isalnum()):
            brace = text.find("{", i)
            if brace != -1:
                spans.append(brace_span(text, brace))
                i = brace + 1
                continue
        if text.startswith("=>", i):
            j = i + 2
            while j < n and text[j] in " \n":
                j += 1
            if j < n and text[j] == "{":
                spans.append(brace_span(text, j))
                i = j + 1
                continue
        i += 1
    return spans


def brace_span(text: str, open_at: int):
    depth = 0
    i = open_at
    n = len(text)
    while i < n:
        ch = text[i]
        if ch in "\"'":
            q = ch
            i += 1
            while i < n and text[i] != q:
                if text[i] == "\\":
                    i += 2
                    continue
                i += 1
            i += 1
            continue
        if ch == "`":
            i += 1
            while i < n and text[i] != "`":
                if text[i] == "\\":
                    i += 2
                    continue
                i += 1
            i += 1
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return (open_at, i + 1)
        i += 1
    return (open_at, n)


def in_span(pos: int, spans) -> bool:
    return any(a <= pos < b for a, b in spans)


def unwrap_outside(text: str) -> str:
    spans = scan_functions(text)
    pieces = []
    last = 0
    for m in CALL.finditer(text):
        if in_span(m.start(), spans):
            continue
        pieces.append(text[last : m.start()])
        pieces.append(m.group(1))
        last = m.end()
    pieces.append(text[last:])
    return "".join(pieces)


def inject_tx(text: str) -> str:
    spans = scan_functions(text)
    # 뒤에서부터 넣어야 위치가 유지된다
    inserts = []
    for a, b in spans:
        body = text[a:b]
        if "await tx()" in body:
            continue
        if not re.search(r"(?<![\w.])t\(", body):
            continue
        # 여는 중괄호 다음 줄에 삽입
        inserts.append(a + 1)
    for pos in sorted(inserts, reverse=True):
        text = text[:pos] + "\n  const { t, loc } = await tx();" + text[pos:]
    return text


def wrap_jsx_text(text: str) -> str:
    spans = scan_functions(text)

    def repl(m: re.Match) -> str:
        if not in_span(m.start(), spans):
            return m.group(0)
        inner = m.group(1)
        if "{" in inner or not HANGUL.search(inner):
            return m.group(0)
        stripped = inner.strip()
        if not stripped:
            return m.group(0)
        lead = inner[: len(inner) - len(inner.lstrip())]
        trail = inner[len(inner.rstrip()) :]
        quoted = '"' + stripped.replace("\\", "\\\\").replace('"', '\\"') + '"'
        return ">" + lead + "{t(" + quoted + ")}" + trail + "<"

    return re.sub(r">([^<>{}]*)<", repl, text)


root = Path("src")
for path in root.rglob("*"):
    if path.suffix not in {".ts", ".tsx"}:
        continue
    if "dict" in path.parts:
        continue
    original = path.read_text(encoding="utf-8")
    if "from '@/content/localize'" not in original and 't(' not in original:
        continue
    text = unwrap_outside(original)
    text = inject_tx(text)
    text = wrap_jsx_text(text)
    if text != original:
        path.write_text(text, encoding="utf-8")
        print("repaired", path.relative_to(root))
