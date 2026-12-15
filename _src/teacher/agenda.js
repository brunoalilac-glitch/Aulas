
/* ================= AGENDA · class log · homework reminders (Terra, Dec 2026) =================
   Each student can have weekly slots (day + time + length) and a WhatsApp number.
   When a lesson is opened during a student's slot, it is logged as that student's class for that day.
   Homework and reminders go out through WhatsApp with the message ready: one tap to send. */
const AG_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const AG_DAYS_PT = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];
const AG_EARLY = 20, AG_LATE = 10; /* minutes before / after a slot that still count as that class */
let AG_WEEK = 0; /* 0 = this week, -1 = last week… */
const agDow = d => (d.getDay() + 6) % 7; /* Monday = 0 */
const agPad = n => String(n).padStart(2, "0");
const agDayKey = d => `${d.getFullYear()}-${agPad(d.getMonth() + 1)}-${agPad(d.getDate())}`;
const agMin = t => { const m = String(t || "").match(/^(\d{1,2}):(\d{2})$/); return m ? +m[1] * 60 + +m[2] : null; };
const agMonday = (off = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - agDow(d) + off * 7); return d; };
const agFirst = n => String(n || "").trim().split(/\s+/)[0] || "";
const agPhone = p => { let d = String(p || "").replace(/\D/g, ""); if (!d) return ""; if (d.length <= 11) d = "55" + d; return d; };
const agWa = (phone, text) => "https://wa.me/" + agPhone(phone) + "?text=" + encodeURIComponent(text);
const agSlots = s => (s.sched || []).filter(x => x && x.d != null && agMin(x.t) != null);
function agHist(s) { if (!s.hist) s.hist = []; return s.hist; }
function agEntry(s, day, t) { return agHist(s).find(h => h.day === day && h.t === t); }
const agHwLink = (id, tag) => `${hubUrl()}#hw~${id}~${tag}`;

/* which students have a class right now (with a little slack before and after) */
function agNowSlots(now = new Date()) {
  const dow = agDow(now), m = now.getHours() * 60 + now.getMinutes(), out = [];
  (S.students || []).forEach((s, i) => agSlots(s).forEach(x => {
    const a = agMin(x.t), dur = +x.dur || 60;
    if (+x.d === dow && m >= a - AG_EARLY && m <= a + dur + AG_LATE) out.push({ s, i, x });
  }));
  return out;
}
/* log the opened lesson for the student(s) whose slot is now */
function agAutoLog(id) {
  const n = NODE[id]; if (!n || n.special || /^G-/.test(id)) return;
  const hits = agNowSlots(); if (!hits.length) return;
  const day = agDayKey(new Date());
  hits.forEach(({ s, x }) => {
    const h = agEntry(s, day, x.t);
    if (h) { if (h.id !== id) { h.id = id; h.at = Date.now(); h.auto = true; } }
    else agHist(s).push({ day, t: x.t, id, at: Date.now(), auto: true });
    s.id = id; /* the lesson being taught is this student's current one until it is marked as taught */
    agHist(s).sort((a, b) => (a.day + a.t).localeCompare(b.day + b.t));
    if (agHist(s).length > 120) s.hist = agHist(s).slice(-120);
  });
  save();
  toast(`Logged for ${hits.map(h => agFirst(h.s.n)).join(", ")}: ${lbl(id, false)}`);
}
const _agOpenClass = openClass;
openClass = function (id, i) { _agOpenClass(id, i); try { agAutoLog(id); } catch (e) { console.error(e); } };

/* ---------- messages (Portuguese, the way Bruno writes to students) ---------- */
function agMsgHomework(s, id, tag) {
  const n = NODE[id];
  return `Oi, ${agFirst(s.n)}! Aqui está a tarefa da nossa aula (${lbl(id)}). Leva uns 20 minutinhos:\n${agHwLink(id, tag)}`;
}
function agMsgNudge(s, id, tag) {
  const n = NODE[id];
  return `Oi, ${agFirst(s.n)}! Passando pra lembrar da tarefa da aula ${lbl(id)}. Dá pra fazer em uns 20 minutos:\n${agHwLink(id, tag)}\nQualquer dúvida, me chama!`;
}
function agMsgClass(s, x, when) {
  return `Oi, ${agFirst(s.n)}! Só lembrando da nossa aula ${when} às ${x.t}. Até lá!`;
}
const agTag = () => { const d = new Date(); return `${d.getFullYear()}${agPad(d.getMonth() + 1)}${agPad(d.getDate())}`; };
function agMarkHw(s, h, tag) { h.hw = { tag, at: Date.now() }; S.hwSent = (S.hwSent || []).filter(x => !(x.id === h.id && x.tag === tag)); S.hwSent.push({ id: h.id, tag, at: Date.now() }); save(); }
/* did the student open the homework? (needs the results sheet) */
function agHwDone(s, h) {
  if (!h.hw || typeof RES === "undefined" || !RES.rows) return null;
  const k = typeof rKeyName === "function" ? rKeyName(s.n) : String(s.n).toLowerCase();
  return RES.rows.some(r => r.id === h.id && (typeof rKeyName === "function" ? rKeyName(r.name) : String(r.name).toLowerCase()) === k && (String(r.extra || "").includes("HW:" + h.hw.tag) || (r.start || r.updated) >= h.hw.at));
}

/* ---------- the week view on the home page ---------- */
function agWeekHTML() {
  const mon = agMonday(AG_WEEK), today = agDayKey(new Date());
  const cols = AG_DAYS.map((d, k) => { const day = new Date(mon); day.setDate(mon.getDate() + k); return { k, d, key: agDayKey(day), date: day, items: [] }; });
  (S.students || []).forEach((s, i) => agSlots(s).forEach(x => { const c = cols[+x.d]; if (c) c.items.push({ s, i, x }); }));
  cols.forEach(c => c.items.sort((a, b) => agMin(a.x.t) - agMin(b.x.t)));
  const any = cols.some(c => c.items.length);
  const range = `${cols[0].date.getDate()}/${cols[0].date.getMonth() + 1} – ${cols[6].date.getDate()}/${cols[6].date.getMonth() + 1}`;
  const nowM = new Date().getHours() * 60 + new Date().getMinutes();
  const cell = (c, it) => {
    const { s, i, x } = it, h = agEntry(s, c.key, x.t), past = c.key < today || (c.key === today && nowM > agMin(x.t) + (+x.dur || 60) + AG_LATE);
    const live = c.key === today && !past && nowM >= agMin(x.t) - AG_EARLY;
    let body;
    if (h) {
      const done = agHwDone(s, h);
      body = `<span class="agl">${esc(lbl(h.id))}</span>
        <span class="agb">${h.hw ? `<button class="mini agw" data-ag="nudge" data-i="${i}" data-day="${c.key}" data-t="${x.t}" title="Remind about the homework">${done === true ? "Homework done" : "Remind homework"}</button>` : `<button class="mini agw" data-ag="hw" data-i="${i}" data-day="${c.key}" data-t="${x.t}" title="Send this lesson as homework">Send homework</button>`}<button class="mini" data-ag="fix" data-i="${i}" data-day="${c.key}" data-t="${x.t}" title="Change the lesson">Edit</button></span>`;
    } else if (past) {
      body = `<span class="agl mut">No lesson logged</span><span class="agb"><button class="mini" data-ag="fix" data-i="${i}" data-day="${c.key}" data-t="${x.t}">Log lesson</button></span>`;
    } else {
      const nx = NODE[s.id] ? s.id : ORDER[0];
      body = `<span class="agl mut">Next: ${esc(lbl(nx))}</span><span class="agb"><button class="mini go" data-open="${nx}">${live ? "Start" : "Open"}</button><button class="mini agw" data-ag="remind" data-i="${i}" data-day="${c.key}" data-t="${x.t}" title="Remind the student about the class">Remind class</button></span>`;
    }
    return `<div class="agi ${h ? "logged" : ""} ${live ? "live" : ""}"><div class="agt"><b>${esc(x.t)}</b><span>${esc(s.n)}</span></div>${body}</div>`;
  };
  return `<div class="agwk" id="agenda"><h2>Agenda <small>${range}</small><span class="sp"></span>
      <button class="mini" data-ag="prev" aria-label="Previous week">‹</button><button class="mini" data-ag="now">This week</button><button class="mini" data-ag="next" aria-label="Next week">›</button></h2>
    ${any ? `<div class="agcols">${cols.map(c => `<div class="agc ${c.key === today ? "today" : ""}"><div class="agd"><b>${c.d}</b><span>${c.date.getDate()}/${c.date.getMonth() + 1}</span></div>${c.items.map(it => cell(c, it)).join("") || `<div class="age">Free</div>`}</div>`).join("")}</div>
      <p class="agnote">When you open a lesson during a student's class time (from ${AG_EARLY} minutes before to ${AG_LATE} minutes after), it is logged here for that student automatically.</p>`
    : `<div class="empty">Add the class days and times to each student (Edit) and the week shows up here. Lessons you open during a class are logged automatically.</div>`}
    ${agRemindersHTML()}</div>`;
}
/* homework still pending: sent 2+ days ago and not opened (or no results sheet to check) */
function agRemindersHTML() {
  const list = [];
  (S.students || []).forEach((s, i) => agHist(s).forEach(h => {
    if (!h.hw || h.nudged && Date.now() - h.nudged < 2 * 864e5) return;
    const age = Date.now() - h.hw.at; if (age < 2 * 864e5 || age > 14 * 864e5) return;
    if (agHwDone(s, h) === true) return;
    list.push({ s, i, h });
  }));
  if (!list.length) return "";
  return `<div class="agrem"><b>Homework reminders</b><span class="mut">${typeof RES !== "undefined" && RES.rows ? "Not opened yet" : "Sent 2+ days ago (connect Results to see who already did it)"}</span>
    ${list.map(({ s, i, h }) => `<div class="agr"><span><b>${esc(s.n)}</b> · ${esc(lbl(h.id))}</span><button class="mini agw" data-ag="nudge" data-i="${i}" data-day="${h.day}" data-t="${h.t}">Send reminder</button></div>`).join("")}</div>`;
}
function agOpenWa(url) { const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }
function agFix(s, day, t) {
  const h = agEntry(s, day, t);
  dialog(`<h3>Lesson for ${esc(s.n)} · ${esc(day.split("-").reverse().join("/"))} ${esc(t)}</h3><input type="text" id="agq" placeholder="Type a title or code (e.g. pizza, A1 4B)…" autocomplete="off"><select id="agsel" size="8" class="sidsel">${Object.keys(LVINFO).map(lv => `<optgroup label="${lv}">${ORDER.filter(id => NODE[id].lv === lv).map(id => `<option value="${id}" ${id === (h ? h.id : s.id) ? "selected" : ""}>${esc(lbl(id))}</option>`).join("")}</optgroup>`).join("")}</select>`,
    [["Save", "p", () => { const id = $("#agsel").value; if (h) { h.id = id; h.auto = false; } else agHist(s).push({ day, t, id, at: Date.now(), auto: false }); save(); render(); }]].concat(h ? [["Clear", "d", () => { s.hist = agHist(s).filter(x => x !== h); save(); render(); }]] : []));
  agSearch($("#agq"), $("#agsel"));
}
function agSearch(q, sel) {
  if (!q || !sel) return;
  const norm = t => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[·\-]/g, " ").replace(/\s+/g, " ").trim();
  const cur = sel.querySelector("option:checked"); if (cur) setTimeout(() => cur.scrollIntoView({ block: "center" }), 30);
  q.addEventListener("input", () => {
    const w = norm(q.value).split(" ").filter(Boolean); let first = null;
    sel.querySelectorAll("option").forEach(o => { const hay = norm(o.textContent + " " + o.value) + " " + norm(o.textContent).replace(/ /g, ""); const ok = w.every(x => hay.includes(x)); o.hidden = !ok; if (ok && !first) first = o; });
    sel.querySelectorAll("optgroup").forEach(g => { g.hidden = ![...g.children].some(o => !o.hidden); });
    if (first) { first.selected = true; first.scrollIntoView({ block: "nearest" }); }
  });
  q.addEventListener("keydown", e => { if (e.key === "Enter") e.preventDefault(); });
}
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-ag]"); if (!b) return;
  e.stopPropagation();
  const a = b.dataset.ag, s = S.students[+b.dataset.i], day = b.dataset.day, t = b.dataset.t;
  if (a === "prev" || a === "next" || a === "now") { AG_WEEK = a === "now" ? 0 : AG_WEEK + (a === "next" ? 1 : -1); render(); return; }
  if (!s) return;
  if (a === "fix") { agFix(s, day, t); return; }
  const h = agEntry(s, day, t), x = agSlots(s).find(y => y.t === t) || { t };
  if (a === "hw" && h) { const tag = agTag(); agOpenWa(agWa(s.ph, agMsgHomework(s, h.id, tag))); agMarkHw(s, h, tag); render(); toast(s.ph ? "WhatsApp opened with the homework" : "Add the student's WhatsApp in Edit to skip choosing the contact"); return; }
  if (a === "nudge" && h && h.hw) { agOpenWa(agWa(s.ph, agMsgNudge(s, h.id, h.hw.tag))); h.nudged = Date.now(); save(); render(); return; }
  if (a === "remind") { const when = day === agDayKey(new Date()) ? "hoje" : day === agDayKey(new Date(Date.now() + 864e5)) ? "amanhã" : AG_DAYS_PT[+(x.d ?? 0)]; agOpenWa(agWa(s.ph, agMsgClass(s, x, when))); return; }
}, true);

/* ---------- student dialog: + WhatsApp and class times ---------- */
studentDlg = function (i) {
  const s = i == null ? { n: "", id: "A0-1", sched: [] } : S.students[i];
  const rows = (s.sched && s.sched.length ? s.sched : [{ d: 0, t: "18:00", dur: 60 }]);
  const row = x => `<div class="agrow"><select class="agdd" aria-label="Day">${AG_DAYS.map((d, k) => `<option value="${k}" ${+x.d === k ? "selected" : ""}>${d}</option>`).join("")}</select><input type="time" class="agtt" value="${esc(x.t || "18:00")}" aria-label="Time"><select class="agdu" aria-label="Length">${[30, 45, 50, 60, 90].map(m => `<option value="${m}" ${+(x.dur || 60) === m ? "selected" : ""}>${m} min</option>`).join("")}</select><button type="button" class="mini agdel" aria-label="Remove this time">×</button></div>`;
  dialog(`<h3>${i == null ? "Add a student" : "Edit student"}</h3>
    <label>Name</label><input type="text" id="sn" value="${esc(s.n)}" placeholder="e.g. Ana">
    <label>WhatsApp</label><input type="text" id="sph" value="${esc(s.ph || "")}" placeholder="e.g. 21 99999-0000" inputmode="tel">
    <label>Class days and times</label><div id="agrows">${rows.map(row).join("")}</div><button type="button" class="mini" id="agadd">+ Add a time</button>
    <label>Next class</label><input type="text" id="sidq" placeholder="Type a title or code (e.g. pizza, A1 4B)…" autocomplete="off"><select id="sid" size="6" class="sidsel">${Object.keys(LVINFO).map(lv => `<optgroup label="${lv}">${ORDER.filter(id => NODE[id].lv === lv).map(id => `<option value="${id}" ${id === s.id ? "selected" : ""}>${esc(lbl(id))}</option>`).join("")}</optgroup>`).join("")}</select>`,
    [["Save", "p", () => {
      const n = $("#sn").value.trim(); if (!n) return;
      const sched = $$("#agrows .agrow").map(r => ({ d: +$(".agdd", r).value, t: $(".agtt", r).value, dur: +$(".agdu", r).value })).filter(x => agMin(x.t) != null);
      const o = Object.assign(i == null ? {} : S.students[i], { n, id: $("#sid").value, ph: $("#sph").value.trim(), sched });
      if (i == null) S.students.push(o); save(); render();
    }]].concat(i == null ? [] : [["Remove", "d", () => { S.students.splice(i, 1); save(); render(); }]]));
  const box = $("#agrows");
  $("#agadd").onclick = () => { box.insertAdjacentHTML("beforeend", row({ d: 0, t: "18:00", dur: 60 })); };
  box.addEventListener("click", e => { const d = e.target.closest(".agdel"); if (d) d.closest(".agrow").remove(); });
  agSearch($("#sidq"), $("#sid"));
};

/* ---------- home: the agenda goes right under the hero; student rows show this week's class ---------- */
const _agRender = render;
render = function () {
  _agRender.apply(this, arguments);
  try {
    if (CUR || render.q) return;
    const hero = document.querySelector("#app .hero"); if (hero) hero.insertAdjacentHTML("afterend", agWeekHTML());
    const mon = agDayKey(agMonday(0));
    $$("#app .srow").forEach((r, k) => {
      const s = S.students[k]; if (!s) return; const wk = agHist(s).filter(h => h.day >= mon); const sl = agSlots(s);
      const tx = $(".tx small", r); if (!tx) return;
      const bits = [];
      if (sl.length) bits.push(sl.map(x => `${AG_DAYS[+x.d]} ${x.t}`).join(" · "));
      if (wk.length) bits.push("This week: " + wk.map(h => lbl(h.id, false)).join(", "));
      if (bits.length) tx.insertAdjacentHTML("beforeend", `<span class="agsub">${esc(bits.join("  ·  "))}</span>`);
    });
  } catch (e) { console.error(e); }
};
if (typeof SOLO_KEY === "undefined") { if (CUR) { try { agAutoLog(CUR.id); } catch (e) { } } else render(); }
