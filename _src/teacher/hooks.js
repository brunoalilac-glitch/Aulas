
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
