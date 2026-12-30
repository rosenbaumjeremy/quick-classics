"use strict";
// Quick Classics: a library with shelves (Classics at #library, Non-Fiction at #nonfiction, Buffett's
// Letters at #buffett) and a swipeable deck of ideas per book (#<id>). Classics live in data/lessons.json,
// non-fiction in data/nonfiction.json, Buffett's letters in data/buffett.json; a book's saved ideas are
// kept on the device (localStorage).
const LABEL = {preview:"The big picture", story:"The story", character:"Characters", theme:"Big idea", lesson:"Lesson", reflect:"Reflect", quote:"Key line",
  argument:"The argument", concept:"Key concept", case:"Case study", critique:"The debate"};
// non-fiction kinds borrow the classics' card colours
const COLOR = {quote:"reflect", argument:"story", concept:"theme", case:"character", critique:"reflect"};
const SHELF = {
  classics:   {hash:"library",    cover:"Today's classic", eyebrow:"A classic a day",
               sub:"Great books, one swipeable idea at a time: the story, the people, the big ideas and what they can teach you."},
  nonfiction: {hash:"nonfiction", cover:"Non-Fiction", eyebrow:"Ideas that changed how we think",
               sub:"Landmark non-fiction, one swipeable idea at a time: the argument, the key concepts, the evidence behind them and what they mean for you."},
  buffett:    {hash:"buffett",    cover:"Buffett's Letters", eyebrow:"48 years of shareholder letters",
               sub:"Warren Buffett's letters to Berkshire Hathaway shareholders, 1977–2024, cut down to the lessons and stories that last."}
};
const SHELF_NAME = {classics:"Library", nonfiction:"Non-Fiction", buffett:"Buffett's Letters"};
const SAVE_KEY = "qc-saved-v2-";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const bm = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>';
const $ = id => document.getElementById(id);
let BOOKS = {classics: [], nonfiction: [], buffett: []}, shelf = "classics", book = null, deck = [], cards = [], barEls = [], cur = 0, saved = new Set();

function renderLibrary(s){
  shelf = s;
  const S = SHELF[s];
  $("eyebrow").textContent = S.eyebrow; $("sub").textContent = S.sub;
  for (const k of Object.keys(SHELF)) {
    const a = $("shelf-" + k);
    k === s ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  }
  $("q").placeholder = s === "nonfiction" ? "Search non-fiction by title, author or topic"
    : s === "buffett" ? "Search Buffett's letters by title or years" : "Search classics by title or author";
  const q = fold($("q").value.trim());
  document.querySelectorAll("#sort button").forEach(b => b.setAttribute("aria-pressed", b.dataset.sort === SORT));
  // "latest": newest "added" date first (same day: later in the file = newer); "alpha": A–Z by title
  const all = SORT === "latest"
    ? BOOKS[s].map((l, i) => ({l, i})).sort((a, b) => (b.l.added || "").localeCompare(a.l.added || "") || b.i - a.i).map(x => x.l)
    : [...BOOKS[s]].sort((a, b) => sortKey(a.title).localeCompare(sortKey(b.title)));
  // non-fiction can be narrowed to one type (category); the choice is remembered on this device
  const types = $("types");
  types.hidden = s !== "nonfiction";
  let pool = all;
  if (s === "nonfiction") {
    const count = {};
    for (const l of all) if (l.category) count[l.category] = (count[l.category] || 0) + 1;
    const cats = Object.keys(count).sort((a, b) => a.localeCompare(b));
    if (TYPE && !count[TYPE]) TYPE = "";
    types.innerHTML = '<span>Type</span>' + ["", ...cats].map(c => `<button type="button" data-type="${esc(c)}" aria-pressed="${c === TYPE}">${c ? esc(c) : "All"} <small>${c ? count[c] : all.length}</small></button>`).join("");
    types.querySelectorAll("button").forEach(b => b.onclick = () => {
      TYPE = b.dataset.type;
      try { localStorage.setItem("qc-type", TYPE); } catch(e) {}
      renderLibrary(shelf);
    });
    if (TYPE) pool = all.filter(l => l.category === TYPE);
  }
  const list = q ? pool.filter(l => fold([l.title, l.subtitle, l.author, l.category].join(" ")).includes(q)) : pool;
  $("grid").innerHTML = list.length ? list.map((l, i) => `<a class="tile g${i % 4}" href="#${esc(l.id)}">
      <span class="day">${esc(l.category || l.label)} · ${esc(l.minutes)} min</span>
      <h2>${esc(l.title)}</h2><span class="by">${esc(l.author)} · ${esc(l.span || yr(l.year))}</span>
      <span class="n">${l.cards.length} ideas</span></a>`).join("")
    : `<p class="note">${pool.length ? `No books match “${esc($("q").value.trim())}”${s === "nonfiction" && TYPE ? ` in ${esc(TYPE)}` : ""}.` : "No books on this shelf yet."}</p>`;
}
// case- and accent-insensitive matching; titles sort A–Z ignoring a leading "The", "A" or "An"
const fold = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const sortKey = t => fold(t).replace(/^(the|an|a)\s+/, "");
$("q").addEventListener("input", () => renderLibrary(shelf));
// non-fiction type filter ("" = all types), remembered on this device
let TYPE = "";
try { TYPE = localStorage.getItem("qc-type") || ""; } catch(e) {}
// library sort order, remembered on this device
let SORT = "alpha";
try { if (localStorage.getItem("qc-sort") === "latest") SORT = "latest"; } catch(e) {}
document.querySelectorAll("#sort button").forEach(b => b.onclick = () => {
  SORT = b.dataset.sort;
  try { localStorage.setItem("qc-sort", SORT); } catch(e) {}
  renderLibrary(shelf);
});
$("search").addEventListener("submit", e => { e.preventDefault(); const t = $("grid").querySelector(".tile"); if (t) t.click(); });
document.addEventListener("keydown", e => {
  if (e.key === "/" && !book && document.activeElement !== $("q")) { e.preventDefault(); $("q").focus(); }
  if (e.key === "Escape" && document.activeElement === $("q")) { $("q").value = ""; renderLibrary(shelf); }
});

// ancient works store negative years for BC
const yr = y => y < 0 ? `${-y} BC` : y < 1000 ? `AD ${y}` : y;

function openDeck(l){
  book = l; deck = [{k:"cover"}, ...l.cards]; cur = 0;
  // v2 keys: every deck gained a "What you'll learn" card at the front, so saves made before it moved up by one
  try {
    let raw = localStorage.getItem(SAVE_KEY + l.id);
    if (raw === null) { const old = localStorage.getItem("qc-saved-" + l.id); raw = old ? JSON.stringify(JSON.parse(old).map(i => i + 1)) : "[]"; }
    saved = new Set(JSON.parse(raw));
  } catch(e) { saved = new Set(); }
  const stage = $("stage"), bars = $("bars"); stage.innerHTML = ""; bars.innerHTML = "";
  const n = k => l.cards.filter(x => x.k === k).length;
  const legend = l.shelf === "nonfiction"
    ? [[n("concept"), "key concepts"], [n("case"), "case studies"], [n("lesson"), "lessons"]]
    : l.shelf === "buffett" ? [[n("lesson"), "letters"], [n("story"), "stories"], [n("theme"), "big ideas"]]
    : [[n("story"), "story beats"], [n("character"), "characters"], [n("theme"), "big ideas"], [n("lesson"), "lessons"]];
  deck.forEach((c, i) => {
    const el = document.createElement("article");
    el.className = "card " + (COLOR[c.k] || c.k);
    if (c.k === "cover") {
      el.innerHTML = `<span class="day">${esc(l.category || l.label)} · ${esc(l.minutes)} min read</span><h2>${esc(l.title)}</h2>
        ${l.subtitle ? `<div class="subtitle">${esc(l.subtitle)}</div>` : ""}
        <div class="by">${esc(l.author)} · ${esc(l.span || yr(l.year))}</div>
        <div class="legend">${legend.filter(x => x[0]).map(x => `<span>${x[0]} ${x[1]}</span>`).join("")}</div>`;
    } else if (c.k === "preview") {
      el.innerHTML = `<span class="tag">${LABEL[c.k]}</span><h2>${esc(c.t)}</h2><p>${esc(c.b)}</p>
        <ul class="pts">${(c.pts || []).map(p => `<li><b>${esc(p.h)}:</b> ${esc(p.d)}</li>`).join("")}</ul>
        <div class="foot"><span>${esc(l.title)}</span></div>`;
    } else {
      el.innerHTML = `<span class="tag">${LABEL[c.k]}</span><h2>${esc(c.t)}</h2>
        ${c.sub ? `<span class="sub">${esc(c.sub)}</span>` : ""}
        ${c.q ? `<blockquote>${esc(c.q)}</blockquote>` : ""}${Array.isArray(c.b) ? `<ul class="pts">${c.b.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(c.b)}</p>`}
        <div class="foot">${c.src ? `<a class="src" href="${esc(c.src)}" target="_blank" rel="noopener">Read the letter ↗</a>` : `<span>${esc(l.title)}</span>`}
        <button class="save" data-i="${i}" aria-pressed="${saved.has(i)}">${bm}<span>${saved.has(i) ? "Saved" : "Save idea"}</span></button></div>`;
    }
    stage.appendChild(el);
    const b = document.createElement("span"); b.innerHTML = "<i></i>"; bars.appendChild(b);
  });
  cards = [...stage.children]; barEls = [...bars.children];
  $("home").textContent = "← " + SHELF_NAME[l.shelf];
  $("lib").hidden = true; $("app").hidden = false; document.body.classList.add("reading");
  document.title = l.title + " · Quick Classics";
  show(0);
}
function closeDeck(s){
  renderLibrary(s);
  $("app").hidden = true; $("lib").hidden = false; document.body.classList.remove("reading"); book = null;
  document.title = s === "classics" ? "Quick Classics" : SHELF_NAME[s] + " · Quick Classics";
}
const shelfHash = () => SHELF[book ? book.shelf : shelf].hash;

function show(n){
  cur = Math.max(0, Math.min(deck.length - 1, n));
  cards.forEach((c, i) => { c.classList.toggle("hidden-left", i < cur); c.classList.toggle("hidden-right", i > cur); c.setAttribute("aria-hidden", i !== cur); });
  barEls.forEach((b, i) => b.classList.toggle("done", i <= cur));
  $("section").textContent = deck[cur].k === "cover" ? SHELF[book.shelf].cover : LABEL[deck[cur].k];
  $("count").textContent = (cur + 1) + " / " + deck.length;
  $("prev").disabled = cur === 0;
  $("next").textContent = cur === 0 ? "Start reading" : cur === deck.length - 1 ? "Back to library" : "Next idea";
}
// reader's text size, remembered on this device
const SIZES = [0.9, 1, 1.15, 1.3, 1.5, 1.75, 2];
let size = 1;
try { const v = +localStorage.getItem("qc-size"); if (v >= 0 && v < SIZES.length && localStorage.getItem("qc-size") !== null) size = v; } catch(e) {}
function setSize(n){
  size = Math.max(0, Math.min(SIZES.length - 1, n));
  $("app").style.setProperty("--fs", SIZES[size]);
  $("smaller").disabled = size === 0; $("larger").disabled = size === SIZES.length - 1;
  try { localStorage.setItem("qc-size", size); } catch(e) {}
}
$("smaller").onclick = () => setSize(size - 1);
$("larger").onclick = () => setSize(size + 1);
setSize(size);
$("prev").onclick = () => show(cur - 1);
$("next").onclick = () => cur === deck.length - 1 ? (location.hash = shelfHash()) : show(cur + 1);
$("home").onclick = () => { location.hash = shelfHash(); };
document.addEventListener("keydown", e => { if (!book) return; if (e.key === "ArrowRight") show(cur + 1); if (e.key === "ArrowLeft") show(cur - 1); });
$("stage").addEventListener("click", e => {
  const s = e.target.closest(".save"); if (!s) return;
  const i = +s.dataset.i; saved.has(i) ? saved.delete(i) : saved.add(i);
  s.setAttribute("aria-pressed", saved.has(i)); s.querySelector("span").textContent = saved.has(i) ? "Saved" : "Save idea";
  try { localStorage.setItem(SAVE_KEY + book.id, JSON.stringify([...saved])); } catch(err) {}
});

// Swipe (touch or mouse drag). Styles are set through CSSOM, which the site's CSP allows.
let sx = null, sy = null, lock = null;
function dragStart(x, y){ if (book) { sx = x; sy = y; lock = null; } }
function dragMove(x, y, e){
  if (sx === null) return;
  const dx = x - sx, dy = y - sy;
  if (lock === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) lock = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
  if (lock !== "x") return;
  if (e.cancelable) e.preventDefault();
  const c = cards[cur]; c.style.transition = "none"; c.style.transform = `translateX(${dx}px) rotate(${dx / 30}deg)`;
}
function dragEnd(x){
  if (sx === null) return;
  const dx = x - sx, horizontal = lock === "x";
  const c = cards[cur]; c.style.transition = ""; c.style.transform = "";
  sx = null; lock = null;
  if (horizontal && Math.abs(dx) > 60) show(cur + (dx < 0 ? 1 : -1));
}
const st = $("stage");
st.addEventListener("touchstart", e => { const t = e.touches[0]; dragStart(t.clientX, t.clientY); }, {passive:true});
st.addEventListener("touchmove", e => { const t = e.touches[0]; dragMove(t.clientX, t.clientY, e); }, {passive:false});
st.addEventListener("touchend", e => dragEnd(e.changedTouches[0].clientX));
st.addEventListener("touchcancel", () => { if (sx !== null) dragEnd(sx); });
st.addEventListener("mousedown", e => { if (!e.target.closest(".save")) dragStart(e.clientX, e.clientY); });
window.addEventListener("mousemove", e => dragMove(e.clientX, e.clientY, e));
window.addEventListener("mouseup", e => dragEnd(e.clientX));

// Read aloud: the browser's own speech voices read the current card, highlight the part being read,
// then move on to the next card until the deck ends. Turning a card by hand restarts reading there.
const TTS = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window ? window.speechSynthesis : null;
const RATES = [0.8, 1, 1.2, 1.4, 1.7];
let listening = false, gen = 0, rate = 1, voice = null, segs = [], segAt = 0, fails = 0, ways = [], way = 0, utter = null, watch = 0;
try { const r = +localStorage.getItem("qc-rate"); if (RATES.includes(r)) rate = r; } catch(e) {}
// Every way this device might speak, best first: its English voices (offline ones before online ones,
// the voice that worked last time first of all), then no named voice in English, then the phone's own
// default. Some Android engines refuse a named voice or an English request (a Hebrew-default phone,
// Samsung's engine), so on a failure reading moves down this list instead of giving up.
function pickVoice(){
  const all = TTS.getVoices(), vs = all.filter(v => /^en(-|_|$)/i.test(v.lang));
  let last = ""; try { last = localStorage.getItem("qc-voice") || ""; } catch(e) {}
  const rank = v => (v.name === last ? -10 : 0) + (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 0 : /google (us|uk) english|samantha|daniel|karen|moira/i.test(v.name) ? 1 : v.default ? 2 : 3)
    + (/^en[-_](us|gb)/i.test(v.lang) ? 0 : 0.5) + (v.localService === false || /network/i.test(v.name) ? 4 : 0);
  // first: just a language and nothing else, as the tanach-summaries reader did (it works on phones that
  // refuse a chosen voice); then the named English voices; then the phone's own default
  ways = [{voice: null, lang: "en-US"},
          ...vs.sort((a, b) => rank(a) - rank(b)).slice(0, 6).map(v => ({voice: v, lang: v.lang})),
          {voice: null, lang: "en-GB"}, {voice: null, lang: ""}];
  const lw = ways.findIndex((w, i) => i && (w.voice ? w.voice.name : "default:" + w.lang) === last);
  if (lw > 0) ways.unshift(ways.splice(lw, 1)[0]);
  voice = ways[0].voice; way = 0; vcount = all.length;
}
let vcount = 0;
// split long text into sentence-sized pieces: some browsers stop speaking after ~15 s in one go
const chunks = t => (t.replace(/\s+/g, " ").trim().match(/[^.!?;:]+[.!?;:]*["”’)\]]*\s*|.+$/g) || [])
  .reduce((a, s) => { const last = a[a.length - 1]; (last && (last + s).length < 180) ? a[a.length - 1] = last + s : a.push(s); return a; }, [])
  .map(s => s.trim()).filter(Boolean);
function mark(el){
  cards.forEach(c => c.querySelectorAll(".speaking").forEach(x => x.classList.remove("speaking")));
  if (el) { el.classList.add("speaking"); el.scrollIntoView({block: "nearest", behavior: "smooth"}); }
}
function cardSegments(i){
  const sel = deck[i].k === "cover" ? "h2, .subtitle, .by" : "h2, .sub, blockquote, p, .pts li";
  const out = [];
  cards[i].querySelectorAll(sel).forEach(el => chunks(el.textContent).forEach(t => out.push({el, t})));
  if (deck[i].k === "cover" && book) out.splice(out.length - 1, 1, {el: cards[i].querySelector(".by"), t: "By " + book.author + "."});
  return out;
}
function speakSeg(g){
  if (g !== gen || !listening) return;
  if (segAt >= segs.length) {
    if (cur < deck.length - 1) return show(cur + 1);   // show() starts reading the next card
    return setListening(false);
  }
  const s = segs[segAt], u = new SpeechSynthesisUtterance(s.t);
  const w = ways[way] || {voice: null, lang: "en-US"};
  if (w.voice) u.voice = w.voice;
  if (w.lang) u.lang = w.lang;
  if (rate !== 1) u.rate = rate;
  let started = false;
  u.onstart = () => {
    started = true; fails = 0;
    try { localStorage.setItem("qc-voice", w.voice ? w.voice.name : "default:" + w.lang); } catch(e) {}
  };
  u.onend = () => { if (g === gen) { clearTimeout(watch); segAt++; speakSeg(g); } };
  // a failure (voice missing, engine refuses English, blocked audio): try the next way of speaking,
  // and only when none works stop and say why, rather than racing through the deck or failing silently
  const fail = why => {
    if (g !== gen) return;
    clearTimeout(watch); fails++;
    // a phone that ignores speech entirely would take ages to walk the whole list, so stop after two silences
    if (way < ways.length - 1 && !(why === "no response" && fails >= 2)) { way++; TTS.cancel(); setTimeout(() => speakSeg(g), 150); return; }
    setListening(false); way = 0;
    toast(`Read aloud couldn't start on this device (${why}; tried ${fails} ways, ${vcount} voices found; test page: /speech-test.html). On Android: Settings › Accessibility › Text-to-speech output › Preferred engine: choose "Speech Services by Google", then under its settings install English (United States) voice data, and set the language to English.`);
  };
  u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled") fail(e.error || "error"); };
  utter = u;   // keep a reference: Chrome can drop an utterance (and its events) that nothing holds on to
  mark(s.el);
  TTS.speak(u);
  // some phones swallow speak() without an error or a start event
  clearTimeout(watch);
  watch = setTimeout(() => { if (!started && g === gen && !TTS.speaking) fail("no response"); }, 4000);
}
function toast(msg){
  let t = $("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); $("app").appendChild(t); t.onclick = () => t.hidden = true; }
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast.h); toast.h = setTimeout(() => { t.hidden = true; }, 12000);
}
function readFrom(i){
  const g = ++gen;
  segs = cardSegments(cur); segAt = i;
  if (TTS.speaking || TTS.pending) { TTS.cancel(); setTimeout(() => speakSeg(g), 80); }
  else speakSeg(g);   // first start must stay inside the tap for iPhone/iPad
}
function setListening(on){
  listening = on && !!TTS && !!book;
  if (!listening) { gen++; clearTimeout(watch); if (TTS) TTS.cancel(); mark(null); }
  else { fails = 0; pickVoice(); if ($("toast")) $("toast").hidden = true; }
  const b = $("listen");
  b.setAttribute("aria-pressed", listening); b.setAttribute("aria-label", listening ? "Stop reading aloud" : "Read aloud");
  b.title = b.getAttribute("aria-label"); b.querySelector("span").textContent = listening ? "Stop" : "Listen";
  $("rate").hidden = !listening;
  if (listening) readFrom(0);
}
if (TTS) {
  $("listen").hidden = false;
  pickVoice(); TTS.onvoiceschanged = pickVoice;
  $("rate").textContent = rate + "×";
  $("listen").onclick = () => setListening(!listening);
  $("rate").onclick = () => {
    rate = RATES[(RATES.indexOf(rate) + 1) % RATES.length];
    $("rate").textContent = rate + "×";
    try { localStorage.setItem("qc-rate", rate); } catch(e) {}
    if (listening) readFrom(segAt);   // pick up the current sentence at the new speed
  };
  // turning a card restarts reading on that card; leaving the deck stops it
  const baseShow = show;
  show = n => { const was = cur; baseShow(n); if (listening && (cur !== was || segAt >= segs.length)) readFrom(0); };
  const baseClose = closeDeck;
  closeDeck = s => { setListening(false); baseClose(s); };
  const baseOpen = openDeck;
  openDeck = l => { setListening(false); baseOpen(l); };
  window.addEventListener("pagehide", () => setListening(false));
}

function route(){
  const id = location.hash.slice(1);
  const l = [...BOOKS.classics, ...BOOKS.nonfiction, ...BOOKS.buffett].find(x => x.id === id);
  if (l) return openDeck(l);
  closeDeck(id === "nonfiction" || id === "buffett" ? id : "classics");
}
window.addEventListener("hashchange", route);
const load = (file, s) => fetch(file).then(r => r.json()).then(d => d.map(b => ({...b, shelf: s})));
Promise.all([load("data/lessons.json", "classics"), load("data/nonfiction.json", "nonfiction").catch(() => []),
             load("data/buffett.json", "buffett").catch(() => [])])
  .then(([c, nf, bf]) => { BOOKS = {classics: c, nonfiction: nf, buffett: bf}; route(); })
  .catch(() => { $("grid").innerHTML = '<p class="note">The library could not load. Refresh the page to try again.</p>'; });
