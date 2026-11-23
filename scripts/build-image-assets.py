"""Rebuild the VÉLTR image library from licensed Unsplash source photos.

Requires Pillow. Usage: python3 scripts/build-image-assets.py
All source URLs and licenses are recorded in IMAGE_CREDITS.md.
"""

from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "images"
SOURCE_DIR = Path("/tmp/opencode/hires")

UNSPLASH = "https://images.unsplash.com/photo-{}?w=2200&q=85&fit=max"
PHOTOS = {
    "one": "1485965120184-e220f721d03e",
    "studio": "1571068316344-75bc76f77890",
    "jump": "1510228957367-be4a85ea7509",
    "tour": "1511994298241-608e28f14fde",
    "field": "1437915015400-137312b61975",
    "road": "1534787238916-9ba6764efd4f",
    "macro": "1564981381577-cc855d1f6c9a",
    "neon": "1503058474900-cb76710f9cd1",
    "lake": "1493246507139-91e8fad9978e",
}

# name: (photo, width, height, crop center, dark mix, saturation)
ASSETS = {
    "hero-veltr-one": ("one", 1920, 1080, (0.5, 0.45), 0.22, 0.32),
    "product-one": ("one", 1000, 1250, (0.5, 0.45), 0.20, 0.34),
    "featured-one": ("one", 1400, 1050, (0.42, 0.48), 0.24, 0.30),
    "product-x": ("jump", 1000, 1250, (0.5, 0.22), 0.22, 0.26),
    "product-cargo": ("tour", 1000, 1250, (0.5, 0.45), 0.16, 0.34),
    "performance-motion": ("jump", 1600, 900, (0.5, 0.45), 0.18, 0.30),
    "tech-detail": ("macro", 1400, 1050, (0.52, 0.45), 0.20, 0.30),
    "lifestyle-urban": ("neon", 1600, 1000, (0.5, 0.5), 0.14, 0.28),
    "lifestyle-trail": ("road", 1600, 1000, (0.5, 0.5), 0.12, 0.34),
    "lifestyle-field": ("field", 1600, 900, (0.5, 0.45), 0.12, 0.36),
    "philosophy": ("lake", 1600, 900, (0.5, 0.5), 0.16, 0.30),
    "accessory-light": ("macro", 1000, 1000, (0.34, 0.55), 0.22, 0.28),
    "accessory-cargo-deck": ("tour", 1000, 1000, (0.72, 0.52), 0.20, 0.30),
}


def load_source(key: str) -> Image.Image:
    cached = SOURCE_DIR / f"{key}.jpg"
    if cached.exists():
        return Image.open(cached).convert("RGB")
    request = Request(UNSPLASH.format(PHOTOS[key]), headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(request, timeout=30) as response:  # noqa: S310 - fixed https URL
        return Image.open(BytesIO(response.read())).convert("RGB")


def grade(image: Image.Image, dark: float, saturation: float) -> Image.Image:
    image = ImageEnhance.Color(image).enhance(saturation)
    image = ImageEnhance.Contrast(image).enhance(1.12)
    image = ImageEnhance.Brightness(image).enhance(0.94)
    return Image.blend(image, Image.new("RGB", image.size, (16, 18, 17)), dark)


def cover_frame_logo(image: Image.Image) -> Image.Image:
    """Replace the source photo's down-tube wordmark with a brand-neutral lime accent stripe."""
    draw = ImageDraw.Draw(image)
    draw.line((1034, 1056, 1331, 671), fill=(215, 255, 53), width=34)
    local = image.crop((1000, 630, 1370, 1090)).filter(ImageFilter.GaussianBlur(1.5))
    image.paste(local, (1000, 630))
    return image


MACRO_CROPS = {
    "tech-detail": (352, 0, 1166, 726),
    "accessory-light": (396, 44, 880, 660),
}


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for name, (photo, width, height, center, dark, saturation) in ASSETS.items():
        image = load_source(photo)
        if photo == "one":
            image = cover_frame_logo(image)
        if name in MACRO_CROPS:
            image = image.crop(MACRO_CROPS[name])
        image = ImageOps.fit(
            image,
            (width, height),
            method=Image.Resampling.LANCZOS,
            centering=center,
        )
        grade(image, dark, saturation).save(
            OUT_DIR / f"{name}.webp",
            format="WEBP",
            quality=82,
            method=6,
        )
        print(f"{name}.webp  {width}x{height}")


if __name__ == "__main__":
    main()
