import json
import os
import sys
import urllib.error
import urllib.request

# IndexNow는 변경된 URL을 Bing(및 ChatGPT Search / Copilot 기반)에 즉시 알립니다.
# 아래 키는 비밀키가 아니며, public/{KEY}.txt 경로로 공개 접근 가능해야 합니다.
KEY = "sbmb7f3a92c4e81d4f6b9a20c5e1d8374a9c"
SITE_URL = os.environ.get(
    "NEXT_PUBLIC_SITE_URL", "https://seongbukdongmakgeollibrewery.com"
).rstrip("/")
KEY_LOCATION = f"{SITE_URL}/{KEY}.txt"
ENDPOINT = "https://api.indexnow.org/indexnow"

USAGE = "usage: python scripts/ping-indexnow.py /ko /ko/makgeolli /ko/blog/slug ..."

STATUS = {
    200: "OK - urls submitted",
    202: "OK - accepted, key validation pending",
    400: "bad request - malformed payload",
    403: "forbidden - key not valid for this host",
    422: "unprocessable - urls do not match the host or key",
    429: "rate limited - too many requests",
}


def to_url(arg: str) -> str:
    if arg.startswith("http://") or arg.startswith("https://"):
        return arg
    return f"{SITE_URL}/{arg.lstrip('/')}"


def main() -> None:
    args = sys.argv[1:]
    if not args:
        print(USAGE)
        sys.exit(2)

    urls = [to_url(a) for a in args]
    foreign = [u for u in urls if not u.startswith(SITE_URL)]
    if foreign:
        print("refusing to submit urls outside", SITE_URL)
        for u in foreign:
            print("  ", u)
        sys.exit(2)

    payload = {
        "host": SITE_URL.removeprefix("https://").removeprefix("http://"),
        "key": KEY,
        "keyLocation": KEY_LOCATION,
        "urlList": urls,
    }

    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )

    for u in urls:
        print("submit", u)

    try:
        with urllib.request.urlopen(req) as resp:
            code = resp.status
    except urllib.error.HTTPError as err:
        code = err.code

    print(code, STATUS.get(code, "unexpected response"))
    sys.exit(0 if code in (200, 202) else 1)


if __name__ == "__main__":
    main()
