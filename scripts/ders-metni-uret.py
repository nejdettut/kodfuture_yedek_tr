#!/usr/bin/env python3
"""Onaylı senaryo yaml'larından ders metinlerini (video konuşma metni) üretir.

Kullanım: python3 scripts/ders-metni-uret.py [senaryo_klasoru]
Çıktı: packages/content/data/python-giris/ders-metinleri.json  ({slug: [paragraf, ...]})
Yalnızca `metin` alanı kullanılır (ses_metni / ekran alınmaz). Ardışık aynı `tip`
segmentleri tek paragrafta birleşir.
"""
import json
import re
import sys
from pathlib import Path

import yaml

KOK = Path(__file__).resolve().parent.parent
SENARYO = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/home/claude/kf-ajan/senaryo")
CIKTI = KOK / "packages/content/data/python-giris/ders-metinleri.json"

HARITA = {
    "bolum_00": "modul-1-giris",
    "bolum_01": "merhaba-python",
    "bolum_02": "algoritma",
    "bolum_03": "ilk-kod",
    "bolum_04": "degiskenler",
    "bolum_05": "kullaniciyla-konus",
    "bolum_06": "operatorler",
    "bolum_07": "uygulamalar-odev-1",
    "m02_00": "modul-2-giris",
}


def temizle(s: str) -> str:
    return re.sub(r"\s+", " ", str(s)).strip()


sonuc = {}
for dosya, slug in HARITA.items():
    veri = yaml.safe_load((SENARYO / f"{dosya}.yaml").read_text(encoding="utf-8"))
    paragraflar, onceki_tip = [], object()
    for seg in veri["segmentler"]:
        metin = temizle(seg.get("metin") or "")
        if not metin:
            continue
        tip = seg.get("tip")
        if tip == onceki_tip and paragraflar:
            paragraflar[-1] += " " + metin
        else:
            paragraflar.append(metin)
        onceki_tip = tip
    sonuc[slug] = paragraflar

CIKTI.write_text(json.dumps(sonuc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
for s, p in sonuc.items():
    print(f"{s}: {len(p)} paragraf")
