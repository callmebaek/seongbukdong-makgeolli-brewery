import json
import os
import re
import sys
import urllib.request

BASE = os.environ.get("VERIFY_BASE_URL", "http://127.0.0.1:3000").rstrip("/")
SITE_URL = os.environ.get(
    "NEXT_PUBLIC_SITE_URL", "https://seongbukdongmakgeollibrewery.com"
).rstrip("/")


def fetch(path: str) -> tuple[int, str]:
    with urllib.request.urlopen(BASE + path) as resp:
        return resp.status, resp.read().decode("utf-8", "replace")


def extract_json_ld(html: str) -> list[dict]:
    blocks = re.findall(
        r'<script type="application/ld\+json">(.*?)</script>', html, re.S
    )
    items: list[dict] = []
    for b in blocks:
        data = json.loads(b)
        if isinstance(data, list):
            items.extend(data)
        else:
            items.append(data)
    return items


def main() -> None:
    _, home = fetch("/ko")
    _, makgeolli = fetch("/ko/makgeolli")
    _, menu = fetch("/ko/menu")
    _, kimchi = fetch("/ko/menu/kimchi-jjim")
    _, blog_post = fetch("/ko/blog/seongbukdong-restaurant-guide")
    _, faq = fetch("/ko/faq")
    _, menu_start = fetch("/menu-start")
    _, robots = fetch("/robots.txt")
    _, sitemap = fetch("/sitemap.xml")
    _, rss = fetch("/rss.xml")
    _, llms = fetch("/llms.txt")

    title = re.search(r"<title>(.*?)</title>", home)
    desc = re.search(r'<meta name="description" content="([^"]+)"', home)
    canon = re.search(r'<link rel="canonical" href="([^"]+)"', home)
    robots_meta = re.search(r'<meta name="robots" content="([^"]+)"', home)
    og = re.search(r'<meta property="og:title" content="([^"]+)"', home)
    h1s = re.findall(r"<h1[^>]*>(.*?)</h1>", home, re.S)
    h1_text = re.sub(r"<[^>]+>", "", h1s[0]).strip() if h1s else ""

    home_ld = extract_json_ld(home)
    home_types = [x.get("@type") for x in home_ld]
    restaurant = next((x for x in home_ld if x.get("@type") == "Restaurant"), {})

    makgeolli_ld = [x.get("@type") for x in extract_json_ld(makgeolli)]
    kimchi_ld = [x.get("@type") for x in extract_json_ld(kimchi)]
    blog_ld = [x.get("@type") for x in extract_json_ld(blog_post)]
    faq_ld = [x.get("@type") for x in extract_json_ld(faq)]

    url_blocks = re.findall(r"<url>(.*?)</url>", sitemap, re.S)
    lastmod_blocks = [b for b in url_blocks if "<lastmod>" in b]
    ua_groups = len(re.findall(r"(?im)^user-agent:", robots))
    api_disallows = len(re.findall(r"(?im)^disallow: /api/", robots))

    all_pages_html = home + makgeolli + menu + kimchi + blog_post + faq + menu_start

    checks = [
        ("title has brand", bool(title and "성북동양조장" in title.group(1))),
        ("meta description present", bool(desc and len(desc.group(1)) > 40)),
        ("canonical ko home", bool(canon and canon.group(1) == f"{SITE_URL}/ko")),
        ("robots meta index", bool(robots_meta and "index" in robots_meta.group(1))),
        ("og:title present", bool(og)),
        ("single h1 on home", len(h1s) == 1),
        ("h1 has brand", "성북동양조장" in h1_text),
        ("quick facts visible", "성북동양조장 한눈에 보기" in home),
        ("phone visible", "02-742-1008" in home),
        ("address visible", "성북로 64" in home),
        ("schema Restaurant", "Restaurant" in home_types),
        ("schema WebSite", "WebSite" in home_types),
        ("schema WebPage", "WebPage" in home_types),
        ("no aggregateRating", "aggregateRating" not in restaurant),
        ("no review markup", "review" not in restaurant),
        ("schema tel landline", restaurant.get("telephone") == "+82-2-742-1008"),
        ("stable @id", restaurant.get("@id") == f"{SITE_URL}/#restaurant"),
        ("makgeolli FAQPage", "FAQPage" in makgeolli_ld),
        ("kimchi-jjim MenuItem", "MenuItem" in kimchi_ld),
        ("blog Article schema", "Article" in blog_ld),
        ("faq FAQPage schema", "FAQPage" in faq_ld),
        ("menu-start noindex", 'content="noindex' in menu_start),
        ("robots sitemap", f"Sitemap: {SITE_URL}/sitemap.xml" in robots),
        ("robots Yeti", "Yeti" in robots),
        ("robots OAI-SearchBot", "OAI-SearchBot" in robots),
        ("robots Google-Extended", "Google-Extended" in robots),
        ("robots api blocked per group", ua_groups >= 5 and api_disallows == ua_groups),
        ("robots menu-start crawlable", "Disallow: /menu-start" not in robots),
        ("sitemap has makgeolli", "/ko/makgeolli" in sitemap),
        ("sitemap has kimchi-jjim", "/ko/menu/kimchi-jjim" in sitemap),
        ("sitemap no menu-start", "menu-start" not in sitemap),
        (
            "sitemap lastmod only on blog",
            bool(lastmod_blocks) and all("/blog" in b for b in lastmod_blocks),
        ),
        ("rss valid xml", "<rss version=\"2.0\"" in rss and "/ko/blog/" in rss),
        ("llms.txt accessible", "성북동양조장" in llms),
        ("menu exact prices visible", "33,000원" in menu and "23,000원" in menu and "11,000원" in menu),
        ("no owner personal mobile", "010-8926" not in all_pages_html),
    ]

    # 전체 정적 라우트 HTTP 200 점검
    routes = [
        "/ko",
        "/ko/makgeolli",
        "/ko/menu",
        "/ko/menu/seongbukdong-makgeolli",
        "/ko/menu/kimchi-jjim",
        "/ko/menu/jeyuk-bokkeum",
        "/ko/menu/eonyang-bulgogi",
        "/ko/menu/nakji-bokkeum",
        "/ko/menu/baek-golbaengi",
        "/ko/about",
        "/ko/visit",
        "/ko/location",
        "/ko/gallery",
        "/ko/faq",
        "/ko/blog",
        "/ko/blog/seongbukdong-restaurant-guide",
        "/ko/blog/hanseongdae-station-restaurant",
        "/ko/blog/seongbuk-korean-food-kimchi-jjim",
        "/ko/blog/seongbukdong-makgeolli-brewery",
        "/ko/blog/seongbukdong-date-course",
        "/ko/blog/hanseongdae-korean-lunch",
        "/ko/blog/eonyang-bulgogi-and-nakji",
        "/ko/blog/makgeolli-pairing-and-takeout",
        "/ko/contact",
        "/ko/privacy",
        "/menu-start",
    ]
    for r in routes:
        code, _ = fetch(r)
        checks.append((f"HTTP 200 {r}", code == 200))

    failed = False
    for label, ok in checks:
        print(f"{'OK  ' if ok else 'FAIL'} {label}")
        if not ok:
            failed = True

    print("\nSUMMARY:", "ALL_OK" if not failed else "FAILED")
    sys.exit(0 if not failed else 1)


if __name__ == "__main__":
    main()
