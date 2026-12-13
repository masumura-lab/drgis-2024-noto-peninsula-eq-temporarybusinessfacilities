# 更新履歴

## 1.0.1 - 2026-12-13

- Zenodo 連携を開始し、DOI を発行するためのリリース（データの変更なし）

## 1.0.0 - 2026-12-12

- 災害復興GISデータアーカイブの形式に移行（中小機構のページの2026年3月9日時点の情報。個人リポジトリの2026年3月19日更新分と同じ内容）
- 列名を英語に統一し、日本語の説明は metadata.yml に記載
- 座標を Web メルカトル（EPSG:3857）から JGD2011（EPSG:6668）の緯度経度に変換。日付を YYYY-MM-DD に統一。面積・入居者数を整数に
- 施設の位置（facilities.geojson）、施設一覧（facilities.csv）、市町別集計（municipality-summary.csv）の3ファイル構成に
- 旧データの OBJECTID・GlobalID（ArcGIS の内部ID）は除き、FID を施設ID（NB001 など）に使用
