#!/usr/bin/env python3
"""施設一覧（data/facilities.csv）から、派生ファイルを作り直す。

地図エディタ（drgis-editor）などで CSV を直したときに、PR 上の Actions（drgis-workflows）が実行する。
手元では `python scripts/derive.py` で実行できる（`--check` は一致の確認だけ）。標準ライブラリのみ。

- data/facilities.csv の map_url：lat / lon から作り直す（位置を動かしたときに追従させる）
- data/facilities.geojson：1施設1点。属性は PROPS の列（CSV と同じ値）
- data/municipality-summary.csv：市町別の施設数（整備状況・種別）・棟数・区画数・面積・入居者と合計
"""
from __future__ import annotations

import csv
import io
import json
import sys
from collections import OrderedDict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "data" / "facilities.csv"
GEOJSON_PATH = ROOT / "data" / "facilities.geojson"
SUMMARY_PATH = ROOT / "data" / "municipality-summary.csv"

LAYER_NAME = "facilities_points"
PROPS = ["facility_id", "name", "district", "municipality", "address", "facility_type",
         "event", "disaster_name", "prefecture", "status", "opening_date", "provision_end",
         "as_of", "map_url"]
TYPES = {"仮設店舗・事務所": "facilities_shop_office", "仮設工房": "facilities_workshop",
         "仮設宿泊施設": "facilities_lodging"}
# 市町の並び（ここにない市町は後ろに五十音順）
MUNI_ORDER = ["七尾市", "輪島市", "珠洲市", "羽咋市", "志賀町", "宝達志水町", "中能登町", "穴水町",
              "能登町", "内灘町", "かほく市", "津幡町", "金沢市"]


def num(s: str):
    v = float(s)
    return int(v) if v.is_integer() and "." not in s else v


def to_csv(header: list[str], rows: list[list]) -> str:
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator="\n")
    w.writerow(header)
    w.writerows(rows)
    return buf.getvalue()


def map_url(r: dict) -> str:
    if not (r["lat"] and r["lon"]):
        return ""
    return f"https://maps.gsi.go.jp/#17/{float(r['lat']):.6f}/{float(r['lon']):.6f}/"


def build_csv(header: list[str], rows: list[dict]) -> str:
    for r in rows:
        r["map_url"] = map_url(r)
    return to_csv(header, [[r[h] for h in header] for r in rows])


def build_geojson(rows: list[dict]) -> str:
    features = [OrderedDict(
        type="Feature",
        properties=OrderedDict((p, r[p] if r[p] != "" else None) for p in PROPS),
        geometry={"type": "Point", "coordinates": [num(r["lon"]), num(r["lat"])]},
    ) for r in rows]
    gj = OrderedDict(type="FeatureCollection", name=LAYER_NAME,
                     crs={"type": "name", "properties": {"name": "urn:ogc:def:crs:EPSG::6668"}},
                     features=features)
    return json.dumps(gj, ensure_ascii=False, indent=1) + "\n"


def build_summary(rows: list[dict]) -> str:
    munis = sorted({r["municipality"] for r in rows},
                   key=lambda m: (MUNI_ORDER.index(m) if m in MUNI_ORDER else 99, m))
    as_of = max(r["as_of"] for r in rows)

    def tot(rs, k):
        return sum(int(r[k]) for r in rs if r[k])

    def agg(name, rtype, rs):
        return [name, rtype, len(rs),
                sum(r["status"] == "完成" for r in rs),
                sum(r["status"] == "整備中" for r in rs),
                *[sum(r["facility_type"] == t for r in rs) for t in TYPES],
                tot(rs, "buildings"), tot(rs, "units"), tot(rs, "floor_area"), tot(rs, "tenants"), as_of]

    header = ["municipality", "row_type", "facilities", "facilities_completed",
              "facilities_under_construction", *TYPES.values(),
              "buildings", "units", "floor_area", "tenants", "as_of"]
    out = [agg(m, "municipality", [r for r in rows if r["municipality"] == m]) for m in munis]
    out.append(agg("合計", "total", rows))
    return to_csv(header, out)


def main() -> int:
    check = "--check" in sys.argv
    with open(CSV_PATH, encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        header = list(reader.fieldnames or [])
        rows = list(reader)
    outputs = [
        (CSV_PATH, build_csv(header, rows)),
        (GEOJSON_PATH, build_geojson(rows)),
        (SUMMARY_PATH, build_summary(rows)),
    ]
    stale = 0
    for path, text in outputs:
        rel = path.relative_to(ROOT)
        current = path.read_text(encoding="utf-8") if path.exists() else None
        if current == text:
            print(f"{rel} は最新です")
        elif check:
            what = "map_url が lat / lon" if path == CSV_PATH else f"{rel} が {CSV_PATH.relative_to(ROOT)}"
            print(f"::error::{what} と一致しません。`python scripts/derive.py` を実行してください")
            stale += 1
        else:
            path.write_text(text, encoding="utf-8")
            print(f"wrote {rel}")
    return 1 if stale else 0


if __name__ == "__main__":
    sys.exit(main())
