# 令和6年能登半島地震の産業用仮設施設（中小機構助成の仮設店舗・仮設工房・仮設宿泊施設）

[災害復興GISデータアーカイブ](https://masumura-lab.jp/dr_gis/) のデータセットです。令和6年能登半島地震の被災事業者のために中小機構の助成で整備された産業用仮設施設を、**40施設**（仮設店舗・事務所25、仮設工房12、仮設宿泊施設3。うち整備中3）収録しています（中小機構のページの2026年3月9日時点の情報）。

- 最新版のダウンロード：[Releases](../../releases/latest)
- ダッシュボード（地図・一覧）：https://masumura-lab.jp/dr_gis/dashboards/2024noto-business/
- ライセンス：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja)
- 引用：このリポジトリの「Cite this repository」を使ってください
- 列の説明：[metadata.yml](metadata.yml)

## ファイル

| ファイル | 内容 |
| --- | --- |
| [data/facilities.geojson](data/facilities.geojson) | 施設の位置。40施設のポイント（JGD2011）。属性は位置に関する列と施設種別・整備状況に絞り、棟数・区画数・面積などは `facility_id` で施設一覧と結合して得る |
| [data/facilities.csv](data/facilities.csv) | 施設一覧40行。整備主体・施設種別・棟数・区画数・面積・入居者数・供用開始日・備考と緯度経度 |
| [data/municipality-summary.csv](data/municipality-summary.csv) | 市町別の施設数（種別・整備状況別）・棟数・区画数・面積・入居者数と合計 |

## 作成について

2024年11月〜2026年3月のデータ作成・更新は作成者（益邑明伸・前山倫子）が行いました。アーカイブ形式への移行には Claude（Anthropic）を使用し、作成者が確認しました。

<!-- drgis:metadata:start -->
<!-- この範囲は metadata.yml から自動生成されます。直接編集せず、metadata.yml を直して `drgis.py meta` を実行してください。 -->

## データの概要

令和6年能登半島地震の被災事業者のために、中小企業基盤整備機構（中小機構）の助成を受けて県・市町が整備した産業用仮設施設（仮設店舗・事務所、仮設工房、仮設宿泊施設）について、中小機構のウェブページの情報をもとに、現地調査で位置などを一部修正してGISデータ化したものです。

40施設（仮設店舗・事務所25、仮設工房12、仮設宿泊施設3。うち整備中3）を収録しています（中小機構のページの2026年3月9日時点の情報）。

施設の位置、施設一覧、市町別集計の3つで構成します。2024年11月から作成者が個人のGitHubリポジトリで公開・更新してきたデータを、アーカイブの形式に移行したものです。

| 項目 | 内容 |
|---|---|
| 対象災害 | 令和6年能登半島地震（2024年） |
| 対象地域 | 七尾市、輪島市、珠洲市、志賀町、穴水町、能登町 |
| 対象時期 | 2024- |
| 座標系（正本・GeoPackage） | EPSG:6668（GeoJSON は EPSG:4326） |
| 版 | 1.0.1 |
| 作成者 | 益邑明伸（工学院大学）、前山倫子 |
| ライセンス | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja) |

### ファイル

| ファイル | 内容 | ジオメトリ |
|---|---|---|
| `drgis-2024-noto-peninsula-eq-temporarybusinessfacilities.gpkg` のレイヤー `facilities_points` / `drgis-2024-noto-peninsula-eq-temporarybusinessfacilities_facilities_points.geojson` | 施設の位置 | Point |
| `drgis-2024-noto-peninsula-eq-temporarybusinessfacilities.gpkg` のテーブル `facilities` / `drgis-2024-noto-peninsula-eq-temporarybusinessfacilities_facilities.csv` | 施設一覧 | 表（CSV） |
| `drgis-2024-noto-peninsula-eq-temporarybusinessfacilities.gpkg` のテーブル `municipality_summary` / `drgis-2024-noto-peninsula-eq-temporarybusinessfacilities_municipality_summary.csv` | 市町別集計 | 表（CSV） |

## 元のデータ（出典資料）

- 中小企業基盤整備機構「仮設施設整備への助成」（令和6年能登半島地震。2024年10月21日時点〜2026年3月9日時点の各回） https://www.smrj.go.jp/reconstruction/noto_peninsula_20240101/support/temporary/index.html
- 作成者による現地調査（位置・施設の名称・愛称の確認）

## データ作成方法

- 中小機構のウェブページ「仮設施設整備への助成」に掲載された施設を、1施設1点としてGISデータ化した。

- 位置は中小機構のページの地図の座標を基本とし、現地調査で確認できた施設は位置を修正した。

- 施設の名称・愛称は、現地調査等で確認できたものを記載した。

- 2024年11月11日の公開以降、中小機構のページの更新に合わせて2026年3月19日まで14回更新した。

- 主な経過：2024年11月11日 公開（2024年10月21日時点の情報）／2024年12月5日 列の見直し（2024年11月28日時点）／2026年3月19日 2026年3月9日時点の情報を反映（最終更新）。

- 2024年11月〜2026年3月は、作成者の個人リポジトリ（a-masumura/R06-Noto-Peninsula-EQ-temporary-facility-for-business）とGoogleスプレッドシートで公開・更新した。

- アーカイブへの移行時に、列名を英語にそろえ、座標を Web メルカトル（EPSG:3857）から JGD2011（EPSG:6668）の緯度経度に変換し、日付を YYYY-MM-DD 形式に統一した。旧データの FID を施設IDに使った（欠番の26は旧データの時点で削除済み）。

- 2024年11月〜2026年3月のデータ作成・更新は作成者（益邑明伸・前山倫子）が行った。アーカイブ形式への移行には Claude（Anthropic）を使用し、作成者が確認した。

### 精度・利用上の注意

- 点・緯度経度は施設の敷地の代表点であり、敷地の範囲や建物の位置を示すものではない。

- 現地調査で確認していない施設は、中小機構のページの地図の位置による。

- 面積はおよその床面積（中小機構のページによる）。

- 入居者数は中小機構のページの記載による事業者数で、仮設宿泊施設は空欄。

- 完成フラグは、供用開始日が明記されたものを「完成」、されていないものを「整備中」とした。

- 供用終了日（provision_end）は公表がないため現在は空欄。

- 中小機構の助成によらない仮設店舗（自治体・商工団体・民間の独自整備）は対象外。

- 中小機構のページの2026年3月9日時点の情報まで反映している。

## 属性の定義

### 表「施設一覧」（`facilities`）の列

1行が1施設

行を一意に識別する列：`facility_id`

| 列名 | 型 | 説明 |
|---|---|---|
| `facility_id` | 文字列 | 施設ID（NB＋旧データのFID）。facilities.geojson（施設の位置）と結合できる |
| `event` | 文字列 | 災害コード（アーカイブ共通。2024-noto-peninsula-eq） |
| `disaster_name` | 文字列 | 災害名 |
| `prefecture` | 文字列 | 都道府県 |
| `municipality` | 文字列 | 所在地の市町 |
| `developer` | 文字列 | 整備主体（石川県 / 市町） |
| `facility_type` | 文字列 | 施設種別（中小機構の分類。仮設店舗・事務所 / 仮設工房 / 仮設宿泊施設） |
| `name` | 文字列 | 施設の名称・愛称（現地調査等で確認できたもの） |
| `district` | 文字列 | 地区（中小機構のページでの施設の呼び名） |
| `location_note` | 文字列 | 立地（中小機構のページの立地の補足。例 のと里山空港敷地内） |
| `address` | 文字列 | 所在地 |
| `buildings` | 整数 | 棟数（単位：棟） |
| `units` | 整数 | 区画数（単位：区画） |
| `floor_area` | 整数 | 面積（およその床面積）（単位：㎡） |
| `tenants` | 整数 | 入居者数（事業者数。仮設宿泊施設は空欄）（単位：者） |
| `status` | 文字列 | 整備状況（供用開始日が明記されたものは 完成、ないものは 整備中） |
| `opening_date` | 日付 | 供用開始日 |
| `provision_end` | 日付 | 供用終了日（公表がないため現在は空欄） |
| `note` | 文字列 | 備考（入居事業者の業種など） |
| `lat` | 数値 | 緯度（JGD2011、十進度） |
| `lon` | 数値 | 経度（JGD2011、十進度） |
| `as_of` | 日付 | 出典（中小機構のページ）の情報の時点 |
| `source_url` | URL | 出典（中小機構のページ） |
| `map_url` | URL | 地理院地図で位置を表示するURL |

### 表「市町別集計」（`municipality_summary`）の列

行を一意に識別する列：`municipality`

| 列名 | 型 | 説明 |
|---|---|---|
| `municipality` | 文字列 | 市町または合計 |
| `row_type` | 文字列 | 行の種類（municipality / total） |
| `facilities` | 整数 | 施設数 |
| `facilities_completed` | 整数 | 施設数（完成） |
| `facilities_under_construction` | 整数 | 施設数（整備中） |
| `facilities_shop_office` | 整数 | 施設数（仮設店舗・事務所） |
| `facilities_workshop` | 整数 | 施設数（仮設工房） |
| `facilities_lodging` | 整数 | 施設数（仮設宿泊施設） |
| `buildings` | 整数 | 棟数（単位：棟） |
| `units` | 整数 | 区画数（単位：区画） |
| `floor_area` | 整数 | 面積（単位：㎡） |
| `tenants` | 整数 | 入居者数（事業者数）（単位：者） |
| `as_of` | 日付 | 出典（中小機構のページ）の情報の時点 |

### 施設の位置（`facilities_points`）の属性

| 列名 | 型 | 説明 |
|---|---|---|
| `facility_id` | 文字列 | 施設ID（NB＋旧データのFID。施設一覧の facility_id と結合できる） |
| `name` | 文字列 | 施設の名称・愛称（現地調査等で確認できたもの） |
| `district` | 文字列 | 地区（中小機構のページでの施設の呼び名） |
| `municipality` | 文字列 | 所在地の市町 |
| `address` | 文字列 | 所在地 |
| `facility_type` | 文字列 | 施設種別（仮設店舗・事務所 / 仮設工房 / 仮設宿泊施設） |
| `event` | 文字列 | 災害コード（アーカイブ共通。2024-noto-peninsula-eq） |
| `disaster_name` | 文字列 | 災害名 |
| `prefecture` | 文字列 | 都道府県 |
| `status` | 文字列 | 整備状況（完成 / 整備中） |
| `opening_date` | 日付 | 供用開始日 |
| `provision_end` | 日付 | 供用終了日（公表がないため現在は空欄） |
| `as_of` | 日付 | 出典（中小機構のページ）の情報の時点 |
| `map_url` | URL | 地理院地図で位置を表示するURL |

## 関連情報

- 地図：[令和6年能登半島地震 産業用仮設施設（ダッシュボード）](https://masumura-lab.jp/dr_gis/dashboards/2024noto-business/)

## 引用

出典として「災害復興GISデータアーカイブ」と記載してください。論文等では CITATION.cff（GitHub の「Cite this repository」）または DOI を使ってください。

<!-- drgis:metadata:end -->

## 旧リポジトリとの対応

2024年11月から [a-masumura/R06-Noto-Peninsula-EQ-temporary-facility-for-business](https://github.com/a-masumura/R06-Noto-Peninsula-EQ-temporary-facility-for-business) で公開してきたデータ（2026年3月19日更新版）を移行しました。旧データの1地物は施設一覧（facilities.csv）の1行に当たります。列の対応は次のとおりです。

| 旧データの列 | この形式の列 |
| --- | --- |
| FID / OBJECTID | facility_id（NB＋3桁） |
| 災害 | disaster_name（event も追加） |
| 都道府県 | prefecture |
| 市町村 | municipality |
| 整備主体 | developer |
| 施設種別 | facility_type |
| 名称_愛称_ | name |
| 地区 | district |
| 立地 | location_note |
| 所在地 | address |
| 棟数 | buildings |
| 区画数 | units |
| 面積 | floor_area |
| 入居者 | tenants |
| 完成フラグ | status |
| 供用開始日 | opening_date |
| 供用終了日 | provision_end |
| 備考 | note |
| x / y（EPSG:3857） | lat / lon（JGD2011） |
| GlobalID | （削除） |

## 旧リポジトリの更新情報

いずれも中小機構のウェブページ「[仮設施設整備への助成](https://www.smrj.go.jp/reconstruction/noto_peninsula_20240101/support/temporary/index.html)」の情報に基づきます。

- 2026/3/19：2026/3/9 時点の情報
- 2026/2/5：2026/1/29 時点の情報
- 2025/12/18：2025/12/18 時点の情報
- 2025/12/11：2025/12/9 時点の情報
- 2025/11/13：2025/11/7 時点の情報
- 2025/8/28：2025/8/22 時点の情報
- 2025/8/14：2025/8/8 時点の情報
- 2025/7/17：2025/7/15 時点の情報
- 2025/5/22：2025/5/16 時点の情報
- 2025/4/17：2025/4/11 時点の情報
- 2025/3/20：2025/3/19 時点の情報
- 2025/2/14：2025/2/7 時点の情報
- 2025/1/16：2025/1/10 時点の情報
- 2024/12/5：2024/11/28 時点の情報。データ列を見直した
- 2024/11/11：2024/10/21 時点の情報で公開。現地調査できた施設は、中小機構のデータの座標から位置を修正した
