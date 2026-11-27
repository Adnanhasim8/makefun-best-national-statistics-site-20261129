[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Adnanhasim8/makefun-best-national-statistics-site-20261129/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Adnanhasim8/makefun-best-national-statistics-site-20261129/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Meridia National Statistics — 8 pages · 12 charts · 24 datasets

A complete national statistics site for the fictional country of Meridia, built as plain static files that run offline in any browser, on desktop and on phone. Every figure names its source and year, every chart is drawn from the same dataset, and every control works: series switchers, sortable tables, a region comparator, dataset search/filter/download, global search and a dark mode.

Meridia is fictional, so no real country's brand, text or images are used — but the dataset is complete and internally consistent (the 12 regional populations sum to exactly 48,214,000, the national total; sector shares sum to 100%; every series runs 2015–2025).

## Sections (8 pages)

| Page | What it holds |
| --- | --- |
| Overview `#/` | 6 KPI cards, 2 charts (population + GDP 2015–2025), 5 latest releases, start-exploring links |
| Population `#/population` | 2 charts (growth line, age-structure bars), sortable 12-region table, CSV download |
| Economy `#/economy` | 3 KPI cards, switchable main chart (GDP / unemployment / inflation), sector donut, trade-by-partner table |
| Health `#/health` | 2 charts (life expectancy line, causes-of-death bars), 7-row indicator table 2015 vs 2025 |
| Education `#/education` | 2 charts (enrolment bars, pupils bars), pupils-by-level table |
| Regions `#/regions` | 12 region cards, population bar chart, compare-any-two-regions tool |
| Datasets `#/datasets` | Datasets-by-topic chart, search + topic filter chips + sort, all 24 datasets with per-dataset CSV download |
| About & Methods `#/about` | Definitions, sources, revisions policy, quality note |

**Counts:** 8 pages · 12 charts · 24 datasets (6,097 rows) · 12 regions · 11 years of series (2015–2025) · 5 latest releases.

## How to run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Open http://localhost:8080 in a browser (desktop or phone width). No build step, no network requests — everything is a file under `app/`.

To hand it in (as the competition requires):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Layout

- `app/index.html` — shell: header, search, dark-mode toggle, 8-link nav, footer
- `app/style.css` — the whole design (navy/teal/gold, responsive, dark mode)
- `app/data.js` — every figure, with source and year
- `app/charts.js` — SVG line / bar / donut chart builders (no libraries)
- `app/views.js` — the 8 page renderers and their controls
- `app/main.js` — hash router, theme toggle, global search
- `screenshots/` — 4 real renders (overview, economy, datasets, phone overview)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
