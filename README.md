# Nusantara Stats — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Rizuki25/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Rizuki25/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A working national statistics site about Indonesia, built for the
[make.fun bounty "Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

Fully offline static files: vanilla HTML, CSS and JavaScript, no build
step, no external fonts or libraries, no network requests. Sections for
Overview, Population, Economy, Health, Education and Work, with a
2019–2024 year selector, hand-drawn SVG line and bar charts, a search
box that filters indicators, and a sortable data table.

Every figure is real data from the World Bank, verified 28 Nov 2026 —
see `app/data.js`. Each section cites "Source: World Bank, accessed
28 Nov 2026".

## Run it

Serve the repository with any static server and open `app/index.html`:

```
python3 -m http.server
```

then visit `http://localhost:8000/app/index.html`.

## License

MIT — see `LICENSE`.
