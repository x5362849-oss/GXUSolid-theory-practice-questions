#!/usr/bin/env python3
"""把小猪图片处理成全套安卓图标"""
from PIL import Image, ImageDraw, ImageOps
import pathlib

SRC = "/home/z/my-project/upload/6b225402051ebe47d6429c45_1000051367.jpg"
RES = pathlib.Path("/home/z/my-project/build/app/android/app/src/main/res")

im = Image.open(SRC).convert("RGB")
w, h = im.size
# 方形裁剪（略偏上取中心，猪头在上半部）
side = min(w, h)
left = (w - side) // 2
top = max(0, (h - side) // 2 - 4)
sq = im.crop((left, top, left + side, top + side))

# 背景主色（取图片边缘均值，作 adaptive 图标底色）
edge = Image.new("RGB", (4, 4))
pixels = [sq.getpixel((x, y)) for x in (0, side - 1) for y in (0, side // 2, side - 1)]
avg = tuple(sum(c[i] for c in pixels) // len(pixels) for i in range(3))
print("边缘主色: #%02x%02x%02x" % avg)

# ---------- 1. 普通启动图标 ic_launcher.png（方形全出血） ----------
def save_png(img, rel, size=None):
    p = RES / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    out = img.resize((size, size), Image.LANCZOS) if size else img
    out.save(p, "PNG")

# 圆形遮罩（ic_launcher_round.png）
def circular(img):
    size = img.size[0]
    mask = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size * 4, size * 4), fill=255)
    mask = mask.resize((size, size), Image.LANCZOS)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out

DENS = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
for d, s in DENS.items():
    save_png(sq, f"mipmap-{d}/ic_launcher.png", s)
    save_png(circular(sq), f"mipmap-{d}/ic_launcher_round.png", s)

# ---------- 2. 自适应图标 ----------
# background 层：全出血照片 108dp
AD = {"mdpi": 108, "hdpi": 162, "xhdpi": 216, "xxhdpi": 324, "xxxhdpi": 432}
for d, s in AD.items():
    save_png(sq, f"mipmap-{d}/ic_launcher_bg.png", s)
    # foreground 层：照片缩至安全区(约66%)居中，四周透明
    fg = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    inner = int(s * 0.62)
    pig = sq.resize((inner, inner), Image.LANCZOS).convert("RGBA")
    # 圆角遮罩
    mask = Image.new("L", (inner * 4, inner * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, inner * 4, inner * 4), radius=int(inner * 4 * 0.18), fill=255)
    mask = mask.resize((inner, inner), Image.LANCZOS)
    fg.paste(pig, ((s - inner) // 2, (s - inner) // 2), mask)
    save_png(fg, f"mipmap-{d}/ic_launcher_foreground.png", s)

print("图标生成完毕")
for d in ["mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi"]:
    print(f"  mipmap-{d}:", sorted(p.name for p in (RES / f"mipmap-{d}").glob("*.png")))
