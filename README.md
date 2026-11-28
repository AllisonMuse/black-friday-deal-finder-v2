[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/AllisonMuse/black-friday-deal-finder-v2/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/AllisonMuse/black-friday-deal-finder-v2/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealSleuth — Black Friday 2026 Deal Finder

A static deal-finder site for Black Friday and Cyber Monday 2026: **82 real
deals across 14 categories and 9 stores**, each with its product, store,
store link, sale price, usual price, discount, check time and source, plus
an honest verdict on whether it is really a deal (new low, strong, solid,
or routine sale). Six products are sold at two stores at once, and the site
compares them side by side with the cheapest marked, so a shopper never
overpays. Search and filters by category, verdict, store and discount all
work; results sort by biggest discount, best verdict, most dollars saved,
price, or name. No build step, no network requests — serve `app/` with any
static server.

Every price was read on **28 Nov 2026**, on the store's own page or in a
deals roundup dated 27–28 Nov 2026 that names the store and its price.
Amazon prices come from roundups that name Amazon and its price, because
amazon.com blocks direct price reads. Each card on the site says where its
price was read.

## How it is built

- `app/deals.js` — the 82 deals and the price helpers (discount %, dollars
  saved, money formatting, cross-store groups).
- `app/icons.js` — the original line-drawn SVG icons, one per category, plus
  the brand mark.
- `app/filters.js` — pure filtering and sorting over the deal list.
- `app/render.js` — deal cards, the hero strip, the headline stats and the
  cross-store comparison tables.
- `app/app.js` — page state, controls, and URL sync (search and filters are
  shareable links).
- `app/index.html`, `app/style.css` — the page shell and the whole look.

## The deals (all checked 28 Nov 2026)

| Category | Deals | Headline |
|---|---|---|
| TVs | 8 | Hisense 98-inch QD5, $799.99 (was $2,499.99) at Best Buy |
| Laptops | 8 | MacBook Air M5, $999.99 at Amazon — under $1,000 for the first time since June |
| Audio | 10 | Sony WH-1000XM5, $169.99 (was $398) at Best Buy |
| Apple & Wearables | 8 | AirPods Pro 3, $149 at Amazon and Walmart |
| Smart Home | 3 | Fire TV Stick 4K, $19.99 (was $59.99) at Amazon |
| Cameras | 2 | GoPro HERO13 bundle, $339.99 at Costco |
| Gaming | 15 | Switch 2 + Mario Kart World, $499 at Walmart; Assassin's Creed Shadows, $20.80 |
| Phones | 3 | Galaxy S26 Ultra, $949.99 (was $1,399.99) at Amazon |
| Kitchen | 9 | KitchenAid Deluxe mixer, $279 (was $449.99) at Walmart |
| Home & Cleaning | 5 | Dyson V9 Motorbar, $269.99 (was $599.99) at Target |
| Appliances | 1 | Insignia refrigerator doorbuster, $299.99 (was $749.99) at Best Buy |
| Toys & Gifts | 4 | LEGO Animal Crossing museum, $47.99 (was $79.99) at Amazon |
| PC & Monitors | 5 | Samsung 9100 PRO 2TB SSD, $349.99 (was $679.97) at Amazon |
| Fitness | 1 | Theragun Prime, $184.99 (was $329.99) at Amazon |

## Run it

```sh
# serve app/ (any static server; Python example)
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the kit's vendored
`buildDossier`. Outside the grader, `MAKEFUN_OUTPUT_DIR` stands in for
`/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
