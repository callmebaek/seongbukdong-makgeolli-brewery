"""
성북동양조장 웹 이미지 최적화 및 SEO 설명형 파일명 변환 스크립트.
원본 사진(사진/, 메뉴/메뉴별사진/)은 그대로 보존하며,
EXIF 회전 보정 + 리사이즈 + 미세 색감/선명도 통일 후 public/images/에 저장합니다.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"

# (원본 상대경로, 출력 상대경로, 최대 긴변 px, crop_ratio 또는 None)
MAPPING: list[tuple[str, str, int, tuple[int, int] | None]] = [
    # Hero & OG
    ("사진/대표사진/IMG_8903.JPG", "hero/seongbukdong-makgeolli-brewery-exterior.jpg", 2400, None),
    ("사진/양조장사진/IMG_8502.JPG", "og/seongbukdong-brewery-og.jpg", 1200, (1200, 630)),

    # Brewery (양조장)
    ("사진/양조장사진/IMG_8502.JPG", "brewery/seongbukdong-makgeolli-bottles-lineup.jpg", 2200, None),
    ("사진/양조장사진/IMG_7982.JPG", "brewery/seongbukdong-brewery-fermentation-tanks.jpg", 1200, None),
    ("사진/양조장사진/IMG_8003.JPG", "brewery/seongbukdong-brewery-fermentation-tanks-closeup.jpg", 1200, None),
    ("사진/양조장사진/IMG_8433.JPG", "brewery/seongbukdong-brewery-tasting-from-tank.jpg", 1200, None),
    ("사진/양조장사진/IMG_8437.JPG", "brewery/seongbukdong-brewery-alcohol-measurement.jpg", 1200, None),
    ("사진/양조장사진/IMG_8460.JPG", "brewery/seongbukdong-brewery-bottling-valves.jpg", 1200, None),

    # Menu (메뉴별 사진 - 메뉴판 기준 전체 매칭)
    ("메뉴/메뉴별사진/성북동막걸리.JPG", "menu/seongbukdong-makgeolli-9.jpg", 1100, None),
    ("메뉴/메뉴별사진/항아리.JPG", "menu/seongbukdong-makgeolli-hangari.jpg", 1100, None),
    ("메뉴/메뉴별사진/돈데크만.JPG", "menu/seongbukdong-makgeolli-dondekman.jpg", 1100, None),
    ("메뉴/메뉴별사진/언양식바싹불고기.JPG", "menu/eonyang-crispy-bulgogi.jpg", 1100, None),
    ("메뉴/메뉴별사진/김치찜(소).jpg", "menu/kimchi-jjim-small.jpg", 1100, None),
    ("메뉴/메뉴별사진/김치찜(중).jpg", "menu/kimchi-jjim-medium.jpg", 1100, None),
    ("메뉴/메뉴별사진/두부한모(추가메뉴).JPG", "menu/tofu-addon.jpg", 1000, None),
    ("메뉴/메뉴별사진/제육볶음.jpg", "menu/jeyuk-bokkeum.jpg", 1100, None),
    ("메뉴/메뉴별사진/카레제육.jpg", "menu/curry-jeyuk.jpg", 1100, None),
    ("메뉴/메뉴별사진/매운김치제육.jpg", "menu/spicy-kimchi-jeyuk.jpg", 1100, None),
    ("메뉴/메뉴별사진/낙지볶음.jpg", "menu/nakji-bokkeum.jpg", 1100, None),
    ("메뉴/메뉴별사진/백골뱅이.jpg", "menu/baek-golbaengi.jpg", 1100, None),
    ("메뉴/메뉴별사진/부추전.jpg", "menu/buchujeon.jpg", 1100, None),
    ("메뉴/메뉴별사진/뚝배기황태계란탕.jpg", "menu/hwangtae-egg-soup.jpg", 1100, None),
    ("메뉴/메뉴별사진/명태회무침.jpg", "menu/myeongtae-hoe-muchim.jpg", 1100, None),
    ("메뉴/메뉴별사진/평일점심제육볶음.jpg", "menu/weekday-lunch-jeyuk.jpg", 1100, None),
    ("메뉴/메뉴별사진/평일점심김치찜.jpg", "menu/weekday-lunch-kimchi-jjim.jpg", 1100, None),
    ("메뉴/메뉴별사진/김포막걸리.JPG", "menu/gimpo-makgeolli.jpg", 1000, None),
    ("메뉴/메뉴별사진/골목막걸리.JPG", "menu/golmok-makgeolli.jpg", 1000, None),
    ("메뉴/메뉴별사진/막걸리.JPG", "menu/horangi-makgeolli.jpg", 1000, None),
    ("메뉴/메뉴별사진/송명섭막걸리.JPG", "menu/songmyeongseop-makgeolli.jpg", 1000, None),
    ("메뉴/메뉴별사진/소주.JPG", "menu/korean-soju.jpg", 1000, None),
    ("메뉴/메뉴별사진/맥주 (1).JPG", "menu/korean-beer.jpg", 1000, None),
    ("메뉴/메뉴별사진/무알콜맥주.JPG", "menu/non-alcoholic-beer.jpg", 1000, None),
    ("메뉴/메뉴별사진/이천쌀식혜.JPG", "menu/icheon-rice-sikhye.jpg", 1000, None),
    ("메뉴/메뉴별사진/음료수 (1).JPG", "menu/soft-drinks.jpg", 1000, None),

    # Space (매장 외관·내부 — 홈/소개/갤러리/블로그 분리 배분)
    ("사진/매장외부/IMG_8904.JPG", "space/seongbukdong-brewery-exterior-corner.jpg", 1200, None),
    ("사진/매장외부/IMG_8909.JPG", "space/seongbukdong-brewery-hours-sign.jpg", 1200, None),
    ("사진/매장내부/IMG_8918.JPG", "space/seongbukdong-brewery-interior-window.jpg", 2200, None),
    ("사진/매장내부/IMG_8919.JPG", "space/seongbukdong-brewery-interior-selfbar.jpg", 1200, None),
    ("사진/매장내부/IMG_8920.JPG", "space/seongbukdong-brewery-interior-wide.jpg", 2200, None),
    ("사진/매장내부/IMG_8925.JPG", "space/seongbukdong-brewery-interior-dining.jpg", 1200, None),
    ("사진/매장내부/IMG_8927.JPG", "space/seongbukdong-brewery-interior-blackboard.jpg", 1200, None),
    ("사진/매장내부/IMG_8930.JPG", "space/seongbukdong-brewery-interior-seats.jpg", 1200, None),
    ("사진/매장내부/IMG_8934.JPG", "space/seongbukdong-brewery-interior-tables.jpg", 1200, None),
    ("사진/매장내부/IMG_8936.JPG", "space/seongbukdong-brewery-interior-lighting.jpg", 1200, None),

    # Neighborhood (성북동 주변 명소 5곳)
    ("사진/주변환경/성북구립미술관.JPG", "neighborhood/seongbuk-museum-of-art.jpg", 1200, None),
    ("사진/주변환경/성북선잠박물관.JPG", "neighborhood/seongbuk-seonjam-museum.jpg", 1200, None),
    ("사진/주변환경/성북역사문화공원.JPG", "neighborhood/seongbuk-history-culture-park.jpg", 1200, None),
    ("사진/주변환경/성북근현대문학관.JPG", "neighborhood/seongbuk-modern-literature-museum.jpg", 1200, None),
    ("사진/주변환경/이대기서가.JPG", "neighborhood/leedaeki-bookstore.jpg", 1200, None),
]


def process_image(src: Path, dst: Path, max_dim: int, crop_size: tuple[int, int] | None) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        if crop_size is not None:
            im = ImageOps.fit(im, crop_size, method=Image.Resampling.LANCZOS)
        else:
            w, h = im.size
            if max(w, h) > max_dim:
                im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

        # 일관된 에디토리얼 톤을 위한 자연스러운 대비·선명도 미세 보정
        im = ImageEnhance.Contrast(im).enhance(1.04)
        im = ImageEnhance.Color(im).enhance(1.03)
        im = ImageEnhance.Sharpness(im).enhance(1.08)

        im.save(dst, "JPEG", quality=85, optimize=True, progressive=True)


def generate_minimal_favicons() -> None:
    """로고 확정 전까지 사용할 미니멀 옹기/한지 파비콘 생성."""
    app_dir = ROOT / "src" / "app"
    app_dir.mkdir(parents=True, exist_ok=True)

    def draw_icon(size: int) -> Image.Image:
        img = Image.new("RGBA", (size, size), (33, 29, 26, 255))  # #211D1A onggi
        draw = ImageDraw.Draw(img)
        pad = int(size * 0.14)
        # 미세한 브래스 외곽선
        draw.rounded_rectangle(
            [pad, pad, size - pad, size - pad],
            radius=int(size * 0.18),
            outline=(162, 115, 69, 255),
            width=max(2, size // 28),
        )
        # 중앙 막걸리 옹기/사발 모티브
        cx, cy = size // 2, size // 2
        r_w = int(size * 0.24)
        r_h = int(size * 0.22)
        draw.pieslice(
            [cx - r_w, cy - r_h // 2, cx + r_w, cy + r_h + r_h // 2],
            start=0,
            end=180,
            fill=(247, 244, 236, 255),
        )
        # 상단 둥근 달/막걸리 방울 포인트
        dot = max(3, int(size * 0.07))
        draw.ellipse(
            [cx - dot, cy - r_h - dot // 2, cx + dot, cy - r_h + dot + dot // 2],
            fill=(162, 115, 69, 255),
        )
        return img

    icon_512 = draw_icon(512)
    icon_512.save(app_dir / "icon.png", "PNG")
    icon_180 = draw_icon(180)
    icon_180.save(app_dir / "apple-icon.png", "PNG")
    icon_32 = draw_icon(32)
    icon_32.save(app_dir / "favicon.ico", format="ICO", sizes=[(32, 32)])


def main() -> None:
    ok = 0
    for rel_src, rel_dst, max_dim, crop_size in MAPPING:
        src = ROOT / rel_src
        dst = OUT / rel_dst
        if not src.exists():
            raise FileNotFoundError(f"Missing source image: {src}")
        process_image(src, dst, max_dim, crop_size)
        ok += 1
    generate_minimal_favicons()
    print(f"Optimized {ok} images into {OUT} and generated favicons.")


if __name__ == "__main__":
    main()
