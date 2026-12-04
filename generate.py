#!/usr/bin/env python3
"""generate.py — samlar varje mening appen säger till stemmer.json (för mp3.py).
Meningslistan läses ur public/data.js (frågor, rätt, hint, fel) plus nivåraderna.
Kör: python3 generate.py && python3 mp3.py
"""
import json
import os
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))

data = json.loads(subprocess.check_output(
    ["node", "-e", "global.window={};require('./public/data.js');console.log(JSON.stringify(window.FLER))"],
    cwd=HERE).decode("utf-8"))

INTRO = [
    "Nivå ett. Vilken hög har flest nötter? Tryck på den högen.",
    "Nivå två. Lyssna noga på frågan: flest eller färst?",
    "Nivå tre. Nu är det tre högar. Lyssna på frågan.",
]
SLUT = "Alla nivåer är klara! Du är en räknemästare."

lines = INTRO + [
    data["FRAGA"]["fler"], data["FRAGA"]["farre"],
    data["RATT"]["fler"], data["RATT"]["farre"],
    data["HINT"]["fler"], data["HINT"]["farre"],
    data["FEL"], SLUT,
]

seen, unika = set(), []
for s in lines:
    if s not in seen:
        seen.add(s)
        unika.append(s)

with open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8") as f:
    json.dump(unika, f, ensure_ascii=False, indent=1)
print(f"{len(unika)} meningar -> stemmer.json")
