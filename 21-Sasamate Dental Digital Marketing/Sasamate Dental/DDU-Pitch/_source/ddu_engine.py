# -*- coding: utf-8 -*-
"""DDU MEDIA · 标准版服务手册渲染引擎 (1920x1080, 16:9)"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1920, 1080

# ---------- 品牌色 ----------
INK   = (13, 54, 60)      # 深墨青 主色
TEAL  = (23, 86, 92)      # 中青
MINT  = (46, 197, 163)    # 生长绿 accent
MINT_D= (34, 158, 130)
GOLD  = (233, 184, 92)    # 暖金 highlight
PAPER = (247, 244, 237)   # 暖白底
CARD  = (255, 255, 255)
SLATE = (34, 49, 56)      # 正文深色
MUTE  = (122, 136, 140)   # 次要文字
LINE  = (222, 228, 226)   # 分隔线
INK_SOFT = (30, 78, 84)

SC_REG  = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
SC_BOLD = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
SERIF_B = "/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc"

def _find_sc_index(path):
    for i in range(12):
        try:
            f = ImageFont.truetype(path, 40, index=i)
            name = " ".join(f.getname())
            if "SC" in name:
                return i
        except Exception:
            break
    return 0

_IDX = {SC_REG: _find_sc_index(SC_REG), SC_BOLD: _find_sc_index(SC_BOLD), SERIF_B: _find_sc_index(SERIF_B)}
_cache = {}
def font(path, size):
    k = (path, size)
    if k not in _cache:
        _cache[k] = ImageFont.truetype(path, size, index=_IDX[path])
    return _cache[k]

def reg(size):  return font(SC_REG, size)
def bold(size): return font(SC_BOLD, size)
def serif(size):return font(SERIF_B, size)

# ---------- 基础绘制 ----------
def canvas(bg=PAPER):
    img = Image.new("RGB", (W, H), bg)
    return img, ImageDraw.Draw(img)

def vgrad(img, top, bottom):
    d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / H
        c = tuple(int(top[i] + (bottom[i]-top[i])*t) for i in range(3))
        d.line([(0, y), (W, y)], fill=c)

def rrect(d, box, r, fill=None, outline=None, width=1):
    d.rounded_rectangle(box, radius=r, fill=fill, outline=outline, width=width)

def tlen(d, s, f):
    return d.textlength(s, font=f)

def wrap(d, s, f, maxw):
    """按字符换行，兼容中英混排；尊重显式换行符。"""
    out = []
    for para in s.split("\n"):
        if para == "":
            out.append("")
            continue
        line = ""
        for ch in para:
            if tlen(d, line+ch, f) <= maxw:
                line += ch
            else:
                out.append(line)
                line = ch
        out.append(line)
    return out

def para(d, xy, s, f, fill, maxw, lh, anchor="la"):
    x, y = xy
    for ln in wrap(d, s, f, maxw):
        d.text((x, y), ln, font=f, fill=fill, anchor=anchor)
        y += lh
    return y

def tri(d, px, py, ddeg, s, color):
    import math
    a=math.radians(ddeg)
    tip=(px+s*math.cos(a), py+s*math.sin(a))
    la=math.radians(ddeg+132); ra=math.radians(ddeg-132)
    d.polygon([tip,(px+s*math.cos(la),py+s*math.sin(la)),(px+s*math.cos(ra),py+s*math.sin(ra))], fill=color)

def diamond(d, cx, cy, s, color):
    d.polygon([(cx,cy-s),(cx+s,cy),(cx,cy+s),(cx-s,cy)], fill=color)

def kicker(d, x, y, text, color=MINT, dark_on_light=True):
    """小标签 + 短横线"""
    d.line([(x, y+16), (x+46, y+16)], fill=color, width=4)
    d.text((x+62, y), text, font=bold(24), fill=color, anchor="lm")

# ---------- Logo ----------
def logo(d, x, y, scale=1.0, light=False):
    """三段上升的圆角柱 + DDU MEDIA 字样"""
    unit = int(10*scale)
    gap  = int(14*scale)
    hs   = [int(30*scale), int(46*scale), int(64*scale)]
    cols = [MINT, MINT_D, GOLD] if not light else [MINT, (120,225,200), GOLD]
    base = y + hs[-1]
    bx = x
    for h, c in zip(hs, cols):
        d.rounded_rectangle([bx, base-h, bx+unit*2, base], radius=int(5*scale), fill=c)
        bx += unit*2 + gap
    tx = bx + int(10*scale)
    tcol = CARD if light else INK
    d.text((tx, base), "DDU", font=bold(int(46*scale)), fill=tcol, anchor="ls")
    wln = tlen(d, "DDU", bold(int(46*scale)))
    d.text((tx+wln+int(12*scale), base), "MEDIA", font=reg(int(46*scale)),
           fill=(GOLD if not light else GOLD), anchor="ls")

def footer(d, page, total=10, light=False):
    col = (CARD if light else MUTE)
    d.text((130, H-56), "DDU MEDIA · 复利资产营销", font=reg(22),
           fill=(CARD if light else MUTE), anchor="lm")
    d.text((W-130, H-56), f"{page:02d} / {total:02d}", font=reg(22),
           fill=(CARD if light else MUTE), anchor="rm")

def save(img, name):
    path = f"/sessions/peaceful-jolly-einstein/mnt/outputs/{name}"
    img.save(path, "PNG")
    return path
