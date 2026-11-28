// filters.js — one job: turn a deal list and a filter state into the list the page shows.
// Pure functions, no DOM: the same code the page and any test can call.

export function discountOf(deal) {
  return (deal.was - deal.price) / deal.was;
}

export function savingsOf(deal) {
  return deal.was - deal.price;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function pct(deal) {
  return Math.round(discountOf(deal) * 100);
}

// The filter state the page keeps in the URL hash, so a link shows the same view.
export function emptyFilters() {
  return { q: "", category: "All", store: "All", minDiscount: 0, verdict: "All", sort: "discount" };
}

export function applyFilters(all, f) {
  const q = f.q.trim().toLowerCase();
  let list = all.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (f.category !== "All" && d.category !== f.category) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (f.verdict !== "All" && d.verdict !== f.verdict) return false;
    if (pct(d) < f.minDiscount) return false;
    return true;
  });
  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a) || savingsOf(b) - savingsOf(a),
    savings: (a, b) => savingsOf(b) - savingsOf(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
  };
  return list.sort(by[f.sort] ?? by.discount);
}

export function categoriesOf(all) {
  return ["All", ...new Set(all.map((d) => d.category))].sort();
}

export function storesOf(all) {
  return ["All", ...new Set(all.map((d) => d.store))].sort();
}

export function statsOf(all) {
  const total = all.length;
  const avg = total ? Math.round((all.reduce((s, d) => s + discountOf(d), 0) / total) * 100) : 0;
  const best = total ? all.reduce((a, b) => (savingsOf(b) > savingsOf(a) ? b : a)) : null;
  const newLows = all.filter((d) => d.verdict === "new-low").length;
  return { total, avgDiscount: avg, best, newLows };
}
