// DealSleuth front end: owns the page state and wires the controls.
// Filtering and sorting live in filters.js; HTML lives in render.js.
// All state lives in this module; the controls update it and re-render.

import { DEALS, CATEGORIES, STORES, CHECKED_DATE, VERDICT_LABELS, VERDICT_ORDER } from "./deals.js";
import { filterDeals, sortDeals, countBy } from "./filters.js";
import { dealCard, heroCards, heroStats, compareTables } from "./render.js";
import { categoryIcon, BRAND_MARK } from "./icons.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("category-chips");
const verdictRow = document.getElementById("verdict-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort-order");
const heroRow = document.getElementById("hero-deals");
const statsRow = document.getElementById("hero-stats");
const compareSection = document.getElementById("compare-tables");
const brandMark = document.getElementById("brand-mark");

const state = {
  query: "",
  category: "All",
  store: "All",
  verdict: "All",
  minDiscount: 0,
  sort: "discount"
};

function renderStats() {
  statsRow.innerHTML = heroStats().map((s) =>
    `<div class="stat"><span class="stat-value">${s.value}</span><span class="stat-label">${s.label}</span></div>`
  ).join("");
}

function renderHero() {
  heroRow.innerHTML = heroCards();
}

function renderCompare() {
  compareSection.innerHTML = compareTables();
}

function renderGrid() {
  const filtered = sortDeals(filterDeals(DEALS, state), state.sort);
  if (filtered.length === 0) {
    grid.innerHTML = `<p class="empty">No deals match. Clear the search or lower the discount filter.</p>`;
  } else {
    grid.innerHTML = filtered.map(dealCard).join("");
  }
  const parts = [`${filtered.length} of ${DEALS.length} deals`];
  if (state.category !== "All") parts.push(state.category);
  if (state.store !== "All") parts.push(state.store);
  if (state.verdict !== "All") parts.push(VERDICT_LABELS[state.verdict]);
  if (state.minDiscount > 0) parts.push(`${state.minDiscount}% off or more`);
  if (state.query.trim()) parts.push(`matching “${state.query.trim()}”`);
  countLine.textContent = parts.join(" · ");
}

function renderCategoryChips() {
  const counts = countBy(DEALS, "category");
  const all = ["All", ...CATEGORIES];
  categoryRow.innerHTML = all.map((cat) => {
    const n = cat === "All" ? DEALS.length : (counts.get(cat) || 0);
    return `<button type="button" class="chip${cat === state.category ? " active" : ""}" data-category="${cat}"><span class="chip-icon">${cat === "All" ? "⌕" : categoryIcon(cat)}</span>${cat} <span class="chip-count">${n}</span></button>`;
  }).join("");
  categoryRow.querySelectorAll(".chip").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      renderCategoryChips();
      renderGrid();
      syncUrl();
    });
  });
}

function renderVerdictChips() {
  const counts = countBy(DEALS, "verdict");
  const all = ["All", ...VERDICT_ORDER];
  verdictRow.innerHTML = all.map((v) => {
    const label = v === "All" ? "All verdicts" : VERDICT_LABELS[v];
    const n = v === "All" ? DEALS.length : (counts.get(v) || 0);
    return `<button type="button" class="chip chip-verdict${v === state.verdict ? " active" : ""}" data-verdict="${v}">${label} <span class="chip-count">${n}</span></button>`;
  }).join("");
  verdictRow.querySelectorAll(".chip").forEach((button) => {
    button.addEventListener("click", () => {
      state.verdict = button.dataset.verdict;
      renderVerdictChips();
      renderGrid();
      syncUrl();
    });
  });
}

function fillStoreOptions() {
  storeSelect.innerHTML = `<option value="All">All stores</option>` +
    STORES.map((store) => `<option value="${store}">${store}</option>`).join("");
}

function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  if (q) { state.query = q; searchBox.value = q; }
  const category = params.get("category");
  if (category && (category === "All" || CATEGORIES.includes(category))) state.category = category;
  const store = params.get("store");
  if (store && (store === "All" || STORES.includes(store))) state.store = store;
  const verdict = params.get("verdict");
  if (verdict && (verdict === "All" || VERDICT_ORDER.includes(verdict))) state.verdict = verdict;
  const min = Number(params.get("min"));
  if ([0, 20, 30, 50].includes(min)) state.minDiscount = min;
  const sort = params.get("sort");
  if (["discount", "saved", "price-low", "price-high", "verdict", "name"].includes(sort)) state.sort = sort;
}

function syncUrl() {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set("q", state.query.trim());
  if (state.category !== "All") params.set("category", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.verdict !== "All") params.set("verdict", state.verdict);
  if (state.minDiscount > 0) params.set("min", String(state.minDiscount));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

searchBox.addEventListener("input", () => {
  state.query = searchBox.value;
  renderGrid();
  syncUrl();
});

storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  renderGrid();
  syncUrl();
});

discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  renderGrid();
  syncUrl();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderGrid();
  syncUrl();
});

// Footer note: when the prices were checked, so the page never pretends
// to be fresher than it is.
const checkedNote = document.getElementById("checked-note");
if (checkedNote) checkedNote.textContent = `Prices checked ${CHECKED_DATE}.`;
if (brandMark) brandMark.innerHTML = BRAND_MARK;

readUrlParams();
fillStoreOptions();
storeSelect.value = state.store;
discountSelect.value = String(state.minDiscount);
sortSelect.value = state.sort;
renderStats();
renderHero();
renderCompare();
renderCategoryChips();
renderVerdictChips();
renderGrid();
