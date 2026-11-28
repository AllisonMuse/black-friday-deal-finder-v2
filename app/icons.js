// DealSleuth category icons: small original line drawings, one per category.
// Each is an inline SVG string drawn for this site (no copied artwork).
// They render inside deal cards and category chips.

const ICONS = {
  "TVs": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
  "Laptops": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>`,
  "Audio": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="13" width="4" height="7" rx="1.5"/><rect x="18" y="13" width="4" height="7" rx="1.5"/></svg>`,
  "Apple & Wearables": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="12" rx="2.5"/><path d="M9 7a3 3 0 0 1 6 0M11 11h2"/></svg>`,
  "Smart Home": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>`,
  "Cameras": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="20" height="13" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l1.5-2.5h5L16 7"/></svg>`,
  "Gaming": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="8" width="20" height="9" rx="4.5"/><path d="M7 11v3M5.5 12.5h3M16 11.5h.01M18 13.5h.01"/></svg>`,
  "Phones": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.5h2"/></svg>`,
  "Kitchen": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16v3a8 8 0 0 1-16 0z"/><path d="M8 10V6M12 10V5M16 10V6"/></svg>`,
  "Home & Cleaning": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/></svg>`,
  "Appliances": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M5 9h14M9 6h.01"/></svg>`,
  "Toys & Gifts": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="12" rx="1.5"/><path d="M12 8v12M3 12h18"/><path d="M12 8s-4 0-4-2.5S12 3 12 8zm0 0s4 0 4-2.5S12 3 12 8z"/></svg>`,
  "PC & Monitors": `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/></svg>`,
  "Fitness": `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7v10M17 7v10M4 9v6M20 9v6M7 12h10"/></svg>`
};

export function categoryIcon(category) {
  return ICONS[category] || `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>`;
}

// The brand mark: a magnifying glass over a price tag, drawn for this site.
export const BRAND_MARK = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/><path d="M8 10.5h5M10.5 8v5"/></svg>`;
