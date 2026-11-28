# DealRank — Black Friday 2026 Savings Leaderboard

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/dftaufiq/dealrank-black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/dftaufiq/dealrank-black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for the make.fun `black-friday-deal-finder-01`
bounty (resubmit round 3). The idea is a **leaderboard, not a catalogue**:
every deal is ranked by **dollars saved**, with the biggest save as a
giant hero and the top 10 as a numbered standings table — so a shopper
sees the best bargains first, in one glance.

## What it is

- **60 real Black Friday & Cyber Monday deals** from 4 stores
  (Amazon 27, Best Buy 10, Walmart 11, Target 12), across 13 categories.
- Every deal has: product, store, sale price, usual price, $ saved,
  % off, a link to the store, a check time, a named source, and an
  honest verdict — **REAL DEAL** (new low / ≥50% off / ≥$300 saved),
  **STRONG** (≥25% off), **ROUTINE** (<25% off or bundle value).
- **8 products compared across stores** on their detail pages
  (AirPods Pro 3 at all 4 stores, MacBook Air M5, MacBook Neo, Kindle
  Paperwhite, Dyson V9, KitchenAid 5.5-qt, Switch 2 bundle, DualSense).
- Search + filters (category, store, minimum discount) + sorting
  (biggest $ saved / biggest % off / lowest price / name) — all working
  client-side, no network.
- Total savings across all 60 deals: **$11,986.94** (computed live from
  the prices; see the header).

## How the deals were checked

Every price was read by the build agent on **Sat 28 Nov 2026,
08:04–08:10 WIB** from a deals source that names the store and shows
both prices: The Shortcut, iClarified, Benzinga, FINCHANNEL, PopSci,
or a live check on the store page itself. The source is named on every
deal card and detail page. Full source log with per-deal provenance:
`research-log.md` in the build folder (not in this repo).

Store links go to each store's own search page for the product
(`amazon.com/s?k=…`, `bestbuy.com/site/searchpage.jsp?st=…`,
`walmart.com/search?q=…`, `target.com/s?searchTerm=…`) — the store's
own page for that product, no invented product URLs.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open `http://localhost:8080` on desktop or at a phone size. No build
step, no network requests: `app/` is plain `index.html` + `style.css` +
`data.js` (the 60 deals) + `app.js` (render, filter, sort, detail
hash-routes `#/deal/<id>`).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `output/dossier.json` with the vendored make.fun dossier
library (`vendor/makefun-frontend.ts`, the kit's copy, unchanged).

## License

MIT — see LICENSE.
