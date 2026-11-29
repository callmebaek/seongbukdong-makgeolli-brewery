"""성북동막걸리 라벨 PDF에서 웹용 일러스트 자산을 추출합니다.

출력 (public/images/brand/):
  - seongbukdong-label-illustration.jpg : 한지 배경 포함 원본 일러스트 (달 + 수묵 마을)
  - seongbukdong-ink-village.webp       : 종이색을 역합성으로 제거한 투명 수묵 마을 컷아웃
  - hanji-paper-tile.jpg                : 라벨 한지 질감 (미러링으로 이음매 없는 타일)

원본 PDF는 수정하지 않고 읽기만 합니다.
"""

from __future__ import annotations

import io
import json
from pathlib import Path

import numpy as np
import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "막걸리 브랜드" / "200x140 큰 우유병라벨 성북동막걸리 (가로 )(위치변경)( 트레이스).pdf"
OUT = ROOT / "public" / "images" / "brand"


def extract_illustration() -> Image.Image:
    doc = pymupdf.open(PDF)
    page = doc[0]
    best = max(page.get_images(full=True), key=lambda im: im[2] * im[3])
    data = doc.extract_image(best[0])["image"]
    return Image.open(io.BytesIO(data)).convert("RGB")


def paper_color(arr: np.ndarray) -> np.ndarray:
    h, w, _ = arr.shape
    s = 120
    corners = np.concatenate(
        [
            arr[:s, :s].reshape(-1, 3),
            arr[:s, w - s :].reshape(-1, 3),
            arr[h - s :, :s].reshape(-1, 3),
            arr[h - s :, w - s :].reshape(-1, 3),
        ]
    )
    return np.median(corners, axis=0)


def unmultiply(arr: np.ndarray, paper: np.ndarray) -> np.ndarray:
    """종이색 위에 얹힌 먹·금빛을 알파 채널로 분리합니다."""
    norm = np.clip(arr / paper, 0.0, 1.0)
    alpha = 1.0 - norm.min(axis=2)
    # 한지 섬유 노이즈 제거 후 부드럽게 재매핑
    alpha = np.clip((alpha - 0.07) / 0.93, 0.0, 1.0)
    safe = np.where(alpha > 1e-4, alpha, 1.0)[..., None]
    color = (norm - (1.0 - alpha[..., None])) / safe
    color = np.clip(color * paper, 0, 255)
    out = np.dstack([color, alpha * 255.0]).astype(np.uint8)
    return out


def mirror_tile(region: Image.Image) -> Image.Image:
    w, h = region.size
    tile = Image.new("RGB", (w * 2, h * 2))
    tile.paste(region, (0, 0))
    tile.paste(region.transpose(Image.Transpose.FLIP_LEFT_RIGHT), (w, 0))
    tile.paste(region.transpose(Image.Transpose.FLIP_TOP_BOTTOM), (0, h))
    tile.paste(region.transpose(Image.Transpose.ROTATE_180), (w, h))
    return tile


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    img = extract_illustration()
    arr = np.asarray(img).astype(np.float32)
    paper = paper_color(arr)

    img.save(OUT / "seongbukdong-label-illustration.jpg", quality=86, optimize=True, progressive=True)

    rgba = unmultiply(arr, paper)
    # 달(금빛)은 CSS로 재현하므로 마을 영역만 남깁니다.
    h, w = rgba.shape[:2]
    rgba[: int(h * 0.5), :, 3] = 0
    alpha = rgba[..., 3]
    ys, xs = np.where(alpha > 24)
    pad = 12
    y0, y1 = max(ys.min() - pad, 0), min(ys.max() + pad, h)
    x0, x1 = max(xs.min() - pad, 0), min(xs.max() + pad, w)
    village = Image.fromarray(rgba[y0:y1, x0:x1], "RGBA")
    village.save(OUT / "seongbukdong-ink-village.webp", quality=90, method=6)

    region = img.crop((40, 40, 40 + 360, 40 + 360))
    mirror_tile(region).save(OUT / "hanji-paper-tile.jpg", quality=80, optimize=True)

    meta = {
        "paper_rgb": [int(round(v)) for v in paper],
        "paper_hex": "#%02X%02X%02X" % tuple(int(round(v)) for v in paper),
        "village_size": list(village.size),
        "village_bbox_in_source": [int(x0), int(y0), int(x1), int(y1)],
    }
    print(json.dumps(meta, ensure_ascii=False))


if __name__ == "__main__":
    main()
