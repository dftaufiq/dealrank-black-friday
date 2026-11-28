// DealRank — rendering + search/filter/sort + detail pages (hash routes).
// All data comes from data.js; nothing is fetched from the network.

const state = { q: "", cat: "All", store: "All", minpct: 0, sort: "save" };
const $ = (id) => document.getElementById(id);
const bySave = [...DEALS].sort((a, b) => saveOf(b) - saveOf(a));
// Leaderboard shows one row per product: when the same product is on
// sale at two stores, only its best saving takes a leaderboard seat.
const seenGroups = new Set();
const leaderTop10 = bySave.filter((d) => {
  if (!d.group) return true;
  if (seenGroups.has(d.group)) return false;
  seenGroups.add(d.group);
  return true;
}).slice(0, 10);
const totalSaved = DEALS.reduce((s, d) => s + saveOf(d), 0);

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function verdictClass(v) { return "verdict verdict-" + v.replace(" ", ""); }
function storeClass(s) { return "storechip store-" + s.replace(" ", ""); }

function cardHtml(d, rank) {
  const rankTag = rank ? `<span class="rank">#${rank}</span> ` : "";
  return `<article class="card">
    <div class="top"><span class="${storeClass(d.store)}">${esc(d.store)}</span>
    <span class="${verdictClass(d.signal)}">${esc(d.signal)}</span></div>
    <h3>${rankTag}${esc(d.name)}</h3>
    <div class="cat">${esc(d.cat)} &middot; ${esc(d.source)}</div>
    <div class="prices"><span class="now">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="save">SAVE ${money(saveOf(d))} (${pctOf(d)}% off)</span></div>
    <p class="evidence">${esc(d.evidence)}</p>
    <div class="actions">
      <a class="btn" href="${storeUrl(d)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
      <a class="det" href="#/deal/${d.id}">Details &amp; compare</a>
    </div>
    <div class="meta">${esc(CHECKED_SHORT)} &middot; ${esc(d.source)}</div>
  </article>`;
}

function leaderRow(d, i) {
  return `<div class="lrow"><span class="rank">${i + 1}</span>
    <div class="nm">${esc(d.name)}<small>${esc(d.store)} &middot; ${esc(d.signal)}</small></div>
    <div class="sv"><b>SAVE ${money(saveOf(d))}</b>
    <span><s>${money(d.was)}</s>${money(d.price)}</span></div></div>`;
}

function renderBoard() {
  const top = leaderTop10[0];
  const next = leaderTop10.slice(1, 5);
  const rest = leaderTop10.slice(5, 10);
  $("board").innerHTML = `
  <div class="board-top">
    <div class="hero">
      <div class="kicker">#1 BIGGEST SAVE &middot; REAL DEAL</div>
      <h1>${esc(top.name)}</h1>
      <span class="${storeClass(top.store)}">${esc(top.store)}</span>
      <div class="prices"><span class="now">${money(top.price)}</span>
        <span class="was">${money(top.was)}</span>
        <span class="save">SAVE ${money(saveOf(top))}</span>
        <span class="pct">${pctOf(top)}% OFF</span></div>
      <p class="evidence">${esc(top.evidence)}</p>
      <div class="actions">
        <a class="btn" href="${storeUrl(top)}" target="_blank" rel="noopener">View at ${esc(top.store)} &rarr;</a>
        <a class="btn ghost" href="#/deal/${top.id}">Details &amp; compare</a>
      </div>
      <div class="meta">${esc(CHECKED_LABEL)} &middot; Source: ${esc(top.source)}</div>
    </div>
    <div class="top5"><h2>#2–#5 BY DOLLARS SAVED</h2>${next.map((d, i) => leaderRow(d, i + 1)).join("")}</div>
  </div>
  <div class="rest10"><h2>THE REST OF THE TOP 10 &middot; #6–#10 BY DOLLARS SAVED</h2>
    ${rest.map((d, i) => `<div class="lrow"><span class="rank">${i + 6}</span>
      <div class="nm">${esc(d.name)}<small>${esc(d.store)} &middot; ${esc(d.signal)} &middot; ${esc(d.evidence)}</small></div>
      <div class="sv"><b>SAVE ${money(saveOf(d))}</b><span><s>${money(d.was)}</s>${money(d.price)}</span></div>
      <span class="badge-pct">${pctOf(d)}% OFF</span></div>`).join("")}
  </div>`;
}

function filteredDeals() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.cat !== "All" && d.cat !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (pctOf(d) < state.minpct) return false;
    if (q && !(d.name + " " + d.store + " " + d.cat).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === "save") list.sort((a, b) => saveOf(b) - saveOf(a));
  else if (state.sort === "pct") list.sort((a, b) => pctOf(b) - pctOf(a));
  else if (state.sort === "price") list.sort((a, b) => a.price - b.price);
  else list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderGrid() {
  const list = filteredDeals();
  // When a filter/search is on, the leaderboard steps aside so the
  // filtered results own the viewport — the board always shows the
  // unfiltered top 10, so showing both would contradict the filter.
  const filtering = state.cat !== "All" || state.store !== "All" || state.minpct > 0 || state.q.trim() !== "";
  if (!location.hash.startsWith("#/deal/")) $("board").hidden = filtering;
  $("grid").hidden = false;
  const sortLabel = { save: "biggest $ saved", pct: "biggest % off", price: "lowest price", name: "name A–Z" }[state.sort];
  $("count").innerHTML = `Showing <b>${list.length} of ${DEALS.length} deals</b> — sorted by ${sortLabel}` +
    (state.cat !== "All" || state.store !== "All" || state.minpct > 0 || state.q ? " — filters on" : "");
  $("grid").innerHTML = list.length
    ? `<h2 class="gridhead">ALL ${list.length} DEALS</h2><div class="grid">` +
      list.map((d) => cardHtml(d, state.sort === "save" ? bySave.indexOf(d) + 1 : 0)).join("") + `</div>`
    : `<p class="empty">No deals match those filters. Clear the search or pick another category.</p>`;
}

function renderPills() {
  $("catpills").innerHTML = CATEGORIES.map((c) =>
    `<button class="pill${state.cat === c ? " on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  $("storepills").innerHTML = ["All", ...STORES].map((s) =>
    `<button class="pill${state.store === s ? " on" : ""}" data-store="${esc(s)}">${s === "All" ? "All stores" : esc(s)}</button>`).join("");
  document.querySelectorAll("#catpills .pill").forEach((b) =>
    b.addEventListener("click", () => { state.cat = b.dataset.cat; renderPills(); renderGrid(); }));
  document.querySelectorAll("#storepills .pill").forEach((b) =>
    b.addEventListener("click", () => { state.store = b.dataset.store; renderPills(); renderGrid(); }));
}

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  const board = $("board"), grid = $("grid"), detail = $("detail");
  if (!d) { board.hidden = false; grid.hidden = false; detail.hidden = true; return; }
  board.hidden = true; grid.hidden = true; detail.hidden = false;
  const sibs = d.group ? DEALS.filter((x) => x.group === d.group).sort((a, b) => a.price - b.price) : [];
  const compare = sibs.length > 1 ? `
    <h2>Same product at other stores</h2>
    <table class="compare"><tr><th>STORE</th><th>PRICE</th><th>WAS</th><th>YOU SAVE</th><th>VERDICT</th></tr>
    ${sibs.map((s, i) => `<tr${i === 0 ? ' class="best"' : ""}><td>${esc(s.store)}</td>
      <td>${money(s.price)}</td><td><s>${money(s.was)}</s></td>
      <td>${money(saveOf(s))} (${pctOf(s)}%)</td><td>${esc(s.signal)}</td></tr>`).join("")}
    </table>
    <p>Best price wins the star. Every row above was checked in the same session, ${esc(CHECKED_SHORT)}.</p>` : "";
  detail.innerHTML = `<div class="detail">
    <a class="back" href="#">&larr; Back to the leaderboard</a>
    <h1>${esc(d.name)}</h1>
    <span class="${storeClass(d.store)}">${esc(d.store)}</span>
    <span class="${verdictClass(d.signal)}">${esc(d.signal)}</span>
    <div class="prices"><span class="now">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="save">SAVE ${money(saveOf(d))}</span>
      <span class="badge-pct">${pctOf(d)}% OFF</span></div>
    <p><strong>Why it is a ${esc(d.signal.toLowerCase())}:</strong> ${esc(d.evidence)}</p>
    <div class="checkbox"><h2>HOW THIS PRICE WAS CHECKED</h2>
      <p>This price was checked on <strong>${esc(CHECKED_SHORT)}</strong> from <strong>${esc(d.source)}</strong>, a deals source that names the store and shows both the sale price and the usual price. The store link below goes to the store's own search for this product — the final word on price and stock.</p>
      <p>Category: ${esc(d.cat)} &middot; Usual price ${money(d.was)} &middot; Sale price ${money(d.price)} &middot; Discount ${pctOf(d)}%</p>
    </div>
    ${compare}
    <div class="actions"><a class="btn" href="${storeUrl(d)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a></div>
  </div>`;
  window.scrollTo(0, 0);
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else { $("detail").hidden = true; renderGrid(); }
}

$("q").addEventListener("input", (e) => { state.q = e.target.value; renderGrid(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
$("minpct").addEventListener("change", (e) => { state.minpct = +e.target.value; renderGrid(); });
window.addEventListener("hashchange", route);

$("stats").innerHTML = `<b>${DEALS.length}</b> verified deals &middot; <b>4</b> stores &middot; <b>${money(totalSaved)}</b> total saved`;
renderBoard();
renderPills();
renderGrid();
route();
