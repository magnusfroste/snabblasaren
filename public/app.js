/* Snabbläsaren – läs en hel rad i taget. Statisk app, inga beroenden.
   Tränar läshastighet och läsförståelse med riktiga faktatexter. Lgr22 SV.4-6.1.1. */
(function () {
  "use strict";

  var TEXTER = window.TEXTER || [];

  /* ---------------- Kotten (SVG, egen figur, fem uttryck) ---------------- */
  var KOTTEN_FARG = "#b07d4b", KOTTEN_MORK = "#8a5f36", KOTTEN_OGON = "#2b2118";
  function kottenSvg(uttryck, klass) {
    var mun, ogen = "", extra = "";
    if (uttryck === "hejar") { mun = '<path d="M22 36 q8 8 16 0" fill="none" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round"/>'; }
    else if (uttryck === "firar") { mun = '<path d="M21 34 q9 12 18 0" fill="#fff"/><path d="M21 34 q9 12 18 0" fill="none" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round"/>'; extra = '<path d="M10 12 l3 6M50 12 l-3 6M30 6 v5" stroke="#e8a33d" stroke-width="2.2" stroke-linecap="round" fill="none"/>'; }
    else if (uttryck === "tanker") { mun = '<path d="M24 37 h11" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>'; ogen = '<circle cx="46" cy="24" r="4" fill="none" stroke="' + KOTTEN_MORK + '" stroke-width="1.6" opacity=".5"/>'; }
    else if (uttryck === "funderar") { mun = '<path d="M22 38 q8 -6 16 0" fill="none" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round"/>'; }
    else { mun = '<path d="M22 34 q8 8 16 0" fill="none" stroke="' + KOTTEN_OGON + '" stroke-width="2.4" stroke-linecap="round"/>'; }
    var oga = '<circle cx="23" cy="24" r="5.2" fill="#fff"/><circle cx="37" cy="24" r="5.2" fill="#fff"/>' +
      '<circle cx="24" cy="24.6" r="2.5" fill="' + KOTTEN_OGON + '"/><circle cx="36" cy="24.6" r="2.5" fill="' + KOTTEN_OGON + '"/>';
    return '<svg class="' + (klass || "kotten-svg") + '" viewBox="0 0 60 60" aria-hidden="true">' +
      extra +
      '<path d="M30 6 q9 4 12 12 q9 12 4 24 q-4 12 -16 14 q-12 -2 -16 -14 q-5 -12 4 -24 q3 -8 12 -12z" fill="' + KOTTEN_FARG + '"/>' +
      '<path d="M19 20 q11 -5 22 0M16 30 q14 -5 28 0M16 40 q14 -4 28 0" stroke="' + KOTTEN_MORK + '" stroke-width="1.7" fill="none" opacity=".85" stroke-linecap="round"/>' +
      oga + ogen + mun + '</svg>';
  }
  function fyllKotten(sel, uttryck) {
    var el = document.querySelector(sel);
    if (el) el.innerHTML = kottenSvg(uttryck);
  }

  /* ---------------- Ljud (WebAudio, skapas vid första gesten) ---------------- */
  var ac = null, ljudPa = true;
  function ljud(frekvens, längd, typ) {
    if (!ljudPa) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = typ || "sine"; o.frequency.value = frekvens;
      g.gain.value = 0.001;
      o.connect(g); g.connect(ac.destination);
      var t = ac.currentTime;
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + längd);
      o.start(t); o.stop(t + längd + 0.02);
    } catch (e) { /* ljud är ett plus, aldrig ett krav */ }
  }
  function säg(text) {
    if (!ljudPa) return;
          try { if (window.__rost && window.__rost(text, true)) return; } catch (e) { }
    try {
      if (!("speechSynthesis" in window) || !text) return;
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "sv-SE"; u.rate = 1.0; u.pitch = 1.05;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { /* tal är ett plus */ }
  }
  function event_(namn, varde) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); } catch (e) {}
  }

  /* ---------------- Tillstånd ---------------- */
  var SESSION_MS = 300000; // 5 minuter
  var MAX_W = 8;

  var S = {
    lage: "start",      // start | las | fraga | slut
    textIdx: 0,
    w: 2,               // ord per rad
    rader: [],
    radIdx: 0,
    omgang: 1,
    ratt: 0,
    fel: 0,
    stjarnor: 0,
    bästaW: 2,
    bästaOrdMin: 0,
    antalFragor: 0,
    auto: false,
    tempo: 4,           // 1..9
    tidKvar: SESSION_MS,
    totalaOrd: 0,
    senaste: 0,
    nastaTid: 0,
    startad: 0,
    markering: 0,       // 0 = ingen fråga markerad
    rättIdx: 0,
    senasteTextIdx: -1
  };

  function el(id) { return document.getElementById(id); }

  /* ---------------- Text- och radhantering ---------------- */
  function ord(s) { return s.trim().split(/\s+/); }

  function byggRader(text, w) {
    var o = ord(text), rader = [], i;
    for (i = 0; i < o.length; i += w) rader.push(o.slice(i, i + w).join(" "));
    return rader;
  }

  function valjText() {
    var kandidater = [];
    for (var i = 0; i < TEXTER.length; i++) if (i !== S.senasteTextIdx) kandidater.push(i);
    if (!kandidater.length) kandidater = TEXTER.map(function (_, i) { return i; });
    var val = kandidater[Math.floor(Math.random() * kandidater.length)];
    S.senasteTextIdx = val;
    return val;
  }

  /* ---------------- Visning ---------------- */
  function visaRad() {
    var rad = S.rader[S.radIdx] || "";
    el("radtext2").textContent = rad;
    var t = TEXTER[S.textIdx];
    el("radmal").textContent = t.titel + " · " + S.w + " ord per rad";
    el("radtext").textContent = "Rad " + (S.radIdx + 1) + "/" + S.rader.length;
    S.totalaOrd += ord(rad).length;
  }

  function visaStjarnor() {
    var s = "";
    for (var i = 0; i < S.stjarnor; i++) s += "★";
    el("stjarnor").textContent = s;
  }

  function tidUppdatera() {
    var andel = Math.max(0, S.tidKvar / SESSION_MS);
    el("tidfyll").style.width = (andel * 100).toFixed(1) + "%";
  }

  /* ---------------- Spelflöde ---------------- */
  function starta() {
    el("startskarm").hidden = true;
    el("spel").hidden = false;
    el("fragaoverlay").hidden = true;
    el("slutoverlay").hidden = true;
    S.textIdx = valjText();
    S.w = 2;
    S.omgang = 1;
    S.ratt = 0; S.fel = 0; S.stjarnor = 0;
    S.bästaW = 2; S.bästaOrdMin = 0; S.antalFragor = 0;
    S.tidKvar = SESSION_MS;
    S.totalaOrd = 0;
    S.lage = "las";
    S.radIdx = 0;
    S.nastaTid = 0;
    S.senaste = performance.now();
    S.startad = performance.now();
    S.rader = byggRader(TEXTER[S.textIdx].text, S.w);
    visaRad();
    visaStjarnor();
    tidUppdatera();
    pulsaNasta(true);
    säg("Läs en hel rad i taget. Håll blicken på punkten i mitten.");
    event_("round_start");
    event_("level", S.w);
  }

  function ordPerMinut() {
    var använd = Math.max(2000, SESSION_MS - S.tidKvar);
    var min = använd / 60000;
    return Math.round(S.totalaOrd / min);
  }

  function nasta() {
    if (S.lage !== "las") return;
    pulsaNasta(false);
    if (S.radIdx < S.rader.length - 1) {
      S.radIdx++;
      visaRad();
      if (S.auto) S.nastaTid = performance.now() + tempoMs();
    } else {
      // genomläsning klar
      if (S.w > S.bästaW) S.bästaW = S.w;
      visaFraga();
    }
  }

  function visaFraga() {
    S.lage = "fraga";
    S.markering = 0;
    var t = TEXTER[S.textIdx];
    // blanda alternativen
    var alt = t.fraga.alt.map(function (txt, i) { return { txt: txt, korrekt: i === t.fraga.ratt }; });
    for (var i = alt.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = alt[i]; alt[i] = alt[j]; alt[j] = tmp;
    }
    S.rättIdx = alt.findIndex(function (a) { return a.korrekt; });
    el("fragtext").textContent = t.fraga.q;
    var box = el("fragaalt");
    box.innerHTML = "";
    alt.forEach(function (a, i) {
      var b = document.createElement("button");
      b.textContent = a.txt;
      b.setAttribute("aria-label", a.txt);
      b.addEventListener("click", function () { svara(i); });
      box.appendChild(b);
    });
    el("fragasvar").textContent = "";
    el("fragaoverlay").hidden = false;
    fyllKotten(".kotten-fraga", "tanker");
    säg(t.fraga.q);
  }

  function svara(i) {
    if (S.lage !== "fraga" || S.markering) return;
    S.markering = 1;
    S.antalFragor++;
    var knappar = el("fragaalt").children;
    for (var k = 0; k < knappar.length; k++) knappar[k].disabled = true;
    if (i === S.rättIdx) {
      knappar[i].classList.add("rätt");
      S.stjarnor++; S.ratt++;
      el("fragasvar").textContent = "Rätt! Bra läst.";
      fyllKotten(".kotten-fraga", "firar");
      ljud(880, 0.18, "sine");
      säg("Rätt!");
      visaStjarnor();
      setTimeout(nastaOmgang, 1500);
    } else {
      knappar[i].classList.add("fel");
      knappar[S.rättIdx].classList.add("rätt");
      S.fel++;
      el("fragasvar").textContent = "Nästan – rätt svar är markerat. Ny chans!";
      fyllKotten(".kotten-fraga", "funderar");
      ljud(300, 0.22, "sine");
      säg("Nästan. Ny chans.");
      setTimeout(nastaOmgang, 2200);
    }
  }

  function nastaOmgang() {
    el("fragaoverlay").hidden = true;
    S.omgang++;
    if (S.w >= MAX_W) {
      // ny text när bredden är full – annars läses samma text om och om igen
      S.textIdx = valjText();
      S.w = 3;
    } else {
      S.w++;
    }
    S.rader = byggRader(TEXTER[S.textIdx].text, S.w);
    S.radIdx = 0;
    S.lage = "las";
    S.nastaTid = S.auto ? performance.now() + tempoMs() : 0;
    visaRad();
    pulsaNasta(true);
    event_("level", S.w);
  }

  function slut() {
    S.lage = "slut";
    el("fragaoverlay").hidden = true;
    var om = ordPerMinut();
    S.bästaOrdMin = om;
    el("slutordrad").textContent = S.bästaW;
    el("slutordmin").textContent = om;
    el("slutratt").textContent = S.ratt;
    var s = "";
    for (var i = 0; i < S.stjarnor; i++) s += "★";
    el("slutstjarnor").textContent = s || "–";
    el("slutoverlay").hidden = false;
    fyllKotten(".kotten-slut", S.stjarnor > 0 ? "firar" : "hejar");
    ljud(660, 0.2, "sine");
    setTimeout(function () { ljud(990, 0.28, "sine"); }, 160);
    säg("Rundan är klar! Du läste " + S.bästaW + " ord per rad.");
    var pct = S.antalFragor ? Math.round((S.ratt / S.antalFragor) * 100) : 0;
    event_("round_done", pct);
  }

  /* ---------------- Tempo och auto ---------------- */
  function tempoMs() {
    // 1 = långsamt (2400 ms/rad), 9 = snabbt (400 ms/rad)
    return 2400 - (S.tempo - 1) * 250;
  }

  function vaxlaAuto() {
    S.auto = !S.auto;
    el("auto").setAttribute("aria-pressed", S.auto ? "true" : "false");
    el("tempobox").hidden = !S.auto;
    S.nastaTid = S.auto ? performance.now() + tempoMs() : 0;
  }

  /* ---------------- Puls som visar kontrollen ---------------- */
  var pulsat = false;
  function pulsaNasta(pa) {
    var knapp = el("nasta");
    if (!knapp) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (pa && !pulsat) { knapp.classList.add("pulsa"); pulsat = true; }
    else if (!pa) knapp.classList.remove("pulsa");
  }

  /* ---------------- Klocka: RAF + watchdog ---------------- */
  var senasteFrame = 0;
  function tick(now) {
    now = now || performance.now();
    if (S.lage === "las" || S.lage === "fraga") {
      if (S.startad) {
        S.tidKvar = SESSION_MS - (now - S.startad);
      }
      tidUppdatera();
      if (S.tidKvar <= 0) { if (S.lage !== "slut") slut(); return; }
      if (S.auto && S.lage === "las" && S.nastaTid && now >= S.nastaTid) { nasta(); }
    }
  }
  function ram(now) { senasteFrame = now; tick(now); requestAnimationFrame(ram); }
  setInterval(function () {
    if (document.hidden) return;
    if (performance.now() - senasteFrame > 320) tick(performance.now());
  }, 100);

  /* ---------------- Ljudknapp och hjälp ---------------- */
  function ritaLjudikon(pa) {
    el("ljudikon").innerHTML = pa
      ? '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6"/>'
      : '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l4 6M21 9l-4 6"/>';
  }
  function vaxlaLjud() {
    ljudPa = !ljudPa;
    ritaLjudikon(ljudPa);
    el("ljud").setAttribute("aria-label", ljudPa ? "Ljud på" : "Ljud av");
    if (!ljudPa) {
      try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
      event_("sound_off");
    } else { ljud(660, 0.12, "sine"); }
  }

  /* ---------------- Start ---------------- */
  function init() {
    fyllKotten(".kotten-hud", "glad");
    ritaLjudikon(true);
    el("spela").addEventListener("click", starta);
    el("nasta").addEventListener("click", nasta);
    el("auto").addEventListener("click", vaxlaAuto);
    el("ljud").addEventListener("click", vaxlaLjud);
    el("igen").addEventListener("click", function () {
      el("slutoverlay").hidden = true;
      starta();
    });
    el("hjalp").addEventListener("click", function () {
      el("hjalpoverlay").hidden = false;
      event_("hint");
    });
    el("hjalpstang").addEventListener("click", function () { el("hjalpoverlay").hidden = true; });
    el("temposlider").addEventListener("input", function () {
      S.tempo = Number(this.value);
      if (S.auto) S.nastaTid = performance.now() + tempoMs();
    });
    // hela läsrutan går att trycka på
    el("lasruta").addEventListener("click", nasta);
    // tangentbord
    window.addEventListener("keydown", function (e) {
      if (S.lage !== "las") return;
      if (e.key === " " || e.key === "ArrowRight" || e.key === "Enter") { e.preventDefault(); nasta(); }
    });
    requestAnimationFrame(ram);
  }

  /* ---------------- Test-API (används av autopiloten i verifieringen) ---------------- */
  window.__snabblasaren = {
    S: S,
    starta: starta,
    nasta: nasta,
    svara: svara,
    tick: tick,
    byggRader: byggRader,
    valjText: valjText,
    ord: ord,
    ordPerMinut: ordPerMinut,
    sattText: function (i) { S.senasteTextIdx = i; },
    // kör en hel session utan att vänta: stega klockan, tryck Nästa, svara rätt, upprepa
    autoSession: function (maxSteg) {
      maxSteg = maxSteg || 3000;
      var t = performance.now(), steg = 0;
      while (S.lage !== "slut" && steg < maxSteg) {
        steg++;
        t += 600;              // 600 ms spelad tid per steg
        tick(t);
        if (S.lage === "slut") break;
        if (S.lage === "las") nasta();
        else if (S.lage === "fraga") { svara(S.rättIdx); nastaOmgang(); }
      }
      return { steg: steg, lage: S.lage, w: S.w, bästaW: S.bästaW, ratt: S.ratt,
               fragor: S.antalFragor, stjarnor: S.stjarnor, ordmin: ordPerMinut(), tidKvar: Math.round(S.tidKvar) };
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
