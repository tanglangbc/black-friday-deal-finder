// main.js — one job: wire the page together. Hash routing (#/ list, #/deal/<id> detail),
// the filter controls, and the stats bar. All data comes from data.js; all maths from
// filters.js; all markup from render.js.

import { CHECKED_LABEL, deals } from "./data.js";
import {
  applyFilters,
  categoriesOf,
  emptyFilters,
  statsOf,
  storesOf,
} from "./filters.js";
import { compareTable, dealDetail, dealList } from "./render.js";

const root = document.getElementById("app");
const countLine = document.getElementById("count-line");

function readHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query ?? "");
  const f = emptyFilters();
  f.q = params.get("q") ?? "";
  f.category = params.get("cat") ?? "All";
  f.store = params.get("store") ?? "All";
  f.minDiscount = Number(params.get("min") ?? 0) || 0;
  f.verdict = params.get("verdict") ?? "All";
  f.sort = params.get("sort") ?? "discount";
  return { path, f };
}

function writeHash(f) {
  const params = new URLSearchParams();
  if (f.q) params.set("q", f.q);
  if (f.category !== "All") params.set("cat", f.category);
  if (f.store !== "All") params.set("store", f.store);
  if (f.minDiscount) params.set("min", String(f.minDiscount));
  if (f.verdict !== "All") params.set("verdict", f.verdict);
  if (f.sort !== "discount") params.set("sort", f.sort);
  const qs = params.toString();
  location.hash = "#/" + (qs ? "?" + qs : "");
}

function fillSelect(id, pairs, value) {
  const el = document.getElementById(id);
  el.innerHTML = pairs
    .map(([v, label]) => `<option value="${v}"${v === value ? " selected" : ""}>${label}</option>`)
    .join("");
}

function render() {
  const { path, f } = readHash();
  const detail = path.match(/^deal\/(.+)$/);
  if (detail) {
    const deal = deals.find((d) => d.id === detail[1]);
    document.body.classList.add("detail-view");
    root.innerHTML = deal ? dealDetail(deal) : `<p class="empty">No deal with that id. <a href="#/">Back to all deals</a>.</p>`;
    countLine.textContent = deal ? `${deal.title} — ${deal.store}` : "";
    return;
  }
  document.body.classList.remove("detail-view");
  // List view: controls reflect the state, then the filtered list.
  document.getElementById("q").value = f.q;
  fillSelect("cat", categoriesOf(deals).map((c) => [c, c]), f.category);
  fillSelect("store", storesOf(deals).map((s) => [s, s]), f.store);
  fillSelect(
    "min",
    [
      ["0", "any discount"],
      ["20", "20% off"],
      ["35", "35% off"],
      ["50", "50% off"],
    ],
    String(f.minDiscount),
  );
  fillSelect(
    "verdict",
    [
      ["All", "any verdict"],
      ["new-low", "NEW LOW"],
      ["strong", "STRONG DEAL"],
      ["routine", "ROUTINE SALE"],
    ],
    f.verdict,
  );
  fillSelect(
    "sort",
    [
      ["discount", "biggest discount"],
      ["savings", "biggest saving"],
      ["priceAsc", "lowest price"],
      ["priceDesc", "highest price"],
    ],
    f.sort,
  );
  const shown = applyFilters(deals, f);
  countLine.textContent = `Showing ${shown.length} of ${deals.length} deals · checked ${CHECKED_LABEL}`;
  root.innerHTML = dealList(shown) + compareTable();
}

function currentFilters() {
  return {
    q: document.getElementById("q").value,
    category: document.getElementById("cat").value,
    store: document.getElementById("store").value,
    minDiscount: Number(document.getElementById("min").value) || 0,
    verdict: document.getElementById("verdict").value,
    sort: document.getElementById("sort").value,
  };
}

for (const id of ["q", "cat", "store", "min", "verdict", "sort"]) {
  document.getElementById(id).addEventListener("input", () => writeHash(currentFilters()));
}
document.getElementById("clear").addEventListener("click", () => {
  location.hash = "#/";
});

const stats = statsOf(deals);
document.getElementById("stat-deals").textContent = String(stats.total);
document.getElementById("stat-avg").textContent = `${stats.avgDiscount}%`;
document.getElementById("stat-best").textContent = stats.best ? `$${Math.round(stats.best.was - stats.best.price).toLocaleString("en-US")} off` : "—";
document.getElementById("stat-lows").textContent = String(stats.newLows);

window.addEventListener("hashchange", render);
render();
