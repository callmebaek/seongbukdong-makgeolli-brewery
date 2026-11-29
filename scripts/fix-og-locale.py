# -*- coding: utf-8 -*-
import re
from pathlib import Path

for path in Path("src").rglob("*.tsx"):
    text = path.read_text(encoding="utf-8")
    old = "locale === 'ko' ? 'ko_KR' : locale"
    if old not in text:
        continue
    text = text.replace(old, "isLocale(locale) ? ogLocale[locale] : 'ko_KR'")
    text = re.sub(
        r"import \{([^}]+)\} from '@/i18n/routing'",
        lambda m: m.group(0)
        if "ogLocale" in m.group(1)
        else "import {" + m.group(1).rstrip() + ", isLocale, ogLocale, type Locale } from '@/i18n/routing'",
        text,
        count=1,
    )
    if "from '@/i18n/routing'" not in text:
        text = "import { isLocale, ogLocale, type Locale } from '@/i18n/routing';\n" + text
    path.write_text(text, encoding="utf-8")
    print(path)
