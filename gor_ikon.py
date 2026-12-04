#!/usr/bin/env python3
"""gor_ikon.py — ikoner för Fler eller färre?: en nöt på appens accentfärg.
Kör: python3 gor_ikon.py
"""
import os
from PIL import Image, ImageDraw

BG = (31, 95, 139)        # --accent
NOT = (185, 122, 69)      # nötens kropp
MÖSSA = (110, 69, 38)     # mössan
STJÄLK = (110, 69, 38)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(im)
    cx = S * 0.5
    # mössan: en bred, mjuk båge
    d.rounded_rectangle([S * .24, S * .26, S * .76, S * .44], radius=int(S * .09), fill=MÖSSA)
    # stjälken
    d.rounded_rectangle([cx - S * .035, S * .17, cx + S * .035, S * .29], radius=int(S * .03), fill=STJÄLK)
    # nötens kropp: en droppe som smalnar av nedtill
    d.ellipse([S * .28, S * .40, S * .72, S * .78], fill=NOT)
    d.polygon([(S * .34, S * .70), (S * .66, S * .70), (cx, S * .86)], fill=NOT)
    if maskable:
        full = Image.new("RGB", (S, S), BG)
        inner = im.resize((int(S * .78), int(S * .78)), Image.LANCZOS)
        full.paste(inner, (int(S * .11), int(S * .11)))
        im = full
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(192, maskable=True).save(os.path.join(PUB, "icon-maskable-192.png"))
    print("ikoner klara")


main()
