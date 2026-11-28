// DealSleuth filtering and sorting: pure functions over the deal list.
// The page's state (in app.js) is a plain object; these functions take the
// state and a list and return a new list, so they are easy to test alone.

import { discountPercent, dollarsSaved, VERDICT_ORDER } from "./deals.js";

export function filterDeals(list, state) {
  const q = state.query.trim().toLowerCase();
  return list.filter((deal) => {
    if (q) {
      const hay = (deal.name + " " + deal.category + " " + deal.store + " " + deal.verdict).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (state.verdict !== "All" && deal.verdict !== state.verdict) return false;
    if (discountPercent(deal) < state.minDiscount) return false;
    return true;
  });
}

export function sortDeals(list, sort) {
  const sorted = [...list];
  if (sort === "discount") {
    sorted.sort((a, b) => discountPercent(b) - discountPercent(a) || dollarsSaved(b) - dollarsSaved(a));
  } else if (sort === "saved") {
    sorted.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  } else if (sort === "price-low") {
    sorted.sort((a, b) => a.sale - b.sale);
  } else if (sort === "price-high") {
    sorted.sort((a, b) => b.sale - a.sale);
  } else if (sort === "verdict") {
    sorted.sort((a, b) => VERDICT_ORDER.indexOf(a.verdict) - VERDICT_ORDER.indexOf(b.verdict) || discountPercent(b) - discountPercent(a));
  } else if (sort === "name") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  return sorted;
}

// Counts for the filter chips: how many deals each category and each
// verdict holds, so the page can show "TVs (8)" and "NEW LOW (20)".
export function countBy(list, key) {
  const counts = new Map();
  for (const deal of list) {
    const k = deal[key];
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  return counts;
}
