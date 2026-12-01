"""Generate PWA icons for 你好中国 · Hello China."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)

S = 1024
CREAM = (255, 244, 226)
START = (207, 68, 51)
END = (136, 28, 22)

FONT_CANDIDATES = [
    r"C:\Windows\Fonts\msyhbd.ttc",
    r"C:\Windows\Fonts\msyh.ttc",
    r"C:\Windows\Fonts\simhei.ttf",
    r"C:\Windows\Fonts\seguisb.ttf",
]


def load_font(size):
    for path in FONT_CANDIDATES:
        if Path(path).exists():
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def gradient(size):
    y, x = np.mgrid[0:size, 0:size].astype(np.float32)
    t = ((x + y) / (2 * size - 2))[..., None]
    start = np.array(START, dtype=np.float32)
    end = np.array(END, dtype=np.float32)
    rgb = start * (1 - t) + end * t
    return Image.fromarray(rgb.astype(np.uint8), "RGB")


def rounded_mask(size, radius, inset=0):
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle(
        (inset, inset, size - 1 - inset, size - 1 - inset),
        radius=radius,
        fill=255,
    )
    return mask


def draw_icon(rounded=True, glyph_ratio=0.55, ring=True):
    base = gradient(S)
    layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    layer.paste(base, (0, 0))

    overlay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)

    # faint concentric rings, like a seal impression
    if ring:
        for r, alpha in ((S * 0.40, 34), (S * 0.46, 20)):
            d.ellipse(
                (S / 2 - r, S / 2 - r, S / 2 + r, S / 2 + r),
                outline=CREAM + (alpha,),
                width=max(2, int(S * 0.006)),
            )
        d.rounded_rectangle(
            (S * 0.055, S * 0.055, S * 0.945, S * 0.945),
            radius=S * 0.20,
            outline=CREAM + (26,),
            width=max(2, int(S * 0.004)),
        )

    layer = Image.alpha_composite(layer, overlay)

    # glyph
    font = load_font(int(S * glyph_ratio))
    glyph = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glyph)
    bbox = gd.textbbox((0, 0), "你", font=font, anchor="lt")
    gw, gh = bbox[2] - bbox[0], bbox[3] - bbox[1]
    gd.text(
        ((S - gw) / 2 - bbox[0], (S - gh) / 2 - bbox[1]),
        "你",
        font=font,
        fill=CREAM + (255,),
    )
    layer = Image.alpha_composite(layer, glyph)

    if rounded:
        mask = rounded_mask(S, radius=int(S * 0.22))
        layer.putalpha(mask)
    return layer


def save(img, name, size):
    img.resize((size, size), Image.LANCZOS).save(OUT / name, optimize=True)
    print("wrote", OUT / name, f"{size}x{size}")


# standard app icon (rounded square)
icon = draw_icon(rounded=True, glyph_ratio=0.56)
save(icon, "icon-512.png", 512)
save(icon, "icon-192.png", 192)
save(icon, "favicon-64.png", 64)

# maskable: full-bleed background, glyph kept inside the 80% safe zone
maskable = draw_icon(rounded=False, glyph_ratio=0.46, ring=False)
save(maskable, "icon-maskable-512.png", 512)

# iOS touch icon (iOS applies its own mask; keep it square)
touch = draw_icon(rounded=False, glyph_ratio=0.55)
save(touch, "apple-touch-icon.png", 180)
