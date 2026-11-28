// render.js — one job: turn deals into HTML. No state, no events; main.js wires it up.
// Every deal shown carries its product, store, sale price, usual price, discount, store
// link, check time and source, plus the site's verdict on whether it is really a deal.

import { CHECKED_LABEL, VERDICTS, comparisons } from "./data.js";
import { money, pct, savingsOf } from "./filters.js";

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}" title="${esc(v.blurb)}">${v.label}</span>`;
}

export function dealCard(deal) {
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">${verdictBadge(deal)}<span class="card-cat">${esc(deal.category)}</span></div>
    <h3 class="card-title"><a href="#/deal/${esc(deal.id)}">${esc(deal.title)}</a></h3>
    <p class="card-store">${esc(deal.store)}</p>
    <p class="card-price"><span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">−${pct(deal)}%</span></p>
    <p class="card-save">You save ${money(savingsOf(deal))}</p>
    <p class="card-note">${esc(deal.note)}</p>
    <p class="card-meta">Checked ${CHECKED_LABEL} · Source: ${esc(deal.source)}</p>
    <p class="card-links"><a class="btn-store" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      <a class="btn-detail" href="#/deal/${esc(deal.id)}">Details</a></p>
  </article>`;
}

export function dealList(list) {
  if (!list.length) {
    return `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
  }
  return `<div class="grid">${list.map(dealCard).join("")}</div>`;
}

export function compareTable() {
  const rows = comparisons
    .map(
      (c) => `<section class="compare">
      <h3>${esc(c.product)} — compared across stores</h3>
      <table><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>
      ${c.rows
        .map(
          (r) =>
            `<tr${r.store === c.best || r.store.startsWith(c.best) ? ' class="best-row"' : ""}><td>${esc(r.store)}</td><td>${money(r.price)}</td><td>${r.store === c.best || r.store.startsWith(c.best) ? "★ Best price" : ""}</td></tr>`,
        )
        .join("")}
      </tbody></table>
      <p class="compare-note">${esc(c.note)}</p>
    </section>`,
    )
    .join("");
  return `<div class="compare-block"><h2>Same product, compared across stores</h2>${rows}</div>`;
}

export function dealDetail(deal) {
  const v = VERDICTS[deal.verdict];
  return `<article class="detail">
    <p class="back"><a href="#/">← All deals</a></p>
    <div class="card-top">${verdictBadge(deal)}<span class="card-cat">${esc(deal.category)}</span></div>
    <h2>${esc(deal.title)}</h2>
    <p class="detail-store">Sold by ${esc(deal.store)}</p>
    <div class="price-box">
      <p><span class="now big">${money(deal.price)}</span> <span class="was">${money(deal.was)}</span> <span class="off big">−${pct(deal)}%</span></p>
      <p class="save-line">You save <strong>${money(savingsOf(deal))}</strong> — ${pct(deal)}% off the usual price of ${money(deal.was)}.</p>
    </div>
    <h3>Is it really a deal?</h3>
    <p><strong>${v.label} — ${esc(v.blurb)}.</strong> ${esc(deal.note)}</p>
    <h3>Price check</h3>
    <p>Checked ${CHECKED_LABEL}. Read from: ${esc(deal.source)}. Prices move all day on Black Friday — confirm the price at checkout before you buy.</p>
    <p><a class="btn-store" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a></p>
  </article>`;
}
