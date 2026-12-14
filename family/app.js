// HUDDLE Family — all screens. Data lives in store.js (demo or Supabase).
import * as store from "./store.js";

/* ---------- brand geometry: exact paths from brand/logo/huddle-symbol.svg ---------- */
const PADS = {
  dog: '<circle cx="116" cy="146" r="24"/><ellipse cx="94" cy="152" rx="9" ry="18" transform="rotate(18 94 152)"/><ellipse cx="138" cy="152" rx="9" ry="18" transform="rotate(-18 138 152)"/>',
  you: '<circle cx="166" cy="96" r="28"/>',
  kid: '<circle cx="232" cy="104" r="20"/>',
  cat: '<circle cx="284" cy="148" r="23"/><path d="M264 140 L266 112 L284 128 Z"/><path d="M284 128 L302 112 L304 140 Z"/>',
};
const PALM = '<path d="M200 150 C242 150 272 190 272 218 C272 244 246 250 200 250 C154 250 128 244 128 218 C128 190 158 150 200 150 Z"/>';
const GIRAFFE = '<path d="M150 250 L150 150 C150 120 170 96 196 96 L238 96 C262 96 280 114 280 138 L280 152 C280 166 268 176 254 176 L214 176 L214 250 Z"/><rect x="200" y="58" width="10" height="44" rx="5"/><rect x="226" y="58" width="10" height="44" rx="5"/><circle cx="205" cy="58" r="10"/><circle cx="231" cy="58" r="10"/>';
const glyph = (kind) => kind === "giraffe"
  ? `<svg viewBox="71 34 250 250" aria-hidden="true"><g fill="var(--accent)">${GIRAFFE}</g><g fill="rgb(227 199 154)"><circle cx="176" cy="200" r="9"/><circle cx="190" cy="230" r="7"/><circle cx="246" cy="130" r="7"/></g></svg>`
  : PADS[kind] ? `<svg viewBox="71 34 250 250" aria-hidden="true"><g fill="rgb(168 188 156 / .55)">${PALM}${Object.keys(PADS).filter((k) => k !== kind).map((k) => PADS[k]).join("")}</g><g fill="var(--accent)">${PADS[kind]}</g></svg>`
  : `<svg viewBox="71 34 250 250" aria-hidden="true"><use href="#paw" fill="var(--accent)"/></svg>`;
const KIND = { dog: "Dog", cat: "Cat", kid: "Kid / baby", you: "Adult", giraffe: "Giraffe", other: "Other" };
const CREW_KINDS = ["you", "kid", "dog", "cat"]; // the kinds HUDDLE snacks and the website know about
const kindLabel = (m) => (m.kind === "other" && m.species ? m.species : KIND[m.kind] || "Other");

/* ---------- catalog ---------- */
// Fallback copy of web/lib/products.ts (Dec 10, first photo only). At boot it is replaced by the website's /products.json,
// so products are edited in web/lib/products.ts only. This copy is only used offline.
let PRODUCTS = [
  {"slug": "variety-pack", "name": "Variety Pack", "number": "05", "tagline": "All four flavors. Let the family vote.", "crew": ["you", "kid", "dog", "cat"], "color": "green", "variants": [{"id": "four", "label": "4 snack bags", "price": 30}], "sub": false, "featured": 0, "photos": [{"src": "/products/variety-pack/front.webp", "alt": "All four HUDDLE flavors, torn open"}]},
  {"slug": "roasted-chicken", "name": "Roasted Chicken", "number": "01", "tagline": "Chicken and pumpkin, the everyday pick for everyone.", "crew": ["you", "kid", "dog", "cat"], "color": "biscuit", "variants": [{"id": "snack", "label": "Snack bag", "price": 8}, {"id": "family", "label": "Family bag", "price": 14}], "sub": true, "featured": 1, "photos": [{"src": "/products/roasted-chicken/front.webp", "alt": "Roasted Chicken bag, front"}]},
  {"slug": "savory-beef", "name": "Savory Beef", "number": "02", "tagline": "Dog edition. Grass-fed beef with carrot.", "crew": ["you", "kid", "dog", "cat"], "color": "toast", "variants": [{"id": "snack", "label": "Snack bag", "price": 9}, {"id": "family", "label": "Family bag", "price": 16}], "sub": true, "featured": 2, "photos": [{"src": "/products/savory-beef/front.webp", "alt": "Savory Beef bag, front"}]},
  {"slug": "catnip-crunch", "name": "Catnip Crunch", "number": "03", "tagline": "Cat edition. Chicken with a pinch of organic catnip.", "crew": ["you", "dog", "cat"], "color": "green", "variants": [{"id": "snack", "label": "Snack bag", "price": 9}, {"id": "family", "label": "Family bag", "price": 16}], "sub": true, "featured": 3, "photos": [{"src": "/products/catnip-crunch/front.webp", "alt": "Catnip Crunch bag, front"}]},
  {"slug": "wild-salmon", "name": "Wild Salmon", "number": "04", "tagline": "Wild-caught salmon that cats and kids both go for.", "crew": ["you", "kid", "dog", "cat"], "color": "sage", "variants": [{"id": "snack", "label": "Snack bag", "price": 8}, {"id": "family", "label": "Family bag", "price": 14}], "sub": true, "featured": 4, "photos": [{"src": "/products/wild-salmon/front.webp", "alt": "Wild Salmon bag, front"}]},
  {"slug": "family-box", "name": "Family Box", "number": "06", "tagline": "Monthly box, mixed to your household.", "crew": ["you", "kid", "dog", "cat"], "color": "pine", "variants": [{"id": "monthly", "label": "4 family bags / month", "price": 48}], "sub": false, "featured": 5, "photos": [{"src": "/products/family-box/front.webp", "alt": "Four HUDDLE family bags, torn open"}]}
];
const CREWL = { you: "You", kid: "Kids", dog: "Dogs", cat: "Cats" };
const SUB_OFF = 0.1, FREE_SHIP = 35, SHIP = 5;
const SITE = "https://huddlesnacks.vercel.app";
const COLORS = ["sage", "biscuit", "toast", "green", "pine"];
async function loadCatalog() {
  try {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
    const r = await fetch(SITE + "/products.json", { signal: ctl.signal });
    clearTimeout(t);
    if (!r.ok) return;
    const list = (await r.json()).products
      .filter((p) => p && p.slug && Array.isArray(p.variants) && p.variants.length && Array.isArray(p.crew))
      .sort((a, b) => a.featured - b.featured)
      .map((p) => ({ ...p, color: COLORS.includes(p.color) ? p.color : "sage", sub: !!p.subscribable }));
    if (list.length) PRODUCTS = list;
  } catch (e) {}
}
const BAGC = { sage: ["var(--sage)", "var(--pine)", "var(--green)"], biscuit: ["var(--biscuit)", "var(--pine)", "var(--toast)"], toast: ["var(--toast)", "var(--oat)", "var(--pine)"], green: ["var(--green)", "var(--oat)", "var(--biscuit)"], pine: ["var(--pine)", "var(--oat)", "var(--sage)"] };
const TILE = { sage: "rgb(168 188 156/.35)", biscuit: "rgb(227 199 154/.45)", toast: "rgb(154 110 66/.2)", green: "rgb(47 93 58/.15)", pine: "rgb(30 59 39/.12)" };
const bag = (p) => { const [b, i, n] = BAGC[p.color] || BAGC.sage; return `<svg viewBox="0 0 200 260" role="img" aria-label="${esc(p.name)} bag"><path d="M36 22h128l-4 18H40z" fill="${n}"/><path d="M40 22 46 12l6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10" fill="none" stroke="${n}" stroke-width="3" stroke-linejoin="round"/><path d="M40 40h120c10 70 14 140 12 196a12 12 0 0 1-12 12H40a12 12 0 0 1-12-12c-2-56 2-126 12-196Z" fill="${b}"/><svg x="62" y="52" width="76" height="76" viewBox="71 34 250 250"><use href="#paw" fill="${i}"/></svg><text x="100" y="178" text-anchor="middle" fill="${i}" style="font:700 46px 'Barlow Condensed','Arial Narrow',sans-serif">${esc(p.number)}</text><text x="100" y="210" text-anchor="middle" fill="${i}" style="font:700 17px 'Barlow Condensed','Arial Narrow',sans-serif;letter-spacing:.12em;text-transform:uppercase">${esc(p.name)}</text><rect x="54" y="222" width="92" height="3" rx="1.5" fill="${n}"/></svg>`; };
// Product picture: the website's first photo (from /products.json), drawn bag underneath as the fallback.
const photoUrl = (p, i = 0) => {
  const src = p.photos && p.photos[i] && p.photos[i].src;
  if (typeof src !== "string") return "";
  if (/^\/[\w\-./]+\.(webp|png|jpe?g|avif)$/i.test(src)) return SITE + src;
  if (/^https:\/\/[^\s"'<>]+$/.test(src)) return src;
  return "";
};
const pic = (p) => { const u = photoUrl(p); return bag(p) + (u ? `<img class="ph" src="${esc(u)}" alt="${esc(p.photos[0].alt || p.name)}" loading="lazy" decoding="async" onerror="this.remove()">` : ""); };

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: n % 1 ? 2 : 0 });
const today = store.today, ago = store.ago;
const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const fmtD = (s, y) => parse(s).toLocaleDateString("en-US", { month: "short", day: "numeric", ...(y ? { year: "numeric" } : {}) });
const age = (b) => { if (!b) return ""; const n = new Date(), d = parse(b); let m = (n.getFullYear() - d.getFullYear()) * 12 + n.getMonth() - d.getMonth(); if (n.getDate() < d.getDate()) m--; return m < 0 ? "" : m < 24 ? `${m} mo` : `${Math.floor(m / 12)} yr`; };
const toast = (t) => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2800); };
const S = () => store.S;

/* photo sources: data: URLs (demo) or signed https URLs from Supabase Storage */
const okSrc = (s) => typeof s === "string" && (/^samples\/[\w-]+\.jpg$/.test(s) || /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s) || /^https:\/\/[^\s"'<>]+$/.test(s));
const face = (m) => (okSrc(m.photo) ? `<img src="${esc(m.photo)}" alt="">` : glyph(m.kind));
/* shrink photos before saving so a phone can hold a real album */
const shrink = (file, max) => new Promise((ok, no) => {
  const u = URL.createObjectURL(file), im = new Image();
  im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob((b) => (b ? ok(b) : no()), "image/jpeg", 0.75); };
  im.onerror = () => { URL.revokeObjectURL(u); no(); };
  im.src = u;
});

/* ---------- local-only state: selection and cart stay on this device ---------- */
const LOCAL = "huddle-family-local";
let L = { sel: null, cart: [] };
try { L = { ...L, ...JSON.parse(localStorage.getItem(LOCAL)) }; } catch (e) {}
const saveLocal = () => { try { localStorage.setItem(LOCAL, JSON.stringify(L)); } catch (e) {} };

/* run a store call with feedback; returns true on success */
async function act(fn, errEl) {
  document.body.classList.add("busy");
  try { await fn(); return true; }
  catch (e) { const msg = e && e.message ? e.message : "Something went wrong. Try again."; if (errEl) errEl.textContent = msg; else toast(msg); return false; }
  finally { document.body.classList.remove("busy"); }
}

/* ---------- units ---------- */
const W = (kg) => (S().unit === "us" ? kg * 2.20462 : kg), H = (cm) => (S().unit === "us" ? cm / 2.54 : cm);
const toKg = (v) => (S().unit === "us" ? v / 2.20462 : v), toCm = (v) => (S().unit === "us" ? v * 2.54 : v);
const WU = () => (S().unit === "us" ? "lb" : "kg"), HU = () => (S().unit === "us" ? "in" : "cm");
const r1 = (v) => Math.round(v * 10) / 10;

/* ---------- family ---------- */
let metric = "kg", range = 180;
const sel = () => S().members.find((m) => m.id === L.sel) || S().members[0];
const logsOf = (id) => S().logs.filter((l) => l.mid === id).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
const latest = (id, f) => { const l = logsOf(id).filter((x) => x[f] != null); return [l[l.length - 1], l[l.length - 2]]; };

/* ---------- unusual reading check (simple statistics, not a diagnosis) ----------
   3+ earlier readings: flag when the new one is 3+ standard deviations from the mean of the last 5
   AND at least 5% away from it. Fewer readings: flag a 10%+ jump from the last one. */
function unusual(mid, field, value, date, skipId) {
  const prev = logsOf(mid).filter((l) => l[field] != null && l.id !== skipId && l.date <= date).slice(-5);
  if (!prev.length || value == null) return null;
  return unusualFrom(prev.map((l) => l[field]), value, field);
}
// flags for a saved check-in, judged only against readings logged before it
const flagsOf = (l) => {
  const earlier = logsOf(l.mid).filter((x) => x.date < l.date || (x.date === l.date && x.id !== l.id && logsOf(l.mid).indexOf(x) < logsOf(l.mid).indexOf(l)));
  const chk = (f) => { if (l[f] == null) return null; const xs = earlier.filter((x) => x[f] != null).slice(-5); if (!xs.length) return null; return unusualFrom(xs.map((x) => x[f]), l[f], f); };
  return [chk("kg"), chk("cm")].filter(Boolean);
};
function unusualFrom(xs, value, field) {
  const n = xs.length, mean = xs.reduce((a, b) => a + b, 0) / n, sd = Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(n - 1, 1));
  if (n >= 3) { const pct = (value - mean) / mean, z = sd > 0 ? (value - mean) / sd : Infinity; return Math.abs(z) >= 3 && Math.abs(pct) >= 0.05 ? { field, pct, base: "recent average", n } : null; }
  const pct = (value - xs[n - 1]) / xs[n - 1]; return Math.abs(pct) >= 0.1 ? { field, pct, base: "last reading", n } : null;
}
const flagText = (m, f) => `${f.field === "kg" ? "Weight" : "Height"} is ${Math.round(Math.abs(f.pct) * 100)}% ${f.pct > 0 ? "higher" : "lower"} than ${esc(m.name)}'s ${f.base}`;

function renderRoster() {
  const cur = sel();
  $("#roster").innerHTML = S().members.map((m) => `<button class="who press" data-sel="${m.id}" aria-pressed="${!!cur && m.id === cur.id}"><span class="av">${face(m)}</span><span>${esc(m.name)}</span></button>`).join("") +
    `<button class="who add press" data-act="member"><span class="av">+</span><span>Add</span></button>`;
  // keep the selected person fully in view without moving the page
  const r = $("#roster"), on = $(".who[aria-pressed=true]");
  if (on) { const a = on.getBoundingClientRect(), b = r.getBoundingClientRect(); if (a.left < b.left + 8 || a.right > b.right - 8) r.scrollLeft += a.left - b.left - 8; }
}
function statBlock(label, f, conv, unit, id) {
  const [a, b] = latest(id, f);
  if (!a) return `<div class="stat"><dt>${label}</dt><dd><span class="big">--</span><span class="delta">No entry yet</span></dd></div>`;
  const v = r1(conv(a[f]));
  let d = "First entry";
  if (b) { const x = r1(conv(a[f]) - conv(b[f])); d = x === 0 ? `No change since ${fmtD(b.date)}` : `${x > 0 ? "▲ +" : "▼ "}${Math.abs(x)} ${unit} since ${fmtD(b.date)}`; }
  return `<div class="stat"><dt>${label}</dt><dd><span class="big num">${v}<small>${unit}</small></span><span class="delta">${d}</span></dd></div>`;
}
function renderMember() {
  const m = sel();
  if (!m) {
    $("#memberArea").innerHTML = `<div class="empty"><p class="d">Empty bench.</p><p>Add the first member of the family, or load the sample family.</p><div class="actions" style="justify-content:center"><button class="pill p1" data-act="member">Add member</button><button class="pill p2" data-act="sample">Load sample</button></div></div>`;
    return;
  }
  L.sel = m.id;
  const P = S().photos.filter((p) => p.mid === m.id && okSrc(p.src)).sort((a, b) => (a.date < b.date ? 1 : -1));
  const Ls = logsOf(m.id), E = S().events.filter((e) => e.mid === m.id).sort((a, b) => (a.date < b.date ? 1 : -1));
  const last = Ls[Ls.length - 1];
  const hl = m.kind === "dog" || m.kind === "cat" ? "Height (shoulder)" : "Height";
  $("#memberArea").innerHTML = `
  <div class="ph-head"><h2 class="d">Photos</h2><span class="note" style="margin:0">${P.length ? `${P.length} saved` : ""}</span></div>
  <div class="album"><label><b>+</b>${P.length ? "Add" : `Add photos of ${esc(m.name)}`}<input type="file" accept="image/*" multiple data-album="${m.id}"></label>${P.map((p) => `<button data-photo="${p.id}" aria-label="Photo from ${fmtD(p.date, true)}"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join("")}</div>
  <div class="sheet-panel">
    <svg class="paw" viewBox="71 34 250 250" aria-hidden="true"><use href="#paw" fill="var(--oat)"/></svg>
    <div class="rp-head"><div class="rp-id"><div class="face">${face(m)}</div><div><h2 class="d rp-name">${esc(m.name)}</h2><p class="rp-meta">${[kindLabel(m), age(m.birth), esc(m.note)].filter(Boolean).join(" · ")}</p></div></div><button class="edit press" data-act="member" data-id="${m.id}">Edit</button></div>
    <dl class="stats">${statBlock("Weight", "kg", W, WU(), m.id)}${statBlock(hl, "cm", H, HU(), m.id)}</dl>
    <div class="rp-foot"><span>${last ? `Last check-in ${fmtD(last.date, true)}` : "No check-ins yet"}</span><button class="pill pb press" data-act="log" style="min-height:44px">Log check-in</button></div>
  </div>
  <div class="sec"><h2 class="d">Trend</h2></div>
  <div class="card">
    <div class="chart-top"><div class="seg" role="group" aria-label="Metric"><button data-metric="kg" aria-pressed="${metric === "kg"}">Weight</button><button data-metric="cm" aria-pressed="${metric === "cm"}">Height</button></div>
    <div class="seg" role="group" aria-label="Range">${[[90, "3M"], [180, "6M"], [365, "1Y"], [0, "All"]].map(([d, t]) => `<button data-range="${d}" aria-pressed="${range === d}">${t}</button>`).join("")}</div></div>
    <div class="fig"><svg id="chart" role="img" aria-label="${metric === "kg" ? "Weight" : "Height"} trend for ${esc(m.name)}"></svg></div>
  </div>
  <div class="sec"><h2 class="d">Check-ins</h2><button class="link" data-act="log">+ Add</button></div>
  ${Ls.length ? `<div class="card"><ul class="rows">${Ls.slice().reverse().map((l) => `<li><span class="when">${fmtD(l.date, true)}${flagsOf(l).length ? ` <span class="warn" title="${flagsOf(l).map((f) => flagText(m, f)).join(". ")}">⚠ Unusual</span>` : ""}${l.note ? `<span class="sub">${esc(l.note)}</span>` : ""}</span><span class="val num">${l.kg != null ? `${r1(W(l.kg))} ${WU()}` : "--"}<span class="sub">${l.cm != null ? `${r1(H(l.cm))} ${HU()}` : "--"}</span></span><button class="x" data-del-log="${l.id}" aria-label="Delete check-in from ${fmtD(l.date, true)}">×</button></li>`).join("")}</ul></div>`
    : `<div class="empty"><p class="d">No check-ins yet.</p><p>Step on the scale, then log it here.</p></div>`}
  <div class="sec"><h2 class="d">Health log</h2><button class="link" data-act="event">+ Add</button></div>
  <button class="pill p1 full press" data-act="report" style="margin-bottom:12px">Vet report (PDF)</button>
  ${E.length ? `<div class="card"><ul class="rows">${E.map((e) => `<li><span class="when"><span class="tag">${esc(e.type)}</span>${esc(e.text)}<span class="sub">${fmtD(e.date, true)}</span></span>${okSrc(e.photo) ? `<button class="evth" data-evphoto="${e.id}" aria-label="See photo"><img src="${esc(e.photo)}" alt="" loading="lazy"></button>` : "<span></span>"}<button class="x" data-del-ev="${e.id}" aria-label="Delete ${esc(e.type)} entry">×</button></li>`).join("")}</ul></div>`
    : `<div class="empty"><p class="d">Nothing logged.</p><p>Vet visits, vaccines and checkups go here.</p></div>`}`;
  drawChart();
}
const chartObs = new ResizeObserver(() => drawChart());
function drawChart() {
  const s = $("#chart"); if (!s) return;
  chartObs.disconnect(); chartObs.observe(s);
  const Wd = s.clientWidth, Hd = s.clientHeight; if (!Wd) return;
  const conv = metric === "kg" ? W : H, unit = metric === "kg" ? WU() : HU();
  let pts = logsOf(sel().id).filter((l) => l[metric] != null);
  if (range) { const c = ago(range); pts = pts.filter((l) => l.date >= c); }
  if (pts.length < 2) { s.innerHTML = `<text x="${Wd / 2}" y="${Hd / 2}" text-anchor="middle" fill="var(--soft)" font-size="14">${pts.length ? "One check-in so far. Log another to see a trend." : "No check-ins in this range."}</text>`; return; }
  const xs = pts.map((p) => parse(p.date).getTime()), ys = pts.map((p) => conv(p[metric]));
  let lo = Math.min(...ys), hi = Math.max(...ys);
  const padY = Math.max((hi - lo) * 0.25, hi * 0.02, 0.5); lo -= padY; hi += padY;
  const Lx = 38, R = Wd - 14, T = 16, B = Hd - 26, x0 = Math.min(...xs), x1 = Math.max(...xs);
  const X = (t) => Lx + ((t - x0) / (x1 - x0 || 1)) * (R - Lx), Y = (v) => B - ((v - lo) / (hi - lo)) * (B - T);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${X(xs[i]).toFixed(1)} ${Y(ys[i]).toFixed(1)}`).join(" ");
  const ticks = [lo + padY, (lo + hi) / 2, hi - padY], narrow = Wd < 320;
  s.innerHTML = `${ticks.map((v) => `<line x1="${Lx}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>${narrow ? "" : `<text x="${Lx - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${r1(v)}</text>`}`).join("")}
  <path d="${line} L${X(x1)} ${B} L${X(x0)} ${B}Z" fill="rgb(168 188 156/.35)"/>
  <path d="${line}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  ${pts.map((p, i) => `<circle cx="${X(xs[i])}" cy="${Y(ys[i])}" r="${i === pts.length - 1 ? 6 : 4}" fill="${i === pts.length - 1 ? "var(--accent)" : "var(--bg)"}" stroke="var(--accent)" stroke-width="2.5"><title>${fmtD(p.date, true)}: ${r1(ys[i])} ${unit}</title></circle>`).join("")}
  <text x="${Lx}" y="${Hd - 6}" font-size="12" fill="var(--soft)">${fmtD(pts[0].date)}</text>
  <text x="${R}" y="${Hd - 6}" font-size="12" fill="var(--soft)" text-anchor="end">${fmtD(pts[pts.length - 1].date)}</text>
  <text x="${X(x1) - 10}" y="${Math.max(T + 2, Y(ys[ys.length - 1]) - 12)}" text-anchor="end" font-size="15" font-weight="700" fill="var(--accent)">${r1(ys[ys.length - 1])} ${unit}</text>`;
}

/* ---------- shop ---------- */
let shopMode = "all";
const added = {};
const kinds = () => [...new Set(S().members.map((m) => m.kind))];
const crewKinds = () => kinds().filter((k) => CREW_KINDS.includes(k));
const fits = (p) => crewKinds().length > 0 && crewKinds().every((k) => p.crew.includes(k));
const cartCount = () => L.cart.reduce((a, c) => a + c.qty, 0);
const lineOf = (c) => { const p = PRODUCTS.find((x) => x.slug === c.slug), v = p && p.variants.find((x) => x.id === c.vid); return p && v ? { p, v, unit: v.price * (c.sub ? 1 - SUB_OFF : 1) } : null; };
const subtotal = () => L.cart.reduce((a, c) => a + lineOf(c).unit * c.qty, 0);
// Checkout and reorder happen on the website: ?cart= fills its cart, ?family= tells Huddle AI who's at home.
const siteLink = (lines) => `${SITE}/?cart=${lines.map((c) => `${c.slug}:${c.vid}:${c.qty}`).join(",")}&family=${crewKinds().join(",")}`;
const lastOrder = () => S().orders.filter((o) => o.lines && o.lines.some(lineOf)).slice(-1)[0];
function reorderCard() {
  const o = lastOrder(); if (!o) return "";
  return `<div class="card reorder"><span><b>Your last bag</b> / ${fmtD(o.date, true)}<small>${o.lines.filter(lineOf).map((c) => `${c.qty} × ${esc(lineOf(c).p.name)}`).join(", ")}</small></span><button class="pill p1 press" data-act="reorder">Reorder</button></div>`;
}

function renderShop() {
  document.querySelectorAll("[data-shop]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.shop === shopMode));
  const n = cartCount(); $("#bagCount").textContent = n ? `(${n})` : "";
  if (shopMode === "bag") return renderBag();
  const list = shopMode === "fits" ? PRODUCTS.filter(fits) : PRODUCTS;
  $("#shopArea").innerHTML = reorderCard() + (shopMode === "fits" && crewKinds().length ? `<p class="note" style="margin:0 0 16px">Picked for a family with ${crewKinds().map((k) => CREWL[k].toLowerCase()).join(", ")}. Everyone on your roster can share these.</p>` : "") +
    (list.length ? `<div class="grid">${list.map((p) => `<article class="prod"><button class="tile press" style="background:${TILE[p.color]}" data-pick="${p.slug}" aria-label="Choose options for ${esc(p.name)}"><span class="size">${esc(p.variants[0].label)}</span>${pic(p)}</button>
  <h3 class="d">${esc(p.name)}</h3><p>${esc(p.tagline)}</p><div class="crew">${p.crew.map((c) => `<span class="chip">${CREWL[c]}</span>`).join("")}</div>${fits(p) ? '<span class="fits">Fits your whole family</span>' : ""}
  <div class="row"><span class="price num">${p.variants.length > 1 ? "from " : ""}${money(Math.min(...p.variants.map((v) => v.price)))}</span><button class="add-btn press ${added[p.slug] ? "ok" : ""}" data-quick="${p.slug}" aria-label="Add ${esc(p.name)} to bag">${added[p.slug] ? "✓" : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'}</button></div></article>`).join("")}</div>`
      : `<div class="empty"><p class="d">No perfect match.</p><p>Nothing covers every kind of member on your roster yet. Try All flavors.</p></div>`);
}
function renderBag() {
  if (!L.cart.length) { $("#shopArea").innerHTML = `<div class="empty"><p class="d">Empty bench.</p><p>Your bag is waiting for its first snack.</p><button class="pill p1" data-shop="all">Browse flavors</button></div>`; return; }
  const sub = subtotal(), left = Math.max(0, FREE_SHIP - sub), ship = sub >= FREE_SHIP ? 0 : SHIP;
  $("#shopArea").innerHTML = `<div class="card" style="margin-bottom:14px"><span style="font-size:14px">${left ? `<b class="num">${money(left)}</b> away from free shipping` : "<b>Free shipping unlocked.</b>"}</span><div class="bar"><i style="width:${Math.min(100, (sub / FREE_SHIP) * 100)}%"></i></div></div>
  ${L.cart.map((c, i) => { const { p, v, unit } = lineOf(c); return `<div class="bagline"><div class="th" style="background:${TILE[p.color]}">${pic(p)}</div><div><b>${esc(p.name)}</b><span>${esc(v.label)}${c.sub ? " · Subscribe, 10% off" : ""}</span><br><span class="num" style="color:var(--num);font-weight:700">${money(unit * c.qty)}</span></div>
  <div class="qty"><button data-q="${i}" data-d="-1" aria-label="One less ${esc(p.name)}">−</button><output>${c.qty}</output><button data-q="${i}" data-d="1" aria-label="One more ${esc(p.name)}">+</button></div></div>`; }).join("")}
  <div class="sum"><div><span>Subtotal</span><span class="num">${money(sub)}</span></div><div><span>Shipping</span><span class="num">${ship ? money(ship) : "Free"}</span></div><div class="tot"><span>Total</span><span class="num">${money(sub + ship)}</span></div></div>
  <button class="pill p1 full press" data-act="checkout">Check out on HUDDLE / <span class="num">${money(sub + ship)}</span></button>
  <p class="note">Demo pricing. No payment is collected and nothing ships.</p>`;
}
function addToCart(slug, vid, sub) {
  const c = L.cart.find((x) => x.slug === slug && x.vid === vid && x.sub === sub);
  c ? c.qty++ : L.cart.push({ slug, vid, sub, qty: 1 });
  saveLocal();
  added[slug] = 1;
  setTimeout(() => { delete added[slug]; if (shopMode !== "bag" && cur === "shop") renderShop(); }, 1600);
  const b = $("#cartBadge"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  renderBadge(); renderShop();
}
const renderBadge = () => { const n = cartCount(), b = $("#cartBadge"); b.hidden = !n; b.textContent = n; };

/* ---------- cover + settings ---------- */
function renderCover() {
  $("#coverList").innerHTML = S().members.length ? S().members.map((m) => `<li><span class="mini"><span class="av">${face(m)}</span><span><b>${esc(m.name)}</b><small>${kindLabel(m)}${age(m.birth) ? " · " + age(m.birth) : ""}</small></span></span><button class="sw" role="switch" aria-checked="${!!m.notify}" data-n="${m.id}" aria-label="Notify me about cover for ${esc(m.name)}"></button></li>`).join("") : "<li>Add family members first.</li>";
  document.querySelectorAll("[data-u]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.u === S().unit));
  $("#orders").innerHTML = S().orders.length ? `<div class="card"><ul class="list">${S().orders.slice().reverse().map((o) => `<li><span><b>${esc(o.id)}</b><small>${fmtD(o.date, true)} · ${o.items} item${o.items > 1 ? "s" : ""}</small></span><span class="num" style="font-weight:700">${money(o.total)}</span></li>`).join("")}</ul></div>` : `<div class="empty"><p>No demo orders yet.</p></div>`;
  $("#storeNote").textContent = store.mode === "supabase"
    ? "Saved to the HUDDLE cloud under a guest profile on this device. Photos are private to you. No email, nothing ships."
    : "Demo mode: data stays in this browser on this device. No account, no email, nothing ships.";
  $("#resetHint").textContent = store.mode === "supabase" ? "Deletes your family, photos and logs, then loads the demo family" : "Replace everything with the demo family";
}

/* ---------- sheets ---------- */
let lastFocus = null, newPic = null;
function openSheet(html) {
  lastFocus = document.activeElement;
  $("#sheetBody").innerHTML = html;
  $("#sheet").classList.add("on"); $("#scrim").classList.add("on");
  setTimeout(() => { const f = $("#sheet input:not([type=radio]):not([type=checkbox]):not([type=file]),#sheet select,#sheet button"); f && f.focus(); }, 60);
}
function closeSheet() { $("#sheet").classList.remove("on"); $("#scrim").classList.remove("on"); newPic = null; lastFocus && lastFocus.focus && lastFocus.focus(); }
const btns = '<p class="err" id="err" role="alert"></p><div class="actions"><button type="button" class="pill p2" data-close>Cancel</button><button class="pill p1">Save</button></div>';
const memberSelect = (id) => `<div class="f"><label for="fm">Who</label><select id="fm" name="mid">${S().members.map((m) => `<option value="${m.id}" ${m.id === id ? "selected" : ""}>${esc(m.name)} (${kindLabel(m)})</option>`).join("")}</select></div>`;
function logSheet() {
  if (!S().members.length) return memberSheet();
  openSheet(`<h2 class="d" id="sheetTitle">Log check-in</h2><form id="fLog" novalidate>${memberSelect(sel().id)}
  <div class="f"><label for="fd">Date</label><input id="fd" name="date" type="date" value="${today()}" max="${today()}" required></div>
  <div class="two"><div class="f"><label for="fw">Weight (${WU()})</label><input id="fw" name="w" type="number" inputmode="decimal" step="0.1" min="0" placeholder="e.g. ${S().unit === "us" ? "68.5" : "31.1"}"></div>
  <div class="f"><label for="fh">Height (${HU()})</label><input id="fh" name="h" type="number" inputmode="decimal" step="0.1" min="0" placeholder="optional"></div></div>
  <div class="f"><label for="fn">Note</label><input id="fn" name="note" maxlength="80" placeholder="optional, e.g. after a walk"></div>${btns}</form>`);
}
const EV_TYPES = ["Stool", "Wound", "Vomit", "Appetite", "Food", "Vet visit", "Checkup", "Vaccine", "Medication", "Note"];
const EV_OPTS = {
  Stool: ["Normal", "Firm", "Soft", "Watery", "Blood or mucus"],
  Wound: ["New", "Same", "Healing", "Worse"],
  Vomit: ["Once", "More than once"],
  Appetite: ["Ate less", "Ate normally", "Ate more", "Drank less", "Drank more"],
};
const evOptsHtml = (type) => {
  if (type === "Food") return `<div class="f"><label for="fo">Which HUDDLE snack</label><select id="fo" name="opt"><option value="">Something else</option>${PRODUCTS.map((p) => `<option>${esc(p.name)}</option>`).join("")}</select></div>`;
  const o = EV_OPTS[type];
  return o ? `<div class="f"><label for="fo">What you saw</label><select id="fo" name="opt">${o.map((x) => `<option>${x}</option>`).join("")}</select></div>` : "";
};
let evPic = null;
function eventSheet() {
  if (!S().members.length) return memberSheet();
  evPic = null;
  openSheet(`<h2 class="d" id="sheetTitle">Health log</h2><form id="fEv" novalidate>${memberSelect(sel().id)}
  <div class="two"><div class="f"><label for="fd">Date</label><input id="fd" name="date" type="date" value="${today()}" max="${today()}" required></div>
  <div class="f"><label for="ft">Type</label><select id="ft" name="type">${EV_TYPES.map((t) => `<option>${t}</option>`).join("")}</select></div></div>
  <div id="evOpts">${evOptsHtml(EV_TYPES[0])}</div>
  <div class="f"><label for="fx">Notes</label><input id="fx" name="text" maxlength="120" placeholder="e.g. after the park, color, where on the body"></div>
  <div class="f"><span class="lab">Photo</span><div class="photo-pick"><div class="evpv" id="evpv">No photo</div><label class="pill p2" style="min-height:44px;padding:0 18px;font-size:14px">Add photo<input type="file" accept="image/*" id="evpic"></label></div></div>${btns}</form>`);
}
function memberSheet(id) {
  const m = S().members.find((x) => x.id === id) || { kind: "dog", name: "", birth: "", note: "", photo: "" };
  newPic = null;
  openSheet(`<h2 class="d" id="sheetTitle">${id ? "Edit member" : "Add member"}</h2><form id="fMem" novalidate data-id="${id || ""}">
  <div class="f"><span class="lab">Profile photo</span><div class="photo-pick"><div class="face" id="pv">${face(m)}</div><label class="pill p2" style="min-height:44px;padding:0 18px;font-size:14px">Choose photo<input type="file" accept="image/*" id="fpic"></label>${okSrc(m.photo) ? '<button type="button" class="link" id="rmPic">Remove</button>' : ""}</div><input type="hidden" name="photo" id="fphoto" value="keep"></div>
  <div class="f"><span class="lab" id="kl">Who are they</span><div class="opts" role="radiogroup" aria-labelledby="kl">${Object.keys(KIND).map((k) => `<label class="opt"><input type="radio" name="kind" value="${k}" ${m.kind === k ? "checked" : ""}><span>${glyph(k)}${KIND[k]}</span></label>`).join("")}</div></div>
  <div class="f" id="spWrap" ${m.kind === "other" ? "" : "hidden"}><label for="fsp">What animal</label><input id="fsp" name="species" maxlength="20" value="${esc(m.species || "")}" placeholder="e.g. Rabbit, Parrot"></div>
  <div class="f"><label for="fnm">Name</label><input id="fnm" name="name" maxlength="24" required value="${esc(m.name)}"></div>
  <div class="two"><div class="f"><label for="fb">Birthday</label><input id="fb" name="birth" type="date" max="${today()}" value="${esc(m.birth)}"></div>
  <div class="f"><label for="fbr">Breed or note</label><input id="fbr" name="note" maxlength="30" value="${esc(m.note)}" placeholder="optional"></div></div>
  <p class="err" id="err" role="alert"></p><div class="actions">${id ? `<button type="button" class="pill p2" id="delMem">Remove</button>` : `<button type="button" class="pill p2" data-close>Cancel</button>`}<button class="pill p1">Save</button></div></form>`);
}
function pickSheet(slug) {
  const p = PRODUCTS.find((x) => x.slug === slug);
  // every real photo from the website (front, torn open, ingredients, at home, back); drawn bag if there are none
  const shots = (p.photos || []).map((ph, i) => ({ u: photoUrl(p, i), alt: ph.alt || p.name })).filter((x) => x.u);
  const gallery = shots.length
    ? `<div class="gallery" tabindex="0" aria-label="${esc(p.name)} photos, swipe for more">${shots.map((x) => `<img src="${esc(x.u)}" alt="${esc(x.alt)}" loading="lazy" decoding="async" onerror="this.remove()">`).join("")}</div>${shots.length > 1 ? `<p class="note" style="margin:6px 0 12px;text-align:center">${shots.length} photos · swipe</p>` : ""}`
    : `<div class="tile" style="background:${TILE[p.color]};cursor:default;width:120px;margin-bottom:12px">${bag(p)}</div>`;
  openSheet(`<h2 class="d" id="sheetTitle">${esc(p.name)}</h2>${gallery}<p style="margin:0 0 16px;color:var(--soft);font-size:15px">${esc(p.tagline)}</p>
  <form id="fPick" data-slug="${slug}"><div class="f"><span class="lab" id="vl">Size</span><div role="radiogroup" aria-labelledby="vl" style="display:grid;gap:8px">${p.variants.map((v, i) => `<label class="opt vopt"><input type="radio" name="vid" value="${v.id}" ${i ? "" : "checked"}><span>${esc(v.label)}<b class="num">${money(v.price)}</b></span></label>`).join("")}</div></div>
  ${p.sub ? `<label class="toggle"><span><b>Subscribe and save 10%</b><br><span style="font-size:13px;color:var(--soft)">Demo only. Skip or cancel anytime.</span></span><input type="checkbox" name="sub"></label>` : ""}
  <button class="pill p1 full press">Add to bag</button></form>`);
}
function photoSheet(id) {
  const p = S().photos.find((x) => x.id === id), m = S().members.find((x) => x.id === p.mid);
  openSheet(`<div class="viewer"><h2 class="d" id="sheetTitle">${esc(m.name)}</h2><img src="${esc(p.src)}" alt="Photo of ${esc(m.name)}"><p class="note">Added ${fmtD(p.date, true)}</p><div class="actions" style="margin-top:16px"><button class="pill p2" id="delPhoto" data-id="${p.id}">Delete</button><button class="pill p1" data-setface="${p.id}">Use as profile</button></div></div>`);
}

/* ---------- vet report (print to PDF) ---------- */
const memberDays = (mid) => [...new Set([...S().logs, ...S().events].filter((x) => x.mid === mid).map((x) => x.date))].sort().reverse();
function reportSheet() {
  const m = sel(); if (!m) return;
  const days = memberDays(m.id), from = days.length ? days[days.length - 1] : today();
  openSheet(`<h2 class="d" id="sheetTitle">Vet report</h2><form id="fRep" novalidate>${memberSelect(m.id)}
  <div class="two"><div class="f"><label for="rf">From</label><input id="rf" name="from" type="date" value="${ago(30) > from ? ago(30) : from}"></div><div class="f"><label for="rt">To</label><input id="rt" name="to" type="date" value="${today()}"></div></div>
  <div class="f"><span class="lab">Days to include</span><div class="actions" style="margin-bottom:4px"><button type="button" class="link" data-act="allDays">Select all</button><button type="button" class="link" data-act="noDays">Clear</button></div><div id="repDays" class="days"></div></div>
  <div class="f"><span class="lab">Include</span>
    <label class="toggle"><span>Weight and height</span><input type="checkbox" name="incLogs" checked></label>
    <label class="toggle"><span>Health log</span><input type="checkbox" name="incEvents" checked></label>
    <label class="toggle"><span>Photos</span><input type="checkbox" name="incPhotos" checked></label></div>
  <p class="err" id="err" role="alert"></p><button class="pill p1 full press">Make PDF</button>
  <p class="note">Your phone's print screen opens. Choose <b>Save as PDF</b>, then share it with your vet.</p></form>`);
  renderReportDays();
}
function renderReportDays() {
  const f = $("#fRep"); if (!f) return;
  const mid = f.mid.value, from = f.from.value || "0000", to = f.to.value || "9999";
  const keep = new Set([...f.querySelectorAll("#repDays input:not(:checked)")].map((c) => c.value));
  const days = memberDays(mid).filter((d) => d >= from && d <= to);
  $("#repDays").innerHTML = days.length ? days.map((d) => { const n = S().events.filter((e) => e.mid === mid && e.date === d).length + S().logs.filter((l) => l.mid === mid && l.date === d).length; return `<label class="day"><input type="checkbox" value="${d}" ${keep.has(d) ? "" : "checked"}><span>${fmtD(d, true)}<small>${n} entr${n > 1 ? "ies" : "y"}</small></span></label>`; }).join("") : `<p class="note" style="margin:0">Nothing logged in these dates.</p>`;
}
function printReport(mid, days, inc) {
  const m = S().members.find((x) => x.id === mid), set = new Set(days);
  const logs = logsOf(mid).filter((l) => set.has(l.date)), evs = S().events.filter((e) => e.mid === mid && set.has(e.date)).sort((a, b) => (a.date < b.date ? -1 : 1));
  const [lw] = latest(mid, "kg"), [lh] = latest(mid, "cm");
  const sorted = [...days].sort();
  const html = `<header><div><b>HUDDLE Family</b> · Health record for the vet</div><div>Printed ${fmtD(today(), true)}</div></header>
  <h1>${esc(m.name)}</h1>
  <table class="kv"><tr><th>Species</th><td>${kindLabel(m)}</td><th>Age</th><td>${age(m.birth) || "--"}${m.birth ? ` (born ${fmtD(m.birth, true)})` : ""}</td></tr>
  <tr><th>Breed / note</th><td>${esc(m.note) || "--"}</td><th>Latest weight</th><td>${lw ? `${r1(W(lw.kg))} ${WU()} on ${fmtD(lw.date, true)}` : "--"}</td></tr>
  <tr><th>Days included</th><td colspan="3">${sorted.length} day${sorted.length > 1 ? "s" : ""}, ${fmtD(sorted[0], true)} to ${fmtD(sorted[sorted.length - 1], true)}</td></tr></table>
  ${inc.logs && logs.length ? `<h2>Weight and height</h2><table class="grid"><tr><th>Date</th><th>Weight</th><th>Height</th><th>Note</th></tr>${logs.map((l) => `<tr><td>${fmtD(l.date, true)}${flagsOf(l).length ? `<br><span class="tg">⚠ ${flagsOf(l).map((f) => flagText(m, f)).join("; ")}</span>` : ""}</td><td>${l.kg != null ? `${r1(W(l.kg))} ${WU()}` : "--"}</td><td>${l.cm != null ? `${r1(H(l.cm))} ${HU()}` : "--"}</td><td>${esc(l.note)}</td></tr>`).join("")}</table>` : ""}
  ${inc.events && evs.length ? `<h2>Health log</h2>${evs.map((e) => `<div class="ev"><div class="evt"><b>${fmtD(e.date, true)}</b> · <span class="tg">${esc(e.type)}</span> ${esc(e.text)}</div>${inc.photos && okSrc(e.photo) ? `<img src="${esc(e.photo)}" alt="">` : ""}</div>`).join("")}` : ""}
  <footer>Recorded by the owner in the HUDDLE Family app. This is a log of observations, not a diagnosis.</footer>`;
  let el = $("#report"); if (!el) { el = document.createElement("div"); el.id = "report"; document.body.appendChild(el); }
  el.innerHTML = html;
  closeSheet();
  const imgs = [...el.querySelectorAll("img")];
  Promise.all(imgs.map((i) => (i.complete ? 1 : new Promise((ok) => { i.onload = i.onerror = ok; setTimeout(ok, 4000); })))).then(() => setTimeout(() => { try { window.print(); } catch (x) { toast("Use your browser's Share or Print to save this page as a PDF."); } }, 150));
}

/* ---------- events ---------- */
const arm = (t, label) => { if (t.dataset.armed) return true; t.dataset.armed = 1; const old = t.textContent; t.textContent = label; setTimeout(() => { if (t.isConnected) { t.textContent = old; delete t.dataset.armed; } }, 3000); return false; };
const refresh = () => { renderRoster(); renderMember(); renderCover(); if (cur === "shop") renderShop(); saveLocal(); };

document.addEventListener("click", async (e) => {
  const t = e.target.closest("button,[data-close]"); if (!t) return;
  const d = t.dataset;
  if ("close" in d) { closeSheet(); if (d.go) location.hash = d.go; return; }
  if (d.sel) { L.sel = d.sel; saveLocal(); renderRoster(); renderMember(); return; }
  if (d.act === "member") return memberSheet(d.id);
  if (d.act === "log") return logSheet();
  if (d.act === "event") return eventSheet();
  if (d.act === "report") return reportSheet();
  if (d.act === "allDays" || d.act === "noDays") { document.querySelectorAll("#repDays input").forEach((c) => (c.checked = d.act === "allDays")); return; }
  if (d.evphoto) { const ev = S().events.find((x) => x.id === d.evphoto); openSheet(`<div class="viewer"><h2 class="d" id="sheetTitle">${esc(ev.type)}</h2><img src="${esc(ev.photo)}" alt="${esc(ev.text)}"><p class="note">${fmtD(ev.date, true)} · ${esc(ev.text)}</p></div>`); return; }
  if (d.act === "checkout") { location.href = siteLink(L.cart); return; } // the bag empties when the order comes back
  if (d.act === "reorder") { location.href = siteLink(lastOrder().lines); return; }
  if (d.act === "sample") { if (await act(store.loadSample)) { L.sel = null; refresh(); } return; }
  if (d.metric) { metric = d.metric; renderMember(); return; }
  if (d.range != null) { range = +d.range; renderMember(); return; }
  if (d.delLog) { if (await act(() => store.deleteLog(d.delLog))) renderMember(); return; }
  if (d.delEv) { if (await act(() => store.deleteEvent(d.delEv))) renderMember(); return; }
  if (d.shop) { shopMode = d.shop; if (cur !== "shop") location.hash = "shop"; renderShop(); return; }
  if (d.pick) return pickSheet(d.pick);
  if (d.photo) return photoSheet(d.photo);
  if (d.setface) { if (await act(() => store.setFace(d.setface))) { closeSheet(); refresh(); } return; }
  if (d.quick) { const p = PRODUCTS.find((x) => x.slug === d.quick); if (p.variants.length > 1 || p.sub) return pickSheet(p.slug); addToCart(p.slug, p.variants[0].id, false); return; }
  if (d.q != null) { const c = L.cart[+d.q]; c.qty += +d.d; if (c.qty < 1) L.cart.splice(+d.q, 1); saveLocal(); renderBadge(); renderShop(); return; }
  if (d.u) { if (await act(() => store.setUnit(d.u))) refresh(); return; }
  if (d.n) { const m = S().members.find((x) => x.id === d.n); if (await act(() => store.setNotify(m.id, !m.notify))) { renderCover(); toast(m.notify ? "Saved. We'll flag it here when cover opens." : "Removed from the list."); } return; }
  if (t.id === "topCart") { shopMode = "bag"; location.hash = "shop"; renderShop(); return; }
  if (t.id === "logFab") return logSheet();
  if (t.id === "resetBtn") { if (!arm(t, "Tap again")) return; if (await act(store.loadSample)) { L.sel = null; refresh(); toast("Sample family loaded."); } return; }
  if (t.id === "delPhoto") { if (!arm(t, "Tap again")) return; if (await act(() => store.deletePhoto(d.id))) { closeSheet(); refresh(); } return; }
  if (t.id === "rmPic") { $("#fphoto").value = "remove"; newPic = null; $("#pv").innerHTML = glyph($("#fMem input[name=kind]:checked").value); t.remove(); return; }
  if (t.id === "delMem") {
    if (!arm(t, "Tap again to remove")) return;
    if (await act(() => store.deleteMember($("#fMem").dataset.id), $("#err"))) { L.sel = null; closeSheet(); refresh(); }
  }
});
document.addEventListener("change", async (e) => {
  const t = e.target;
  if (t.id === "ft" && t.closest("#fEv")) $("#evOpts").innerHTML = evOptsHtml(t.value);
  if (t.id === "evpic" && t.files[0]) {
    try { evPic = await shrink(t.files[0], 1200); $("#evpv").innerHTML = `<img src="${URL.createObjectURL(evPic)}" alt="">`; }
    catch (x) { toast("That file could not be read as a photo."); }
  }
  if (t.closest && t.closest("#fRep")) renderReportDays();
  if (t.id === "fpic" && t.files[0]) {
    try { newPic = await shrink(t.files[0], 480); $("#fphoto").value = "new"; $("#pv").innerHTML = `<img src="${URL.createObjectURL(newPic)}" alt="">`; }
    catch (x) { toast("That file could not be read as a photo."); }
  }
  if (t.dataset.album && t.files.length) {
    const files = [...t.files].slice(0, 12), blobs = [];
    for (const f of files) { try { blobs.push(await shrink(f, 1200)); } catch (x) {} }
    t.value = "";
    if (!blobs.length) return toast("Those files could not be read as photos.");
    let n = 0;
    if (await act(async () => { n = await store.addPhotos(t.dataset.album, blobs); })) { toast(`${n} photo${n > 1 ? "s" : ""} added.`); renderMember(); }
  }
  if (t.name === "kind" && t.closest("#fMem")) { $("#spWrap").hidden = t.value !== "other"; if ($("#fphoto").value !== "new" && !$("#pv img")) $("#pv").innerHTML = glyph(t.value); }
});
$("#scrim").addEventListener("click", closeSheet);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#sheet").classList.contains("on")) closeSheet(); });

function warnSheet({ mid, flags }) {
  const m = S().members.find((x) => x.id === mid); if (!m) return;
  openSheet(`<div class="warnbox"><span class="warnicon" aria-hidden="true">⚠</span><h2 class="d" id="sheetTitle">Big change for ${esc(m.name)}</h2>
  ${flags.map((f) => `<p><b>${flagText(m, f)}.</b></p>`).join("")}
  <p>Big jumps can have many causes, including a typo or a different scale. Double-check the number first. If it's right, it's worth asking your vet${m.kind === "kid" || m.kind === "you" ? " or doctor" : ""}.</p>
  <p class="note">HUDDLE compares this reading with ${esc(m.name)}'s earlier ones. It's a simple statistical check, not a diagnosis.</p>
  <button class="pill p1 full press" data-close>Got it</button></div>`);
}
document.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target, v = Object.fromEntries(new FormData(f)), errEl = $("#err"), err = (t) => { errEl.textContent = t; };
  let warn = null;
  if (f.id === "fRep") {
    const days = [...f.querySelectorAll("#repDays input:checked")].map((c) => c.value);
    if (!days.length) return err("Tick at least one day.");
    printReport(f.mid.value, days, { logs: !!v.incLogs, events: !!v.incEvents, photos: !!v.incPhotos });
    return;
  }
  if (f.id === "fPick") { addToCart(f.dataset.slug, v.vid, !!v.sub); closeSheet(); return; }
  if (f.id === "fLog") {
    const w = v.w === "" ? null : +v.w, h = v.h === "" ? null : +v.h;
    if (!v.date) return err("Pick a date.");
    if (w == null && h == null) return err("Add a weight, a height, or both.");
    if ((w != null && !(w > 0 && w < 6000)) || (h != null && !(h > 0 && h < 800))) return err("That number looks off. Check it and try again.");
    const kgV = w == null ? null : r1(toKg(w) * 10) / 10, cmV = h == null ? null : r1(toCm(h) * 10) / 10;
    warn = { mid: v.mid, flags: [unusual(v.mid, "kg", kgV, v.date), unusual(v.mid, "cm", cmV, v.date)].filter(Boolean) };
    if (!(await act(() => store.addLog({ mid: v.mid, date: v.date, kg: w == null ? null : r1(toKg(w) * 10) / 10, cm: h == null ? null : r1(toCm(h) * 10) / 10, note: v.note.trim() }), errEl))) return;
    L.sel = v.mid;
  } else if (f.id === "fEv") {
    const text = [v.opt || "", v.text.trim()].filter(Boolean).join(" · ");
    if (!text && !evPic) return err("Add a note or a photo.");
    if (!v.date) return err("Pick a date.");
    if (!(await act(() => store.addEvent({ mid: v.mid, date: v.date, type: v.type, text: text || "Photo" }, evPic), errEl))) return;
    evPic = null; L.sel = v.mid;
  } else if (f.id === "fMem") {
    if (!v.name.trim()) return err("Give them a name.");
    if (v.kind === "other" && !(v.species || "").trim()) return err("Tell us what animal they are.");
    const fields = { name: v.name.trim(), kind: v.kind, species: v.kind === "other" ? v.species.trim() : "", birth: v.birth, note: v.note.trim() }, id = f.dataset.id;
    const photo = v.photo === "new" ? newPic : v.photo === "remove" ? null : "keep";
    let m = null;
    if (!(await act(async () => { if (id) await store.updateMember(id, fields, photo); else m = await store.addMember(fields, photo instanceof Blob ? photo : null); }, errEl))) return;
    if (m) L.sel = m.id;
  }
  closeSheet(); refresh();
  if (warn && warn.flags.length) { const w0 = warn; setTimeout(() => warnSheet(w0), 450); }
});

/* ---------- arriving from the website ---------- */
// ?family=you,kid,dog adds whoever is missing from the roster.
// ?order=HD-XXXX&bag=flavor-c:family:2 saves the website order here, so Reorder can bring it back.
const NEWNAME = { you: "Me", kid: "Kid", dog: "Dog", cat: "Cat" };
async function arrive() {
  const q = new URLSearchParams(location.search);
  if (!q.has("family") && !q.has("bag")) return;
  history.replaceState(null, "", location.pathname + location.hash);
  const missing = [...new Set((q.get("family") || "").split(","))].filter((k) => CREW_KINDS.includes(k) && !kinds().includes(k));
  for (const k of missing) await act(() => store.addMember({ name: NEWNAME[k], kind: k, birth: "", note: "" }, null));
  const lines = (q.get("bag") || "").split(",").map((x) => { const [slug, vid, n] = x.split(":"); return { slug, vid, sub: false, qty: Math.min(Math.max(parseInt(n) || 1, 1), 20) }; }).filter(lineOf);
  const id = q.get("order") || "";
  const saved = lines.length && /^HD-[A-Z0-9]{4,10}$/.test(id) && !S().orders.some((o) => o.id === id);
  if (saved) {
    const sub = lines.reduce((a, c) => a + lineOf(c).unit * c.qty, 0);
    await act(() => store.placeOrder({ id, date: today(), items: lines.reduce((a, c) => a + c.qty, 0), total: sub + (sub >= FREE_SHIP ? 0 : SHIP), lines }));
  }
  if (q.has("bag")) { L.cart = []; saveLocal(); }
  if (missing.length) toast(`Added ${missing.map((k) => KIND[k].toLowerCase()).join(", ")} to your family. Tap Edit to name them.`);
  else if (saved) toast("Your HUDDLE order is saved. Reorder it from Shop.");
}

/* ---------- routing + boot ---------- */
let cur = "family";
function route() {
  cur = ["family", "shop", "cover"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "family";
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("on", v.id === "v-" + cur));
  document.querySelectorAll("[data-tab]").forEach((a) => (a.dataset.tab === cur ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  if (cur === "family") renderMember(); else if (cur === "shop") renderShop(); else renderCover();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

(async () => {
  const catalog = loadCatalog(); // fetch products while the family loads
  try { await store.init(); }
  catch (e) {
    $("#boot").innerHTML = `<p class="d" style="font-size:36px">Can't reach the family.</p><p style="max-width:32ch;text-align:center;font-weight:400">${esc(e.message || "Check your connection and try again.")}</p><button class="pill p1" onclick="location.reload()">Try again</button>`;
    return;
  }
  await catalog;
  L.cart = L.cart.filter(lineOf); // only drop lines the real catalog no longer sells
  await arrive();
  $("#boot").classList.add("off");
  $("#roster").scrollLeft = 0;
  renderRoster(); renderBadge(); renderCover(); route();
})();

if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
