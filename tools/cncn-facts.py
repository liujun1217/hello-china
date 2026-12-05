#!/usr/bin/env python3
"""Collect only factual cncn.com attraction index data.

This deliberately does NOT save attraction descriptions, reviews or images.
It records attraction names, city, source URL and popularity as a research
index; all visitor-facing copy must be written independently.
"""
from __future__ import annotations

import json
import re
import sys
import time
import urllib.request
from pathlib import Path

from lxml import html

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "research" / "cncn-attractions.json"
CITY_SLUGS = {
    "beijing": "beijing", "shanghai": "shanghai", "xian": "xian",
    "chengdu": "chengdu", "guilin": "guilin", "hangzhou": "hangzhou",
    "hong-kong": "xianggang", "macau": "macao", "taipei": "taiwan",
    "nanjing": "nanjing", "wuxi": "wuxi", "xuzhou": "xuzhou",
    "changzhou": "changzhou", "suzhou": "suzhou", "nantong": "nantong",
    "lianyungang": "lianyungang", "huaian": "huaian", "yancheng": "yancheng",
    "yangzhou": "yangzhou", "zhenjiang": "zhenjiang", "taizhou-js": "taizhou",
    "suqian": "suqian", "tianjin": "tianjin", "shijiazhuang": "shijiazhuang",
    "datong": "datong", "hohhot": "huhehaote", "dalian": "dalian",
    "changchun": "changchun", "harbin": "harbin", "huangshan": "huangshan",
    "xiamen": "xiamen", "jingdezhen": "jingdezhen", "qingdao": "qingdao",
    "luoyang": "luoyang", "wuhan": "wuhan", "zhangjiajie": "zhangjiajie",
    "guangzhou": "guangzhou", "sanya": "sanya", "chongqing": "chongqing",
    "guiyang": "guiyang", "dali": "dali", "lhasa": "lhasa",
    "dunhuang": "dunhuang", "xining": "xining", "yinchuan": "yinchuan",
    "urumqi": "urumqi", "shenzhen": "shenzhen", "lijiang": "lijiang",
    "kunming": "kunming", "changsha": "changsha", "quanzhou": "quanzhou",
    "pingyao": "jinzhong", "zhangye": "zhangye", "fuzhou": "fuzhou",
    "ningbo": "ningbo", "taiyuan": "taiyuan", "hefei": "hefei",
    "nanchang": "nanchang", "gaoyou": "yangzhou", "jiuzhaigou": "aba",
    "emeishan": "leshan", "wudangshan": "shiyan",
}
USER_AGENT = "HelloChinaResearchBot/1.0 (attraction facts index; contact: app owner)"


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    raw = urllib.request.urlopen(req, timeout=25).read()
    for enc in ("gbk", "gb18030", "utf-8"):
        try:
            return raw.decode(enc)
        except UnicodeDecodeError:
            continue
    return raw.decode("gb18030", "replace")


def parse_listing(city: str, slug: str) -> dict:
    url = f"https://{slug}.cncn.com/jingdian/"
    try:
        doc = html.fromstring(fetch(url))
    except Exception as exc:  # network/404
        return {"city": city, "source": url, "error": str(exc), "attractions": []}

    rows, seen = [], set()
    for a in doc.xpath("//a[contains(@href,'/jingdian/')]"):
        href = (a.get("href") or "").strip()
        if not re.search(r"/jingdian/[a-z0-9-]+/?$", href, re.I):
            continue
        href = re.sub(r"^http://", "https://", href, flags=re.I)
        href = re.sub(r"://([A-Z])", lambda m: "://" + m.group(1).lower(), href)
        if href in seen:
            continue
        title = a.xpath("string(.//*[contains(@class,'title')]/b)")
        if not title:
            title = a.xpath("string(.//img/@alt)")
        title = " ".join(title.split()).strip()
        if not title or not re.search(r"[\u4e00-\u9fff]", title):
            continue
        popular = a.xpath("string(.//*[contains(@class,'title')]/span)")
        popular_num = re.sub(r"[^0-9]", "", popular)
        seen.add(href)
        rows.append({
            "name_zh": title[:80],
            "source_url": href,
            "popularity": int(popular_num) if popular_num else None,
        })
        if len(rows) >= 40:
            break
    return {"city": city, "source": url, "attractions": rows}


def main() -> int:
    only = set(sys.argv[1:])
    OUT.parent.mkdir(parents=True, exist_ok=True)
    result = {}
    if OUT.exists():
        try:
            result = json.loads(OUT.read_text(encoding="utf-8"))
        except Exception:
            result = {}

    for city, slug in CITY_SLUGS.items():
        if only and city not in only:
            continue
        print(f"{city:16s} {slug:16s}", end=" ", flush=True)
        data = parse_listing(city, slug)
        result[city] = data
        print(f"{len(data['attractions']):3d}" + (f"  ERROR {data['error']}" if data.get("error") else ""))
        time.sleep(1.2)

    OUT.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    total = sum(len(v.get("attractions", [])) for v in result.values())
    print(f"\nSaved {total} attraction facts to {OUT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
