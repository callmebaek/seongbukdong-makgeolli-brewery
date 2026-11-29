# -*- coding: utf-8 -*-
"""서버 컴포넌트의 한국어 문자열 리터럴을 t()로 감싼다. 모듈 최상위(depth 0)는 그대로 둔다."""
import re
from pathlib import Path

ROOT = Path("src")
SKIP = {
    "components/brand/LabelArt.tsx",
    "components/layout/Header.tsx",
    "components/layout/Footer.tsx",
    "components/layout/LanguageSwitcher.tsx",
    "components/layout/MobileCTABar.tsx",
    "components/home/BusinessHours.tsx",
    "components/home/HeroSlideshow.tsx",
    "components/maps/GoogleMapEmbed.tsx",
    "content/localize.ts",
    "i18n/routing.ts",
    "app/menu-start/MenuStartGate.tsx",
}
HANGUL = re.compile(r"[가-힣]")
LIT = re.compile(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'')

def depth_ranges(text: str):
    """문자열 리터럴과 주석을 건너뛰며 중괄호 깊이를 기록한다."""
    depth = 0
    depths = [0] * (len(text) + 1)
    i = 0
    n = len(text)
    while i < n:
        depths[i] = depth
        ch = text[i]
        if ch == "/" and i + 1 < n and text[i + 1] == "/":
            while i < n and text[i] != "\n":
                depths[i] = depth
                i += 1
            continue
        if ch == "/" and i + 1 < n and text[i + 1] == "*":
            i += 2
            while i + 1 < n and not (text[i] == "*" and text[i + 1] == "/"):
                depths[i] = depth
                i += 1
            continue
        if ch in "\"'":
            q = ch
            i += 1
            while i < n and text[i] != q:
                if text[i] == "\\":
                    depths[i] = depth
                    i += 2
                    continue
                depths[i] = depth
                i += 1
            if i < n:
                depths[i] = depth
                i += 1
            continue
        if ch == "`":
            i += 1
            while i < n and text[i] != "`":
                depths[i] = depth
                i += 1
            if i < n:
                depths[i] = depth
                i += 1
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth = max(0, depth - 1)
        i += 1
    depths[n] = depth
    return depths

def wrap_file(path: Path) -> bool:
    rel = path.relative_to(ROOT).as_posix()
    if rel in SKIP or rel.startswith("data/") or rel.startswith("content/dict"):
        return False
    text = path.read_text(encoding="utf-8")
    if text.startswith("'use client'") or text.startswith('"use client"'):
        return False
    if not HANGUL.search(text):
        return False
    depths = depth_ranges(text)
    pieces = []
    last = 0
    changed = False
    for m in LIT.finditer(text):
        raw = m.group(0)
        body = raw[1:-1]
        if not HANGUL.search(body):
            continue
        if depths[m.start()] == 0:
            continue
        # 이미 t( 안에 있으면 건너뛴다
        before = text[max(0, m.start() - 3) : m.start()]
        if before.endswith("t(") or before.endswith("t( "):
            continue
        start = m.start()
        end = m.end()
        prev = text[start - 1] if start else ""
        prev2 = text[start - 2] if start > 1 else ""
        # JSX 속성: alt="한글" → alt={t("한글")}
        if prev == "=" and prev2 not in "=!<>":
            pieces.append(text[last : start - 1])
            pieces.append(f"={{t({raw})}}")
        else:
            # 태그 사이의 텍스트: >한글< → >{t("한글")}<
            left = text[:start].rstrip()
            right = text[end:].lstrip()
            if left.endswith(">") and right.startswith("<"):
                pieces.append(text[last:start])
                pieces.append(f"{{t({raw})}}")
            else:
                pieces.append(text[last:start])
                pieces.append(f"t({raw})")
        last = end
        changed = True
    if not changed:
        return False
    pieces.append(text[last:])
    new = "".join(pieces)
    if "from '@/content/localize'" not in new and 'from "@/content/localize"' not in new:
        new = "import { tx } from '@/content/localize';\n" + new
    # async 함수 시작 직후에 tx()를 넣는다. 이미 있으면 건너뛴다.
    def inject(match: re.Match) -> str:
        header = match.group(0)
        nxt = new[match.end() : match.end() + 80]
        if "await tx()" in nxt:
            return header
        indent = "  "
        return header + f"\n{indent}const {{ t, loc }} = await tx();"

    new2 = re.sub(
        r"export\s+(default\s+)?async\s+function\s+\w+\s*\([^)]*\)\s*\{",
        inject,
        new,
    )
    # async가 아닌 export default function 은 async로 바꾼 뒤 주입
    def promote(match: re.Match) -> str:
        header = match.group(0)
        if "async" in header:
            return header
        header = header.replace("function", "async function", 1)
        return header + "\n  const { t, loc } = await tx();"

    new3 = re.sub(
        r"export\s+default\s+function\s+\w+\s*\([^)]*\)\s*\{",
        promote,
        new2,
    )
    path.write_text(new3, encoding="utf-8")
    print("wrapped", rel)
    return True

count = 0
for p in ROOT.rglob("*"):
    if p.suffix in {".ts", ".tsx"} and wrap_file(p):
        count += 1
print("files", count)
