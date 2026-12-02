/* Entrenos y macros: registro de entrenamientos, comidas y peso. Datos en localStorage. */
"use strict";
const KEY = "entrenos-macros-v1";
const VERSION = 7;
const MEALS = ["Desayuno", "Comida", "Merienda", "Cena"];
const DEF_EX = ["Sentadilla", "Press de banca", "Peso muerto", "Press militar", "Dominadas", "Remo con barra", "Hip thrust", "Prensa", "Curl de bíceps", "Extensión de tríceps", "Elevaciones laterales", "Zancadas"];

let S = load();
function load() {
  let d = {};
  try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  return Object.assign({ sessions: [], foods: [], log: {}, weights: [], targets: { kcal: 2200, p: 150, c: 230, f: 70 }, exercises: DEF_EX.slice(), active: null }, d);
}
function save() { localStorage.setItem(KEY, JSON.stringify(S)); }

/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pad = n => String(n).padStart(2, "0");
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dkey(new Date());
const parseD = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parseD(k); d.setDate(d.getDate() + n); return dkey(d); };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const fmtD = k => cap(parseD(k).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }));
const fmtShort = k => parseD(k).toLocaleDateString("es-ES", { day: "numeric", month: "short" }).replace(".", "");
const dayLabel = k => k === today() ? "Hoy" : k === addDays(today(), -1) ? "Ayer" : fmtD(k);
const num = v => { const n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : 0; };
const r1 = n => Math.round(n * 10) / 10;
const fmtN = n => Math.round(n).toLocaleString("es-ES");
const e1rm = (kg, reps) => reps <= 0 || kg <= 0 ? 0 : reps === 1 ? kg : kg * (1 + reps / 30); // fórmula de Epley
const mondayOf = k => { const d = parseD(k); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return dkey(d); };
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 1600); }

const I = {
  plus: `<svg viewBox="0 0 24 24" class="ic"><path d="M12 5v14M5 12h14"/></svg>`,
  chev: `<svg viewBox="0 0 24 24" class="ic chev"><path d="M9 6l6 6-6 6"/></svg>`,
  left: `<svg viewBox="0 0 24 24" class="ic"><path d="M15 6l-6 6 6 6"/></svg>`,
  right: `<svg viewBox="0 0 24 24" class="ic"><path d="M9 6l6 6-6 6"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" class="ic"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" class="ic"><path d="M6 12h12"/></svg>`,
  repeat: `<svg viewBox="0 0 24 24" class="ic"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>`,
  search: `<svg viewBox="0 0 24 24" class="ic"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
};

/* ---------- hojas modales ---------- */
function openModal(html, { full = false } = {}) {
  const w = document.createElement("div");
  w.className = "modal" + (full ? " full" : "");
  w.innerHTML = `<div class="scrim"></div><div class="panel">${html}</div>`;
  document.body.appendChild(w);
  document.body.classList.add("locked");
  requestAnimationFrame(() => w.classList.add("on"));
  const close = () => { w.classList.remove("on"); document.body.classList.remove("locked"); setTimeout(() => w.remove(), 250); };
  w.querySelector(".scrim").addEventListener("click", close);
  return { el: w, close };
}
function ask(title, ok = "Eliminar", danger = true) {
  return new Promise(res => {
    const m = openModal(`<div class="sheet"><div class="sheet-g"><div class="sheet-t">${esc(title)}</div><button class="sheet-b${danger ? " red" : ""}" data-r="1">${esc(ok)}</button></div><div class="sheet-g"><button class="sheet-b bold" data-r="0">Cancelar</button></div></div>`);
    m.el.addEventListener("click", e => { const b = e.target.closest("[data-r]"); if (b) { m.close(); res(b.dataset.r === "1"); } });
    m.el.querySelector(".scrim").addEventListener("click", () => res(false));
  });
}

/* ---------- navegación ---------- */
let tab = "entreno", day = today();
function route() {
  tab = location.hash.slice(1) || "entreno";
  if (!["entreno", "comida", "progreso", "ajustes"].includes(tab)) tab = "entreno";
  document.querySelectorAll("#tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === tab));
  render(); scrollTo(0, 0);
}
function render() {
  const v = $("#view"), editing = tab === "entreno" && !!S.active;
  document.body.classList.toggle("editing", editing);
  if (tab === "entreno") v.innerHTML = editing ? vEditor() : vEntrenos();
  if (tab === "comida") v.innerHTML = vComida();
  if (tab === "progreso") v.innerHTML = vProgreso();
  if (tab === "ajustes") v.innerHTML = vAjustes();
}

/* ---------- entrenos ---------- */
const sorted = () => S.sessions.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
function sessionsInWeek(mon) { const end = addDays(mon, 7); return S.sessions.filter(s => s.date >= mon && s.date < end).length; }
function lastSetsFor(name, excludeId) {
  for (const s of sorted()) { if (s.id === excludeId) continue; const e = s.ex.find(x => x.name.toLowerCase() === name.toLowerCase()); if (e && e.sets.length) return e.sets; }
  return null;
}
function vEntrenos() {
  const list = sorted(), seen = new Set();
  const hid = S.hiddenRepeats || [];
  const reps = list.filter(s => { const k = (s.name || "").trim().toLowerCase(); if (!k || seen.has(k) || hid.includes(k)) return false; seen.add(k); return true; }).slice(0, 8);
  return `<h1 class="title">Entrenos</h1>
  <button class="cta" data-a="newS">${I.plus}Nuevo entreno</button>
  ${reps.length ? `<div class="sec">Repetir entreno</div><div class="group">${reps.map(s => `<button class="cell" data-a="repeatS" data-lp="hideRep" data-id="${s.id}"><span class="rep-ic">${I.repeat}</span><span class="grow"><span class="c-t">${esc(s.name)}</span><span class="c-s">Último: ${fmtD(s.date)}</span></span>${I.chev}</button>`).join("")}</div><p class="foot">Empieza un entreno nuevo con los mismos ejercicios, kg y repeticiones que la última vez.</p>` : ""}
  ${list.length ? `<div class="sec">Historial</div><div class="group">${list.map(s => `<button class="cell" data-a="editS" data-id="${s.id}"><span class="grow"><span class="c-t">${esc(s.name || "Entreno")}</span><span class="c-s">${fmtD(s.date)}</span></span>${I.chev}</button>`).join("")}</div>`
    : `<div class="empty">Tus entrenos aparecerán aquí.</div>`}`;
}
function vEditor() {
  const a = S.active;
  return `<div class="navbar"><button class="nb-l" data-a="cancelS">Cancelar</button><span class="nb-t">${a.isNew ? "Nuevo entreno" : "Entreno"}</span><button class="nb-r" data-a="finish">Guardar</button></div>
  <input class="title-in" data-f="name" value="${esc(a.name)}" placeholder="Nombre del entreno" autocomplete="off">
  <label class="date-pill"><span>${fmtD(a.date)}</span><input type="date" data-f="date" value="${a.date}"></label>
  ${a.ex.map((e, i) => {
    const last = lastSetsFor(e.name, a.id);
    return `<div class="group ex"><div class="ex-h"><span class="grow"><span class="c-t">${esc(e.name)}</span>${last ? `<span class="c-s">Anterior: ${last.map(x => `${x.kg}×${x.reps}`).join("  ·  ")}</span>` : ""}</span><button class="icon-b" data-a="delEx" data-i="${i}" aria-label="Quitar">${I.trash}</button></div>
      <div class="sets"><span>Serie</span><span>kg</span><span>Reps</span><span></span>
      ${e.sets.map((x, j) => `<span class="n">${j + 1}</span><input type="text" inputmode="decimal" data-set="${i}.${j}.kg" value="${x.kg}" placeholder="0"><input type="text" inputmode="numeric" data-set="${i}.${j}.reps" value="${x.reps}" placeholder="0"><button class="icon-b sm" data-a="delSet" data-i="${i}" data-j="${j}" aria-label="Quitar serie">${I.minus}</button>`).join("")}
      </div><button class="link-b" data-a="addSet" data-i="${i}">${I.plus}Añadir serie</button></div>`;
  }).join("")}
  <button class="cta ghost" data-a="pickEx">${I.plus}Añadir ejercicio</button>
  ${a.isNew ? "" : `<button class="del-b acc" data-a="repeatS" data-id="${a.id}">Repetir hoy</button><button class="del-b" data-a="delS">Eliminar entreno</button>`}`;
}
function exPicker() {
  const m = openModal(`<div class="navbar"><button class="nb-l" data-x>Cancelar</button><span class="nb-t">Ejercicio</span><span class="nb-r"></span></div>
    <div class="search">${I.search}<input id="exq" placeholder="Buscar o crear" autocomplete="off"></div><div class="group" id="exl"></div><p class="foot">Mantén pulsado un ejercicio para borrarlo de la lista.</p>`, { full: true });
  const q = m.el.querySelector("#exq"), l = m.el.querySelector("#exl");
  const draw = () => {
    const s = q.value.trim(), lo = s.toLowerCase();
    const items = S.exercises.filter(n => n.toLowerCase().includes(lo)).sort((a, b) => a.localeCompare(b, "es"));
    const exact = S.exercises.some(n => n.toLowerCase() === lo);
    l.innerHTML = (s && !exact ? `<button class="cell" data-n="${esc(s)}"><span class="grow c-t acc">Crear «${esc(s)}»</span></button>` : "") + items.map(n => `<button class="cell" data-n="${esc(n)}" data-lp="delExName"><span class="grow c-t">${esc(n)}</span></button>`).join("");
    l.hidden = !l.innerHTML;
  };
  draw(); q.addEventListener("input", draw); setTimeout(() => q.focus(), 300);
  m.el.addEventListener("click", e => {
    if (e.target.closest("[data-x]")) return m.close();
    const b = e.target.closest("[data-n]"); if (!b) return;
    const n = b.dataset.n, known = S.exercises.find(x => x.toLowerCase() === n.toLowerCase()), name = known || n;
    if (!known) S.exercises.push(name);
    const last = lastSetsFor(name, S.active.id);
    S.active.ex.push({ name, sets: last ? last.map(x => ({ kg: x.kg, reps: x.reps })) : [{ kg: "", reps: "" }] });
    save(); m.close(); render(); setTimeout(() => scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }), 50);
  });
}

/* ---------- comida ---------- */
function dayLog(k) { return S.log[k] || []; }
function dayTotals(k) { return dayLog(k).reduce((t, e) => ({ kcal: t.kcal + e.kcal, p: t.p + e.p, c: t.c + e.c, f: t.f + e.f }), { kcal: 0, p: 0, c: 0, f: 0 }); }
function ring(v, goal) {
  const r = 54, C = 2 * Math.PI * r, p = goal ? Math.min(1, v / goal) : 0, over = v > goal * 1.05;
  return `<svg viewBox="0 0 128 128" class="ring"><circle cx="64" cy="64" r="${r}" class="r-bg"/><circle cx="64" cy="64" r="${r}" class="r-fg${over ? " over" : ""}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}"/></svg>`;
}
function macro(label, v, goal, cls) {
  const p = goal ? Math.min(100, v / goal * 100) : 0;
  return `<div class="mac"><div class="mac-l"><span>${label}</span><span><b>${fmtN(v)}</b> / ${goal} g</span></div><div class="bar"><i class="${cls}" style="width:${p}%"></i></div></div>`;
}
function vComida() {
  const t = dayTotals(day), T = S.targets, log = dayLog(day), left = T.kcal - t.kcal;
  const meals = MEALS.concat(log.some(e => !MEALS.includes(e.meal)) ? ["Otros"] : []);
  return `<h1 class="title">Comida</h1>
  <div class="daynav"><button class="icon-b" data-a="dayPrev" aria-label="Día anterior">${I.left}</button><span>${dayLabel(day)}</span><button class="icon-b" data-a="dayNext" aria-label="Día siguiente" ${day >= today() ? "disabled" : ""}>${I.right}</button></div>
  <div class="group sum"><div class="ring-w">${ring(t.kcal, T.kcal)}<div class="ring-c"><b>${fmtN(Math.abs(left))}</b><span>${left >= 0 ? "kcal restantes" : "kcal de más"}</span></div></div>
    <div class="macs"><div class="kc"><b>${fmtN(t.kcal)}</b> / ${fmtN(T.kcal)} kcal</div>${macro("Proteína", t.p, T.p, "p")}${macro("Hidratos", t.c, T.c, "c")}${macro("Grasas", t.f, T.f, "f")}</div></div>
  ${meals.map(m => {
    const items = log.map((e, i) => [e, i]).filter(([e]) => (MEALS.includes(e.meal) ? e.meal : "Otros") === m);
    const k = items.reduce((a, [e]) => a + e.kcal, 0);
    return `<div class="sec row-sec"><span>${m}</span><span>${items.length ? `${fmtN(k)} kcal` : ""}</span></div>
      <div class="group">${items.map(([e, i]) => `<button class="cell" data-a="foodMenu" data-i="${i}"><span class="grow"><span class="c-t">${esc(e.name)}</span><span class="c-s">${e.g ? `${r1(e.g)} g · ` : ""}P ${fmtN(e.p)} · H ${fmtN(e.c)} · G ${fmtN(e.f)}</span></span><span class="c-v">${fmtN(e.kcal)}</span></button>`).join("")}
      <button class="cell add" data-a="addFood" data-m="${m}">${I.plus}<span class="grow">Añadir</span></button></div>`;
  }).join("")}
  ${log.length ? "" : `<button class="link-b center" data-a="copyDay">Copiar comidas del día anterior</button>`}`;
}
function foodDialog(meal) {
  const foods = S.foods.slice().sort((a, b) => (b.uses || 0) - (a.uses || 0) || a.name.localeCompare(b.name, "es"));
  const fld = (id, l, ph = "0") => `<label class="fld"><span>${l}</span><input id="${id}" type="text" inputmode="decimal" placeholder="${ph}"></label>`;
  const m = openModal(`<div class="navbar"><button class="nb-l" data-x>Cancelar</button><span class="nb-t">${esc(meal)}</span><button class="nb-r" id="ok">Añadir</button></div>
    <div class="seg"><button class="on" data-m="lib">Mis alimentos</button><button data-m="new">Nuevo</button><button data-m="quick">Rápido</button></div>
    <div data-p="lib">
      <div id="pick">${foods.length ? `<div class="search">${I.search}<input id="q" placeholder="Buscar" autocomplete="off"></div><div class="group" id="fl"></div>` : `<div class="empty">Aún no tienes alimentos guardados.<br>Créalos en «Nuevo» con los datos de la etiqueta.</div>`}</div>
      <div id="qty" hidden><div class="group"><button class="cell" id="back"><span class="grow"><span class="c-t" id="selN"></span><span class="c-s" id="selI"></span></span><span class="c-s">Cambiar</span></button>${fld("gr", "Cantidad (g)")}</div><div class="preview" id="prev"></div></div>
    </div>
    <div data-p="new" hidden><div class="sec">Por 100 g</div><div class="group"><label class="fld"><span>Nombre</span><input id="nN" placeholder="Ej.: Pechuga de pollo" autocomplete="off"></label>${fld("nK", "Calorías")}${fld("nP", "Proteína (g)")}${fld("nC", "Hidratos (g)")}${fld("nF", "Grasas (g)")}</div>
      <div class="group">${fld("nG", "Cantidad (g)", "Opcional")}</div><p class="foot">Si no pones cantidad, solo se guarda en tus alimentos.</p></div>
    <div data-p="quick" hidden><div class="group"><label class="fld"><span>Nombre</span><input id="qN" placeholder="Opcional" autocomplete="off"></label>${fld("qK", "Calorías")}${fld("qP", "Proteína (g)")}${fld("qC", "Hidratos (g)")}${fld("qF", "Grasas (g)")}</div><p class="foot">Valores totales, sin guardar el alimento.</p></div>`, { full: true });
  const d = m.el, q = s => d.querySelector(s);
  let mode = "lib", sel = null;
  const calc = (f, g) => ({ kcal: f.kcal * g / 100, p: f.p * g / 100, c: f.c * g / 100, f: f.f * g / 100 });
  const list = () => {
    const fl = q("#fl"); if (!fl) return;
    const s = q("#q").value.toLowerCase();
    fl.innerHTML = foods.filter(f => f.name.toLowerCase().includes(s)).map(f => `<button class="cell" data-id="${f.id}"><span class="grow"><span class="c-t">${esc(f.name)}</span><span class="c-s">${f.kcal} kcal · P ${f.p} · H ${f.c} · G ${f.f} por 100 g</span></span></button>`).join("") || `<div class="cell"><span class="c-s">Sin resultados</span></div>`;
  };
  const prev = () => { if (!sel) return; const v = calc(sel, num(q("#gr").value)); q("#prev").innerHTML = `<b>${fmtN(v.kcal)}</b> kcal · P ${r1(v.p)} · H ${r1(v.c)} · G ${r1(v.f)}`; };
  list();
  d.addEventListener("input", e => { if (e.target.id === "q") list(); if (e.target.id === "gr") prev(); });
  d.addEventListener("click", e => {
    if (e.target.closest("[data-x]")) return m.close();
    const sm = e.target.closest("[data-m]");
    if (sm) { mode = sm.dataset.m; d.querySelectorAll(".seg button").forEach(b => b.classList.toggle("on", b === sm)); d.querySelectorAll("[data-p]").forEach(p => p.hidden = p.dataset.p !== mode); return; }
    if (e.target.closest("#back")) { sel = null; q("#qty").hidden = true; q("#pick").hidden = false; return; }
    const it = e.target.closest("[data-id]");
    if (it) { sel = S.foods.find(f => f.id === it.dataset.id); q("#pick").hidden = true; q("#qty").hidden = false; q("#selN").textContent = sel.name; q("#selI").textContent = `${sel.kcal} kcal · P ${sel.p} · H ${sel.c} · G ${sel.f} por 100 g`; q("#gr").value = sel.lastG || 100; prev(); q("#gr").focus(); q("#gr").select(); return; }
    if (!e.target.closest("#ok")) return;
    let entry;
    if (mode === "lib") {
      if (!sel) return toast("Elige un alimento");
      const g = num(q("#gr").value); if (g <= 0) return toast("Indica la cantidad");
      sel.uses = (sel.uses || 0) + 1; sel.lastG = g;
      entry = { name: sel.name, g, ...calc(sel, g) };
    } else if (mode === "new") {
      const name = q("#nN").value.trim(); if (!name) return toast("Pon un nombre");
      const f = { id: uid(), name, kcal: num(q("#nK").value), p: num(q("#nP").value), c: num(q("#nC").value), f: num(q("#nF").value), uses: 0 };
      S.foods.push(f);
      const g = num(q("#nG").value);
      if (g <= 0) { save(); m.close(); toast("Alimento guardado"); return; }
      f.uses = 1; f.lastG = g; entry = { name, g, ...calc(f, g) };
    } else {
      entry = { name: q("#qN").value.trim() || "Comida rápida", g: 0, kcal: num(q("#qK").value), p: num(q("#qP").value), c: num(q("#qC").value), f: num(q("#qF").value) };
      if (!entry.kcal && !entry.p && !entry.c && !entry.f) return toast("Introduce algún valor");
    }
    entry.meal = meal;
    (S.log[day] = S.log[day] || []).push(entry);
    save(); m.close(); render();
  });
}

/* ---------- progreso ---------- */
function lineChart(pts) {
  if (pts.length < 2) return `<div class="foot">Con dos registros verás la gráfica.</div>`;
  const W = 320, H = 130, L = 34, R = 8, T = 10, B = 22;
  const ys = pts.map(p => p.y), mn = Math.min(...ys), mx = Math.max(...ys), span = mx - mn || 1;
  const x = i => L + i * (W - L - R) / (pts.length - 1), y = v => T + (1 - (v - mn) / span) * (H - T - B);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join("");
  const area = `${line}L${x(pts.length - 1)},${H - B}L${L},${H - B}Z`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8f550" stop-opacity=".25"/><stop offset="1" stop-color="#c8f550" stop-opacity="0"/></linearGradient></defs>
    <line x1="${L}" x2="${W - R}" y1="${y(mx)}" y2="${y(mx)}" class="gl"/><line x1="${L}" x2="${W - R}" y1="${y(mn)}" y2="${y(mn)}" class="gl"/>
    <text x="${L - 6}" y="${y(mx) + 4}" class="ax" text-anchor="end">${r1(mx)}</text><text x="${L - 6}" y="${y(mn) + 4}" class="ax" text-anchor="end">${r1(mn)}</text>
    <path d="${area}" fill="url(#gA)"/><path d="${line}" fill="none" stroke="#c8f550" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x(pts.length - 1)}" cy="${y(ys[ys.length - 1])}" r="4" fill="#c8f550"/>
    <text x="${L}" y="${H - 4}" class="ax">${fmtShort(pts[0].d)}</text><text x="${W - R}" y="${H - 4}" class="ax" text-anchor="end">${fmtShort(pts[pts.length - 1].d)}</text></svg>`;
}
let progEx = null;
function vProgreso() {
  const ws = S.weights.slice().sort((a, b) => a.d.localeCompare(b.d)), lastW = ws[ws.length - 1];
  const used = [...new Set(S.sessions.flatMap(s => s.ex.map(e => e.name)))].sort((a, b) => a.localeCompare(b, "es"));
  if (!used.includes(progEx)) progEx = used[0] || null;
  const exPts = []; let best = null;
  if (progEx) S.sessions.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(s => {
    const e = s.ex.find(x => x.name === progEx); if (!e) return;
    let b = 0, bs = null;
    e.sets.forEach(x => { const v = e1rm(num(x.kg), num(x.reps)); if (v > b) { b = v; bs = x; } });
    if (b > 0) { exPts.push({ d: s.date, y: r1(b) }); if (!best || b > best.v) best = { v: b, set: bs }; }
  });
  const mon = mondayOf(today()), weeks = [];
  for (let i = 7; i >= 0; i--) { const m = addDays(mon, -7 * i); weeks.push({ m, n: sessionsInWeek(m) }); }
  const mxW = Math.max(3, ...weeks.map(w => w.n));
  return `<h1 class="title">Progreso</h1>
  <div class="sec">Peso corporal</div>
  <div class="group pad"><div class="kpi"><b>${lastW ? String(lastW.kg).replace(".", ",") : "—"}</b><span>kg${lastW ? ` · ${fmtShort(lastW.d)}` : ""}</span></div>
    ${lineChart(ws.map(w => ({ d: w.d, y: w.kg })))}
    <div class="inline"><input id="wKg" type="text" inputmode="decimal" placeholder="Peso de hoy (kg)"><button class="pill-b" data-a="addW">Guardar</button></div></div>
  <div class="sec">Entrenos por semana</div>
  <div class="group pad"><svg class="chart" viewBox="0 0 320 110">${weeks.map((w, i) => { const h = Math.max(3, w.n / mxW * 70), x = 10 + i * 39; return `<rect x="${x}" y="${84 - h}" width="24" height="${h}" rx="6" fill="${i === 7 ? "#c8f550" : "#3a3a3c"}"/><text x="${x + 12}" y="${78 - h}" class="ax v" text-anchor="middle">${w.n || ""}</text><text x="${x + 12}" y="104" class="ax" text-anchor="middle">${fmtShort(w.m)}</text>`; }).join("")}</svg></div>
  ${used.length ? `<div class="sec">Fuerza</div>
  <div class="group pad"><label class="select" data-v="${esc(progEx)}"><select data-a="progEx">${used.map(n => `<option ${n === progEx ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>${I.chev}</label>
    ${best ? `<div class="kpi"><b>${String(r1(best.v)).replace(".", ",")}</b><span>kg · 1RM estimado (mejor serie ${best.set.kg}×${best.set.reps})</span></div>` : ""}
    ${lineChart(exPts)}</div>` : ""}`;
}

/* ---------- ajustes ---------- */
function vAjustes() {
  const T = S.targets, k = T.p * 4 + T.c * 4 + T.f * 9;
  const fld = (key, l) => `<label class="fld"><span>${l}</span><input type="text" inputmode="numeric" data-t="${key}" value="${T[key]}"></label>`;
  return `<h1 class="title">Ajustes</h1>
  <div class="sec">Objetivo diario</div>
  <div class="group">${fld("kcal", "Calorías")}${fld("p", "Proteína (g)")}${fld("c", "Hidratos (g)")}${fld("f", "Grasas (g)")}</div>
  <p class="foot" id="tChk">${tCheck(k, T.kcal)}</p>
  <div class="sec">Datos</div>
  <div class="group"><button class="cell" data-a="manage" data-k="foods"><span class="grow c-t">Mis alimentos</span><span class="c-s">${S.foods.length}</span>${I.chev}</button>
    <button class="cell" data-a="manage" data-k="exercises"><span class="grow c-t">Ejercicios</span><span class="c-s">${S.exercises.length}</span>${I.chev}</button>
    <button class="cell" data-a="manage" data-k="weights"><span class="grow c-t">Registros de peso</span><span class="c-s">${S.weights.length}</span>${I.chev}</button></div>
  <div class="sec">Copia de seguridad</div>
  <div class="group"><button class="cell" data-a="export"><span class="grow c-t acc">Exportar datos</span></button>
    <label class="cell"><span class="grow c-t acc">Importar datos</span><input type="file" accept="application/json,.json" id="imp" hidden></label></div>
  <p class="foot">Los datos se guardan solo en este dispositivo. Versión ${VERSION}.</p>
  <div class="group"><button class="cell" data-a="wipe"><span class="grow c-t red">Borrar todos los datos</span></button></div>`;
}
function tCheck(k, kcal) { return Math.abs(k - kcal) > 50 ? `Tus macros suman ${fmtN(k)} kcal, ${fmtN(Math.abs(k - kcal))} ${k > kcal ? "más" : "menos"} que el objetivo.` : `Tus macros suman ${fmtN(k)} kcal.`; }
function manage(kind) {
  const titles = { foods: "Mis alimentos", exercises: "Ejercicios", weights: "Registros de peso" };
  const m = openModal(`<div class="navbar"><button class="nb-l" data-x>${I.left}Ajustes</button><span class="nb-t">${titles[kind]}</span><span class="nb-r"></span></div><div id="ml"></div>`, { full: true });
  const draw = () => {
    let rows = [];
    if (kind === "foods") rows = S.foods.slice().sort((a, b) => a.name.localeCompare(b.name, "es")).map(f => [f.id, f.name, `${f.kcal} kcal · P ${f.p} · H ${f.c} · G ${f.f}`]);
    if (kind === "exercises") rows = S.exercises.slice().sort((a, b) => a.localeCompare(b, "es")).map(n => [n, n, ""]);
    if (kind === "weights") rows = S.weights.slice().sort((a, b) => b.d.localeCompare(a.d)).map(w => [w.d, `${String(w.kg).replace(".", ",")} kg`, fmtD(w.d)]);
    m.el.querySelector("#ml").innerHTML = (kind === "exercises" ? `<div class="group inline-g"><div class="inline"><input id="newEx" placeholder="Nuevo ejercicio" autocomplete="off"><button class="pill-b" data-add>Añadir</button></div></div>` : "")
      + (rows.length ? `<div class="group">${rows.map(([id, t, s]) => `<div class="cell"><span class="grow"><span class="c-t">${esc(t)}</span>${s ? `<span class="c-s">${esc(s)}</span>` : ""}</span><button class="icon-b" data-del="${esc(id)}" aria-label="Eliminar">${I.trash}</button></div>`).join("")}</div>` : `<div class="empty">Nada por aquí.</div>`);
  };
  draw();
  m.el.addEventListener("click", async e => {
    if (e.target.closest("[data-x]")) { m.close(); render(); return; }
    if (e.target.closest("[data-add]")) { const n = m.el.querySelector("#newEx").value.trim(); if (n && !S.exercises.some(x => x.toLowerCase() === n.toLowerCase())) { S.exercises.push(n); save(); draw(); } return; }
    const del = e.target.closest("[data-del]"); if (!del) return;
    const id = del.dataset.del;
    if (!(await ask("¿Eliminar este registro?"))) return;
    if (kind === "foods") S.foods = S.foods.filter(f => f.id !== id);
    if (kind === "exercises") S.exercises = S.exercises.filter(n => n !== id);
    if (kind === "weights") S.weights = S.weights.filter(w => w.d !== id);
    save(); draw();
  });
}

/* ---------- eventos ---------- */
/* mantener pulsado */
let lpT = null, lpFired = false, lpXY = null, lpUntil = 0;
document.addEventListener("touchstart", e => {
  const el = e.target.closest("[data-lp]"); if (!el) return;
  lpFired = false; lpXY = [e.touches[0].clientX, e.touches[0].clientY];
  lpT = setTimeout(() => { lpFired = true; el.classList.remove("pressing"); if (navigator.vibrate) navigator.vibrate(10); longPress(el); }, 500);
  el.classList.add("pressing");
}, { passive: true });
const lpCancel = () => { clearTimeout(lpT); if (lpFired) { lpFired = false; lpUntil = Date.now() + 350; } document.querySelectorAll(".pressing").forEach(x => x.classList.remove("pressing")); };
document.addEventListener("touchmove", e => { if (lpXY && Math.hypot(e.touches[0].clientX - lpXY[0], e.touches[0].clientY - lpXY[1]) > 10) lpCancel(); }, { passive: true });
document.addEventListener("touchend", lpCancel);
document.addEventListener("touchcancel", lpCancel);
document.addEventListener("contextmenu", e => { const el = e.target.closest("[data-lp]"); if (!el) return; e.preventDefault(); if (!lpFired && !lpT_active()) longPress(el); });
const lpT_active = () => document.querySelector(".pressing") || lpFired;
document.addEventListener("click", e => { if (Date.now() < lpUntil) { e.preventDefault(); e.stopPropagation(); } }, true);
async function longPress(el) {
  if (el.dataset.lp === "delExName") {
    const n = el.dataset.n;
    if (await ask(`¿Borrar «${n}» de la lista de ejercicios? Los entrenos ya guardados no cambian.`, "Borrar ejercicio")) {
      S.exercises = S.exercises.filter(x => x !== n); save(); el.remove();
    }
  }
  if (el.dataset.lp === "hideRep") {
    const src = S.sessions.find(x => x.id === el.dataset.id); if (!src) return;
    if (await ask(`«${src.name}» dejará de aparecer en Repetir entreno. Tus entrenos guardados no se borran.`, "Quitar de Repetir entreno")) {
      (S.hiddenRepeats = S.hiddenRepeats || []).push(src.name.trim().toLowerCase()); save(); render();
    }
  }
}

document.addEventListener("click", async e => {
  const b = e.target.closest("[data-a]"); if (!b || b.tagName === "SELECT" || b.closest(".modal")) return;
  const a = b.dataset.a, A = S.active, i = +b.dataset.i;
  switch (a) {
    case "repeatS": {
      const src = S.sessions.find(x => x.id === b.dataset.id); if (!src) break;
      S.active = { id: uid(), date: today(), name: src.name, ex: src.ex.map(e => ({ name: e.name, sets: e.sets.map(x => ({ kg: x.kg, reps: x.reps })) })), isNew: true };
      save(); render(); scrollTo(0, 0); break;
    }
    case "newS": S.active = { id: uid(), date: today(), name: "", ex: [], isNew: true }; save(); render(); scrollTo(0, 0); break;
    case "editS": S.active = { ...JSON.parse(JSON.stringify(S.sessions.find(x => x.id === b.dataset.id))), isNew: false }; save(); render(); scrollTo(0, 0); break;
    case "pickEx": exPicker(); break;
    case "delEx": if (await ask(`¿Quitar ${A.ex[i].name}?`, "Quitar")) { A.ex.splice(i, 1); save(); render(); } break;
    case "addSet": { const s = A.ex[i].sets, l = s[s.length - 1]; s.push(l ? { kg: l.kg, reps: l.reps } : { kg: "", reps: "" }); save(); render(); break; }
    case "delSet": A.ex[i].sets.splice(+b.dataset.j, 1); save(); render(); break;
    case "finish": {
      A.ex.forEach(x => x.sets = x.sets.filter(s => num(s.reps) > 0)); A.ex = A.ex.filter(x => x.sets.length);
      if (!A.ex.length) { render(); return toast("Añade al menos una serie"); }
      A.ex.forEach(x => x.sets.forEach(s => { s.kg = num(s.kg); s.reps = num(s.reps); }));
      const { isNew, dur, notes, ...s } = A;
      if (S.hiddenRepeats) S.hiddenRepeats = S.hiddenRepeats.filter(n => n !== (s.name || "").trim().toLowerCase());
      if (!s.name.trim()) s.name = "Entreno";
      const k = S.sessions.findIndex(x => x.id === s.id); if (k >= 0) S.sessions[k] = s; else S.sessions.push(s);
      S.active = null; save(); render(); scrollTo(0, 0); toast("Entreno guardado"); break;
    }
    case "cancelS": if (!A.isNew || !A.ex.length || await ask("¿Descartar este entreno?", "Descartar")) { S.active = null; save(); render(); scrollTo(0, 0); } break;
    case "delS": if (await ask("¿Eliminar este entreno?")) { S.sessions = S.sessions.filter(x => x.id !== A.id); S.active = null; save(); render(); scrollTo(0, 0); } break;
    case "dayPrev": day = addDays(day, -1); render(); break;
    case "dayNext": if (day < today()) { day = addDays(day, 1); render(); } break;
    case "addFood": foodDialog(b.dataset.m); break;
    case "foodMenu": { const f = S.log[day][i]; if (await ask(`¿Eliminar ${f.name}?`)) { S.log[day].splice(i, 1); if (!S.log[day].length) delete S.log[day]; save(); render(); } break; }
    case "copyDay": { const p = dayLog(addDays(day, -1)); if (!p.length) return toast("El día anterior está vacío"); S.log[day] = p.map(x => ({ ...x })); save(); render(); break; }
    case "addW": { const kg = num($("#wKg").value); if (kg <= 0) return toast("Indica el peso"); S.weights = S.weights.filter(w => w.d !== today()); S.weights.push({ d: today(), kg }); save(); render(); toast("Peso guardado"); break; }
    case "manage": manage(b.dataset.k); break;
    case "export": {
      const { active, ...data } = S;
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }));
      const l = document.createElement("a"); l.href = url; l.download = `entrenos-${today()}.json`; l.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); break;
    }
    case "wipe": if (await ask("Se borrarán todos tus entrenos, comidas y registros. No se puede deshacer.", "Borrar todo")) { localStorage.removeItem(KEY); S = load(); render(); } break;
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.f && S.active) {
    S.active[t.dataset.f] = t.value; save();
    if (t.dataset.f === "date" && t.value) t.previousElementSibling.textContent = fmtD(t.value);
  }
  if (t.dataset.set && S.active) { const [i, j, k] = t.dataset.set.split("."); S.active.ex[i].sets[j][k] = t.value.replace(",", "."); save(); }
  if (t.dataset.t) { S.targets[t.dataset.t] = num(t.value); save(); const T = S.targets; $("#tChk").textContent = tCheck(T.p * 4 + T.c * 4 + T.f * 9, T.kcal); }
});
document.addEventListener("change", async e => {
  const t = e.target;
  if (t.dataset.a === "progEx") { progEx = t.value; render(); }
  if (t.id === "imp" && t.files[0]) {
    const txt = await t.files[0].text(); t.value = "";
    let d; try { d = JSON.parse(txt); if (!Array.isArray(d.sessions) || typeof d.log !== "object") throw 0; } catch (err) { return toast("Archivo no válido"); }
    if (!(await ask("Se sustituirán los datos actuales por los del archivo.", "Importar", false))) return;
    localStorage.setItem(KEY, JSON.stringify(d)); S = load(); render(); toast("Datos importados");
  }
});
document.addEventListener("focusin", e => { if (e.target.matches(".sets input, .fld input")) setTimeout(() => e.target.select && e.target.select(), 0); });
window.addEventListener("hashchange", route);
route();
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => {});
  const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW && !reloaded) { reloaded = true; location.reload(); } });
}
