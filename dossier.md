# Nusantara Stats — dossier

A working statistics site about Indonesia, built for the make.fun bounty
"Make the best national statistics site" (slug best-national-statistics-site-20261126-0539).
Original name, design and text. English UI. Fully offline static files:
vanilla HTML, CSS and JavaScript, no build step, no external fonts,
libraries or network requests.

## Pages and sections (all reached from the top navigation)

- Overview (`#overview`): six key-figure cards for the selected year
  (population, GDP, GDP per capita, life expectancy, unemployment,
  inflation), a population line chart 2015–2024, and an "All indicators"
  explorer listing every indicator.
- Population (`#population`): headline figures plus a total-population
  line chart 2015–2024 and a population-density bar chart 2019–2024.
- Economy (`#economy`): GDP line chart 2015–2024, GDP-per-capita bar
  chart 2019–2024, inflation bar chart 2019–2024.
- Health (`#health`): life-expectancy line chart and infant-mortality
  bar chart, 2019–2024.
- Education (`#education`): adult literacy, latest available value
  (2020, 96%), clearly labelled as the latest available year.
- Work (`#work`): unemployment line chart 2019–2024.
- Data table (`#data`): every indicator by year, 2019–2024.

## Controls (all working)

- Year selector (2019–2024): updates every figure card, headline figure
  and chart highlight on the page, and the selected year is marked in red
  on every chart.
- Search box: filters the indicator explorer cards and the data-table
  rows by name, with a live count and a "no match" message.
- Sortable data table: click any column heading to sort by indicator,
  by any year's value, or by unit; click again to reverse.
- Navigation links jump to each section.

## Charts

All charts are inline SVG drawn by the site's own JavaScript in
`app/app.js` (`drawLine` and `drawBars`). No chart library is used.

## Data and sources

Every figure comes from the World Bank API, verified on 28 Nov 2026
(World Bank data last updated 2026-11-11). All figures live in
`app/data.js` and no other numbers are used anywhere on the site.
Each section carries the note "Source: World Bank, accessed 28 Nov 2026".

Indicators: total population 2015–2024; GDP current US$ 2015–2024;
GDP per capita 2019–2024; life expectancy 2019–2024; unemployment
2019–2024; inflation 2019–2024; adult literacy 2020 only (96%);
infant mortality 2019–2024; population density 2019–2024.

## Files

- `app/index.html` — page structure and sections.
- `app/style.css` — original design (cream paper, deep green, amber).
- `app/app.js` — figures, charts, search, sorting, year selector.
- `app/data.js` — the verified World Bank figures.
- `main.ts` — Node 22 entrypoint: copies `app/` and `screenshots/`
  to the output directory and writes `dossier.json` with the vendored
  make.fun library.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.
- `screenshots/` — 4 real renders of the site's own code:
  1-overview.jpg (desktop overview), 2-economy.jpg (desktop economy
  section), 3-population-chart.jpg (desktop population chart),
  4-phone.jpg (overview at 390 px wide).
- `LICENSE` — MIT.

## How to run

Serve the repository with any static server (for example
`python3 -m http.server` from the repository root) and open
`app/index.html`. Nothing is fetched from the internet.
