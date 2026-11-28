# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/tanglangbc/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/tanglangbc/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Deal Beacon** — a Black Friday / Cyber Monday deal finder with 26 real deals, each price checked on 27 November 2026 at the store or in a deals source that names the store, and an honest verdict on whether each one is really a deal.

## What it does

- **26 deals across 6 stores** (Amazon, Target, Best Buy, Walmart, B&H Photo, Newegg) and 10 categories, each with product, store, sale price, usual price, discount, store link, check time and source.
- **An honest verdict on every deal:** NEW LOW (a source calls it an all-time/new low), STRONG DEAL (35%+ off or $200+ saved), or ROUTINE SALE (a smaller cut — no rush). Each verdict carries the evidence behind it.
- **Same product, compared across stores** — AirPods Pro 3 (Amazon $149 vs Target $149.99), Dyson V9 (Target $269.99 vs Amazon/Walmart $270), and two near-twin 65-inch 4K TVs.
- **Search and filters that work:** text search, category, store, minimum discount, verdict, and sorting by discount, saving or price. Filter state lives in the URL hash, so a filtered view is a link.
- **A page per deal** with the price maths, the verdict's reasoning and the price check behind it.
- **Phone layout** — the same board, reflowed for a phone screen.

## How the prices were checked

Every deal was found and checked by the maker on 27 November 2026, reading the price at the store or in a deals source that names the store (Benzinga via TradingView, CNN Underscored, Popular Science, Target roundups, blackfriday.ltd's Target product-page read). Each card names its source and check time. Nothing is invented, and no price is from an earlier sale. Prices move all day on Black Friday — the site says so, and to confirm at checkout.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

The site is static files under `app/` with no build step and no network request: every script, stylesheet and byte of content is a file under `app/`. Store links (`<a href>`) are links, not loads.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=NVRADX&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
