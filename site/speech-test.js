"use strict";
// Speech test: tries the browser's speech voices several ways and shows what each one did, so read-aloud
// problems on a particular phone can be diagnosed. Not linked from the site; open /speech-test.html.
const $ = id => document.getElementById(id);
const S = window.speechSynthesis;
const results = {};
const EN = "This is a test of reading aloud.", HE = "זוהי בדיקה של הקראה בקול.";
const TESTS = [
  ["he", "Hebrew, language only (he-IL)", HE, {lang: "he-IL"}],
  ["en", "English, language only (en-US)", EN, {lang: "en-US"}],
  ["enGB", "English, language only (en-GB)", EN, {lang: "en-GB"}],
  ["plain", "English, nothing set (phone default)", EN, {}],
];

function summary(){
  const vs = S ? S.getVoices() : [];
  $("sum").textContent = [
    "UA: " + navigator.userAgent,
    "speechSynthesis: " + (S ? "yes" : "NO"),
    "voices: " + vs.length + " (English: " + vs.filter(v => /^en/i.test(v.lang)).length + ", Hebrew: " + vs.filter(v => /^(he|iw)/i.test(v.lang)).length + ")",
    ...Object.entries(results).map(([k, v]) => k + ": " + v),
  ].join("\n");
}

function run(key, text, opts, out){
  if (!S) { out.textContent = "This browser has no speech support."; return; }
  if (S.speaking || S.pending) S.cancel();
  const u = new SpeechSynthesisUtterance(text);
  if (opts.lang) u.lang = opts.lang;
  if (opts.voice) u.voice = opts.voice;
  const t0 = performance.now(), log = [];
  const note = s => { log.push(s + " @" + Math.round(performance.now() - t0) + "ms"); out.textContent = log.join(" → "); results[key] = log.join(" → "); summary(); };
  u.onstart = () => note("started");
  u.onend = () => note("finished");
  u.onerror = e => note("ERROR " + (e.error || "?"));
  note("asked");
  S.speak(u);
  setTimeout(() => { if (log.length === 1) note("no response after 5s"); }, 5000);
}

function button(key, label, text, opts, host){
  const row = document.createElement("div"); row.className = "row";
  const b = document.createElement("button"); b.type = "button"; b.textContent = label;
  const out = document.createElement("span"); out.className = "out"; out.textContent = "not tried";
  b.onclick = () => run(key, text, opts, out);
  row.append(b, out); host.appendChild(row);
}

TESTS.forEach(([k, label, text, opts]) => button(k, label, text, opts, $("tests")));

function listVoices(){
  if (!S) { $("vinfo").textContent = "No speech support in this browser."; summary(); return; }
  const vs = S.getVoices(), mine = vs.filter(v => /^(en|he|iw)/i.test(v.lang));
  $("vinfo").textContent = vs.length + " voices in all; the English and Hebrew ones are below (tap to try one).";
  $("voices").innerHTML = "";
  mine.slice(0, 40).forEach((v, i) => button("voice " + v.name, `${v.name} · ${v.lang}${v.localService === false ? " · online" : ""}${v.default ? " · default" : ""}`,
    /^en/i.test(v.lang) ? EN : HE, {voice: v, lang: v.lang}, $("voices")));
  summary();
}
listVoices();
if (S) S.onvoiceschanged = listVoices;
