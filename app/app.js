/* Nusantara Stats — all behaviour. No network requests: every figure comes
   from data.js, and every chart is drawn here as inline SVG. */

let selectedYear = 2024;
let searchQuery = "";
let sortKey = "name";
let sortDir = 1;

const $ = (id) => document.getElementById(id);
const GREEN = "#0b3d2e";
const AMBER = "#e8890c";
const RED = "#b3372a";
const GRID = "#e2d9c4";

function fmt(n, decimals) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

/* Short display for the big cards: millions / trillions where it helps. */
function shortValue(ind, year) {
  const v = ind.values[year];
  if (v === undefined) return "—";
  if (ind.id === "population") return (v / 1e6).toFixed(2) + " million";
  if (ind.id === "gdp") return "$" + (v / 1e12).toFixed(2) + " trillion";
  if (ind.id === "gdpPerCapita") return "$" + fmt(v, 2);
  if (ind.id === "lifeExpectancy") return fmt(v, 2);
  if (ind.id === "unemployment" || ind.id === "inflation") return fmt(v, 2) + "%";
  if (ind.id === "literacy") return fmt(v, 0) + "%";
  if (ind.id === "infantMortality") return fmt(v, 1);
  if (ind.id === "popDensity") return fmt(v, 2);
  return fmt(v, ind.decimals);
}

function fullValue(ind, year) {
  const v = ind.values[year];
  if (v === undefined) return "—";
  if (ind.id === "gdp") return "$" + fmt(v, 0);
  return fmt(v, ind.decimals);
}

function indById(id) {
  return INDICATORS.find((x) => x.id === id);
}

/* ---------- key figures ---------- */
function renderFigures() {
  $("overviewYear").textContent = selectedYear;
  const heroYear = $("hero-year");
  if (heroYear) heroYear.textContent = selectedYear;
  const setHero = (id, indId) => {
    const el = $(id);
    if (el) el.textContent = shortValue(indById(indId), selectedYear);
  };
  setHero("hero-population", "population");
  setHero("hero-gdp", "gdp");
  setHero("hero-gdppc", "gdpPerCapita");
  document.querySelectorAll(".fig-year").forEach((el) => {
    el.textContent = selectedYear;
  });
  ["population", "gdp", "gdpPerCapita", "lifeExpectancy", "unemployment", "inflation"].forEach((id) => {
    const el = $("val-" + id);
    if (el) el.textContent = shortValue(indById(id), selectedYear);
  });
  const set = (id, indId) => {
    const el = $(id);
    if (el) el.textContent = shortValue(indById(indId), selectedYear);
  };
  set("fig-population", "population");
  set("fig-density", "popDensity");
  set("fig-gdp", "gdp");
  set("fig-gdppc", "gdpPerCapita");
  set("fig-inflation", "inflation");
  set("fig-life", "lifeExpectancy");
  set("fig-infant", "infantMortality");
  set("fig-unemployment", "unemployment");
  const lit = $("fig-literacy");
  if (lit) lit.textContent = shortValue(indById("literacy"), 2020);
}

/* ---------- indicator explorer (searchable) ---------- */
function buildExplorer() {
  const box = $("explorer");
  box.innerHTML = "";
  INDICATORS.forEach((ind) => {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.indicator = ind.id;
    card.dataset.name = (ind.name + " " + ind.blurb + " " + ind.unit).toLowerCase();
    const hasYear = ind.values[selectedYear] !== undefined;
    const showYear = hasYear ? selectedYear : 2020;
    card.innerHTML =
      "<h2></h2><p class=\"value\"></p><p class=\"unit\"></p><p class=\"blurb\"></p>" +
      (hasYear ? "" : "<p class=\"flag\">Latest available value: 2020.</p>");
    card.querySelector("h2").textContent = ind.name;
    card.querySelector(".value").textContent = shortValue(ind, showYear);
    card.querySelector(".unit").textContent =
      ind.unit + (hasYear ? " · " + showYear : " · 2020");
    card.querySelector(".blurb").textContent = ind.blurb;
    box.appendChild(card);
  });
  applySearch();
}

function applySearch() {
  const q = searchQuery.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll("#explorer .card").forEach((card) => {
    const hit = !q || card.dataset.name.includes(q);
    card.style.display = hit ? "" : "none";
    if (hit) shown += 1;
  });
  document.querySelectorAll("#tableBody tr").forEach((row) => {
    row.style.display = !q || row.dataset.name.includes(q) ? "" : "none";
  });
  $("noMatch").hidden = shown !== 0;
  $("searchCount").textContent = q
    ? "Showing " + shown + " of " + INDICATORS.length + " indicators"
    : "";
}

/* ---------- SVG charts, drawn by hand ---------- */
function axisCompact(v) {
  if (v >= 1e12) return (v / 1e12).toFixed(2) + "T";
  if (v >= 1e9) return (v / 1e9).toFixed(1) + "B";
  if (v >= 1e6) return (v / 1e6).toFixed(0) + "M";
  if (v >= 1000) return fmt(v, 0);
  return String(Math.round(v * 100) / 100);
}

function drawLine(svg, ind, years) {
  const W = 640, H = 300, L = 64, R = 16, T = 22, B = 34;
  const vals = years.map((y) => ind.values[y]);
  let min = Math.min.apply(null, vals);
  let max = Math.max.apply(null, vals);
  const pad = (max - min) * 0.12 || 1;
  min -= pad; max += pad;
  const x = (i) => L + (i * (W - L - R)) / (years.length - 1);
  const y = (v) => T + (1 - (v - min) / (max - min)) * (H - T - B);
  let s = "";
  for (let t = 0; t <= 3; t++) {
    const v = min + ((max - min) * t) / 3;
    const yy = y(v);
    s += '<line x1="' + L + '" y1="' + yy + '" x2="' + (W - R) + '" y2="' + yy + '" stroke="' + GRID + '"/>';
    s += '<text x="' + (L - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="11" fill="#5c6b60">' + axisCompact(v) + "</text>";
  }
  const pts = years.map((yr, i) => x(i).toFixed(1) + "," + y(ind.values[yr]).toFixed(1)).join(" ");
  const baseY = y(min).toFixed(1);
  s += '<polygon points="' + x(0).toFixed(1) + "," + baseY + " " + pts + " " + x(years.length - 1).toFixed(1) + "," + baseY + '" fill="' + AMBER + '" fill-opacity="0.14"/>';
  s += '<polyline points="' + pts + '" fill="none" stroke="' + AMBER + '" stroke-width="4" stroke-linejoin="round"/>';
  years.forEach((yr, i) => {
    const isSel = yr === selectedYear;
    s += '<circle cx="' + x(i) + '" cy="' + y(ind.values[yr]) + '" r="' + (isSel ? 6 : 3.5) + '" fill="' + (isSel ? RED : GREEN) + '"/>';
    if (isSel) {
      const lx = x(i);
      const anchor = lx > W - R - 46 ? "end" : (lx < L + 46 ? "start" : "middle");
      const ax = lx > W - R - 46 ? W - R - 2 : (lx < L + 46 ? L + 2 : lx);
      s += '<text x="' + ax + '" y="' + (y(ind.values[yr]) - 12) + '" text-anchor="' + anchor + '" font-size="12" font-weight="bold" fill="' + RED + '">' + fmt(ind.values[yr], ind.decimals) + "</text>";
    }
    s += '<text x="' + x(i) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#5c6b60">' + yr + "</text>";
  });
  svg.innerHTML = s;
}

function drawBars(svg, ind, years) {
  const W = 640, H = 300, L = 64, R = 16, T = 26, B = 34;
  const vals = years.map((y) => ind.values[y]);
  let min = Math.min.apply(null, vals);
  let max = Math.max.apply(null, vals);
  min = Math.min(0, min - (max - min) * 0.05);
  max = max * 1.08;
  const slot = (W - L - R) / years.length;
  const bw = Math.min(64, slot * 0.62);
  const y = (v) => T + (1 - (v - min) / (max - min)) * (H - T - B);
  let s = "";
  for (let t = 0; t <= 3; t++) {
    const v = min + ((max - min) * t) / 3;
    const yy = y(v);
    s += '<line x1="' + L + '" y1="' + yy + '" x2="' + (W - R) + '" y2="' + yy + '" stroke="' + GRID + '"/>';
    s += '<text x="' + (L - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="11" fill="#5c6b60">' + axisCompact(v) + "</text>";
  }
  years.forEach((yr, i) => {
    const v = ind.values[yr];
    const cx = L + slot * i + slot / 2;
    const isSel = yr === selectedYear;
    s += '<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + y(v).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (y(min) - y(v)).toFixed(1) + '" fill="' + (isSel ? AMBER : GREEN) + '" rx="3"/>';
    const lx = cx;
    const anchor = lx > W - R - 46 ? "end" : (lx < L + 46 ? "start" : "middle");
    const ax = lx > W - R - 46 ? W - R - 2 : (lx < L + 46 ? L + 2 : lx);
    s += '<text x="' + ax + '" y="' + (y(v) - 7) + '" text-anchor="' + anchor + '" font-size="12" font-weight="' + (isSel ? "bold" : "normal") + '" fill="' + (isSel ? RED : "#1d2b22") + '">' + fmt(v, ind.decimals) + "</text>";
    s += '<text x="' + cx + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#5c6b60">' + yr + "</text>";
  });
  svg.innerHTML = s;
}

const CHARTS = [
  { id: "chart-population-overview", ind: "population", type: "line", years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024] },
  { id: "chart-population", ind: "population", type: "line", years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024] },
  { id: "chart-density", ind: "popDensity", type: "bar", years: SELECTOR_YEARS },
  { id: "chart-gdp", ind: "gdp", type: "line", years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024] },
  { id: "chart-gdppc", ind: "gdpPerCapita", type: "bar", years: SELECTOR_YEARS },
  { id: "chart-inflation", ind: "inflation", type: "bar", years: SELECTOR_YEARS },
  { id: "chart-life", ind: "lifeExpectancy", type: "line", years: SELECTOR_YEARS },
  { id: "chart-infant", ind: "infantMortality", type: "bar", years: SELECTOR_YEARS },
  { id: "chart-unemployment", ind: "unemployment", type: "line", years: SELECTOR_YEARS }
];

function renderCharts() {
  CHARTS.forEach((c) => {
    const svg = $(c.id);
    if (!svg) return;
    if (c.type === "line") drawLine(svg, indById(c.ind), c.years);
    else drawBars(svg, indById(c.ind), c.years);
  });
}

/* ---------- sortable data table ---------- */
function sortedIndicators() {
  const rows = INDICATORS.slice();
  if (sortKey === "name") {
    rows.sort((a, b) => sortDir * a.name.localeCompare(b.name));
  } else if (sortKey === "unit") {
    rows.sort((a, b) => sortDir * a.unit.localeCompare(b.unit));
  } else {
    const yr = parseInt(sortKey, 10);
    rows.sort((a, b) => {
      const av = a.values[yr];
      const bv = b.values[yr];
      if (av === undefined && bv === undefined) return 0;
      if (av === undefined) return 1;
      if (bv === undefined) return -1;
      return sortDir * (av - bv);
    });
  }
  return rows;
}

function renderTable() {
  const head = $("tableHead");
  const cols = [{ key: "name", label: "Indicator" }]
    .concat(SELECTOR_YEARS.map((y) => ({ key: String(y), label: String(y) })))
    .concat([{ key: "unit", label: "Unit" }]);
  head.innerHTML = "";
  cols.forEach((c) => {
    const th = document.createElement("th");
    th.textContent = c.label + (sortKey === c.key ? (sortDir === 1 ? " ▲" : " ▼") : "");
    th.addEventListener("click", () => {
      if (sortKey === c.key) sortDir = -sortDir;
      else { sortKey = c.key; sortDir = 1; }
      renderTable();
    });
    head.appendChild(th);
  });
  const body = $("tableBody");
  body.innerHTML = "";
  sortedIndicators().forEach((ind) => {
    const tr = document.createElement("tr");
    tr.dataset.name = (ind.name + " " + ind.blurb + " " + ind.unit).toLowerCase();
    const nameTd = document.createElement("td");
    nameTd.textContent = ind.name;
    tr.appendChild(nameTd);
    SELECTOR_YEARS.forEach((y) => {
      const td = document.createElement("td");
      const v = ind.values[y];
      td.textContent = v === undefined ? "—" : fullValue(ind, y);
      if (v === undefined) td.className = "missing";
      tr.appendChild(td);
    });
    const unitTd = document.createElement("td");
    unitTd.textContent = ind.unit;
    tr.appendChild(unitTd);
    body.appendChild(tr);
  });
  applySearch();
}

/* ---------- wiring ---------- */
$("yearSelect").addEventListener("change", (e) => {
  selectedYear = parseInt(e.target.value, 10);
  renderFigures();
  buildExplorer();
  renderCharts();
});

$("searchBox").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  applySearch();
});

renderFigures();
buildExplorer();
renderCharts();
renderTable();
