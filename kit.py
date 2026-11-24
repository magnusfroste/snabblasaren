#!/usr/bin/env python3
"""Ritar appikoner, favicon, og-bild och manifest för Snabbläsaren. Ingen tredjepart."""
import json
import math
import pathlib

from PIL import Image, ImageDraw, ImageFont

P = pathlib.Path(__file__).parent / "public"
P.mkdir(exist_ok=True)
ACCENT = (31, 138, 112, 255)
PAPPER = (250, 247, 242, 255)
BLACK = (20, 24, 31, 255)
GRÅ = (74, 82, 96)

SVART = (43, 33, 24, 255)


def öga(d, N, fg):
    """Ett öga: mandelformad kontur med rund pupill och tre fartstreck. Få, tjocka former."""
    cx, cy = N * 0.54 * 1.0, N * 0.52
    w, a = N * 0.34, N * 0.215
    upp, ned = [], []
    steg = 40
    for i in range(steg + 1):
        t = i / steg
        x = cx - w + 2 * w * t
        s = math.sin(math.pi * t)
        upp.append((x, cy - a * s))
        ned.append((x, cy + a * s))
    d.polygon(upp + list(reversed(ned)), fill=fg)
    r = N * 0.115
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=SVART)
    hr = r * 0.34
    d.ellipse([cx - r * 0.45 - hr, cy - r * 0.45 - hr, cx - r * 0.45 + hr, cy - r * 0.45 + hr], fill=(255, 255, 255, 255))
    # fartstreck till vänster
    w2 = max(3, round(N * 0.05))
    for y, l in ((0.42, 0.16), (0.52, 0.20), (0.62, 0.16)):
        x0 = N * 0.13
        d.rounded_rectangle([x0, N * y - w2 / 2, x0 + N * l, N * y + w2 / 2], radius=w2 / 2, fill=fg)


def ikon(N):
    ss = 4
    im = Image.new("RGBA", (N * ss, N * ss), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, N * ss - 1, N * ss - 1], radius=N * ss * 0.23, fill=ACCENT)
    öga(d, N * ss, (255, 255, 255, 255))
    return im.resize((N, N), Image.LANCZOS)


def favicon():
    N = 512
    im = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, N - 1, N - 1], radius=N * 0.23, fill=ACCENT)
    öga(d, N, (255, 255, 255, 255))
    im.save(P / "favicon.png")
    (P / "favicon.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
        '<rect width="100" height="100" rx="23" fill="#1f8a70"/>'
        '<path d="M20 52 q34 -26 68 0 q-34 26 -68 0z" fill="#fff"/>'
        '<circle cx="54" cy="52" r="11" fill="#2b2118"/>'
        '<circle cx="50" cy="48" r="3.6" fill="#fff"/>'
        '<g fill="#fff"><rect x="13" y="39.5" width="16" height="5" rx="2.5"/>'
        '<rect x="13" y="49.5" width="20" height="5" rx="2.5"/>'
        '<rect x="13" y="59.5" width="16" height="5" rx="2.5"/></g></svg>',
        encoding="utf-8")


def og():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), PAPPER)
    d = ImageDraw.Draw(im)
    ico = ikon(160)
    im.paste(ico, (int(W / 2 - 80), 60), ico)
    font = None
    for path in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
                 "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if pathlib.Path(path).exists():
            font = ImageFont.truetype(path, 96)
            break
    small = ImageFont.truetype(path, 38) if font else None
    if font:
        t = "Snabbläsaren"
        d.text((W / 2 - d.textlength(t, font=font) / 2, 260), t, fill=BLACK, font=font)
        t2 = "Läs en hel rad i taget · åk 4–9"
        d.text((W / 2 - d.textlength(t2, font=small) / 2, 390), t2, fill=GRÅ, font=small)
        t3 = "Gratis · ingen inloggning · skolappar.com"
        d.text((W / 2 - d.textlength(t3, font=small) / 2, 470), t3, fill=(120, 126, 136), font=small)
    im.save(P / "og.png")


def main():
    favicon()
    ikon(192).save(P / "icon-192.png")
    ikon(512).save(P / "icon-512.png")
    m = ikon(512).convert("RGB").resize((512, 512), Image.LANCZOS)
    m.save(P / "icon-maskable-512.png")
    ikon(180).save(P / "apple-touch-icon.png")
    og()
    (P / "site.webmanifest").write_text(json.dumps({
        "name": "Snabbläsaren – läs en hel rad i taget",
        "short_name": "Snabbläsaren",
        "lang": "sv",
        "start_url": "/",
        "display": "standalone",
        "orientation": "any",
        "background_color": "#faf7f2",
        "theme_color": "#1f8a70",
        "icons": [
            {"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
        ],
    }, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (P / "robots.txt").write_text("User-agent: *\nAllow: /\nSitemap: https://snabblasaren.skolappar.com/sitemap.xml\n", encoding="utf-8")
    (P / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        '<url><loc>https://snabblasaren.skolappar.com/</loc></url>\n</urlset>\n', encoding="utf-8")
    print("skrev ikoner, favicon, og.png, manifest, robots, sitemap till", P)


if __name__ == "__main__":
    main()
