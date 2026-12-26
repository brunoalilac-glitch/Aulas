/* Toolkit inside the student app (Dec 2026) */
function SALA_DARK() { const t = document.documentElement.dataset.theme; return t === "dark" || ((!t || t === "auto") && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches); }
function say(t) { if (typeof speak === "function") speak(t); else try { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { } }
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-kit]"); if (!b) return; e.preventDefault(); e.stopPropagation(); kitOpen(b.dataset.kit || null); }, true);
function appKitHome() {
  const L = [["verbs", "Verbs", "Verbos", "passado, particípio e frases"], ["qs", "Questions", "Perguntas", "como do, does e did funcionam"], ["num", "Numbers", "Números", "digite qualquer número e ouça"], ["abc", "Alphabet", "Alfabeto", "letras em famílias e soletrar"], ["place", "Places", "Preposições", "in, on, under, between…"]];
  return `<section class="akit"><div class="akit-h"><h2>Toolkit</h2><p>Consulta rápida, sempre à mão. <span>(Quick reference, always at hand.)</span></p></div>
    <div class="akit-l">${L.map(([k, en, pt, d], i) => `<button data-kit="${k}"><i>0${i + 1}</i><b>${en}</b><small>${pt} · ${d}</small>${kic("arrow-right")}</button>`).join("")}</div></section>`;
}
