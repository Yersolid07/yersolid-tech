#!/usr/bin/env python3
"""Tulis satu feed RSS per papan Pinterest. Pin baru masuk feed pada tanggalnya.
Pakai: python3 feed.py <folder-situs> [YYYY-MM-DD]   (jalankan tiap hari lewat cron)"""
import datetime as dt, email.utils, json, os, sys
from pathlib import Path
from xml.sax.saxutils import escape

D = json.loads((Path(__file__).parent / "pins.json").read_text(encoding="utf-8"))
root = Path(sys.argv[1])
wita = dt.timezone(dt.timedelta(hours=8))
today = dt.date.fromisoformat(sys.argv[2]) if len(sys.argv) > 2 else dt.datetime.now(wita).date()
start = dt.date.fromisoformat(D["start"])
out = root / "feeds"
out.mkdir(parents=True, exist_ok=True)

for board, name in D["boards"].items():
    items = []
    for i, p in enumerate(D["pins"]):
        day = dt.date.fromisoformat(p["date"]) if "date" in p else start + dt.timedelta(days=i * D["everyDays"])
        if p["board"] != board or day > today:
            continue
        img = root / "pins" / f"{p['id']}.png"
        if not img.is_file():
            sys.exit(f"Gambar tidak ada: {img}. Feed tidak diubah.")
        when = dt.datetime.combine(day, dt.time(6), wita)
        items.append(
            f"<item><title>{escape(p['title'])}</title><link>{escape(D['site'] + p['link'])}</link>"
            f"<guid isPermaLink=\"false\">yersolid-pin-{p['id']}</guid><description>{escape(p['desc'])}</description>"
            f"<pubDate>{email.utils.format_datetime(when)}</pubDate>"
            f"<enclosure url=\"{D['site']}/pins/{p['id']}.png\" length=\"{img.stat().st_size}\" type=\"image/png\"/></item>"
        )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>'
        f"<title>{escape(name)}</title><link>{D['site']}/</link>"
        f"<description>{escape(name)} by Yersolid Studio</description><language>en</language>"
        + "".join(reversed(items)) + "</channel></rss>\n"
    )
    tmp = out / f".{board}.tmp"
    tmp.write_text(xml, encoding="utf-8")
    os.replace(tmp, out / f"{board}.xml")
    print(f"{board}: {len(items)} pin")
