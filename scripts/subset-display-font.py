"""디스플레이 서체(마루부리 Regular)를 사이트에서 쓰는 글자 + KS X 1001 한글 2,350자로 서브셋합니다.

사용법: python scripts/subset-display-font.py [원본 TTF 경로]
출력: src/fonts/MaruBuri-Regular.subset.woff2
"""

from __future__ import annotations

import sys
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SRC_FONT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(r"C:\페이퍼크레인 Web\_tools\MaruBuri-Regular.ttf")
OUT = ROOT / "src" / "fonts" / "MaruBuri-Regular.subset.woff2"


def ks_x_1001_hangul() -> str:
    chars = []
    for lead in range(0xB0, 0xC9):
        for trail in range(0xA1, 0xFF):
            try:
                chars.append(bytes([lead, trail]).decode("euc-kr"))
            except UnicodeDecodeError:
                pass
    return "".join(chars)


def used_chars() -> str:
    text = []
    for folder in ("src", "messages"):
        for path in (ROOT / folder).rglob("*"):
            if path.suffix in {".ts", ".tsx", ".json", ".css", ".md"}:
                text.append(path.read_text(encoding="utf-8"))
    return "".join(text)


def main() -> None:
    basic = "".join(chr(c) for c in range(0x20, 0x7F))
    punct = "·—–‘’“”…→←↗×°%₩「」『』〈〉《》·ㆍ①②③④⑤"
    chars = set(basic + punct + ks_x_1001_hangul() + used_chars())
    chars = {c for c in chars if ord(c) >= 0x20}

    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.notdef_outline = True

    font = subset.load_font(str(SRC_FONT), options)
    subsetter = subset.Subsetter(options)
    subsetter.populate(text="".join(chars))
    subsetter.subset(font)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    subset.save_font(font, str(OUT), options)
    print(f"glyph candidates={len(chars)} -> {OUT} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
