"""Build the share card (1200x630) and the GitHub profile banner (1280x420).

Run with Pillow installed:  py -3 scripts/make-social.py
"""

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

BG = (11, 7, 5)
FG = (243, 233, 217)
GOLD = (217, 163, 94)
GOLD_SOFT = (241, 213, 169)
MUTED = (181, 165, 141)

DISPLAY = ["C:/Windows/Fonts/georgia.ttf", "C:/Windows/Fonts/times.ttf"]
DISPLAY_ITALIC = ["C:/Windows/Fonts/georgiai.ttf", "C:/Windows/Fonts/timesi.ttf"]
MONO = ["C:/Windows/Fonts/consola.ttf", "C:/Windows/Fonts/cour.ttf"]


def font(paths, size):
    for path in paths:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def duotone(path, size):
    """Crop to cover, desaturate, then tint toward warm gold."""
    source = Image.open(path).convert("RGB")
    grey = ImageOps.grayscale(source)
    warm = ImageOps.colorize(grey, black=(18, 12, 8), white=(226, 205, 175))
    return ImageOps.fit(warm, size, method=Image.LANCZOS, centering=(0.5, 0.15))


def fade_left(image, width):
    mask = Image.new("L", image.size, 255)
    draw = ImageDraw.Draw(mask)
    for x in range(width):
        draw.line([(x, 0), (x, image.size[1])], fill=int(255 * (x / width) ** 1.5))
    out = Image.new("RGBA", image.size, (0, 0, 0, 0))
    out.paste(image, (0, 0), mask)
    return out


def card(size, portrait_w, title_size, name, role, footer, out):
    width, height = size
    canvas = Image.new("RGB", size, BG)
    portrait = duotone("public/images/savio.webp", (portrait_w, height))
    portrait = fade_left(portrait, int(portrait_w * 0.55))
    canvas.paste(portrait, (width - portrait_w, 0), portrait)

    glow = Image.new("RGB", size, BG)
    draw = ImageDraw.Draw(glow)
    draw.ellipse(
        [width - portrait_w - 160, -height // 3, width + 160, height + height // 3],
        fill=(44, 30, 18),
    )
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    canvas = Image.blend(canvas, Image.blend(canvas, glow, 0.55), 0.5)

    draw = ImageDraw.Draw(canvas)
    left = int(width * 0.075)
    top = int(height * 0.16)

    draw.line([(left, top), (left + 46, top)], fill=GOLD, width=2)
    draw.text((left + 62, top - 9), "PORTFOLIO — 2026", font=font(MONO, 17), fill=MUTED)

    y = top + 46
    for line in name:
        draw.text((left, y), line, font=font(DISPLAY, title_size), fill=FG)
        y += int(title_size * 0.98)

    y += 6
    draw.text((left, y), role, font=font(DISPLAY_ITALIC, int(title_size * 0.52)), fill=GOLD)
    y += int(title_size * 0.52) + 34

    draw.text((left, y), footer, font=font(MONO, 16), fill=MUTED)
    canvas.save(out, quality=88, optimize=True)
    print(out, canvas.size)


card(
    (1200, 630),
    620,
    66,
    ["Savio Chacko", "Xavier"],
    "AI engineer, security builder",
    "27 BUILDS  ·  2 SSRN PAPERS  ·  KOCHI, INDIA",
    "public/images/og.jpg",
)

card(
    (1280, 420),
    470,
    54,
    ["Savio Chacko Xavier"],
    "AI engineer, security builder",
    "27 BUILDS  ·  2 SSRN PAPERS  ·  github.com/saviochackoxavier-tech",
    "public/images/profile-banner.jpg",
)
