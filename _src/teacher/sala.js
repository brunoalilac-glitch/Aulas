
/* ================= CLASS MODE (Dec 2026) =================
   Teacher side: "Share" in a lesson → link + QR code for the student page (…/sala/#A1-21), optional "students follow my slides".
   Student side (built with SALA_BUILD): just that lesson, on phone or computer. Students move on their own, check their answers,
   type dictations, take the quiz alone, and open the Toolkit. If the link carries a follow code, the page can follow the teacher. */
const SALA = typeof SALA_BUILD !== "undefined" || /[?&]sala\b/.test(location.search);
const FOLLOW_ROOT = (typeof LIVE_ROOT !== "undefined" ? LIVE_ROOT : "startit-idiomas/v1") + "/follow";
const salaEsc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function salaBase() {
  if (S.salaUrl) return S.salaUrl;
  const p = location.pathname;
  if (/\/prof-[^/]+\//.test(p)) return location.origin + p.replace(/\/prof-[^/]+\/.*$/, "/sala/");
  return new URL("sala.html", location.href).href.split("#")[0];
}
const SALA_DARK = () => S.theme !== "light";

/* ---------------- teacher: share + follow ---------------- */
const FOL = { on: false, c: null, code: null, bi: 0, last: "" };
function folPublish() {
  if (SALA || !FOL.on || !FOL.c || !FOL.c.ok || !CUR) return;
  const msg = JSON.stringify({ id: CUR.id, i: CUR.i, t: Date.now() });
  if (msg.slice(0, 30) === FOL.last.slice(0, 30) && msg === FOL.last) return; FOL.last = msg;
  FOL.c.pub(`${FOLLOW_ROOT}/${FOL.code}`, msg, true);
}
async function folStart() {
  if (FOL.c && FOL.c.ok) { FOL.on = true; folPublish(); return true; }
  FOL.code = FOL.code || String(1000 + Math.floor(Math.random() * 9000));
  try { FOL.c = await liveConnect(0, () => { FOL.c = null; if (FOL.on) setTimeout(folStart, 2000); }); FOL.bi = FOL.c.bi; FOL.on = true; FOL.last = ""; folPublish(); folPill(); return true; }
  catch (e) { toast("Could not connect. Check the internet and try again."); return false; }
}
function folStop() { FOL.on = false; if (FOL.c) { try { FOL.c.pub(`${FOLLOW_ROOT}/${FOL.code}`, JSON.stringify({ off: 1, t: Date.now() }), true); FOL.c.close(); } catch (e) { } } FOL.c = null; folPill(); }
function folPill() {
  document.querySelectorAll(".folpill").forEach(x => x.remove());
  const bar = document.querySelector("#cls .cbar"); if (!bar || SALA || !FOL.on) return;
  bar.insertAdjacentHTML("beforeend", `<button class="folpill" data-share title="Students are following your slides">${kic("broadcast")}<span>Live · ${FOL.code}</span></button>`);
}
function shareLink(id) { return salaBase() + "#" + id + (FOL.on ? `~f${FOL.code}~b${FOL.bi}` : ""); }
function shareDlg() {
  if (!CUR) return; const id = CUR.id, n = NODE[id];
  const draw = () => {
    const url = shareLink(id), box = document.getElementById("shrbox"); if (!box) return;
    box.innerHTML = `<div class="shr-qr">${typeof qrSVG === "function" ? qrSVG(url) : ""}</div>
      <div class="shr-side"><span class="shr-k">Lesson</span><b class="shr-t">${salaEsc(lbl(id))}</b>
        <span class="shr-k">Link for the students</span><div class="shr-url">${salaEsc(url)}</div>
        <div class="shr-row"><button class="btn p" id="shrcopy">${kic("copy")} Copy link</button><a class="btn" id="shrwa" target="_blank" rel="noopener" href="${typeof waLink === "function" ? waLink(`Link da aula de hoje (${lbl(id)}): ${url}`) : "#"}">${kic("whatsapp-logo")} WhatsApp</a></div>
        <label class="shr-fol"><input type="checkbox" id="shrf" ${FOL.on ? "checked" : ""}><span><b>Students follow my slides</b><small>When you change the slide, their screens change too. They can still explore and come back.</small></span></label>
        ${FOL.on ? `<p class="shr-live">${kic("broadcast")} Live now. Code ${FOL.code}. Students who already opened the old link need this new one.</p>` : ""}</div>`;
    document.getElementById("shrcopy").onclick = () => { try { navigator.clipboard.writeText(url); toast("Link copied"); } catch (e) { prompt("Copy the link:", url); } };
    document.getElementById("shrf").onchange = async e => { if (e.target.checked) { e.target.disabled = true; await folStart(); } else folStop(); draw(); };
  };
  dialog(`<h3>Share this lesson</h3><p class="shr-lead">Students open it on their phone or computer. They see only this lesson and can do the exercises on their own.</p><div class="shr" id="shrbox"></div>`, []);
  const d = document.querySelector(".dlg"); if (d) d.classList.add("shrdlg");
  draw();
}
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-share]"); if (!b) return; e.stopPropagation(); e.preventDefault(); shareDlg(); }, true);
function shareBtn() {
  if (SALA) return;
  const cb = document.querySelector("#cls .cbar [data-kit]") || document.querySelector("#cls .cbar [data-act=menu]");
  if (cb && !document.querySelector("#cls .cbar [data-share]:not(.folpill)")) cb.insertAdjacentHTML("beforebegin", `<button class="tb shrb" data-share title="Share this lesson with the class">${kic("share-network")}</button>`);
  folPill();
}

/* ---------------- shared wrappers ---------------- */
const _sRender = renderSlide;
renderSlide = function (q) { _sRender(q); try { if (SALA) salaAfterSlide(); else { folPublish(); flowAfterSlide(); } } catch (e) { console.error(e); } };
const _sOpen = openClass;
openClass = function (id, i) { _sOpen(id, i); try { if (SALA) salaAfterOpen(); else { shareBtn(); flowAfterOpen(); } } catch (e) { console.error(e); } };

/* ================= student page ================= */
const SF = { code: null, bi: 0, c: null, follow: true, last: null, sync: false };
const SQ = {}, SD = {};
function salaRoute() {
  const raw = location.hash && location.hash !== "#/" ? location.hash : (typeof SALA_HASH !== "undefined" ? SALA_HASH : "");
  const h = decodeURIComponent(raw.replace(/^#\/?(c\/)?/, ""));
  const m = h.match(/^([A-C][0-2]-\d+)(?:\/(\d+))?(?:~f(\d{4}))?(?:~b(\d))?/);
  return m && NODE[m[1]] ? { id: m[1], i: (+m[2] || 1) - 1, code: m[3] || null, bi: +(m[4] || 0) } : null;
}
if (SALA) {
  document.body.classList.add("sala");
  try { if (!localStorage.getItem("startit-sala-theme")) S.theme = "light"; else S.theme = localStorage.getItem("startit-sala-theme"); } catch (e) { S.theme = "light"; }
  /* the teacher's live-quiz slide becomes a quiz each student does alone; the song game needs the teacher's lyrics */
  const _bd = buildDeck;
  buildDeck = function (id) { return _bd(id).filter(s => s.type !== "c2song").map(s => s.type === "c2live" ? Object.assign({}, s, { t: "Quick quiz", label: "Quick quiz" }) : s); };
  RV2.c2live = s => { setTimeout(sqDraw, 0); return w2(s, `<div class="squiz" id="squiz"></div>`, { cls: "xlive" }); };
  render = function () { salaHome(); };
  const _go = go; go = function (i) { if (!SF.sync && SF.code && SF.follow && CUR && i !== CUR.i) { SF.follow = false; salaFolUI(); } _go(i); };
  window.addEventListener("hashchange", () => { const r = salaRoute(); if (r && (!CUR || CUR.id !== r.id)) openClass(r.id, r.i); });
}
/* phones (teacher and students): the slide becomes a page you scroll, with a bar at the bottom */
fit = function () { salaFit(); };
{ const _f2 = fit2; fit2 = function (root) { if (document.body.classList.contains("smob")) { if (root) root.style.setProperty("--z", "1"); return; } _f2(root); }; }
{ const _af = autoFit; autoFit = function (root) { if (document.body.classList.contains("smob")) return; _af(root); }; }
function salaMobile() { return innerWidth < 900 || innerHeight > innerWidth * 1.05; }
function salaFit() {
  const sw = document.getElementById("sw"), st = document.getElementById("stage"); if (!sw || !st) return;
  const mob = salaMobile() && !(CUR && NODE[CUR.id] && NODE[CUR.id].special); document.body.classList.toggle("smob", mob);
  if (mob) {
    const W = 600, k = sw.clientWidth / W;
    st.style.transform = "none"; st.style.zoom = k; st.dataset.k = k;
    st.style.setProperty("--smh", Math.max(0, (sw.clientHeight - 4) / k) + "px");
  } else {
    st.style.zoom = ""; st.style.removeProperty("--smh");
    const cls = document.getElementById("cls"), pad = cls && cls.classList.contains("clean") ? 0 : 16, k = Math.min((sw.clientWidth - pad * 2) / 1280, (sw.clientHeight - pad * 2) / 720);
    st.style.transform = `translate(${-640 * k}px, ${-360 * k}px) scale(${k})`; st.dataset.k = k;
  }
}
let salaWasMob = null;
window.addEventListener("resize", () => { const m = salaMobile(); if (CUR && m !== salaWasMob) { salaWasMob = m; renderSlide(true); } salaFit(); });

function salaHome() {
  CUR = null; document.body.classList.remove("smob");
  const r = salaRoute(), n = r && NODE[r.id], L = n && typeof L2 !== "undefined" ? (L2[n.key] || {}) : {};
  document.title = n ? `${n.title} · Start it` : "Start it · Class";
  document.body.classList.toggle("dkh", S.theme !== "light");
  const [en, pt] = String(L.hook || "").split("||").map(x => x.trim());
  const at = salaHome.at || 0, total = n ? buildDeck(n.id).length : 0;
  const goals = (L.goals || []).map(g => String(g).replace(/\*\*/g, ""));
  const kits = [["verbs", "Verbs", "past, participle and real sentences"], ["qs", "Questions", "see how do, does and did work"], ["num", "Numbers", "type any number and hear it"], ["abc", "Alphabet", "letters in families, spell your name"], ["place", "Places", "in, on, under, between…"]];
  document.getElementById("app").innerHTML = `<div class="shome">
    <header class="sh-top"><span class="wordmark"><span class="st">Start</span><span class="it">it</span></span><span class="sp"></span>
      <button class="sh-ib" data-stheme aria-label="Light or dark">${kic(S.theme === "light" ? "moon" : "sun")}</button></header>
    ${n ? `<main class="sh-main"><span class="sh-lv">${salaEsc(typeof exShort === "function" ? lbl(n.id).split(" · ").slice(0, 2).join(" · ") : n.lv)}</span>
      <h1>${salaEsc(n.title)}</h1>${en ? `<p class="sh-hook">${salaEsc(en)}${pt ? `<span>${salaEsc(pt)}</span>` : ""}</p>` : ""}
      ${goals.length ? `<ul class="sh-goals">${goals.map(g => `<li>${salaEsc(g)}</li>`).join("")}</ul>` : ""}
      <div class="sh-go"><button class="sh-start" data-sgo="${at}">${at ? `Continue · slide ${at + 1} of ${total}` : "Start the lesson"} ${kic("arrow-right")}</button>${at ? `<button class="sh-again" data-sgo="0">Start again</button>` : ""}</div>
      ${SF.code ? `<p class="sh-fol">${kic("broadcast")} ${SF.c && SF.c.ok ? "Connected to your teacher. The slides will follow the class." : "Connecting to your teacher…"}</p>` : ""}</main>`
    : `<main class="sh-main"><span class="sh-lv">Start it</span><h1>Ask your teacher for the lesson link.</h1><p class="sh-hook">Meanwhile, the Toolkit is open for you.<span>Enquanto isso, a caixa de recursos está aberta pra você.</span></p></main>`}
    <section class="sh-kit"><h2>Toolkit</h2><div class="sh-kl">${kits.map(([k, t, d], i) => `<button data-kit="${k}"><i>0${i + 1}</i><b>${t}</b><span>${d}</span>${kic("arrow-right")}</button>`).join("")}</div></section>
  </div>`;
}
function salaAfterOpen() {
  const cls = document.getElementById("cls"); if (!cls) return;
  cls.classList.add("scls");
  document.body.classList.toggle("dkh", S.theme !== "light");
  const bar = cls.querySelector(".cbar");
  if (bar && !bar.querySelector("[data-stheme]")) {
    const nx = bar.querySelector('[data-act="next"]');
    bar.insertAdjacentHTML("beforeend", `<button class="tb" data-stheme title="Light or dark">${kic(S.theme === "light" ? "moon" : "sun")}</button>`);
  }
  flowAfterOpen(); salaFolUI(); salaAfterSlide();
}
function flowAfterOpen() {
  const cls = document.getElementById("cls"); if (!cls) return;
  if (!document.getElementById("sbar")) cls.insertAdjacentHTML("beforeend", `<nav class="sbar" id="sbar"><button data-act="prev" aria-label="Previous">${kic("caret-left")}</button><div class="sbar-m"><b id="sbarc"></b><span id="sbars"></span></div><button data-act="next" aria-label="Next">${kic("caret-right")}</button></nav>`);
  salaWasMob = salaMobile(); salaFit(); flowAfterSlide();
  const sw = document.getElementById("sw");
  if (sw && !sw.dataset.swipe) {
    sw.dataset.swipe = 1; let x0 = null, y0 = 0, t0 = 0;
    sw.addEventListener("touchstart", e => { if (e.touches.length !== 1 || e.target.closest("input,textarea,.xcd,.kpsvg")) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); }, { passive: true });
    sw.addEventListener("touchend", e => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && Date.now() - t0 < 700) go(CUR.i + (dx < 0 ? 1 : -1)); }, { passive: true });
  }
}
function flowAfterSlide() {
  const s = CUR && CUR.deck[CUR.i]; if (!s) return;
  salaFit();
  if (document.body.classList.contains("smob")) { const sw = document.getElementById("sw"); if (sw) sw.scrollTop = 0; }
  const c = document.getElementById("sbarc"), sp = document.getElementById("sbars");
  if (c) c.textContent = `${CUR.i + 1} / ${CUR.deck.length}`;
  if (sp) sp.textContent = typeof SEC !== "undefined" && SEC[s.sec] ? SEC[s.sec][0] : "";
}
function salaAfterSlide() {
  const s = CUR && CUR.deck[CUR.i]; if (!s) return;
  flowAfterSlide();
  const slide = document.getElementById("slide");
  /* gaps become boxes to type in */
  slide.querySelectorAll(".bl").forEach(bl => {
    const a = (bl.querySelector("u") || bl.querySelector("i") || {}).textContent; if (!a || bl.querySelector(".sgap")) return;
    bl.classList.add("hasin"); bl.insertAdjacentHTML("afterbegin", `<input class="sgap" data-a="${salaEsc(a)}" style="width:${Math.max(3, a.length * .62 + 1.4)}em" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">`);
  });
  if (slide.querySelector(".xit[data-q], .q[data-q]")) slide.classList.add("stap");
  history.replaceState(null, "", `#${CUR.id}/${CUR.i + 1}${SF.code ? `~f${SF.code}~b${SF.bi}` : ""}`);
}

/* ---- self quiz (the live-quiz slide, alone) ---- */
function sqDraw() {
  const box = document.getElementById("squiz"), s = CUR && CUR.deck[CUR.i]; if (!box || !s || !s.bank) return;
  const k = s.n.key, Q = SQ[k] || (SQ[k] = { i: 0, ok: 0, pick: null });
  const bank = s.bank.slice(0, 10);
  if (Q.i >= bank.length) {
    box.innerHTML = `<div class="sq-end"><span class="klab">Quiz</span><b>${Q.ok} / ${bank.length}</b><p>${Q.ok === bank.length ? "Perfect! Every answer right." : Q.ok >= bank.length * .7 ? "Very good! Check the ones you missed and try again." : "Good practice. Try again and see if you get more right."}</p><button class="sq-btn" data-sq="again">Try again</button></div>`; return;
  }
  const q = bank[Q.i], done = Q.pick != null;
  box.innerHTML = `<div class="sq"><div class="sq-top"><span>Quiz · question ${Q.i + 1} of ${bank.length}</span><span>${Q.ok} right</span></div>
    <div class="sq-bar"><i style="width:${Q.i / bank.length * 100}%"></i></div>
    <p class="sq-q">${salaEsc(q.q)}</p>
    <div class="sq-o">${q.o.map((o, j) => `<button data-sq="pick" data-j="${j}" class="${done ? (j === q.a ? "sok" : j === Q.pick ? "sno" : "sdim") : ""}" ${done ? "disabled" : ""}>${salaEsc(o)}</button>`).join("")}</div>
    ${done ? `<div class="sq-next"><span class="${Q.pick === q.a ? "g" : "b"}">${Q.pick === q.a ? "Right!" : "The answer is: " + salaEsc(q.o[q.a])}</span><button class="sq-btn" data-sq="next">${Q.i + 1 < bank.length ? "Next question" : "See my score"}</button></div>` : ""}</div>`;
}
/* ---- typed dictation ---- */
if (SALA && typeof dkView === "function") {
  const _dk = dkView;
  dkView = function (s) {
    let h = _dk(s); const k = s.n.key + ":" + DK.i, v = SD[k] || {};
    const diff = v.r ? `<div class="sd-res"><span class="sd-sc">${v.r.score}%</span><p>${v.r.words.map(w => `<i class="${w[1]}">${salaEsc(w[1] === "close" ? w[2] : w[0])}</i>`).join(" ")}${v.r.extra.length ? ` <i class="xtra">+ ${salaEsc(v.r.extra.join(" "))}</i>` : ""}</p></div>` : "";
    return h + `<div class="sdict"><textarea id="sdin" rows="2" placeholder="Type what you hear…" autocomplete="off" autocapitalize="sentences" spellcheck="false">${salaEsc(v.t || "")}</textarea>
      <div class="sd-row"><button class="dkbtn" data-sd="check">${kic("check")} Check</button>${DK.i + 1 < s.items.length ? `<button class="dkbtn slo" data-dk="go" data-i="${DK.i + 1}">Next sentence</button>` : ""}</div>${diff}</div>`;
  };
}
/* ---- clicks on the student page ---- */
if (SALA) document.addEventListener("click", e => {
  const t = e.target, c = s => t.closest && t.closest(s); let b;
  if ((b = c("[data-stheme]"))) { e.stopPropagation(); S.theme = S.theme === "light" ? "dark" : "light"; try { localStorage.setItem("startit-sala-theme", S.theme); } catch (x) { } if (CUR) { c2theme(); document.body.classList.toggle("dkh", S.theme !== "light"); b.innerHTML = kic(S.theme === "light" ? "moon" : "sun"); } else salaHome(); return; }
  if ((b = c("[data-sgo]"))) { e.stopPropagation(); const r = salaRoute(); if (r) openClass(r.id, +b.dataset.sgo); return; }
  if (c('[data-act="home"]')) { e.stopPropagation(); salaHome.at = CUR ? CUR.i : 0; salaHome(); return; }
  if (c(".sgap")) { e.stopPropagation(); return; }
  if ((b = c("#slide .ch .o"))) {
    e.stopPropagation(); const ch = b.closest(".ch"); if (ch.classList.contains("sdone")) return;
    ch.classList.add("sdone"); b.classList.add(b.classList.contains("xok") ? "sok" : "sno");
    if (!b.classList.contains("xok")) { const it = b.closest("[data-q]"); setTimeout(() => { if (it) it.classList.add("shown"); }, 650); }
    if (typeof chime === "function") chime(b.classList.contains("xok")); return;
  }
  if ((b = c("[data-sq]"))) {
    e.stopPropagation(); const s = CUR.deck[CUR.i], Q = SQ[s.n.key], a = b.dataset.sq;
    if (a === "pick") { Q.pick = +b.dataset.j; if (Q.pick === s.bank[Q.i].a) Q.ok++; if (typeof chime === "function") chime(Q.pick === s.bank[Q.i].a); }
    if (a === "next") { Q.i++; Q.pick = null; }
    if (a === "again") { Q.i = 0; Q.ok = 0; Q.pick = null; }
    sqDraw(); return;
  }
  if ((b = c("[data-sd]"))) {
    e.stopPropagation(); const s = CUR.deck[CUR.i], inp = document.getElementById("sdin"), k = s.n.key + ":" + DK.i;
    const txt = inp ? inp.value.trim() : ""; if (!txt) { if (inp) inp.focus(); return; }
    SD[k] = { t: txt, r: liveDiff(s.items[DK.i], txt) }; DK.shown[DK.i] = true; dkDraw(); if (typeof chime === "function") chime(SD[k].r.score >= 80); return;
  }
  if (c("[data-sfback]")) { e.stopPropagation(); SF.follow = true; salaFolUI(); if (SF.last) salaFolApply(SF.last); return; }
}, true);
if (SALA) {
  document.addEventListener("input", e => { const t = e.target; if (t.id === "sdin" && CUR) { const s = CUR.deck[CUR.i], k = s.n.key + ":" + DK.i; SD[k] = Object.assign(SD[k] || {}, { t: t.value }); } }, true);
  const gapCheck = inp => { const a = inp.dataset.a, v = inp.value.trim(); inp.classList.remove("sok", "sno"); if (!v) return; const ok = liveDiff(a, v).score === 100; inp.classList.add(ok ? "sok" : "sno"); if (ok) { const it = inp.closest("[data-q]"); if (it && [...it.querySelectorAll(".sgap")].every(x => x.classList.contains("sok"))) it.classList.add("shown", "sright"); } };
  document.addEventListener("keydown", e => { const t = e.target; if (t.classList && t.classList.contains("sgap") && e.key === "Enter") { e.preventDefault(); gapCheck(t); const all = [...document.querySelectorAll("#slide .sgap")], nx = all[all.indexOf(t) + 1]; if (nx) nx.focus(); else t.blur(); } if (t.id === "sdin" && e.key === "Enter" && !e.shiftKey) { e.preventDefault(); const b = document.querySelector('[data-sd="check"]'); if (b) b.click(); } }, true);
  document.addEventListener("focusout", e => { const t = e.target; if (t.classList && t.classList.contains("sgap")) gapCheck(t); }, true);
}

/* ---- follow the teacher ---- */
function salaFolUI() {
  const bar = document.querySelector("#cls .cbar"); document.querySelectorAll(".sfpill").forEach(x => x.remove());
  if (!SF.code || !bar) return;
  const live = SF.c && SF.c.ok;
  bar.insertAdjacentHTML("beforeend", SF.follow ? `<span class="sfpill ${live ? "" : "wait"}">${kic("broadcast")}<span>${live ? "Following your teacher" : "Connecting…"}</span></span>` : `<button class="sfpill off" data-sfback>${kic("arrow-u-up-left")}<span>Back to the teacher</span></button>`);
}
function salaFolApply(m) {
  if (!m || m.off || !NODE[m.id]) return;
  SF.sync = true;
  try { if (!CUR || CUR.id !== m.id) openClass(m.id, m.i); else if (CUR.i !== m.i) go(m.i); } finally { SF.sync = false; }
}
async function salaFolConnect() {
  try {
    SF.c = await liveConnect(SF.bi, () => { SF.c = null; salaFolUI(); setTimeout(salaFolConnect, 2500); });
    SF.c.sub(`${FOLLOW_ROOT}/${SF.code}`, (msg) => { let m; try { m = JSON.parse(msg); } catch (e) { return; } if (m.off) { SF.last = null; return; } SF.last = m; if (SF.follow) salaFolApply(m); });
    salaFolUI(); if (!CUR) salaHome();
  } catch (e) { salaFolUI(); setTimeout(salaFolConnect, 4000); }
}

/* ---- boot ---- */
if (SALA) {
  const r = salaRoute();
  if (r && r.code) { SF.code = r.code; SF.bi = r.bi; salaFolConnect(); }
  if (r && r.i > 0) openClass(r.id, r.i); else salaHome();
} else { try { if (CUR) shareBtn(); } catch (e) { } }
