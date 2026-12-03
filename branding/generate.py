"""Generate every logo / icon / splash asset from the official JPL Season 5 logo and the partner logos.

    python branding/generate.py            (needs Pillow: pip install pillow)

Sources (the official files exactly as supplied — never edited):
  branding/jpl5-logo-source.png                          JPL Season 5 logo (on white)
  branding/partners/sanjay-ghodawat-group-source.png     Title sponsor
  branding/partners/yuva-shakti-jain-foundation-source.jpg  Organiser

The logos are never redrawn or recoloured. The JPL logo is only cropped from its white margin, the
white area OUTSIDE the artwork is made transparent (so it sits on dark screens), and it is resized
with its aspect ratio kept. Partner logos are only trimmed to their artwork (white margin, and the
thin outer frame of the supplied sponsor tile) and resized; they keep their white background.
Outputs are committed, so the build does not need Python. Re-run after replacing a source file.
"""
from collections import deque
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'branding' / 'jpl5-logo-source.png'
PARTNERS = ROOT / 'branding' / 'partners'
SPLASH_BG = (11, 11, 11)  # the dark launch background (Android splash + web loader) = BRAND.launchBackground
ICON_BG = (255, 255, 255)  # the logo is designed on white


def master():
    """The JPL logo, cropped to its artwork, with the white background outside it transparent."""
    im = Image.open(SRC).convert('RGBA')
    w, h = im.size
    p = im.load()
    # Flood fill from the edges over near-white pixels: the artwork's dark outlines stop the fill, so
    # white inside the logo (letters, ball, batsman) is untouched.
    near_white = lambda c: min(c[0], c[1], c[2]) > 232
    seen = bytearray(w * h)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            seen[y * w + x] = 1
            q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            seen[y * w + x] = 1
            q.append((x, y))
    while q:
        x, y = q.popleft()
        p[x, y] = (255, 255, 255, 0)
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and near_white(p[nx, ny]):
                seen[ny * w + nx] = 1
                q.append((nx, ny))
    # Anti-aliased rim: light pixels touching the transparent area get partial opacity.
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            r, g, b, a = p[x, y]
            if a and any(p[nx, ny][3] == 0 for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1))):
                light = (r + g + b) / 3
                if light > 190:
                    p[x, y] = (r, g, b, max(0, min(255, int((255 - light) * 255 / 65))))
    l, t, r, b = im.getbbox()
    pad = 6
    return im.crop((max(0, l - pad), max(0, t - pad), min(w, r + pad), min(h, b + pad)))


def width(logo, w):
    """Logo resized to width `w` (aspect ratio kept)."""
    return logo.resize((w, max(1, round(logo.height * w / logo.width))), Image.LANCZOS)


def square(logo, size, scale, bg=None):
    """The (wide) logo at `scale` of a `size` square's width, centred, on `bg` (None = transparent)."""
    canvas = Image.new('RGBA', (size, size), (*bg, 255) if bg else (0, 0, 0, 0))
    art = width(logo, max(1, round(size * scale)))
    canvas.alpha_composite(art, ((size - art.width) // 2, (size - art.height) // 2))
    return canvas


def partner(src, inset=0, max_side=360):
    """A partner logo trimmed to its artwork on white, longest side `max_side`.

    `inset` ignores that many pixels at the edges when finding the artwork (a frame drawn around
    the supplied file is presentation, not part of the logo)."""
    im = Image.open(src).convert('RGBA')
    white = Image.new('RGBA', im.size, (255, 255, 255, 255))
    white.alpha_composite(im)
    rgb = white.convert('RGB')
    px = rgb.load()
    w, h = rgb.size
    xs, ys = [], []
    for y in range(inset, h - inset):
        for x in range(inset, w - inset):
            if min(px[x, y]) < 225:
                xs.append(x)
                ys.append(y)
    l, t, r, b = min(xs), min(ys), max(xs) + 1, max(ys) + 1
    pad = round(max(r - l, b - t) * 0.04)
    art = rgb.crop((max(0, l - pad), max(0, t - pad), min(w, r + pad), min(h, b + pad)))
    k = max_side / max(art.size)
    return art.resize((round(art.width * k), round(art.height * k)), Image.LANCZOS)


def save(img, rel, rgb=False):
    path = ROOT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    out = img.convert('RGB') if rgb else img
    if path.suffix == '.webp':
        out.save(path, quality=88, method=6)  # web display copies: small, alpha kept
    else:
        out.save(path, optimize=True)
    print(f'{rel}  {img.size[0]}x{img.size[1]}  {path.stat().st_size // 1024} KB')


def main():
    logo = master()
    save(logo, 'branding/jpl5-logo.png')
    for app in ('viewer', 'admin', 'led'):
        save(width(logo, 720), f'apps/{app}/public/brand/jpl5-logo.webp')  # loaders, large displays
        save(width(logo, 240), f'apps/{app}/public/brand/jpl5-logo-small.webp')  # headers
        save(square(logo, 32, 1), f'apps/{app}/public/favicon-32.png')
    # PWA / home screen (viewer)
    save(square(logo, 192, 0.96), 'apps/viewer/public/icon-192.png')
    save(square(logo, 512, 0.96), 'apps/viewer/public/icon-512.png')
    # Maskable: the whole wide logo inside the 80 % safe-zone circle.
    save(square(logo, 512, 0.68, ICON_BG), 'apps/viewer/public/icon-maskable-512.png', rgb=True)
    save(square(logo, 180, 0.9, ICON_BG), 'apps/viewer/public/apple-touch-icon.png', rgb=True)
    # Android sources for `npx capacitor-assets generate --android`
    save(square(logo, 1024, 0.9, ICON_BG), 'apps/viewer/assets/icon-only.png', rgb=True)
    save(square(logo, 1024, 0.52), 'apps/viewer/assets/icon-foreground.png')  # adaptive icon safe zone
    save(Image.new('RGB', (1024, 1024), ICON_BG), 'apps/viewer/assets/icon-background.png')
    for name in ('splash', 'splash-dark'):
        save(square(logo, 2732, 0.3, SPLASH_BG), f'apps/viewer/assets/{name}.png', rgb=True)
    # Partners (viewer: launch loader + Sponsors page). Paths match packages/shared/src/partners.js.
    save(partner(PARTNERS / 'sanjay-ghodawat-group-source.png', inset=40), 'apps/viewer/public/partners/sanjay-ghodawat-group.webp', rgb=True)
    save(partner(PARTNERS / 'yuva-shakti-jain-foundation-source.jpg'), 'apps/viewer/public/partners/yuva-shakti-jain-foundation.webp', rgb=True)


if __name__ == '__main__':
    main()
