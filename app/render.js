// DealSleuth rendering: turns deals into HTML strings.
// No state lives here; app.js owns the state and calls these with the
// already filtered and sorted lists.

import { DEALS, CHECKED_DATE, VERDICT_LABELS, discountPercent, dollarsSaved, money, compareGroups, compareOthers } from "./deals.js";
import { categoryIcon } from "./icons.js";

function verdictBadge(deal) {
  return `<span class="badge badge-${deal.verdict}">${VERDICT_LABELS[deal.verdict]}</span>`;
}

// One line under a card when the same product is cheaper (or dearer)
// somewhere else, so the shopper never overpays by missing the comparison.
function compareLine(deal) {
  const others = compareOthers(deal);
  if (others.length === 0) return "";
  const cheapest = others[0];
  if (cheapest.sale < deal.sale) {
    return `<p class="card-compare">Also at ${cheapest.store} for ${money(cheapest.sale)} — ${money(deal.sale - cheapest.sale)} cheaper there. <a href="#compare">See the comparison ↓</a></p>`;
  }
  const dearer = others.filter((o) => o.sale > deal.sale);
  if (dearer.length > 0) {
    return `<p class="card-compare">Cheapest here — ${dearer[0].store} lists it at ${money(dearer[0].sale)}. <a href="#compare">See the comparison ↓</a></p>`;
  }
  return `<p class="card-compare">Same price at ${others.map((o) => o.store).join(" and ")} — buy wherever ships fastest. <a href="#compare">See the comparison ↓</a></p>`;
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  const saved = dollarsSaved(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">${verdictBadge(deal)}<span class="store-chip">${deal.store}</span></div>
    <h3 class="card-name">${deal.name}</h3>
    <div class="card-category"><span class="cat-icon">${categoryIcon(deal.category)}</span>${deal.category}</div>
    <div class="card-prices">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <div class="card-save">You save ${money(saved)}</div>
    <p class="card-evidence">${deal.evidence}</p>
    ${compareLine(deal)}
    <div class="card-meta">Checked ${CHECKED_DATE} · ${deal.source}</div>
    <a class="card-link" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
  </article>`;
}

export function heroCards() {
  const top = [...DEALS]
    .sort((a, b) => discountPercent(b) - discountPercent(a) || dollarsSaved(b) - dollarsSaved(a))
    .slice(0, 6);
  return top.map((deal) => {
    const pct = discountPercent(deal);
    return `<a class="hero-card" href="${deal.link}" target="_blank" rel="noopener">
      <span class="hero-pct">−${pct}%</span>
      <span class="hero-verdict">${VERDICT_LABELS[deal.verdict]}</span>
      <span class="hero-name">${deal.name}</span>
      <span class="hero-price">${money(deal.sale)} <s>${money(deal.usual)}</s> · ${deal.store}</span>
    </a>`;
  }).join("");
}

// The headline numbers: deal count, store count, biggest cut, total saved
// across every deal, and how many are new lows.
export function heroStats() {
  const totalSaved = DEALS.reduce((sum, d) => sum + dollarsSaved(d), 0);
  const biggest = Math.max(...DEALS.map((d) => discountPercent(d)));
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  const stores = new Set(DEALS.map((d) => d.store)).size;
  return [
    { value: String(DEALS.length), label: "deals checked" },
    { value: String(stores), label: "stores" },
    { value: `−${biggest}%`, label: "biggest cut" },
    { value: money(totalSaved), label: "total savings if you bought one of each" },
    { value: String(newLows), label: "new lows" }
  ];
}

// One comparison table per product sold at two or more stores. The cheapest
// row is marked so the answer is visible at a glance.
export function compareTables() {
  return compareGroups().map((group) => {
    const sorted = [...group].sort((a, b) => a.sale - b.sale);
    const cheapest = sorted[0].sale;
    const name = sorted[0].name;
    const rows = sorted.map((deal) => {
      const pct = discountPercent(deal);
      const tag = deal.sale === cheapest
        ? `<span class="cheapest">Cheapest</span>`
        : `<span class="dearer">+${money(deal.sale - cheapest)}</span>`;
      return `<tr${deal.sale === cheapest ? ' class="row-cheapest"' : ""}>
        <td>${deal.store}</td>
        <td>${money(deal.sale)}</td>
        <td>${money(deal.usual)}</td>
        <td>−${pct}%</td>
        <td>${tag}</td>
        <td><a href="${deal.link}" target="_blank" rel="noopener">View ↗</a></td>
      </tr>`;
    }).join("");
    return `<div class="compare-block">
      <h3>${name}</h3>
      <table class="compare-table">
        <thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Cut</th><th></th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
  }).join("");
}
