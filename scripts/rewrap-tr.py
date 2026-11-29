# -*- coding: utf-8 -*-
"""함수 본문(매개변수 중괄호가 아닌) 안의 한국어 리터럴을 t()로 감싼다."""
import re
from pathlib import Path

HANGUL = re.compile(r"[가-힣]")
LIT = re.compile(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'')


def skip_string(text, i, quote):
    i += 1
    n = len(text)
    while i < n and text[i] != quote:
        if text[i] == "\\":
            i += 2
            continue
        i += 1
    return i + 1


def function_bodies(text: str):
    bodies = []
    i = 0
    n = len(text)
    while i < n:
        found = None
        for token in ("function", "=>"):
            j = text.find(token, i)
            if j != -1 and (found is None or j < found[0]):
                if j == 0 or not (text[j - 1].isalnum() or text[j - 1] == "_"):
                    found = (j, token)
        if not found:
            break
        j, token = found
        if token == "function":
            k = j + len("function")
        else:
            k = j + 2
        while k < n and text[k] in " \n\t":
            k += 1
        if token == "function":
            # 이름
            while k < n and (text[k].isalnum() or text[k] == "_"):
                k += 1
            while k < n and text[k] in " \n\t":
                k += 1
        if k < n and text[k] == "(":
            depth = 0
            while k < n:
                ch = text[k]
                if ch in "\"'`":
                    k = skip_string(text, k, ch)
                    continue
                if ch == "(":
                    depth += 1
                elif ch == ")":
                    depth -= 1
                    if depth == 0:
                        k += 1
                        break
                k += 1
        while k < n and text[k] != "{":
            if text[k] in "\"'`":
                k = skip_string(text, k, text[k])
                continue
            k += 1
        if k >= n or text[k] != "{":
            i = j + len(token)
            continue
        # 본문
        depth = 0
        start = k
        while k < n:
            ch = text[k]
            if ch in "\"'`":
                k = skip_string(text, k, ch)
                continue
            if ch == "{":
                depth += 1
            elif ch == "}":
                depth -= 1
                if depth == 0:
                    bodies.append((start, k + 1))
                    break
            k += 1
        i = k + 1
    return bodies


def in_body(pos, bodies):
    return any(a < pos < b for a, b in bodies)


def wrap(text: str) -> str:
    bodies = function_bodies(text)
    pieces = []
    last = 0
    changed = False
    for m in LIT.finditer(text):
        if not in_body(m.start(), bodies):
            continue
        raw = m.group(0)
        if not HANGUL.search(raw):
            continue
        before = text[max(0, m.start() - 2) : m.start()]
        if before.endswith("t(") or before.endswith("t "):
            continue
        start, end = m.start(), m.end()
        prev = text[start - 1] if start else ""
        prev2 = text[start - 2] if start > 1 else ""
        if prev == "=" and prev2 not in "=!<>":
            pieces.append(text[last : start - 1])
            pieces.append(f"={{t({raw})}}")
        else:
            left = text[:start].rstrip()
            right = text[end:].lstrip()
            if left.endswith(">") and (right.startswith("<") or right.startswith("{")):
                pieces.append(text[last:start])
                pieces.append("{t(" + raw + ")}")
            else:
                pieces.append(text[last:start])
                pieces.append("t(" + raw + ")")
        last = end
        changed = True
    if not changed:
        return text
    pieces.append(text[last:])
    return "".join(pieces)


def main():
    root = Path("src")
    for path in list(root.rglob("*.tsx")) + list(root.rglob("*.ts")):
        text = path.read_text(encoding="utf-8")
        if "await tx()" not in text:
            continue
        if text.startswith("'use client'"):
            continue
        new = wrap(text)
        if new != text:
            path.write_text(new, encoding="utf-8")
            print("rewrapped", path.relative_to(root))


if __name__ == "__main__":
    main()
