
/* ================= Toolkit buttons in the hub (Dec 2026) ================= */
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-kit]"); if (!b) return; e.stopPropagation(); e.preventDefault(); kitOpen(b.dataset.kit || null); }, true);
function kitBtns() {
  const top = document.querySelector("#app .htop [data-act=settings]") || document.querySelector("#app .htop [data-act=keys]");
  if (top && !document.querySelector("#app .htop [data-kit]")) top.insertAdjacentHTML("beforebegin", `<button class="ibtn kitb" data-kit title="Toolkit: verbs, questions, numbers, alphabet, places (K)">${kic("books")}<span>Toolkit</span></button>`);
  const cb = document.querySelector("#cls .cbar [data-act=menu]");
  if (cb && !document.querySelector("#cls .cbar [data-kit]")) cb.insertAdjacentHTML("beforebegin", `<button class="tb kitb" data-kit title="Toolkit (K)">${kic("books")}</button>`);
}
const _kRender = render; render = function () { _kRender.apply(this, arguments); try { kitBtns(); } catch (e) { } };
const _kOpen = openClass; openClass = function () { _kOpen.apply(this, arguments); try { kitBtns(); } catch (e) { } };
document.addEventListener("keydown", e => { if ((e.key === "k" || e.key === "K") && !e.metaKey && !e.ctrlKey && !e.target.matches("input,textarea,select") && !document.querySelector(".dlg") && !kitIsOpen()) { e.preventDefault(); e.stopImmediatePropagation(); kitOpen(); } }, true);
try { kitBtns(); } catch (e) { }

/* ================= home: lessons first, games and RPG at the end (Dec 2026) ================= */
function hubTidy() {
  const hub = document.querySelector("#app .hub"); if (!hub || CUR) return;
  const mods = [...hub.children].filter(c => c.classList.contains("mod"));
  const special = mods.filter(m => /RPG campaigns|Games/.test((m.querySelector("h2") || {}).textContent || "") && m.querySelector(".lc.spc, .rpgc, [data-hglv], .sgridh, .rpg"));
  const specials = mods.filter(m => { const t = (m.querySelector("h2") || {}).textContent || ""; return /^\s*\S*\s*(RPG campaigns|Games)/.test(t); });
  if (specials.length && hub.querySelector(".lvtabs")) {
    const wrap = document.createElement("div"); wrap.className = "hplay"; wrap.innerHTML = `<div class="hplay-h"><h2>Games & RPG</h2><p>For warm-ups, reviews and the last minutes of a class.</p></div>`;
    specials.forEach(m => wrap.appendChild(m)); hub.appendChild(wrap);
  }
  hub.querySelectorAll(".hplay h2, .lvtabs ~ .mod h2").forEach(h => { const f = h.firstChild; if (f && f.nodeType === 3) f.textContent = f.textContent.replace(/^[\s\u2600-\u27BF\uD83C-\uDBFF\uDC00-\uDFFF\uFE0F]+/, ""); h.querySelectorAll("img.emj").forEach((im, k) => { if (k === 0 && h.firstChild === im) im.remove(); }); });
  hub.querySelectorAll(".hplay .mod > h2 > img.emj:first-child").forEach(im => im.remove());
}
{ const _r = render; render = function () { _r.apply(this, arguments); try { hubTidy(); } catch (e) { console.error(e); } }; }
try { hubTidy(); } catch (e) { }
