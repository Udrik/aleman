/* Entrenos y macros: registro de entrenamientos, comidas y peso. Datos en localStorage. */
"use strict";
const KEY = "entrenos-macros-v1";
const MEALS = ["Desayuno", "Comida", "Merienda", "Cena", "Otros"];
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
const fmtD = k => parseD(k).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" });
const num = v => { const n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : 0; };
const r1 = n => Math.round(n * 10) / 10;
const e1rm = (kg, reps) => reps <= 0 || kg <= 0 ? 0 : reps === 1 ? kg : kg * (1 + reps / 30); // fórmula de Epley
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 1800); }
const mondayOf = k => { const d = parseD(k); const w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return dkey(d); };

/* ---------- navegación ---------- */
let tab = "entreno", day = today(), timerI = null;
function route() {
  tab = (location.hash.slice(1) || "entreno").split("/")[0];
  if (!["entreno", "comida", "progreso", "ajustes"].includes(tab)) tab = "entreno";
  document.querySelectorAll("#tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === tab));
  render();
}
function render() {
  clearInterval(timerI);
  const v = $("#view");
  if (tab === "entreno") v.innerHTML = S.active ? vEditor() : vEntrenos();
  if (tab === "comida") v.innerHTML = vComida();
  if (tab === "progreso") v.innerHTML = vProgreso();
  if (tab === "ajustes") v.innerHTML = vAjustes();
  header();
  if (tab === "entreno" && S.active && S.active.startedAt) timerI = setInterval(tick, 1000);
}
function header() {
  const t = dayTotals(today()), T = S.targets;
  const wk = sessionsInWeek(mondayOf(today()));
  $("#top").innerHTML = `<h1>Entrenos y macros</h1><div class="sub">Hoy: ${Math.round(t.kcal)} / ${T.kcal} kcal · ${Math.round(t.p)} g proteína · ${wk} entreno${wk === 1 ? "" : "s"} esta semana</div>`;
}

/* ---------- entrenos ---------- */
function sessionsInWeek(mon) { const end = addDays(mon, 7); return S.sessions.filter(s => s.date >= mon && s.date < end).length; }
function lastSetsFor(name, excludeId) {
  const ss = S.sessions.filter(s => s.id !== excludeId).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  for (const s of ss) { const e = s.ex.find(x => x.name.toLowerCase() === name.toLowerCase()); if (e && e.sets.length) return { date: s.date, sets: e.sets }; }
  return null;
}
function vEntrenos() {
  const list = S.sessions.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const names = [...new Set(list.map(s => s.name).filter(Boolean))].slice(0, 6);
  return `<div class="card"><h2>Nuevo entreno</h2>
    <div class="row"><button class="pri grow" data-a="newS">Empezar entreno</button></div>
    ${names.length ? `<h3>Repetir</h3><div class="row">${names.map(n => `<button class="sm" data-a="repeat" data-n="${esc(n)}">↻ ${esc(n)}</button>`).join("")}</div>` : ""}
  </div>
  <div class="card"><h2>Historial <span class="mut">${list.length} entrenos</span></h2>
    ${list.length ? `<div class="list">${list.map(s => {
      const sets = s.ex.reduce((a, e) => a + e.sets.length, 0);
      const vol = s.ex.reduce((a, e) => a + e.sets.reduce((b, x) => b + num(x.kg) * num(x.reps), 0), 0);
      return `<div class="it"><div class="grow"><b>${esc(s.name || "Entreno")}</b> <span class="mut">${fmtD(s.date)}</span><div class="mut">${s.ex.length} ejercicio${s.ex.length === 1 ? "" : "s"} · ${sets} serie${sets === 1 ? "" : "s"} · ${Math.round(vol).toLocaleString("es-ES")} kg${s.dur ? ` · ${s.dur} min` : ""}</div><div class="mut">${esc(s.ex.map(e => e.name).join(", "))}</div></div><button class="sm" data-a="editS" data-id="${s.id}">Editar</button></div>`;
    }).join("")}</div>` : `<p class="mut">Aún no hay entrenos. Pulsa «Empezar entreno».</p>`}
  </div>`;
}
function newSession(copyFrom) {
  const ex = copyFrom ? copyFrom.ex.map(e => ({ name: e.name, sets: e.sets.map(x => ({ kg: x.kg, reps: x.reps })) })) : [];
  S.active = { id: uid(), date: today(), name: copyFrom ? copyFrom.name : "", dur: 0, startedAt: Date.now(), ex, notes: "", isNew: true };
  save(); render();
}
function vEditor() {
  const a = S.active;
  return `<div class="card"><h2><span>${a.isNew ? "Entreno en curso" : "Editar entreno"}</span>${a.startedAt ? `<span class="timer" id="tmr">${elapsed()}</span>` : ""}</h2>
    <div class="g2"><label class="f">Nombre<input data-f="name" value="${esc(a.name)}" placeholder="Ej.: Pierna, Torso, Full body"></label>
    <label class="f">Fecha<input type="date" data-f="date" value="${a.date}"></label></div>
    ${a.startedAt ? "" : `<label class="f">Duración (min)<input type="number" inputmode="numeric" data-f="dur" value="${a.dur || ""}"></label>`}
  </div>
  ${a.ex.map((e, i) => {
    const last = lastSetsFor(e.name, a.id);
    return `<div class="card"><h2><span>${esc(e.name)}</span><span class="row"><button class="sm" data-a="mvEx" data-i="${i}" data-d="-1" ${i ? "" : "disabled"}>↑</button><button class="sm dan" data-a="delEx" data-i="${i}">✕</button></span></h2>
      ${last ? `<div class="mut">Última vez (${fmtD(last.date)}): ${last.sets.map(x => `${x.kg}×${x.reps}`).join(" · ")}</div>` : `<div class="mut">Primera vez con este ejercicio.</div>`}
      <div class="ex"><div class="sets"><span>#</span><span>kg</span><span>reps</span><span></span>
      ${e.sets.map((x, j) => `<span>${j + 1}</span><input type="number" inputmode="decimal" step="0.5" data-set="${i}.${j}.kg" value="${x.kg}"><input type="number" inputmode="numeric" data-set="${i}.${j}.reps" value="${x.reps}"><button class="sm dan" data-a="delSet" data-i="${i}" data-j="${j}">✕</button>`).join("")}
      </div><button class="sm" style="margin-top:8px" data-a="addSet" data-i="${i}">+ Serie</button></div></div>`;
  }).join("")}
  <div class="card"><h2>Añadir ejercicio</h2>
    <div class="row"><input class="grow" id="exName" list="exList" placeholder="Busca o escribe uno nuevo"><button data-a="addEx">Añadir</button></div>
    <datalist id="exList">${S.exercises.map(n => `<option value="${esc(n)}">`).join("")}</datalist>
  </div>
  <div class="card"><label class="f">Notas<textarea data-f="notes" placeholder="Sensaciones, molestias, etc.">${esc(a.notes)}</textarea></label>
    <div class="row"><button class="pri grow" data-a="finish">${a.startedAt ? "Terminar y guardar" : "Guardar"}</button><button data-a="cancelS">${a.isNew ? "Descartar" : "Cancelar"}</button>${a.isNew ? "" : `<button class="dan" data-a="delS">Borrar</button>`}</div>
  </div>`;
}
function elapsed() { const s = Math.floor((Date.now() - S.active.startedAt) / 1000); return `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; }
function tick() { const t = $("#tmr"); if (t && S.active) t.textContent = elapsed(); }

/* ---------- comida ---------- */
function dayLog(k) { return S.log[k] || []; }
function dayTotals(k) { return dayLog(k).reduce((t, e) => ({ kcal: t.kcal + e.kcal, p: t.p + e.p, c: t.c + e.c, f: t.f + e.f }), { kcal: 0, p: 0, c: 0, f: 0 }); }
function meter(label, v, goal, unit) {
  const pct = goal ? v / goal * 100 : 0, cls = pct > 110 ? "over" : pct >= 90 ? "ok" : "";
  return `<div class="meter"><div class="l"><span>${label}</span><span>${Math.round(v)} / ${goal} ${unit}</span></div><div class="b"><i class="${cls}" style="width:${Math.min(100, pct)}%"></i></div></div>`;
}
function vComida() {
  const t = dayTotals(day), T = S.targets, log = dayLog(day);
  return `<div class="card"><div class="row"><button data-a="dayPrev">‹</button><b class="grow" style="text-align:center">${day === today() ? "Hoy · " : ""}${fmtD(day)}</b><button data-a="dayNext">›</button></div>
    ${meter("Calorías", t.kcal, T.kcal, "kcal")}${meter("Proteína", t.p, T.p, "g")}${meter("Hidratos", t.c, T.c, "g")}${meter("Grasas", t.f, T.f, "g")}
    <div class="mut">Quedan ${Math.round(T.kcal - t.kcal)} kcal · ${Math.round(T.p - t.p)} g de proteína</div>
  </div>
  ${MEALS.map(m => {
    const items = log.map((e, i) => [e, i]).filter(([e]) => e.meal === m);
    const mt = items.reduce((a, [e]) => ({ kcal: a.kcal + e.kcal, p: a.p + e.p }), { kcal: 0, p: 0 });
    return `<div class="card"><h2><span>${m}</span><span class="mut">${Math.round(mt.kcal)} kcal · ${Math.round(mt.p)} g P</span></h2>
      ${items.length ? `<div class="list">${items.map(([e, i]) => `<div class="it"><div class="grow">${esc(e.name)}${e.g ? ` <span class="mut">${e.g} g</span>` : ""}<div class="mut">${Math.round(e.kcal)} kcal · P ${r1(e.p)} · H ${r1(e.c)} · G ${r1(e.f)}</div></div><button class="sm dan" data-a="delFood" data-i="${i}">✕</button></div>`).join("")}</div>` : ""}
      <button class="sm" data-a="addFood" data-m="${m}">+ Añadir</button></div>`;
  }).join("")}
  ${log.length ? "" : `<div class="row"><button data-a="copyDay">Copiar comidas del día anterior</button></div>`}`;
}
function foodDialog(meal) {
  const d = document.createElement("dialog");
  const foods = S.foods.slice().sort((a, b) => (b.uses || 0) - (a.uses || 0));
  d.innerHTML = `<h2 style="margin-top:0;font-size:16px">Añadir a ${esc(meal)}</h2>
    <div class="seg" style="margin-bottom:10px"><button class="on" data-m="lib">Mis alimentos</button><button data-m="new">Nuevo alimento</button><button data-m="quick">Rápido</button></div>
    <div data-p="lib">${foods.length ? `<input id="q" placeholder="Buscar…" style="margin-bottom:8px"><div class="list" id="fl" style="max-height:38vh;overflow:auto"></div>
      <div id="sel" hidden><p><b id="selN"></b><br><span class="mut" id="selI"></span></p><div class="row"><label class="f grow">Cantidad (g o ml)<input id="gr" type="number" inputmode="decimal"></label></div><div class="mut" id="prev"></div></div>`
      : `<p class="mut">Todavía no has guardado alimentos. Crea uno en «Nuevo alimento» con los valores por 100 g de la etiqueta.</p>`}</div>
    <div data-p="new" hidden><p class="mut">Valores por 100 g (o 100 ml), como en la etiqueta.</p>
      <label class="f">Nombre<input id="nN"></label><div class="g4"><label class="f">kcal<input id="nK" type="number" inputmode="decimal"></label><label class="f">Proteína<input id="nP" type="number" inputmode="decimal"></label><label class="f">Hidratos<input id="nC" type="number" inputmode="decimal"></label><label class="f">Grasas<input id="nF" type="number" inputmode="decimal"></label></div>
      <label class="f">Cantidad que tomas ahora (g)<input id="nG" type="number" inputmode="decimal" placeholder="Vacío = solo guardar"></label></div>
    <div data-p="quick" hidden><p class="mut">Valores totales de lo que has comido, sin guardarlo como alimento.</p>
      <label class="f">Nombre<input id="qN"></label><div class="g4"><label class="f">kcal<input id="qK" type="number" inputmode="decimal"></label><label class="f">Proteína<input id="qP" type="number" inputmode="decimal"></label><label class="f">Hidratos<input id="qC" type="number" inputmode="decimal"></label><label class="f">Grasas<input id="qF" type="number" inputmode="decimal"></label></div></div>
    <div class="row" style="margin-top:12px"><button class="pri grow" id="ok">Añadir</button><button id="cx">Cerrar</button></div>`;
  document.body.appendChild(d); d.showModal();
  let mode = "lib", sel = null;
  const q = s => d.querySelector(s);
  const calc = (f, g) => ({ kcal: f.kcal * g / 100, p: f.p * g / 100, c: f.c * g / 100, f: f.f * g / 100 });
  const list = () => {
    const fl = q("#fl"); if (!fl) return;
    const s = (q("#q").value || "").toLowerCase();
    fl.innerHTML = foods.filter(f => f.name.toLowerCase().includes(s)).map(f => `<div class="it"><div class="grow" data-id="${f.id}" style="cursor:pointer"><b>${esc(f.name)}</b><div class="mut">100 g: ${f.kcal} kcal · P ${f.p} · H ${f.c} · G ${f.f}${f.lastG ? ` · última ración ${f.lastG} g` : ""}</div></div><button class="sm dan" data-del="${f.id}">✕</button></div>`).join("") || `<p class="mut">Sin resultados.</p>`;
  };
  const prev = () => { if (!sel) return; const v = calc(sel, num(q("#gr").value)); q("#prev").textContent = `${Math.round(v.kcal)} kcal · P ${r1(v.p)} · H ${r1(v.c)} · G ${r1(v.f)}`; };
  list();
  d.addEventListener("input", e => { if (e.target.id === "q") list(); if (e.target.id === "gr") prev(); });
  d.addEventListener("click", e => {
    const m = e.target.closest("[data-m]");
    if (m) { mode = m.dataset.m; d.querySelectorAll(".seg button").forEach(b => b.classList.toggle("on", b === m)); d.querySelectorAll("[data-p]").forEach(p => p.hidden = p.dataset.p !== mode); return; }
    const del = e.target.closest("[data-del]");
    if (del) { if (confirm("¿Borrar este alimento de tu lista?")) { S.foods = S.foods.filter(f => f.id !== del.dataset.del); foods.splice(foods.findIndex(f => f.id === del.dataset.del), 1); save(); list(); } return; }
    const it = e.target.closest("[data-id]");
    if (it) { sel = S.foods.find(f => f.id === it.dataset.id); q("#sel").hidden = false; q("#selN").textContent = sel.name; q("#selI").textContent = `Por 100 g: ${sel.kcal} kcal · P ${sel.p} · H ${sel.c} · G ${sel.f}`; q("#gr").value = sel.lastG || 100; prev(); q("#gr").focus(); return; }
    if (e.target.id === "cx") { d.close(); d.remove(); return; }
    if (e.target.id === "ok") {
      let entry = null;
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
        if (g > 0) { f.uses = 1; f.lastG = g; entry = { name, g, ...calc(f, g) }; }
        else { save(); d.close(); d.remove(); toast("Alimento guardado"); return; }
      } else {
        const name = q("#qN").value.trim() || "Comida rápida";
        entry = { name, g: 0, kcal: num(q("#qK").value), p: num(q("#qP").value), c: num(q("#qC").value), f: num(q("#qF").value) };
      }
      entry.meal = meal;
      (S.log[day] = S.log[day] || []).push(entry);
      save(); d.close(); d.remove(); render(); toast("Añadido");
    }
  });
  d.addEventListener("close", () => d.remove());
}

/* ---------- progreso ---------- */
function lineChart(pts, unit) {
  if (pts.length < 2) return `<p class="mut">Necesitas al menos 2 registros para ver la gráfica.</p>`;
  const W = 320, H = 140, P = 26;
  const ys = pts.map(p => p.y), mn = Math.min(...ys), mx = Math.max(...ys), span = mx - mn || 1;
  const x = i => P + i * (W - P - 8) / (pts.length - 1), y = v => H - 18 - (v - mn) / span * (H - 36);
  const path = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><text x="2" y="${y(mx) + 4}" fill="#94a3b8" font-size="10">${r1(mx)}</text><text x="2" y="${y(mn) + 4}" fill="#94a3b8" font-size="10">${r1(mn)}</text>
    <path d="${path}" fill="none" stroke="#38bdf8" stroke-width="2"/>${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.y)}" r="2.5" fill="#38bdf8"/>`).join("")}
    <text x="${P}" y="${H - 3}" fill="#94a3b8" font-size="10">${fmtD(pts[0].d)}</text><text x="${W - 8}" y="${H - 3}" fill="#94a3b8" font-size="10" text-anchor="end">${fmtD(pts[pts.length - 1].d)}</text></svg><div class="mut">${unit}</div>`;
}
let progEx = null;
function vProgreso() {
  const ws = S.weights.slice().sort((a, b) => a.d.localeCompare(b.d));
  const used = [...new Set(S.sessions.flatMap(s => s.ex.map(e => e.name)))].sort((a, b) => a.localeCompare(b, "es"));
  if (!used.includes(progEx)) progEx = used[0] || null;
  let exPts = [], best = null;
  if (progEx) {
    S.sessions.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(s => {
      const e = s.ex.find(x => x.name === progEx); if (!e) return;
      let b = 0, bs = null;
      e.sets.forEach(x => { const v = e1rm(num(x.kg), num(x.reps)); if (v > b) { b = v; bs = x; } });
      if (b > 0) { exPts.push({ d: s.date, y: r1(b) }); if (!best || b > best.v) best = { v: b, set: bs, d: s.date }; }
    });
  }
  const mon = mondayOf(today()), weeks = [];
  for (let i = 7; i >= 0; i--) { const m = addDays(mon, -7 * i); weeks.push({ m, n: sessionsInWeek(m) }); }
  const mxW = Math.max(3, ...weeks.map(w => w.n));
  const avg = (() => { const ks = []; for (let i = 1; i <= 7; i++) { const k = addDays(today(), -i); if (dayLog(k).length) ks.push(dayTotals(k)); } if (!ks.length) return null; const s = ks.reduce((a, t) => ({ kcal: a.kcal + t.kcal, p: a.p + t.p }), { kcal: 0, p: 0 }); return { n: ks.length, kcal: s.kcal / ks.length, p: s.p / ks.length }; })();
  return `<div class="card"><h2>Peso corporal</h2>
    <div class="row"><input id="wKg" type="number" inputmode="decimal" step="0.1" placeholder="kg" class="grow"><input id="wD" type="date" value="${today()}" class="grow"><button class="pri" data-a="addW">Guardar</button></div>
    <div style="margin-top:10px">${lineChart(ws.map(w => ({ d: w.d, y: w.kg })), "kg")}</div>
    ${ws.length ? `<details><summary class="mut">Registros (${ws.length})</summary><div class="list">${ws.slice().reverse().map(w => `<div class="it"><span class="grow">${fmtD(w.d)}</span><b>${w.kg} kg</b><button class="sm dan" data-a="delW" data-d="${w.d}">✕</button></div>`).join("")}</div></details>` : ""}
  </div>
  <div class="card"><h2>Entrenos por semana</h2>
    <svg class="chart" viewBox="0 0 320 120">${weeks.map((w, i) => { const h = w.n / mxW * 80, x = 8 + i * 39; return `<rect x="${x}" y="${96 - h}" width="28" height="${h}" rx="4" fill="${i === 7 ? "#22c55e" : "#38bdf8"}"/><text x="${x + 14}" y="${92 - h}" fill="#e5e7eb" font-size="11" text-anchor="middle">${w.n}</text><text x="${x + 14}" y="112" fill="#94a3b8" font-size="9" text-anchor="middle">${parseD(w.m).getDate()}/${parseD(w.m).getMonth() + 1}</text>`; }).join("")}</svg>
    <div class="mut">Semanas de lunes a domingo. La verde es la actual.</div>
  </div>
  <div class="card"><h2>Fuerza por ejercicio</h2>
    ${used.length ? `<select data-a="progEx">${used.map(n => `<option ${n === progEx ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>
      ${best ? `<div class="g2" style="margin:10px 0"><div class="stat"><div class="big">${r1(best.v)}</div><div class="mut">1RM estimado máx. (kg)</div></div><div class="stat"><div class="big">${best.set.kg}×${best.set.reps}</div><div class="mut">Serie de referencia · ${fmtD(best.d)}</div></div></div>` : ""}
      ${lineChart(exPts, "1RM estimado por sesión (kg), fórmula de Epley")}` : `<p class="mut">Registra entrenos para ver tu evolución.</p>`}
  </div>
  <div class="card"><h2>Nutrición · últimos 7 días</h2>
    ${avg ? `<div class="g2"><div class="stat"><div class="big">${Math.round(avg.kcal)}</div><div class="mut">kcal/día (objetivo ${S.targets.kcal})</div></div><div class="stat"><div class="big">${Math.round(avg.p)} g</div><div class="mut">proteína/día (objetivo ${S.targets.p})</div></div></div><div class="mut" style="margin-top:6px">Media de ${avg.n} día${avg.n === 1 ? "" : "s"} con registro (sin contar hoy).</div>` : `<p class="mut">Sin registros en los últimos 7 días.</p>`}
  </div>`;
}

/* ---------- ajustes ---------- */
function vAjustes() {
  const T = S.targets;
  return `<div class="card"><h2>Objetivos diarios</h2>
    <div class="g2"><label class="f">Calorías (kcal)<input type="number" data-t="kcal" value="${T.kcal}"></label><label class="f">Proteína (g)<input type="number" data-t="p" value="${T.p}"></label>
    <label class="f">Hidratos (g)<input type="number" data-t="c" value="${T.c}"></label><label class="f">Grasas (g)<input type="number" data-t="f" value="${T.f}"></label></div>
    <div class="mut" id="tChk">${tCheck()}</div>
  </div>
  <div class="card"><h2>Ejercicios guardados</h2>
    <div class="list">${S.exercises.map((n, i) => `<div class="it"><span class="grow">${esc(n)}</span><button class="sm dan" data-a="delExName" data-i="${i}">✕</button></div>`).join("")}</div>
    <div class="row" style="margin-top:8px"><input id="newEx" class="grow" placeholder="Nuevo ejercicio"><button data-a="addExName">Añadir</button></div>
  </div>
  <div class="card"><h2>Copia de seguridad</h2>
    <p class="mut">Los datos se guardan solo en este navegador. Exporta una copia de vez en cuando.</p>
    <div class="row"><button data-a="export">Exportar</button><label class="btn">Importar<input type="file" accept="application/json" id="imp" hidden></label><button class="dan" data-a="wipe">Borrar todo</button></div>
  </div>`;
}
function tCheck() { const T = S.targets, k = T.p * 4 + T.c * 4 + T.f * 9; return `Los macros suman ${Math.round(k)} kcal (4 kcal/g proteína e hidratos, 9 kcal/g grasa)${Math.abs(k - T.kcal) > 50 ? ` · difieren ${Math.round(k - T.kcal)} kcal del objetivo` : ""}.`; }

/* ---------- eventos ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b || b.tagName === "SELECT") return;
  const a = b.dataset.a, A = S.active, i = +b.dataset.i;
  switch (a) {
    case "newS": newSession(); break;
    case "repeat": newSession(S.sessions.filter(s => s.name === b.dataset.n).sort((x, y) => y.date.localeCompare(x.date))[0]); break;
    case "editS": { const s = S.sessions.find(x => x.id === b.dataset.id); S.active = JSON.parse(JSON.stringify(s)); S.active.startedAt = null; S.active.isNew = false; save(); render(); scrollTo(0, 0); break; }
    case "addEx": {
      const n = $("#exName").value.trim(); if (!n) return;
      const known = S.exercises.find(x => x.toLowerCase() === n.toLowerCase()), name = known || n;
      if (!known) S.exercises.push(n);
      const last = lastSetsFor(name, A.id);
      A.ex.push({ name, sets: last ? last.sets.map(x => ({ kg: x.kg, reps: x.reps })) : [{ kg: "", reps: "" }] });
      save(); render(); break;
    }
    case "delEx": if (confirm(`¿Quitar ${A.ex[i].name}?`)) { A.ex.splice(i, 1); save(); render(); } break;
    case "mvEx": { const j = i + +b.dataset.d; [A.ex[i], A.ex[j]] = [A.ex[j], A.ex[i]]; save(); render(); break; }
    case "addSet": { const s = A.ex[i].sets, l = s[s.length - 1]; s.push(l ? { kg: l.kg, reps: l.reps } : { kg: "", reps: "" }); save(); render(); break; }
    case "delSet": A.ex[i].sets.splice(+b.dataset.j, 1); save(); render(); break;
    case "finish": {
      A.ex.forEach(x => x.sets = x.sets.filter(s => num(s.reps) > 0)); A.ex = A.ex.filter(x => x.sets.length);
      if (!A.ex.length) return toast("Añade al menos una serie con repeticiones");
      if (A.startedAt) A.dur = Math.max(1, Math.round((Date.now() - A.startedAt) / 60000));
      A.ex.forEach(x => x.sets.forEach(s => { s.kg = num(s.kg); s.reps = num(s.reps); }));
      const { startedAt, isNew, ...s } = A;
      const k = S.sessions.findIndex(x => x.id === s.id); if (k >= 0) S.sessions[k] = s; else S.sessions.push(s);
      S.active = null; save(); render(); toast("Entreno guardado"); break;
    }
    case "cancelS": if (!A.isNew || !A.ex.length || confirm("¿Descartar este entreno?")) { S.active = null; save(); render(); } break;
    case "delS": if (confirm("¿Borrar este entreno?")) { S.sessions = S.sessions.filter(x => x.id !== A.id); S.active = null; save(); render(); } break;
    case "dayPrev": day = addDays(day, -1); render(); break;
    case "dayNext": day = addDays(day, 1); render(); break;
    case "addFood": foodDialog(b.dataset.m); break;
    case "delFood": S.log[day].splice(i, 1); if (!S.log[day].length) delete S.log[day]; save(); render(); break;
    case "copyDay": { const p = dayLog(addDays(day, -1)); if (!p.length) return toast("El día anterior está vacío"); S.log[day] = p.map(x => ({ ...x })); save(); render(); toast(`${p.length} alimentos copiados`); break; }
    case "addW": { const kg = num($("#wKg").value), d = $("#wD").value || today(); if (kg <= 0) return toast("Indica el peso"); S.weights = S.weights.filter(w => w.d !== d); S.weights.push({ d, kg }); save(); render(); toast("Peso guardado"); break; }
    case "delW": S.weights = S.weights.filter(w => w.d !== b.dataset.d); save(); render(); break;
    case "addExName": { const n = $("#newEx").value.trim(); if (n && !S.exercises.some(x => x.toLowerCase() === n.toLowerCase())) { S.exercises.push(n); save(); render(); } break; }
    case "delExName": S.exercises.splice(i, 1); save(); render(); break;
    case "export": {
      const { active, ...data } = S;
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }));
      const l = document.createElement("a"); l.href = url; l.download = `entrenos-macros-${today()}.json`; l.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); break;
    }
    case "wipe": if (confirm("¿Borrar todos los datos? No se puede deshacer.") && confirm("Confirma otra vez: se borrará todo.")) { localStorage.removeItem(KEY); S = load(); render(); } break;
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.f && S.active) { S.active[t.dataset.f] = t.dataset.f === "dur" ? num(t.value) : t.value; save(); }
  if (t.dataset.set && S.active) { const [i, j, k] = t.dataset.set.split("."); S.active.ex[i].sets[j][k] = t.value; save(); }
  if (t.dataset.t) { S.targets[t.dataset.t] = num(t.value); save(); $("#tChk").textContent = tCheck(); header(); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.a === "progEx") { progEx = t.value; render(); }
  if (t.id === "imp" && t.files[0]) {
    t.files[0].text().then(txt => {
      try { const d = JSON.parse(txt); if (!Array.isArray(d.sessions) || typeof d.log !== "object") throw 0; if (!confirm("Se sustituirán los datos actuales. ¿Continuar?")) return; localStorage.setItem(KEY, JSON.stringify(d)); S = load(); render(); toast("Datos importados"); }
      catch (err) { toast("Archivo no válido"); }
    });
  }
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "exName") { e.preventDefault(); document.querySelector('[data-a="addEx"]').click(); } });
window.addEventListener("hashchange", route);
route();
if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});
