import sys
from PIL import Image, ImageDraw, ImageFont

font_path, out = sys.argv[1], sys.argv[2]
lines = [
    ("ABCDEFGHIJKLM", 90, False),
    ("NOPQRSTUVWXYZ", 90, False),
    ("abcdefghijklm", 90, False),
    ("nopqrstuvwxyz", 90, False),
    ("0123456789 .,:;!?'\"", 90, False),
    ("-–—()[]/ &+=%@#£©", 90, False),
    ("HELLO, I'M PAUL.", 110, True),
    ("Have a look around", 80, False),
    ("Browse the books - Downloads", 60, False),
]
W, H = 1700, sum(int(s * 1.45) for _, s, _ in lines) + 60
img = Image.new('RGB', (W, H), (250, 243, 227))
d = ImageDraw.Draw(img)
y = 30
for text, size, outlined in lines:
    f = ImageFont.truetype(font_path, size)
    if outlined:
        d.text((40, y), text, font=f, fill=(255, 255, 255), stroke_width=int(size * 0.07), stroke_fill=(212, 43, 43))
    else:
        d.text((40, y), text, font=f, fill=(46, 42, 38))
    y += int(size * 1.45)
img.save(out)
