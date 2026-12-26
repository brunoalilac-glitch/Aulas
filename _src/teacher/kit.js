
/* ================= TOOLKIT: verbs · questions in motion · numbers · alphabet · places (Dec 2026) =================
   Opens over anything (hub home, a lesson, the student page). Its own clicks and keys never reach the hub. */
const TK = { sec: "verbs", verb: null, vt: "all", vcat: "all", vq: "", qp: 0, qe: 0, qm: "aff", n: 2026, nmode: "num", uk: false, pp: "in", quiz: false };
const TK_SECS = [["verbs", "Verbs", "Verbos"], ["qs", "Questions", "Perguntas"], ["num", "Numbers", "Números"], ["abc", "Alphabet", "Alfabeto"], ["place", "Places", "Preposições"]];
const kesc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function kSay(t) { try { if (typeof say === "function") return say(t); const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { } }
const kSpk = (t, cls = "") => `<button class="ksp ${cls}" data-ksay="${kesc(t)}" title="Listen" aria-label="Listen">${kic("speaker-high")}</button>`;
const kDark = () => (typeof S !== "undefined" && S.theme === "light") ? false : (typeof S !== "undefined");

function kitOpen(sec) {
  if (sec) TK.sec = sec;
  let el = document.getElementById("kit");
  if (!el) {
    el = document.createElement("div"); el.id = "kit"; el.className = "kit"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Toolkit");
    document.body.appendChild(el);
    el.addEventListener("click", kitClick); el.addEventListener("input", kitInput); el.addEventListener("change", kitInput);
  }
  el.classList.toggle("kdark", typeof SALA_DARK !== "undefined" ? SALA_DARK() : kDark());
  document.body.classList.add("kit-on"); kitRender(true);
  requestAnimationFrame(() => el.classList.add("on"));
}
function kitClose() { const el = document.getElementById("kit"); if (!el) return; el.classList.remove("on"); document.body.classList.remove("kit-on"); setTimeout(() => { if (!el.classList.contains("on")) el.remove(); }, 260); try { speechSynthesis.cancel(); } catch (e) { } }
const kitIsOpen = () => !!document.querySelector("#kit.on");

function kitRender(first) {
  const el = document.getElementById("kit"); if (!el) return;
  const body = { verbs: kvView, qs: kqView, num: knView, abc: kaView, place: kpView }[TK.sec]();
  el.innerHTML = `<div class="kbar"><span class="kname">Toolkit</span>
      <nav class="knav">${TK_SECS.map(([k, en, pt], i) => `<button class="${k === TK.sec ? "on" : ""}" data-ksec="${k}"><i>0${i + 1}</i><span>${en}</span></button>`).join("")}</nav>
      <button class="kx" data-kclose aria-label="Close">${kic("x")}</button></div>
    <div class="kbody" id="kbody"><div class="kin kin-${TK.sec}">${body}</div></div>`;
  kitAfter(first);
}
function kitAfter() {
  if (TK.sec === "qs") kqDraw(true);
  if (TK.sec === "place") kpDraw(true);
  if (TK.sec === "verbs" && TK.verb) kvAnimate();
}

/* ================= VERBS ================= */
function kvList() {
  const q = TK.vq.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return KVERBS.filter(v => (TK.vt === "all" || (TK.vt === "irr") === !v.reg) && (TK.vcat === "all" || v.cat === TK.vcat) &&
    (!q || (v.b + " " + v.p + " " + v.pp + " " + v.pt).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(q)));
}
function kvView() {
  if (TK.verb) return kvDetail(KVERBS.find(v => v.b === TK.verb));
  if (TK.vt === "pat") return kvPatterns();
  const list = kvList();
  const cats = TK.vcat === "all" ? KV_CATS : KV_CATS.filter(c => c[0] === TK.vcat);
  const groups = cats.map(([k, en, pt]) => { const vs = list.filter(v => v.cat === k); return vs.length ? `<section class="kvg"><h4>${en}<small>${pt}</small></h4><div class="kvw">${vs.map(v => `<button class="kvb ${v.reg ? "" : "irr"}" data-kv="${v.b}">${v.b}</button>`).join("")}</div></section>` : ""; }).join("");
  return `<header class="khead"><h2>Verbs</h2><p>${KVERBS.length} common verbs. Click a verb to see its past, its participle and two real sentences.<span class="kpt">Clique num verbo pra ver o passado, o particípio e frases de exemplo.</span></p></header>
    <div class="kvtools"><div class="kseg">${[["all", "All"], ["irr", "Irregular"], ["reg", "Regular"], ["pat", "Patterns"]].map(([k, t]) => `<button class="${TK.vt === k ? "on" : ""}" data-kvt="${k}">${t}</button>`).join("")}</div>
      <label class="ksearch">${kic("magnifying-glass")}<input id="kvq" type="search" placeholder="Find a verb, in English or Portuguese" value="${kesc(TK.vq)}" autocomplete="off"></label></div>
    <div class="kcats"><button class="${TK.vcat === "all" ? "on" : ""}" data-kvc="all">Every group</button>${KV_CATS.map(([k, en]) => `<button class="${TK.vcat === k ? "on" : ""}" data-kvc="${k}">${en}</button>`).join("")}</div>
    <p class="kkey"><span class="kdot"></span> irregular verb</p>
    <div class="kvlist">${groups || `<p class="kempty">No verb found. Try another word.</p>`}</div>`;
}
function kvForm(v, which) {
  const val = v[which];
  if (which === "b") return `<span class="kvf-w">${kesc(val)}</span>`;
  const sp = kvSpell(v);
  if (sp && v.reg) return `<span class="kvf-w"><span class="kst">${kesc(val.slice(0, sp[2]))}</span><span class="kend">${kesc(val.slice(sp[2]))}</span></span>`;
  return `<span class="kvf-w">${kesc(val)}</span>`;
}
function kvDetail(v) {
  if (!v) { TK.verb = null; return kvView(); }
  const list = kvList(), k = list.indexOf(v), prev = list[k - 1], next = list[k + 1];
  const pat = kvPattern(v), sp = kvSpell(v), snd = v.ed ? KV_SOUND[v.ed] : null;
  const sent = s => s.replace(/\*([^*]+)\*/g, "<b>$1</b>");
  const plain = s => s.replace(/\*/g, "");
  const same = pat ? KVERBS.filter(x => x !== v && kvPattern(x) === pat).slice(0, 10) : KVERBS.filter(x => x !== v && x.reg && x.ed === v.ed).slice(0, 10);
  const forms = [["b", "Base form", "forma base"], ["p", "Past simple", "passado"], ["pp", "Past participle", "particípio"]];
  return `<div class="kvd">
    <div class="kvd-nav"><button class="klink" data-kvback>${kic("arrow-left")} All verbs</button><span class="kfill"></span>
      ${prev ? `<button class="klink" data-kv="${prev.b}">${kic("caret-left")} ${prev.b}</button>` : ""}${next ? `<button class="klink" data-kv="${next.b}">${next.b} ${kic("caret-right")}</button>` : ""}</div>
    <div class="kvd-top"><h2>${kesc(v.b)}</h2><span class="kvd-pt">${kesc(v.pt)}</span><span class="ktag ${v.reg ? "reg" : "irr"}">${v.reg ? "Regular" : "Irregular"}</span></div>
    <div class="kvd-forms">${forms.map(([f, en, pt], i) => `<div class="kvf" style="--i:${i}"><span class="klab">${en}<small>${pt}</small></span>${kvForm(v, f)}${kSpk(v[f].replace(" / ", ", "))}</div>${i < 2 ? `<span class="kvarrow" style="--i:${i}"></span>` : ""}`).join("")}</div>
    <div class="kvd-ex">
      <div class="kvs"><span class="klab">Past simple</span><p>${sent(kesc(v.s1))}</p>${kSpk(plain(v.s1))}</div>
      <div class="kvs"><span class="klab">Present perfect</span><p>${sent(kesc(v.s2))}</p>${kSpk(plain(v.s2))}</div>
    </div>
    <div class="kvd-notes">
      ${pat ? `<div class="kvn"><span class="klab">Pattern</span><b>${KV_PATTERNS[pat][0]}</b><p>${KV_PATTERNS[pat][1]}</p></div>` : ""}
      ${sp ? `<div class="kvn"><span class="klab">Spelling</span><b>${kesc(v.b)} ${sp[0]}</b><p>${sp[1]}</p></div>` : ""}
      ${snd ? `<div class="kvn"><span class="klab">Sound of -ed</span><b>${snd[0]} · ${kesc(snd[2])}</b><p>${snd[1]} ${snd[3]}</p></div>` : ""}
      ${v.note ? `<div class="kvn"><span class="klab">Tip</span><p>${kesc(v.note)}</p></div>` : ""}
    </div>
    ${same.length ? `<div class="kvmore"><span class="klab">${pat ? "Same pattern" : "Same -ed sound"}</span><div class="kvw">${same.map(x => `<button class="kvb ${x.reg ? "" : "irr"}" data-kv="${x.b}">${x.b}${pat ? `<small>${x.p} · ${x.pp}</small>` : `<small>${x.p}</small>`}</button>`).join("")}</div></div>` : ""}
  </div>`;
}
function kvAnimate() {
  const el = document.querySelector("#kit .kvd"); if (!el) return;
  el.classList.remove("go"); void el.offsetWidth; el.classList.add("go");
}
function kvPatterns() {
  const irr = KVERBS.filter(v => !v.reg);
  return `<header class="khead"><h2>Verbs</h2><p>Irregular verbs look random, but most of them follow one of five patterns.<span class="kpt">Os irregulares parecem aleatórios, mas quase todos seguem um destes padrões.</span></p></header>
    <div class="kvtools"><div class="kseg">${[["all", "All"], ["irr", "Irregular"], ["reg", "Regular"], ["pat", "Patterns"]].map(([k, t]) => `<button class="${TK.vt === k ? "on" : ""}" data-kvt="${k}">${t}</button>`).join("")}</div></div>
    <div class="kpats">${Object.entries(KV_PATTERNS).map(([k, [t, d, e]], i) => { const vs = irr.filter(v => kvPattern(v) === k); return `<section class="kpat"><div class="kpat-h"><i>${String.fromCharCode(65 + i)}</i><div><h4>${t}</h4><p>${d}</p></div><span class="kpat-e">${e}</span></div>
      <div class="kpat-l">${vs.map(v => `<button class="kpv" data-kv="${v.b}"><b>${v.b}</b><span>${v.p}</span><span>${v.pp}</span></button>`).join("")}</div></section>`; }).join("")}
      <section class="kpat"><div class="kpat-h"><i>+</i><div><h4>Regular verbs</h4><p>Todos ganham -ED. O que muda é o som: /t/, /d/ ou /ɪd/.</p></div><span class="kpat-e">work · worked · worked</span></div>
      <div class="ksnd">${Object.entries(KV_SOUND).map(([k, [ipa, d, ex, w]]) => `<div class="ksnd-c"><b>${ipa}</b><p>${d}<br><small>${w}</small></p><div class="kvw">${KVERBS.filter(v => v.ed === k).slice(0, 8).map(v => `<button class="kvb" data-kv="${v.b}">${v.p}</button>`).join("")}</div></div>`).join("")}</div></section>
    </div>`;
}

/* ================= QUESTIONS IN MOTION ================= */
function kqTokens(str) { return str.trim().split(/ +(?=\+?[a-z]:)/).map(t => { const g = t[0] === "+"; if (g) t = t.slice(1); return { k: t[0], t: t.slice(2).trim(), g }; }); }
function kqState() { const P = KQ[TK.qp], ex = P.ex[TK.qe % P.ex.length]; return { P, D: P.make(ex) }; }
function kqView() {
  const { P } = kqState(), L = P.labels || { aff: "Statement", q: "Question", neg: "Negative" };
  return `<header class="khead"><h2>Questions</h2><p>Watch the words move. Each pattern shows what changes when a sentence becomes a question or a negative.<span class="kpt">Veja as palavras se mexendo: o que muda quando a frase vira pergunta ou negativa.</span></p></header>
    <div class="kq"><nav class="kqnav">${KQ.map((p, i) => `<button class="${i === TK.qp ? "on" : ""}" data-kqp="${i}"><b>${p.t}</b><small>${p.pt}</small></button>`).join("")}</nav>
      <div class="kqmain">
        <div class="kqmodes"><div class="kseg">${["aff", "q", "neg"].map(m => `<button class="${TK.qm === m ? "on" : ""}" data-kqm="${m}"><i>${{ aff: "+", q: "?", neg: "−" }[m]}</i>${L[m]}</button>`).join("")}</div>
          <span class="kfill"></span><button class="klink" data-kqe>${kic("arrows-clockwise")} Another example</button><button class="ksp big" data-kqsay title="Listen" aria-label="Listen">${kic("speaker-high")}</button></div>
        <div class="kqstage"><div class="kqline" id="kqline"></div></div>
        <div class="kqlegend"><span class="r-s">subject</span><span class="r-a">helper</span><span class="r-v">verb</span><span class="r-x">ending</span></div>
        <p class="kqcap" id="kqcap"></p><p class="kqshort" id="kqshort"></p>
      </div></div>`;
}
function kqText(toks) { return toks.map((t, i) => (i && !t.g && t.k !== "p" ? " " : "") + t.t).join(""); }
function kqDraw(reset, from) {
  const box = document.getElementById("kqline"); if (!box) return;
  const { P, D } = kqState(), toks = kqTokens(D[TK.qm]);
  const merges = Object.assign({}, D.merge || {}, D.merge2 || {});
  const role = k => ({ s: "s", v: "v", a: "a", b: "a", m: "a", x: "x", n: "a", w: "w" }[k] || "o");
  const old = reset ? [] : [...box.children].filter(c => c.dataset.k);
  const first = {}; const br = box.getBoundingClientRect();
  old.forEach(c => { const r = c.getBoundingClientRect(); first[c.dataset.k] = { x: r.left - br.left, y: r.top - br.top, w: r.width, h: r.height, t: c.textContent }; });
  const keep = {}; old.forEach(c => keep[c.dataset.k] = c);
  const newKeys = new Set(toks.map(t => t.k));
  const leaving = old.filter(c => !newKeys.has(c.dataset.k));
  if (reset) box.innerHTML = "";
  const frag = [];
  toks.forEach(t => {
    let el = keep[t.k];
    if (!el) { el = document.createElement("span"); el.dataset.k = t.k; el.className = "kt enter"; }
    else el.classList.remove("enter");
    el.classList.toggle("kgl", t.g); el.classList.toggle("kpn", t.k === "p");
    el.className = el.className.replace(/\br-\w+/g, "").trim() + " r-" + role(t.k);
    const changed = el.dataset.t != null && el.dataset.t !== t.t; el.dataset.t = t.t; el.textContent = t.t; if (changed) el.classList.add("chg"); else el.classList.remove("chg");
    frag.push(el);
  });
  leaving.forEach(c => c.remove());
  frag.forEach(el => box.appendChild(el));
  const br2 = box.getBoundingClientRect();
  const ease = "cubic-bezier(.2,.75,.25,1)";
  frag.forEach(el => {
    const f = first[el.dataset.k], r = el.getBoundingClientRect();
    if (f && !reset) {
      const dx = f.x - (r.left - br2.left), dy = f.y - (r.top - br2.top);
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "translate(0,0)" }], { duration: 760, easing: ease });
      if (el.classList.contains("chg")) el.animate([{ color: "var(--kac)" }, { color: "var(--kac)", offset: .7 }, {}], { duration: 1200 });
    } else if (!reset) {
      el.animate([{ transform: "translateY(-46px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 620, delay: 260, easing: "cubic-bezier(.3,1.4,.5,1)", fill: "backwards" });
    } else el.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 40 * frag.indexOf(el), easing: ease, fill: "backwards" });
  });
  /* leaving words: fly into the word that takes their job, or drop away */
  if (!reset) leaving.forEach(c => {
    const f = first[c.dataset.k]; const g = c.cloneNode(true); g.classList.add("kgh"); g.style.left = f.x + "px"; g.style.top = f.y + "px"; box.appendChild(g);
    const tk = merges[c.dataset.k], tgt = tk && box.querySelector(`.kt[data-k="${tk}"]:not(.kgh)`);
    if (tgt) {
      const r = tgt.getBoundingClientRect(), tx = r.left - br2.left + r.width * .6 - f.x - f.w / 2, ty = r.top - br2.top - f.y;
      g.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${tx * .5}px,${ty - 70}px) scale(1.15)`, opacity: 1, offset: .45 }, { transform: `translate(${tx}px,${ty}px) scale(.55)`, opacity: 0 }], { duration: 1000, delay: 120, easing: "cubic-bezier(.45,0,.3,1)", fill: "both" }).onfinish = () => g.remove();
      tgt.animate([{ transform: "scale(1)" }, { transform: "scale(1)", offset: .7 }, { transform: "scale(1.16)", offset: .85 }, { transform: "scale(1)" }], { duration: 1150 });
      tgt.animate([{ boxShadow: "inset 0 -.12em 0 transparent" }, { boxShadow: "inset 0 -.12em 0 transparent", offset: .75 }, { boxShadow: "inset 0 -.5em 0 var(--khl)" }, { boxShadow: "inset 0 -.12em 0 transparent" }], { duration: 2000 });
    } else g.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(40px) rotate(8deg)", opacity: 0 }], { duration: 560, easing: "ease-in", fill: "both" }).onfinish = () => g.remove();
  });
  const cap = document.getElementById("kqcap"), sh = document.getElementById("kqshort");
  const txt = TK.qm === "aff" ? (P.id === "wh" ? "Uma frase comum, com a informação no fim." : "A frase afirmativa: sujeito, verbo e o resto.") : P.cap[TK.qm];
  if (cap) { cap.textContent = txt; if (!reset) cap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 300, fill: "backwards" }); }
  if (sh) sh.innerHTML = TK.qm === "q" && D.short ? `<span class="klab">Short answers</span> ${kesc(D.short.replace(/(Yes|No), you /g, "$1, I "))}` : "";
}

/* ================= NUMBERS ================= */
function knRead() {
  const n = TK.n;
  if (TK.nmode === "ord") return [n + knSuf(n), knOrd(n)];
  if (TK.nmode === "year") return [String(n), knYear(n) || knWords(n)];
  return [n.toLocaleString("en-US"), knWords(n, TK.uk)];
}
function knView() {
  const [fig, words] = knRead();
  const pairs = [13, 14, 15, 16, 17, 18, 19];
  const stress = (w, end) => end ? w.replace(/(teen)$/, "<b>$1</b>") : w.replace(/^(\w+?)(ty)$/, "<b>$1</b>$2");
  return `<header class="khead"><h2>Numbers</h2><p>Type any number, tap a square, or test the ones everybody mixes up.<span class="kpt">Digite um número, toque num quadrado ou teste os que todo mundo confunde.</span></p></header>
    <div class="kn">
      <div class="knr"><div class="knr-in"><input id="knin" inputmode="numeric" autocomplete="off" value="${kesc(TK.nmode === "ord" ? TK.n : String(TK.n))}" aria-label="Number"><span class="knfig" id="knfig">${TK.nmode === "ord" ? knSuf(TK.n) : ""}</span></div>
        <p class="knw" id="knw">${kesc(words)}</p>
        <div class="knctl"><div class="kseg">${[["num", "Number"], ["year", "Year"], ["ord", "Ordinal"]].map(([k, t]) => `<button class="${TK.nmode === k ? "on" : ""}" data-knm="${k}">${t}</button>`).join("")}</div>
          ${TK.nmode === "num" ? `<label class="kchk"><input type="checkbox" id="knuk" ${TK.uk ? "checked" : ""}> British "and"</label>` : ""}
          <span class="kfill"></span><button class="klink" data-knd="-1">−1</button><button class="klink" data-knd="1">+1</button><button class="klink" data-knrand>${kic("shuffle")} Random</button><button class="ksp big" data-knsay aria-label="Listen">${kic("speaker-high")}</button></div>
        ${TK.nmode === "year" ? `<p class="knote">Anos se leem em pares: 19 · 99 = nineteen ninety-nine. De 2000 a 2009: two thousand (and) five.</p>` : TK.nmode === "ord" ? `<p class="knote">Datas: July 4th = July fourth, ou the fourth of July.</p>` : `<p class="knote">No inglês americano não tem "and": one hundred twenty. No britânico: one hundred and twenty.</p>`}
      </div>
      <section class="kns"><h4>Teens or tens?<small>A força da palavra muda: thir<b>TEEN</b> × <b>THIR</b>ty</small></h4>
        <div class="kpairs">${pairs.map(t => `<div class="kpair"><button data-knset="${t}"><span>${t}</span><em>${stress(KN_ONES[t], 1)}</em></button><button data-knset="${(t - 10) * 10}"><span>${(t - 10) * 10}</span><em>${stress(KN_TENS[t - 10], 0)}</em></button></div>`).join("")}</div>
        <div class="kquiz" id="knquiz"><button class="kbtn" data-knquiz>${kic("play")} Test me</button><span class="kquiz-m" id="knqm">Listen and choose the number you hear.</span></div></section>
      <section class="kns"><h4>0 to 100<small>Toque pra ouvir</small></h4>
        <div class="kgrid">${Array.from({ length: 101 }, (_, i) => `<button data-knset="${i}" class="${i === TK.n && TK.nmode === "num" ? "on" : ""}">${i}</button>`).join("")}</div></section>
      <section class="kns"><h4>Ordinals<small>Pra datas, andares e posições</small></h4>
        <div class="kgrid ord">${Array.from({ length: 31 }, (_, i) => `<button data-knord="${i + 1}" class="${i + 1 === TK.n && TK.nmode === "ord" ? "on" : ""}">${i + 1}<sup>${knSuf(i + 1)}</sup></button>`).join("")}</div></section>
    </div>`;
}
function knUpdate(speak) {
  const [fig, words] = knRead(); const f = document.getElementById("knfig"), w = document.getElementById("knw");
  if (f) f.textContent = TK.nmode === "ord" ? knSuf(TK.n) : "";
  if (w) { w.textContent = words; w.animate([{ opacity: .2, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 300 }); }
  document.querySelectorAll("#kit .kgrid button").forEach(b => b.classList.toggle("on", TK.nmode === "ord" ? +b.dataset.knord === TK.n : TK.nmode === "num" && +b.dataset.knset === TK.n));
  if (speak) kSay(TK.nmode === "num" ? knWords(TK.n) : words.replace(/-/g, " "));
}

/* ================= ALPHABET ================= */
function kaSplit(pt, en) {
  const n = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let i = 0; while (i < pt.length && i < en.length && n(pt[i]) === n(en[i]) && pt[i] === en[i]) i++;
  return [en.slice(0, i), pt.slice(i), en.slice(i)];
}
function kaTile([L, pt, en, ref]) {
  const [keep, old, nw] = kaSplit(pt, en);
  return `<button class="kal" data-kal="${L}"><b>${L}</b><span class="kam"><span class="kk">${kesc(keep)}</span><span class="ko">${kesc(old)}</span><span class="kn2">${kesc(nw)}</span></span><small class="kapt">${kesc(pt)}</small>${ref ? `<em>${kesc(ref)}</em>` : ""}</button>`;
}
function kaView() {
  return `<header class="khead"><h2>Alphabet</h2><p>The letters in families. Each family changes the same way from Portuguese to English.<span class="kpt">As letras em famílias. Cada família muda do mesmo jeito do português pro inglês. A pronúncia está escrita do jeito brasileiro.</span></p></header>
    <div class="ka">${KA_FAM.map(F => `<section class="kfam kf-${F.k}"><div class="kfam-h"><div><h4>${F.t}</h4><p>${F.d}</p></div>${F.k !== "solo" ? `<button class="kbtn ghost" data-kfam="${F.k}">${kic("play")} Show the change</button>` : ""}</div>
      <div class="kfam-l">${F.L.map(kaTile).join("")}</div></section>`).join("")}
      <section class="kfam kspell"><div class="kfam-h"><div><h4>Spell it</h4><p>Digite um nome ou uma palavra e ouça letra por letra.</p></div></div>
        <div class="kspell-in"><input id="kspin" placeholder="Your name" autocomplete="off" maxlength="18"><button class="kbtn" data-kspell>${kic("play")} Spell</button></div>
        <div class="kspell-out" id="kspout"></div>
        <p class="knote"><b>Não confunda:</b> E (i) × I (ai) · G (dji) × J (djei) · A (ei) × E (i)</p></section>
    </div>`;
}
function kaMorph(btns) {
  btns.forEach((b, i) => setTimeout(() => {
    b.classList.remove("morph"); b.classList.add("kpt0"); void b.offsetWidth;
    setTimeout(() => { b.classList.remove("kpt0"); b.classList.add("morph"); kSay(KA_SAY[b.dataset.kal]); }, 420);
  }, i * 900));
}
function kaSpell() {
  const inp = document.getElementById("kspin"), out = document.getElementById("kspout"); if (!inp || !out) return;
  const all = {}; KA_FAM.forEach(F => F.L.forEach(l => all[l[0]] = l));
  const ls = inp.value.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z]/g, "").split("");
  out.innerHTML = ls.map(l => `<span class="ksl"><b>${l}</b><small>${kesc(all[l][2])}</small></span>`).join("");
  const sp = [...out.children]; clearTimeout(kaSpell.t); let i = 0;
  const step = () => { sp.forEach(x => x.classList.remove("on")); if (i >= sp.length) return; sp[i].classList.add("on"); kSay(KA_SAY[ls[i]]); i++; kaSpell.t = setTimeout(step, 820); };
  step();
}

/* ================= PLACES ================= */
const KP_POS = { /* ball x, y, scale, layer · box shift · lift */
  in: [318, 176, 1, "in"], on: [318, 150, 1, ""], under: [318, 274, 1, ""], above: [318, 66, 1, ""],
  "next to": [478, 274, 1, ""], between: [310, 274, 1, ""], behind: [356, 146, .82, "behind"], "in front of": [272, 304, 1.18, ""],
};
function kpView() {
  return `<header class="khead"><h2>Places</h2><p>Where is the ball? Tap a word and watch it move.<span class="kpt">Onde está a bola? Toque numa preposição e veja.</span></p></header>
    <div class="kp"><div class="kpwords">${KP.map(([p]) => `<button data-kpp="${p}" class="${TK.pp === p ? "on" : ""}">${p}</button>`).join("")}</div>
      <div class="kpstage"><svg viewBox="0 0 600 360" class="kpsvg" aria-hidden="true">
        <defs>
          <mask id="kpmIn" maskUnits="userSpaceOnUse"><rect x="0" y="0" width="600" height="360" fill="#fff"/><polygon points="225,190 375,190 375,300 225,300" fill="#000"/><polygon points="375,190 415,162 415,272 375,300" fill="#000"/></mask>
          <mask id="kpmBh" maskUnits="userSpaceOnUse"><rect x="0" y="0" width="600" height="360" fill="#fff"/><polygon points="225,190 265,162 415,162 415,272 375,300 225,300" fill="#000"/></mask>
        </defs>
        <line x1="40" y1="300" x2="560" y2="300" class="kpground"/>
        <g id="kpbox2" class="kpboxg">${kpBox()}</g>
        <g id="kpbox" class="kpboxg">${kpBox(true)}</g>
        <g id="kpwrap"><ellipse id="kpbsh" cx="0" cy="0" rx="30" ry="6" class="kpshadow"/><g id="kpball" class="kpball"><circle r="26" class="kpb"/><path d="M-14,-9 A16,16 0 0 1 -3,-17" class="kpbhl"/></g></g>
      </svg></div>
      <div class="kpsent"><p id="kpsent"></p><p class="kpt" id="kppt"></p><div class="kpctl"><button class="ksp big" data-kpsay aria-label="Listen">${kic("speaker-high")}</button><button class="kbtn ghost" data-kpquiz>${kic("shuffle")} ${TK.quiz ? "Next one" : "Quiz me"}</button>${TK.quiz ? `<button class="klink" data-kpshow>${kic("eye")} Show the answer</button>` : ""}</div></div>
    </div>`;
}
function kpBox(main) {
  return `<polygon points="375,190 415,162 415,272 375,300" class="kpside"/>
    ${main ? `<polygon points="225,190 265,162 415,162 375,190" class="kpinside"/><polygon points="236,186 268,166 404,166 372,186" class="kpinside2"/>` : ""}
    <polygon points="225,190 265,162 415,162 375,190" class="kplid ${main ? "lid" : ""}"/>
    <rect x="225" y="190" width="150" height="110" class="kpfront"/>
    <path d="M300,190 L300,300" class="kptape"/>`;
}
function kpDraw(first) {
  const p = TK.pp, [x, y, s, layer] = KP_POS[p];
  const ball = document.getElementById("kpball"), box = document.getElementById("kpbox"), box2 = document.getElementById("kpbox2"), sh = document.getElementById("kpbsh"); if (!ball) return;
  const lift = p === "under" ? -96 : 0, sx = p === "between" ? -150 : 0;
  box.style.transform = `translate(${sx}px, ${lift}px)`;
  box2.style.transform = `translate(${p === "between" ? 130 : 280}px, 0)`; box2.style.opacity = p === "between" ? 1 : 0;
  box.classList.toggle("open", p === "in");
  const wrap = document.getElementById("kpwrap"); wrap.setAttribute("mask", "");
  ball.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  const sy = p === "on" ? 176 : p === "above" ? 176 : p === "in" ? 999 : p === "behind" ? 252 : y + 26 * s;
  sh.style.transform = `translate(${x}px, ${sy}px) scale(${p === "above" ? .6 : s})`; sh.style.opacity = p === "in" ? 0 : p === "above" ? .5 : 1;
  clearTimeout(kpDraw.t); kpDraw.t = setTimeout(() => { if (layer === "in") wrap.setAttribute("mask", "url(#kpmIn)"); if (layer === "behind") wrap.setAttribute("mask", "url(#kpmBh)"); }, first ? 0 : 520);
  if (first) [ball, box, box2, sh].forEach(e => { e.style.transition = "none"; void e.getBoundingClientRect(); setTimeout(() => e.style.transition = "", 30); });
  const row = KP.find(r => r[0] === p), sent = document.getElementById("kpsent"), pt = document.getElementById("kppt");
  if (sent) sent.innerHTML = TK.quiz && !kpDraw.shown ? row[2].replace(p, `<span class="kblank">${"_".repeat(6)}</span>`) : row[2].replace(p, `<b>${p}</b>`);
  if (pt) pt.textContent = TK.quiz && !kpDraw.shown ? "Onde está a bola?" : row[1];
  document.querySelectorAll("#kit .kpwords button").forEach(b => b.classList.toggle("on", !TK.quiz && b.dataset.kpp === p));
}

/* ================= events ================= */
function kitClick(e) {
  e.stopPropagation();
  const t = e.target, c = s => t.closest(s);
  let b;
  if (c("[data-kclose]")) return kitClose();
  if ((b = c("[data-ksec]"))) { TK.sec = b.dataset.ksec; TK.verb = null; TK.quiz = false; kitRender(); document.getElementById("kbody").scrollTop = 0; return; }
  if ((b = c("[data-ksay]"))) return kSay(b.dataset.ksay);
  /* verbs */
  if ((b = c("[data-kv]"))) { TK.verb = b.dataset.kv; kitRender(); document.getElementById("kbody").scrollTop = 0; return; }
  if (c("[data-kvback]")) { TK.verb = null; kitRender(); return; }
  if ((b = c("[data-kvt]"))) { TK.vt = b.dataset.kvt; kitRender(); return; }
  if ((b = c("[data-kvc]"))) { TK.vcat = b.dataset.kvc; kitRender(); return; }
  /* questions */
  if ((b = c("[data-kqp]"))) { TK.qp = +b.dataset.kqp; TK.qe = 0; TK.qm = "aff"; kitRender(); return; }
  if ((b = c("[data-kqm]"))) { if (TK.qm === b.dataset.kqm) return; TK.qm = b.dataset.kqm; document.querySelectorAll("#kit [data-kqm]").forEach(x => x.classList.toggle("on", x === b)); kqDraw(false); return; }
  if (c("[data-kqe]")) { TK.qe++; TK.qm = "aff"; document.querySelectorAll("#kit [data-kqm]").forEach(x => x.classList.toggle("on", x.dataset.kqm === "aff")); kqDraw(true); return; }
  if (c("[data-kqsay]")) { const { D } = kqState(); return kSay(kqText(kqTokens(D[TK.qm]))); }
  /* numbers */
  if ((b = c("[data-knm]"))) { TK.nmode = b.dataset.knm; if (TK.nmode === "ord" && (TK.n < 1 || TK.n > 100)) TK.n = 1; if (TK.nmode === "year" && (TK.n < 1000 || TK.n > 2099)) TK.n = 2026; kitRender(); return; }
  if ((b = c("[data-knset]"))) { TK.n = +b.dataset.knset; if (TK.nmode !== "num") { TK.nmode = "num"; kitRender(); } const inp = document.getElementById("knin"); if (inp) inp.value = TK.n; knUpdate(true); return; }
  if ((b = c("[data-knord]"))) { if (TK.nmode !== "ord") { TK.nmode = "ord"; TK.n = +b.dataset.knord; kitRender(); } else TK.n = +b.dataset.knord; const inp = document.getElementById("knin"); if (inp) inp.value = TK.n; knUpdate(true); return; }
  if ((b = c("[data-knd]"))) { TK.n = Math.max(TK.nmode === "ord" ? 1 : 0, TK.n + +b.dataset.knd); document.getElementById("knin").value = TK.n; knUpdate(true); return; }
  if (c("[data-knrand]")) { TK.n = TK.nmode === "year" ? 1900 + Math.floor(Math.random() * 130) : TK.nmode === "ord" ? 1 + Math.floor(Math.random() * 31) : [Math.floor(Math.random() * 100), Math.floor(Math.random() * 1000), Math.floor(Math.random() * 100000)][Math.floor(Math.random() * 3)]; document.getElementById("knin").value = TK.n; knUpdate(true); return; }
  if (c("[data-knsay]")) return knUpdate(true);
  if (c("[data-knquiz]")) { const pool = [13, 14, 15, 16, 17, 18, 19, 30, 40, 50, 60, 70, 80, 90]; TK.nq = pool[Math.floor(Math.random() * pool.length)]; kSay(knWords(TK.nq)); const m = document.getElementById("knqm"); m.textContent = "Which one did you hear? Tap it above."; m.className = "kquiz-m"; document.querySelectorAll("#kit .kpair button").forEach(x => x.classList.remove("kok", "kno")); return; }
  /* alphabet */
  if ((b = c("[data-kfam]"))) return kaMorph([...document.querySelectorAll(`#kit .kf-${b.dataset.kfam} .kal`)]);
  if ((b = c("[data-kal]"))) return kaMorph([b]);
  if (c("[data-kspell]")) return kaSpell();
  /* places */
  if ((b = c("[data-kpp]"))) {
    if (TK.quiz) { const ok = b.dataset.kpp === TK.pp; b.classList.add(ok ? "kok" : "kno"); setTimeout(() => b.classList.remove("kok", "kno"), 900); if (ok) { kpDraw.shown = true; kpDraw(); kSay(KP.find(r => r[0] === TK.pp)[2]); } return; }
    TK.pp = b.dataset.kpp; kpDraw(); kSay(KP.find(r => r[0] === TK.pp)[2]); return;
  }
  if (c("[data-kpsay]")) return kSay(KP.find(r => r[0] === TK.pp)[2]);
  if (c("[data-kpquiz]")) { const was = TK.quiz; TK.quiz = true; kpDraw.shown = false; let p; do p = KP[Math.floor(Math.random() * KP.length)][0]; while (p === TK.pp); TK.pp = p; if (!was) { kitRender(); } else kpDraw(); return; }
  if (c("[data-kpshow]")) { kpDraw.shown = true; kpDraw(); kSay(KP.find(r => r[0] === TK.pp)[2]); return; }
}
/* teens/tens quiz answers ride on the same buttons */
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("#kit .kpair button"); if (!b || TK.nq == null) return;
  e.stopPropagation(); const ok = +b.dataset.knset === TK.nq, m = document.getElementById("knqm");
  b.classList.add(ok ? "kok" : "kno");
  if (m) { m.textContent = ok ? `Yes! ${TK.nq}, ${knWords(TK.nq)}.` : `Not this one. Listen again.`; m.className = "kquiz-m " + (ok ? "kok" : "kno"); }
  if (ok) TK.nq = null; else setTimeout(() => kSay(knWords(TK.nq)), 500);
}, true);
function kitInput(e) {
  e.stopPropagation();
  const t = e.target;
  if (t.id === "kvq") { TK.vq = t.value; const pos = t.selectionStart; kitRender(); const i = document.getElementById("kvq"); i.focus(); i.setSelectionRange(pos, pos); return; }
  if (t.id === "knin") { const v = parseInt(t.value.replace(/\D/g, "").slice(0, 10) || "0", 10); TK.n = TK.nmode === "ord" ? Math.max(1, Math.min(v, 999)) : v; knUpdate(false); return; }
  if (t.id === "knuk") { TK.uk = t.checked; knUpdate(false); return; }
}
/* keys: Esc closes; nothing else leaks to the hub (← → would change the slide behind) */
window.addEventListener("keydown", e => {
  if (!kitIsOpen()) return;
  if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); kitClose(); return; }
  if (e.target.closest && e.target.closest("#kit")) { e.stopImmediatePropagation(); if (e.key === "Enter" && e.target.id === "kspin") kaSpell(); if (e.key === "Enter" && e.target.id === "knin") knUpdate(true); return; }
  e.stopImmediatePropagation();
  if (TK.sec === "verbs" && TK.verb && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { const l = kvList(), k = l.findIndex(v => v.b === TK.verb), n = l[k + (e.key === "ArrowRight" ? 1 : -1)]; if (n) { TK.verb = n.b; kitRender(); } }
}, true);
