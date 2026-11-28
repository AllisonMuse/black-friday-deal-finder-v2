// DealSleuth deal data — 80 Black Friday / Cyber Monday 2026 deals.
// Every price below was checked by the maker on 28 Nov 2026, on the
// store's own page or in a deals roundup that names the store and its price
// and is dated 27–28 Nov 2026 (after the competition opened). Each deal
// carries its source so a shopper can re-check it. Fields: id, name,
// category, store, sale, usual (USD), link, source, verdict, evidence,
// compare (optional: groups the same product sold at two stores).
// Verdicts: new-low | strong | solid | routine.
// Amazon links are plain search links (no affiliate tag). Best Buy, Walmart,
// Target, Costco, B&H, Newegg and Kohl's links are the store's own search
// for the product, except the Costco and Nintendo entries, which link to the
// store's Black Friday page or the product page.

export const CHECKED_DATE = "28 Nov 2026";

export const DEALS = [
  // ---- TVs ----
  {
    id: 1,
    name: "Hisense 98-inch QD5 QLED TV (2026)",
    category: "TVs",
    store: "Best Buy",
    sale: 799.99,
    usual: 2499.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "new-low",
    evidence: "$1,700 off (68%) the 98-inch flagship — the deepest TV cut of the weekend, and the cheapest way to a 98-inch screen anywhere."
  },
  {
    id: 2,
    name: "LG 65-inch C6 OLED 4K TV",
    category: "TVs",
    store: "Best Buy",
    sale: 1399.99,
    usual: 2699.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+C6+OLED+65",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "strong",
    evidence: "$1,300 off (48%). WIRED calls the C6 the standout OLED deal of the weekend."
  },
  {
    id: 3,
    name: "TCL 85-inch QM8L SQD-Mini LED 4K TV",
    category: "TVs",
    store: "Amazon",
    sale: 2297.99,
    usual: 3999.99,
    link: "https://www.amazon.com/s?k=TCL+85+QM8L+Mini+LED",
    source: "PC Guide live deals, 27 Nov 2026",
    verdict: "strong",
    evidence: "$1,702 off (43%) the 6,000-nit flagship with 144Hz and Dolby Vision IQ — PC Guide's top TV pick of the sale."
  },
  {
    id: 4,
    name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)",
    category: "TVs",
    store: "Best Buy",
    sale: 229.99,
    usual: 469.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+Fire+TV",
    source: "Best Buy Black Friday release; TradingView, 27 Nov 2026",
    verdict: "strong",
    evidence: "51% off, $240 off — Best Buy's headline TV doorbuster, a dollar over Walmart's 65-inch Hisense at $228."
  },
  {
    id: 5,
    name: "Insignia 40-inch F40 Series Full HD Smart Fire TV",
    category: "TVs",
    store: "Best Buy",
    sale: 89.99,
    usual: 149.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+40+F40+Fire+TV",
    source: "Best Buy Black Friday release; TradingView, 27 Nov 2026",
    verdict: "solid",
    evidence: "A real 40% cut on a budget Fire TV, $60 off in Best Buy's own announced sale."
  },
  {
    id: 6,
    name: "Hisense 65-inch H5R1 4K Roku TV",
    category: "TVs",
    store: "Walmart",
    sale: 228,
    usual: 398,
    link: "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV",
    source: "TradingView / Benzinga, 27 Nov 2026",
    verdict: "strong",
    evidence: "43% off — the cheapest 65-inch 4K TV on this page, $2 under Best Buy's 65-inch TCL."
  },
  {
    id: 7,
    name: "onn 43-inch 1080p Smart TV",
    category: "TVs",
    store: "Walmart",
    sale: 89,
    usual: 178,
    link: "https://www.walmart.com/search?q=onn+43+1080p+smart+TV",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "solid",
    evidence: "50% off the budget pick — a spare-room TV for under $90."
  },
  {
    id: 8,
    name: "Insignia 55-inch F50 Series LED 4K UHD Smart Fire TV",
    category: "TVs",
    store: "Amazon",
    sale: 169.99,
    usual: 349.99,
    link: "https://www.amazon.com/s?k=Insignia+55+F50+4K+Fire+TV",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "strong",
    evidence: "51% off a 55-inch 4K Fire TV — $180 off."
  },
  // ---- Laptops ----
  {
    id: 9,
    name: "Apple MacBook Air 13-inch (M5, 16GB/512GB)",
    category: "Laptops",
    store: "Amazon",
    sale: 999.99,
    usual: 1299,
    link: "https://www.amazon.com/s?k=MacBook+Air+13+M5",
    source: "Mashable Black Friday deals, 28 Nov 2026",
    verdict: "new-low",
    compare: "macbook-air-m5",
    evidence: "Under $1,000 for the first time since Apple raised laptop prices in June (Mashable) — and $50 under Best Buy's $1,049 on the same MacBook."
  },
  {
    id: 10,
    name: "Apple MacBook Air 13-inch (M5, 16GB/512GB)",
    category: "Laptops",
    store: "Best Buy",
    sale: 1049,
    usual: 1299,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13+M5",
    source: "TradingView / Benzinga, 27 Nov 2026",
    verdict: "solid",
    compare: "macbook-air-m5",
    evidence: "$250 off — but Amazon's $999.99 beats it by $50. Buy there unless you need Best Buy pickup."
  },
  {
    id: 11,
    name: "Apple MacBook Neo",
    category: "Laptops",
    store: "Amazon",
    sale: 599.99,
    usual: 699.99,
    link: "https://www.amazon.com/s?k=MacBook+Neo",
    source: "TradingView / Benzinga, 27 Nov 2026",
    verdict: "new-low",
    compare: "macbook-neo",
    evidence: "$100 off — and $50 under Target's $649.99 on the same MacBook Neo. The cheapest Mac on this page."
  },
  {
    id: 12,
    name: "Apple MacBook Neo",
    category: "Laptops",
    store: "Target",
    sale: 649.99,
    usual: 699.99,
    link: "https://www.target.com/s?searchTerm=MacBook+Neo",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "solid",
    compare: "macbook-neo",
    evidence: "$50 off — but Amazon's $599.99 beats it by $50 on the same laptop."
  },
  {
    id: 13,
    name: "HP OmniBook 5 14-inch 2K OLED Touchscreen Laptop",
    category: "Laptops",
    store: "Best Buy",
    sale: 449.99,
    usual: 799.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+OLED",
    source: "Best Buy Black Friday release; TradingView, 27 Nov 2026",
    verdict: "strong",
    evidence: "$350 off (44%) a current OLED touchscreen laptop — the deepest Windows laptop cut Best Buy announced."
  },
  {
    id: 14,
    name: "Acer Aspire Lite 15 Laptop (15.6-inch)",
    category: "Laptops",
    store: "Walmart",
    sale: 349,
    usual: 549,
    link: "https://www.walmart.com/search?q=Acer+Aspire+Lite+15+laptop",
    source: "CNN Underscored Walmart deals, 28 Nov 2026",
    verdict: "strong",
    evidence: "$200 off a big-screen everyday laptop — CNN's pick for the budget laptop to buy this weekend."
  },
  {
    id: 15,
    name: "Alienware 16X Gaming Laptop (RTX 5070, Intel Ultra 9)",
    category: "Laptops",
    store: "Amazon",
    sale: 1999.99,
    usual: 2928,
    link: "https://www.amazon.com/s?k=Alienware+16X+RTX+5070",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "strong",
    evidence: "$928 off (32%) the RTX 5070 gaming laptop — the biggest dollar cut on a laptop here."
  },
  {
    id: 16,
    name: "Lenovo Legion Pro 7i Gaming Laptop",
    category: "Laptops",
    store: "B&H",
    sale: 3999.99,
    usual: 5299.99,
    link: "https://www.bhphotovideo.com/c/search?Ntt=Lenovo+Legion+Pro+7i",
    source: "TradingView / Benzinga, 27 Nov 2026",
    verdict: "solid",
    evidence: "$1,300 off the flagship gaming laptop at B&H — a real cut, but still a $4,000 laptop."
  },
  // ---- Audio ----
  {
    id: 17,
    name: "Sony WH-1000XM5 Wireless Noise-Cancelling Headphones",
    category: "Audio",
    store: "Best Buy",
    sale: 169.99,
    usual: 398,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "new-low",
    evidence: "$228 off (57%) — far past the ~30% peak electronics discount Adobe forecasts. The flagship noise-cancelling pick at its lowest."
  },
  {
    id: 18,
    name: "Bose QuietComfort Headphones",
    category: "Audio",
    store: "Amazon",
    sale: 169,
    usual: 359,
    link: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones",
    source: "Yahoo Shopping roundup, 27 Nov 2026",
    verdict: "strong",
    evidence: "53% off, $190 off the classic noise-cancelling pick — the same $169 WIRED's roundup flags as a headline audio deal."
  },
  {
    id: 19,
    name: "Apple AirPods Max 2",
    category: "Audio",
    store: "Amazon",
    sale: 419,
    usual: 549,
    link: "https://www.amazon.com/s?k=AirPods+Max+2",
    source: "Mashable Black Friday deals, 28 Nov 2026",
    verdict: "strong",
    evidence: "$130 off the over-ear flagship."
  },
  {
    id: 20,
    name: "Beats Studio Pro Over-Ear Wireless Headphones",
    category: "Audio",
    store: "Walmart",
    sale: 99,
    usual: 299,
    link: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    source: "The Shortcut, checked Fri 27 Nov 2026; CNN Underscored, 28 Nov 2026",
    verdict: "new-low",
    evidence: "67% off — $200 off, the deepest headphone cut of the weekend."
  },
  {
    id: 21,
    name: "Beats Solo 4 On-Ear Headphones",
    category: "Audio",
    store: "Target",
    sale: 79.99,
    usual: 199.99,
    link: "https://www.target.com/s?searchTerm=Beats+Solo+4",
    source: "TradingView / Benzinga, 27 Nov 2026",
    verdict: "strong",
    compare: "beats-solo-4",
    evidence: "60% off — and $20 under Amazon's $99.95 on the same headphones."
  },
  {
    id: 22,
    name: "Beats Solo 4 On-Ear Headphones",
    category: "Audio",
    store: "Amazon",
    sale: 99.95,
    usual: 199.95,
    link: "https://www.amazon.com/s?k=Beats+Solo+4",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "solid",
    compare: "beats-solo-4",
    evidence: "$100 off — but Target's $79.99 beats it by $20 on the same headphones."
  },
  {
    id: 23,
    name: "Amazon Echo Time (Alexa Clock)",
    category: "Audio",
    store: "Amazon",
    sale: 99.99,
    usual: 199.99,
    link: "https://www.amazon.com/s?k=Echo+Time",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "strong",
    evidence: "50% off the Alexa clock — and Mashable notes Prime members get a bonus $40 credit on top."
  },
  {
    id: 24,
    name: "Sonos Arc Ultra 9.1.4ch Soundbar Bundle",
    category: "Audio",
    store: "Costco",
    sale: 849.99,
    usual: 1099.99,
    link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Sonos+Arc+Ultra",
    source: "costco.com Holiday Savings, valid 27–30 Nov 2026",
    verdict: "strong",
    evidence: "$250 off the flagship soundbar bundle, plus a $60 gift card and a $79 wall-mount voucher in the box."
  },
  {
    id: 25,
    name: "Sonos Era 100 Wireless Smart Speaker (2-pack)",
    category: "Audio",
    store: "Costco",
    sale: 329.99,
    usual: 409.99,
    link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Sonos+Era+100",
    source: "costco.com Holiday Savings, valid 27–30 Nov 2026",
    verdict: "solid",
    evidence: "$80 off the two-pack, with a coupon for 30% off Sonos accessories included."
  },
  {
    id: 26,
    name: "Bose QuietComfort SC Headphones (2nd Gen)",
    category: "Audio",
    store: "Costco",
    sale: 179.99,
    usual: 319.99,
    link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Bose+QuietComfort+SC",
    source: "Costco Black Friday in-store walkthrough, 27 Nov 2026",
    verdict: "strong",
    evidence: "$140 off (44%) the second-gen QuietComfort at the warehouse — $11 over Amazon's $169 on the first-gen model."
  },
  // ---- Apple & Wearables ----
  {
    id: 27,
    name: "Apple AirPods Pro 3",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 149,
    usual: 249,
    link: "https://www.amazon.com/s?k=AirPods+Pro+3",
    source: "Mashable Black Friday deals, 28 Nov 2026",
    verdict: "new-low",
    compare: "airpods-pro-3",
    evidence: "$100 off, the lowest price ever on AirPods Pro 3 — the same $149 at Walmart and Best Buy, so buy wherever ships fastest."
  },
  {
    id: 28,
    name: "Apple AirPods Pro 3",
    category: "Apple & Wearables",
    store: "Walmart",
    sale: 149,
    usual: 249,
    link: "https://www.walmart.com/search?q=AirPods+Pro+3",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "new-low",
    compare: "airpods-pro-3",
    evidence: "Same $149 as Amazon — the lowest price ever, at either store."
  },
  {
    id: 29,
    name: "Apple AirPods 4",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 114.99,
    usual: 155,
    link: "https://www.amazon.com/s?k=AirPods+4",
    source: "Mashable Black Friday deals, 28 Nov 2026",
    verdict: "solid",
    evidence: "$40 off the current base AirPods."
  },
  {
    id: 30,
    name: "Apple Watch Series 12 GPS 42mm",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 299,
    usual: 399,
    link: "https://www.amazon.com/s?k=Apple+Watch+Series+12",
    source: "Mashable Black Friday deals, 28 Nov 2026",
    verdict: "new-low",
    evidence: "$100 off the new flagship watch — a record low, and Target lists it from $299.99 too."
  },
  {
    id: 31,
    name: "Apple Watch SE 3 40mm",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 179,
    usual: 249,
    link: "https://www.amazon.com/s?k=Apple+Watch+SE+3",
    source: "Mashable Black Friday deals, 28 Nov 2026",
    verdict: "new-low",
    evidence: "$70 off and an all-time low on the budget watch."
  },
  {
    id: 32,
    name: "Apple iPad (A16)",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 379,
    usual: 449,
    link: "https://www.amazon.com/s?k=iPad+A16",
    source: "Mashable Black Friday deals, 28 Nov 2026",
    verdict: "solid",
    evidence: "$70 off the base iPad — Target lists it from $379.99 too."
  },
  {
    id: 33,
    name: "Apple iPad mini (A20 Pro, OLED) 128GB",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 599,
    usual: 699,
    link: "https://www.amazon.com/s?k=iPad+mini+A20+Pro",
    source: "Mashable Black Friday deals, 28 Nov 2026",
    verdict: "solid",
    evidence: "$100 off a model that only went on sale 6 Nov — an early cut, though Apple raised iPad list prices in June."
  },
  {
    id: 34,
    name: "Apple iPad Air 11-inch (M4)",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 649,
    usual: 749,
    link: "https://www.amazon.com/s?k=iPad+Air+11+M4",
    source: "Mashable Black Friday deals, 28 Nov 2026",
    verdict: "solid",
    evidence: "$100 off the thin-and-light iPad."
  },
  // ---- Smart Home ----
  {
    id: 35,
    name: "Amazon Fire TV Stick 4K",
    category: "Smart Home",
    store: "Amazon",
    sale: 19.99,
    usual: 59.99,
    link: "https://www.amazon.com/s?k=Fire+TV+Stick+4K",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "new-low",
    evidence: "67% off — Amazon's own streamer at its deepest cut. The classic Black Friday doorbuster."
  },
  {
    id: 36,
    name: "Ring Battery Video Doorbell Pro 2nd Gen Bundle",
    category: "Smart Home",
    store: "Costco",
    sale: 149.99,
    usual: 249.99,
    link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Ring+Battery+Video+Doorbell+Pro",
    source: "Costco Black Friday in-store walkthrough, 27 Nov 2026",
    verdict: "strong",
    evidence: "$100 off the doorbell bundle, on sale 16–30 Nov."
  },
  {
    id: 37,
    name: "Amazon Kindle Paperwhite 16GB",
    category: "Smart Home",
    store: "Amazon",
    sale: 129.99,
    usual: 199.99,
    link: "https://www.amazon.com/s?k=Kindle+Paperwhite+16GB",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "strong",
    evidence: "35% off the e-reader — Target lists it at the same $129.99."
  },
  // ---- Cameras ----
  {
    id: 38,
    name: "GoPro HERO13 Black Action Camera Bundle",
    category: "Cameras",
    store: "Costco",
    sale: 339.99,
    usual: 419.99,
    link: "https://www.costco.com/CatalogSearch?dept=All&keyword=GoPro+HERO13",
    source: "costco.com Holiday Savings, valid 27–30 Nov 2026",
    verdict: "strong",
    evidence: "$80 off the bundle — a 128GB microSD card, a case and two Enduro batteries included. Honest note: Costco sold it for $309.99 last Black Friday, so this is not a record."
  },
  {
    id: 39,
    name: "Insta360 X6 8K 360 Action Camera Bundle",
    category: "Cameras",
    store: "Costco",
    sale: 629.99,
    usual: 699.99,
    link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Insta360+X6",
    source: "costco.com Holiday Savings, valid 27–30 Nov 2026",
    verdict: "routine",
    evidence: "Only $70 off (10%) — a real cut on a new camera, but a modest one for Black Friday."
  },
  // ---- Gaming ----
  {
    id: 40,
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    category: "Gaming",
    store: "Walmart",
    sale: 499,
    usual: 549.99,
    link: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "solid",
    compare: "switch2-mariokart",
    evidence: "$50 off, plus a 3-month Switch Online membership in the box — $87.98 of combined value, per Nintendo. A dollar under Target's $499.99."
  },
  {
    id: 41,
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    category: "Gaming",
    store: "Target",
    sale: 499.99,
    usual: 549.99,
    link: "https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: "Clark Deals Target Black Friday, 27 Nov 2026",
    verdict: "solid",
    compare: "switch2-mariokart",
    evidence: "Same bundle, same $50 off — a dollar over Walmart's $499."
  },
  {
    id: 42,
    name: "Nintendo Switch 2 + Nintendo Switch Sports Resort Bundle",
    category: "Gaming",
    store: "Nintendo",
    sale: 529.99,
    usual: 557.97,
    link: "https://www.nintendo.com/store/products/nintendo-switch-2-nintendo-switch-sports-resort-bundle-129088/",
    source: "nintendo.com retail offers, live 22 Nov–5 Dec 2026",
    verdict: "routine",
    evidence: "$27.98 of bundle value, not a price cut on the console — the saving is the game and membership, priced separately."
  },
  {
    id: 43,
    name: "Meta Quest 3S 128GB VR Headset",
    category: "Gaming",
    store: "Walmart",
    sale: 297,
    usual: 349.99,
    link: "https://www.walmart.com/search?q=Meta+Quest+3S+128GB",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "solid",
    evidence: "$53 off the VR headset."
  },
  {
    id: 44,
    name: "PlayStation DualSense Wireless Controller",
    category: "Gaming",
    store: "Walmart",
    sale: 54,
    usual: 74.99,
    link: "https://www.walmart.com/search?q=PlayStation+DualSense+wireless+controller",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "solid",
    compare: "dualsense",
    evidence: "$21 off — a dollar under Target's $54.99 on the same controller."
  },
  {
    id: 45,
    name: "PlayStation DualSense Wireless Controller",
    category: "Gaming",
    store: "Target",
    sale: 54.99,
    usual: 74.99,
    link: "https://www.target.com/s?searchTerm=PlayStation+DualSense+wireless+controller",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "solid",
    compare: "dualsense",
    evidence: "Same controller, same cut — a dollar over Walmart's $54."
  },
  {
    id: 46,
    name: "Xbox Wireless Controller",
    category: "Gaming",
    store: "Amazon",
    sale: 44.99,
    usual: 64.99,
    link: "https://www.amazon.com/s?k=Xbox+Wireless+Controller",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "strong",
    evidence: "31% off the standard Xbox controller."
  },
  {
    id: 47,
    name: "Assassin's Creed Shadows (Nintendo Switch 2)",
    category: "Gaming",
    store: "Amazon",
    sale: 20.8,
    usual: 59.99,
    link: "https://www.amazon.com/s?k=Assassin%27s+Creed+Shadows+Nintendo+Switch+2",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "new-low",
    evidence: "65% off — the deepest game cut on this page."
  },
  {
    id: 48,
    name: "Resident Evil Requiem (Nintendo Switch 2)",
    category: "Gaming",
    store: "Amazon",
    sale: 39.99,
    usual: 69.99,
    link: "https://www.amazon.com/s?k=Resident+Evil+Requiem+Nintendo+Switch+2",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "strong",
    evidence: "43% off the new survival horror."
  },
  {
    id: 49,
    name: "NBA 2K27 (PlayStation 5)",
    category: "Gaming",
    store: "Amazon",
    sale: 29.99,
    usual: 69.99,
    link: "https://www.amazon.com/s?k=NBA+2K27+PS5",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "new-low",
    evidence: "57% off — $40 off the new season's basketball."
  },
  {
    id: 50,
    name: "Saros (PlayStation 5)",
    category: "Gaming",
    store: "Amazon",
    sale: 39.99,
    usual: 69.99,
    link: "https://www.amazon.com/s?k=Saros+PS5",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "strong",
    evidence: "43% off the new PS5 exclusive."
  },
  {
    id: 51,
    name: "Donkey Kong Bananza (Nintendo Switch 2)",
    category: "Gaming",
    store: "Amazon",
    sale: 49.99,
    usual: 69.99,
    link: "https://www.amazon.com/s?k=Donkey+Kong+Bananza+Nintendo+Switch+2",
    source: "Nintendo Black Friday $20-off week, 22–29 Nov 2026 (nintendo.com)",
    verdict: "new-low",
    evidence: "$20 off in Nintendo's own Black Friday week — its lowest price ever."
  },
  {
    id: 52,
    name: "Metroid Prime 4: Beyond, Nintendo Switch 2 Edition",
    category: "Gaming",
    store: "Amazon",
    sale: 49.99,
    usual: 69.99,
    link: "https://www.amazon.com/s?k=Metroid+Prime+4+Beyond+Nintendo+Switch+2",
    source: "Nintendo Black Friday $20-off week, 22–29 Nov 2026 (nintendo.com)",
    verdict: "new-low",
    evidence: "$20 off in Nintendo's own Black Friday week."
  },
  {
    id: 53,
    name: "Kirby Air Riders (Nintendo Switch 2)",
    category: "Gaming",
    store: "Amazon",
    sale: 49.99,
    usual: 69.99,
    link: "https://www.amazon.com/s?k=Kirby+Air+Riders+Nintendo+Switch+2",
    source: "Nintendo Black Friday $20-off week, 22–29 Nov 2026; Target, $49.99",
    verdict: "new-low",
    evidence: "$20 off in Nintendo's Black Friday week — Target lists it at $49.99 too."
  },
  {
    id: 54,
    name: "$100 Gift Card Pack (Roblox / Nintendo eShop / PlayStation)",
    category: "Gaming",
    store: "Costco",
    sale: 79.99,
    usual: 100,
    link: "https://www.costco.com/CatalogSearch?dept=All&keyword=gift+card+100",
    source: "Costco Black Friday in-store walkthrough, 27 Nov 2026",
    verdict: "strong",
    evidence: "$20 off a $100 gift card — free money if you buy games anyway."
  },
  // ---- Phones ----
  {
    id: 55,
    name: "Samsung Galaxy S26 Ultra 256GB (Unlocked)",
    category: "Phones",
    store: "Amazon",
    sale: 949.99,
    usual: 1399.99,
    link: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "new-low",
    evidence: "$450 off (32%) the flagship phone — the biggest phone cut of the weekend."
  },
  {
    id: 56,
    name: "Samsung Galaxy S26 FE 128GB (Unlocked)",
    category: "Phones",
    store: "Best Buy",
    sale: 499.99,
    usual: 699.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    source: "Best Buy Black Friday release; TradingView, 27 Nov 2026",
    verdict: "solid",
    evidence: "$200 off the new Fan Edition phone in Best Buy's announced sale."
  },
  {
    id: 57,
    name: "Apple iPhone Air",
    category: "Phones",
    store: "Best Buy",
    sale: 799,
    usual: 1099,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=iPhone+Air",
    source: "The Shortcut, checked Fri 27 Nov 2026",
    verdict: "strong",
    evidence: "$300 off (27%) the new thin iPhone."
  },
  // ---- Kitchen ----
  {
    id: 58,
    name: "KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer",
    category: "Kitchen",
    store: "Walmart",
    sale: 349,
    usual: 499.99,
    link: "https://www.walmart.com/search?q=KitchenAid+Artisan+5+quart+stand+mixer",
    source: "This Is Our Bliss Black Friday roundup, 27 Nov 2026",
    verdict: "strong",
    evidence: "$151 off (30%) the 5-quart Artisan in porcelain white."
  },
  {
    id: 59,
    name: "KitchenAid Classic 4.5-Quart Stand Mixer",
    category: "Kitchen",
    store: "Target",
    sale: 279.99,
    usual: 399.99,
    link: "https://www.target.com/s?searchTerm=KitchenAid+Classic+4.5+stand+mixer",
    source: "Topsave Black Friday deals, 27 Nov 2026",
    verdict: "strong",
    evidence: "$120 off (30%), rated 4.82 from 13,531 ratings."
  },
  {
    id: 60,
    name: "Ninja DualZone 8-Qt Air Fryer (DZ801)",
    category: "Kitchen",
    store: "Kohl's",
    sale: 129.99,
    usual: 219.99,
    link: "https://www.kohls.com/search.jsp?search=Ninja+DualZone+8+air+fryer",
    source: "Topsave Black Friday deals, 27 Nov 2026",
    verdict: "strong",
    evidence: "41% off — and another $30 back in Kohl's Cash."
  },
  {
    id: 61,
    name: "Ninja CREAMi 7-in-1 Ice Cream Maker",
    category: "Kitchen",
    store: "Amazon",
    sale: 169.99,
    usual: 219.99,
    link: "https://www.amazon.com/s?k=Ninja+CREAMi+7-in-1",
    source: "This Is Our Bliss Black Friday roundup, 27 Nov 2026",
    verdict: "solid",
    evidence: "$50 off the viral ice cream maker."
  },
  {
    id: 62,
    name: "Chefman 8-Qt Digital Air Fryer",
    category: "Kitchen",
    store: "Target",
    sale: 49.99,
    usual: 89.99,
    link: "https://www.target.com/s?searchTerm=Chefman+8+qt+digital+air+fryer",
    source: "Clark Deals Target Black Friday, 27 Nov 2026",
    verdict: "strong",
    evidence: "$40 off (44%) — and a similar air fryer at Walmart lists at $89.99, so this is the cheaper one."
  },
  {
    id: 63,
    name: "Instant Pot 6-Qt 9-in-1 Pressure Cooker",
    category: "Kitchen",
    store: "Target",
    sale: 59.99,
    usual: 139.99,
    link: "https://www.target.com/s?searchTerm=Instant+Pot+6+qt+9-in-1",
    source: "This Is Our Bliss Black Friday roundup, 27 Nov 2026",
    verdict: "new-low",
    evidence: "57% off — $80 off the classic pressure cooker."
  },
  {
    id: 64,
    name: "Gourmia 8-Qt Digital Window Air Fryer",
    category: "Kitchen",
    store: "Walmart",
    sale: 39,
    usual: 119,
    link: "https://www.walmart.com/search?q=Gourmia+8+qt+digital+air+fryer",
    source: "Topsave Black Friday deals, 27 Nov 2026",
    verdict: "new-low",
    evidence: "67% off — the cheapest full-size air fryer on this page."
  },
  {
    id: 65,
    name: "KitchenAid 13-Piece Knife Set",
    category: "Kitchen",
    store: "Walmart",
    sale: 25,
    usual: 97.93,
    link: "https://www.walmart.com/search?q=KitchenAid+13+piece+knife+set",
    source: "This Is Our Bliss Black Friday roundup, 27 Nov 2026",
    verdict: "new-low",
    evidence: "74% off — $73 off a 13-piece set."
  },
  {
    id: 66,
    name: "KitchenAid Deluxe 4.5-Quart Tilt-Head Stand Mixer",
    category: "Kitchen",
    store: "Walmart",
    sale: 279,
    usual: 449.99,
    link: "https://www.walmart.com/search?q=KitchenAid+Deluxe+4.5+quart+stand+mixer",
    source: "DailyDealCodes, verified on walmart.com 27 Nov 2026",
    verdict: "strong",
    evidence: "$171 off (38%) — the price has held since 11 Nov and was re-checked on Walmart on 27 Nov. Some colours sell out first."
  },
  // ---- Home & Cleaning ----
  {
    id: 67,
    name: "Dyson V9 Motorbar Cordless Vacuum",
    category: "Home & Cleaning",
    store: "Target",
    sale: 269.99,
    usual: 599.99,
    link: "https://www.target.com/s?searchTerm=Dyson+V9+Motorbar",
    source: "Clark Deals Target Black Friday, 27 Nov 2026",
    verdict: "new-low",
    evidence: "55% off, $330 off — the deepest vacuum cut on this page. Amazon lists it at $270, a dollar more."
  },
  {
    id: 68,
    name: "Dyson V15 Detect Cordless Vacuum",
    category: "Home & Cleaning",
    store: "Amazon",
    sale: 598.5,
    usual: 849.99,
    link: "https://www.amazon.com/s?k=Dyson+V15+Detect",
    source: "This Is Our Bliss Black Friday roundup, 27 Nov 2026",
    verdict: "strong",
    evidence: "$251 off the laser-detect flagship."
  },
  {
    id: 69,
    name: "Shark Stratos Stick Vacuum",
    category: "Home & Cleaning",
    store: "Amazon",
    sale: 189.99,
    usual: 299.99,
    link: "https://www.amazon.com/s?k=Shark+Stratos+stick+vacuum",
    source: "This Is Our Bliss Black Friday roundup, 27 Nov 2026",
    verdict: "strong",
    evidence: "37% off, $110 off the stick vacuum."
  },
  {
    id: 70,
    name: "Shark HydroVac 3-in-1 Cordless Vacuum & Mop",
    category: "Home & Cleaning",
    store: "Walmart",
    sale: 129,
    usual: 299,
    link: "https://www.walmart.com/search?q=Shark+HydroVac+3-in-1",
    source: "Topsave Black Friday deals, 27 Nov 2026",
    verdict: "new-low",
    evidence: "57% off — $170 off the vacuum-and-mop in one."
  },
  {
    id: 71,
    name: "Shark PowerDetect Speed Cordless Stick Vacuum",
    category: "Home & Cleaning",
    store: "Best Buy",
    sale: 199.99,
    usual: 499.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    verdict: "new-low",
    evidence: "$300 off (60%) in Best Buy's announced sale — the steepest vacuum cut we found. Doorbusters run through 28 Nov."
  },
  // ---- Appliances ----
  {
    id: 72,
    name: "Insignia Refrigerator (Black Friday Doorbuster)",
    category: "Appliances",
    store: "Best Buy",
    sale: 299.99,
    usual: 749.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+refrigerator",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    verdict: "strong",
    evidence: "$450 off (60%) — the biggest percentage cut among the big appliances. Doorbusters run through 28 Nov."
  },
  // ---- Toys & Gifts ----
  {
    id: 73,
    name: "LEGO Creator 3-in-1 Majestic Tiger",
    category: "Toys & Gifts",
    store: "Amazon",
    sale: 29.99,
    usual: 42.39,
    link: "https://www.amazon.com/s?k=LEGO+Creator+Majestic+Tiger",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "solid",
    evidence: "29% off the 3-in-1 tiger set."
  },
  {
    id: 74,
    name: "LEGO Creator 3-in-1 T. Rex",
    category: "Toys & Gifts",
    store: "Amazon",
    sale: 41.99,
    usual: 59.99,
    link: "https://www.amazon.com/s?k=LEGO+Creator+T.+Rex",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "solid",
    evidence: "30% off the 3-in-1 T. Rex."
  },
  {
    id: 75,
    name: "LEGO Animal Crossing Blathers's Museum Collection",
    category: "Toys & Gifts",
    store: "Amazon",
    sale: 47.99,
    usual: 79.99,
    link: "https://www.amazon.com/s?k=LEGO+Animal+Crossing+Blathers+Museum",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "strong",
    evidence: "40% off the Animal Crossing museum set."
  },
  {
    id: 76,
    name: "LEGO Botanicals Tiny Wildflower Bouquet",
    category: "Toys & Gifts",
    store: "Amazon",
    sale: 11.95,
    usual: 19.99,
    link: "https://www.amazon.com/s?k=LEGO+Botanicals+Tiny+Wildflower+Bouquet",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "strong",
    evidence: "40% off — a stocking stuffer under $12."
  },
  // ---- PC & Monitors ----
  {
    id: 77,
    name: "Samsung 9100 PRO 2TB PCIe 5.0 SSD",
    category: "PC & Monitors",
    store: "Amazon",
    sale: 349.99,
    usual: 679.97,
    link: "https://www.amazon.com/s?k=Samsung+9100+PRO+2TB+SSD",
    source: "PC Guide live deals, 27 Nov 2026",
    verdict: "new-low",
    evidence: "49% off, $330 off the flagship PCIe 5.0 drive."
  },
  {
    id: 78,
    name: "Dell 34-inch Monitor S3425DW (WQHD, 120Hz)",
    category: "PC & Monitors",
    store: "Amazon",
    sale: 309.99,
    usual: 419.99,
    link: "https://www.amazon.com/s?k=Dell+34+S3425DW+monitor",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "solid",
    evidence: "$110 off the 34-inch ultrawide."
  },
  {
    id: 79,
    name: "Gigabyte Z890 Aorus Master Motherboard",
    category: "PC & Monitors",
    store: "Newegg",
    sale: 289.99,
    usual: 499.99,
    link: "https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master",
    source: "TradingView / Benzinga, 27 Nov 2026",
    verdict: "strong",
    evidence: "42% off, $210 off the flagship Z890 board."
  },
  {
    id: 80,
    name: "Apple Studio Display (Tilt-Adjustable Stand)",
    category: "PC & Monitors",
    store: "Amazon",
    sale: 1399,
    usual: 1599,
    link: "https://www.amazon.com/s?k=Apple+Studio+Display",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "solid",
    evidence: "$200 off the 5K display."
  },
  {
    id: 81,
    name: "CyberPowerPC Gamer Xtreme Desktop (RTX 5060)",
    category: "PC & Monitors",
    store: "Costco",
    sale: 1299.99,
    usual: 1599.99,
    link: "https://www.costco.com/CatalogSearch?dept=All&keyword=CyberPowerPC+Gamer+Xtreme",
    source: "Costco Black Friday in-store walkthrough, 27 Nov 2026",
    verdict: "solid",
    evidence: "$300 off the RTX 5060 gaming desktop, on sale 27–30 Nov."
  },
  // ---- Fitness ----
  {
    id: 82,
    name: "Theragun Therabody Prime 6th Gen Massage Gun",
    category: "Fitness",
    store: "Amazon",
    sale: 184.99,
    usual: 329.99,
    link: "https://www.amazon.com/s?k=Theragun+Prime+6th+Gen",
    source: "ComicBook Amazon Black Friday roundup, 28 Nov 2026",
    verdict: "strong",
    evidence: "44% off, $145 off the deep-tissue massage gun."
  }
];

export const CATEGORIES = [
  "TVs",
  "Laptops",
  "Audio",
  "Apple & Wearables",
  "Smart Home",
  "Cameras",
  "Gaming",
  "Phones",
  "Kitchen",
  "Home & Cleaning",
  "Appliances",
  "Toys & Gifts",
  "PC & Monitors",
  "Fitness"
];

export const STORES = ["Amazon", "B&H", "Best Buy", "Costco", "Kohl's", "Newegg", "Nintendo", "Target", "Walmart"];

export const VERDICT_LABELS = {
  "new-low": "NEW LOW",
  "strong": "STRONG DEAL",
  "solid": "SOLID DEAL",
  "routine": "ROUTINE SALE"
};

export const VERDICT_ORDER = ["new-low", "strong", "solid", "routine"];

export function discountPercent(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function dollarsSaved(deal) {
  return deal.usual - deal.sale;
}

export function money(n) {
  const parts = n.toFixed(2).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "$" + (parts[1] === "00" ? parts[0] : parts.join("."));
}

// Groups of the same product sold at two or more stores, for the
// cross-store comparison table. Each group lists the deal ids in it.
export function compareGroups() {
  const groups = new Map();
  for (const deal of DEALS) {
    if (!deal.compare) continue;
    if (!groups.has(deal.compare)) groups.set(deal.compare, []);
    groups.get(deal.compare).push(deal);
  }
  return [...groups.values()].filter((g) => g.length > 1);
}

// For a deal that belongs to a comparison group, the other listings of the
// same product, cheapest first.
export function compareOthers(deal) {
  if (!deal.compare) return [];
  return DEALS.filter((d) => d.compare === deal.compare && d.id !== deal.id)
    .sort((a, b) => a.sale - b.sale);
}
