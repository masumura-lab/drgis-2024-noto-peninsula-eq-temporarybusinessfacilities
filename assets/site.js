"use strict";

const byId = (id) => document.getElementById(id);
const formatNumber = new Intl.NumberFormat("ja-JP");
const formatDate = new Intl.DateTimeFormat("ja-JP", { dateStyle: "long", timeZone: "UTC" });
const TYPES = [
  ["仮設店舗・事務所", "shop"],
  ["仮設工房", "workshop"],
  ["仮設宿泊施設", "lodging"]
];
const TYPE_CLASS = Object.fromEntries(TYPES);
const WIP = "整備中";

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function sourceLink(url, label) {
  if (typeof url !== "string" || !url.startsWith("https://")) return null;
  const link = element("a", label);
  link.href = url;
  return link;
}

function dateText(value) {
  return value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? formatDate.format(new Date(value)) : "—";
}

function numeral(number, suffix) {
  return number == null ? "—" : formatNumber.format(number) + suffix;
}

function setFigure(id, number, unit) {
  byId(id).replaceChildren(
    document.createTextNode(formatNumber.format(number)),
    element("small", unit)
  );
}

const sum = (rows, key) => rows.reduce((total, row) => total + (row[key] ?? 0), 0);
const isWip = (row) => row.status === WIP;
const titleOf = (row) => row.name || row.district;

function renderSummary(facilities, municipalities, asOf) {
  setFigure("facility-total", facilities.length, "施設");
  setFigure("unit-total", sum(facilities, "units"), "区画");
  setFigure("wip-total", facilities.filter(isWip).length, "施設");
  byId("as-of").textContent = "中小機構のページの " + dateText(asOf) + " 時点の情報";
  byId("as-of-note").textContent = "中小機構のページの " + dateText(asOf) + " 時点の情報までの内容です。";

  const rows = [
    ...municipalities.map((name) => [name, facilities.filter((row) => row.municipality === name)]),
    ["合計", facilities, "total"]
  ];
  byId("summary-rows").replaceChildren(...rows.map(([name, list, className]) => {
    const tr = element("tr", null, className);
    const heading = element("th", name);
    heading.scope = "row";
    const values = [
      list.length,
      ...TYPES.map(([type]) => list.filter((row) => row.facility_type === type).length),
      list.filter(isWip).length,
      sum(list, "units"),
      sum(list, "floor_area"),
      sum(list, "tenants")
    ];
    tr.append(heading, ...values.map((value) => element("td", formatNumber.format(value), "number")));
    return tr;
  }));
}

function popupFor(row) {
  const container = element("div");
  container.append(
    element("strong", titleOf(row), "popup-title"),
    element("p", [row.facility_type, row.status].join("　")),
    element("p", [row.name ? row.district : "", row.location_note].filter(Boolean).join("　")),
    element("p", row.address),
    element("p", [numeral(row.buildings, "棟"), numeral(row.units, "区画"), numeral(row.floor_area, "㎡")].join("　")),
    element("p", "供用開始 " + dateText(row.opening_date))
  );
  if (row.note) container.append(element("p", row.note, "popup-note"));
  const links = element("p", null, "popup-links");
  const mapLink = sourceLink(row.map_url, "地理院地図");
  if (mapLink) links.append(mapLink);
  container.append(links);
  return container;
}

function setUpMap() {
  const container = byId("map");
  if (!window.L) {
    byId("map-error").hidden = false;
    return null;
  }
  container.hidden = false;
  const map = L.map(container, { scrollWheelZoom: false, minZoom: 5, maxZoom: 18 });
  map.setView([37.2, 136.9], 9);
  L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png", {
    attribution: '背景地図 <a href="https://maps.gsi.go.jp/development/ichiran.html">国土地理院</a>',
    noWrap: true
  }).addTo(map);
  return { map, layer: L.featureGroup().addTo(map), markers: new Map() };
}

function drawMap(mapState, facilities) {
  if (!mapState) return;
  const { map, layer, markers } = mapState;
  layer.clearLayers();
  markers.clear();
  for (const row of facilities) {
    if (row.lat == null || row.lon == null) continue;
    const className = ["site-marker", TYPE_CLASS[row.facility_type] || "", isWip(row) ? "wip" : ""].join(" ").trim();
    const icon = L.divIcon({ html: "<span></span>", className, iconSize: [22, 22] });
    const title = titleOf(row) + "（" + row.facility_type + (isWip(row) ? "・整備中" : "") + "）";
    const marker = L.marker([row.lat, row.lon], { icon, title, alt: title })
      .bindPopup(popupFor(row))
      .addTo(layer);
    marker.getElement()?.setAttribute("aria-label", title);
    markers.set(row, marker);
  }
  if (markers.size) map.fitBounds(layer.getBounds(), { padding: [28, 28], maxZoom: 15, animate: false });
}

function facilityRow(row, mapState) {
  const tr = element("tr");
  const title = element("th");
  title.scope = "row";
  title.append(element("span", row.municipality, "city-label"), document.createTextNode(titleOf(row)));
  title.append(element("span", row.facility_type, "type-label " + (TYPE_CLASS[row.facility_type] || "")));
  if (isWip(row)) title.append(element("span", WIP, "status-label"));
  if (row.name) title.append(element("span", row.district, "subvalue"));
  const address = element("td", row.location_note || "");
  address.append(element("span", row.address, "subvalue"));
  const number = element("td", numeral(row.buildings, "棟"), "number");
  number.append(element("span", numeral(row.units, "区画"), "subvalue"));
  const area = element("td", numeral(row.floor_area, "㎡"), "number");
  const tenants = element("td", row.tenants == null ? "—" : numeral(row.tenants, "者"));
  if (row.note) tenants.append(element("span", row.note, "subvalue"));
  const dates = element("td", dateText(row.opening_date), "dates");
  const links = element("td");
  const actions = element("div", null, "row-links");
  if (mapState) {
    const button = element("button", "地図で表示", "map-action");
    button.type = "button";
    button.setAttribute("aria-label", titleOf(row) + "を地図で表示");
    button.addEventListener("click", () => {
      const marker = mapState.markers.get(row);
      if (!marker) return;
      byId("map").scrollIntoView({ block: "center" });
      mapState.map.setView(marker.getLatLng(), 17, { animate: false });
      marker.openPopup();
      marker.getElement()?.focus({ preventScroll: true });
    });
    actions.append(button);
  } else {
    const mapLink = sourceLink(row.map_url, "地理院地図");
    if (mapLink) actions.append(mapLink);
  }
  links.append(actions);
  tr.append(title, address, number, area, tenants, dates, links);
  return tr;
}

function normalize(text) {
  return text.normalize("NFKC").replace(/ヶ/g, "ケ").toLocaleLowerCase("ja-JP");
}

// RFC 4180 の CSV を、見出し行をキーにしたオブジェクトの配列にする
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows.filter((r) => r.some(Boolean));
  return body.map((r) => Object.fromEntries(header.map((key, i) => [key, r[i] ?? ""])));
}

function addOptions(select, values) {
  for (const value of values) select.add(new Option(value, value));
  select.disabled = false;
}

const toNumber = (value) => (value === "" ? null : Number(value));

function showFacilities(rows) {
  const facilities = rows.map((row) => ({
    ...row,
    buildings: toNumber(row.buildings),
    units: toNumber(row.units),
    floor_area: toNumber(row.floor_area),
    tenants: toNumber(row.tenants),
    lat: toNumber(row.lat),
    lon: toNumber(row.lon)
  }));
  const municipalities = [...new Set(facilities.map((row) => row.municipality))];
  renderSummary(facilities, municipalities, rows.map((row) => row.as_of).sort().at(-1));

  const mapState = setUpMap();
  const municipality = byId("municipality");
  const facilityType = byId("facility-type");
  const status = byId("status");
  const query = byId("query");
  addOptions(municipality, municipalities);
  addOptions(facilityType, TYPES.map(([type]) => type).filter((type) => facilities.some((row) => row.facility_type === type)));
  addOptions(status, ["完成", WIP].filter((value) => facilities.some((row) => row.status === value)));
  query.disabled = false;

  function render() {
    const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    const filtered = facilities.filter((row) => {
      if (municipality.value && row.municipality !== municipality.value) return false;
      if (facilityType.value && row.facility_type !== facilityType.value) return false;
      if (status.value && row.status !== status.value) return false;
      const searchable = normalize([row.name, row.district, row.location_note, row.address, row.note, row.municipality].join(" "));
      return terms.every((term) => searchable.includes(term));
    });
    byId("result-count").textContent = filtered.length ?
      numeral(filtered.length, "施設・") + numeral(sum(filtered, "units"), "区画を表示") :
      "条件に一致する施設はありません。";
    byId("facility-rows").replaceChildren(...filtered.map((row) => facilityRow(row, mapState)));
    byId("facility-table").hidden = filtered.length === 0;
    byId("facility-table").parentElement.hidden = filtered.length === 0;
    drawMap(mapState, filtered);
  }

  for (const control of [municipality, facilityType, status]) control.addEventListener("change", render);
  query.addEventListener("input", render);
  byId("filters").addEventListener("submit", (event) => event.preventDefault());
  byId("filters").addEventListener("reset", () => setTimeout(render, 0));
  render();
}

fetch("data/facilities.csv")
  .then((response) => {
    if (!response.ok) throw new Error("Cannot load data/facilities.csv " + response.status);
    return response.text();
  })
  .then(parseCsv)
  .then(showFacilities)
  .catch((error) => {
    byId("result-count").textContent = "施設データを表示できませんでした。「データのダウンロード」欄のリンク先で公開データをご利用ください。";
    console.error(error);
  });
