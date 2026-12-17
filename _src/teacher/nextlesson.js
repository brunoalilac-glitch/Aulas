
/* ================= Next lesson at the end of a lesson (Dec 2026) ================= */
function nlNext(id) {
  const k = ORDER.indexOf(id); if (k < 0) return null;
  for (let j = k + 1; j < ORDER.length; j++) { const n = NODE[ORDER[j]]; if (n && !n.special && !/^G-/.test(n.id)) return ORDER[j]; }
  return null;
}
function nlButton() {
  $$("#stage .nxl").forEach(b => b.remove());
  if (!CUR || CUR.i !== CUR.deck.length - 1) { if (CUR) CUR.nlArm = false; return; }
  const nx = nlNext(CUR.id); if (!nx) return;
  const st = $("#stage"); if (!st) return;
  st.insertAdjacentHTML("beforeend", `<button class="nxl" data-nxl="${nx}" title="Next lesson (→)"><span><small>Next lesson</small>${esc(lbl(nx))}</span><b>›</b></button>`);
}
const _nlRender = renderSlide;
renderSlide = function (q) { _nlRender(q); try { nlButton(); } catch (e) { console.error(e); } };
const _nlGo = go;
go = function (i) {
  if (CUR && i > CUR.i && CUR.i === CUR.deck.length - 1) {
    const nx = nlNext(CUR.id); if (!nx) return;
    const b = $("#stage .nxl");
    if (CUR.nlArm) { openClass(nx, 0); return; }
    CUR.nlArm = true; if (b) { b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); }
    toast("Press → again to open the next lesson"); return;
  }
  _nlGo(i);
};
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-nxl]"); if (!b) return; e.stopPropagation(); openClass(b.dataset.nxl, 0); }, true);
