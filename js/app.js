/* Núcleo: navegación, registro de tiempo, vista Hoy, Progreso, Recursos, Método y Ajustes. */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CATS = { vocab: "Vocabulario", input: "Escuchar y leer", gram: "Gramática", speak: "Hablar" };
  const ROUTES = ["hoy", "repaso", "gramatica", "lectura", "hablar", "vocabulario", "progreso", "recursos", "metodo", "ajustes"];
  const NAV = [["hoy", "Hoy"], ["repaso", "Repaso"], ["gramatica", "Gramática"], ["lectura", "Escuchar y leer"], ["hablar", "Hablar"], ["vocabulario", "Vocabulario"], ["progreso", "Progreso"], ["recursos", "Recursos"], ["metodo", "Método"], ["ajustes", "Ajustes"]];

  const App = {
    views: {}, $, $$, esc, CATS, cleanup: null, sub: {},
    current: "hoy",
    go(name) { if (location.hash !== "#" + name) location.hash = name; else render(); },
    toast, modal, activity, addMinutes, dayLog, fmtMin, fmtDate, timer: null, cleanupFns: []
  };
  window.App = App;

  /* ---------- Utilidades de interfaz ---------- */
  let toastT = null;
  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2600);
  }

  function modal(html, mount) {
    const m = document.createElement("div");
    m.className = "modal"; m.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(m);
    const close = () => { m.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = e => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    m.addEventListener("click", e => { if (e.target === m) close(); });
    if (mount) mount(m.firstElementChild, close);
    const f = m.querySelector("button, input, select, textarea"); if (f) f.focus();
    return close;
  }

  function fmtMin(m) {
    m = Math.round(m || 0);
    if (m < 60) return m + " min";
    const h = Math.floor(m / 60), r = m % 60;
    return h + " h" + (r ? " " + r + " min" : "");
  }
  const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function fmtDate(d) { d = d || new Date(); return DIAS[d.getDay()] + ", " + d.getDate() + " de " + MESES[d.getMonth()]; }

  /* ---------- Registro de tiempo ---------- */
  function dayLog(date) {
    const s = Store.state; date = date || Deck.today();
    if (!s.log[date]) s.log[date] = { vocab: 0, input: 0, gram: 0, speak: 0, rev: 0, new: 0, ok: 0, tot: 0 };
    return s.log[date];
  }
  const lastAct = {};
  /* Suma el tiempo activo entre interacciones (máx. 2,5 min por pausa). */
  function activity(cat) {
    const now = Date.now();
    if (lastAct[cat] && now - lastAct[cat] < 150000) {
      dayLog()[cat] += (now - lastAct[cat]) / 60000;
      Store.touch("meta");
    }
    lastAct[cat] = now;
  }
  function addMinutes(cat, min) {
    if (!(min > 0)) return;
    dayLog()[cat] += min; Store.touch("meta");
  }

  /* Temporizador para escuchar/leer fuera de la app o clases */
  const TKEY = "deutsch-taeglich.timer";
  function loadTimer() { try { App.timer = JSON.parse(localStorage.getItem(TKEY) || "null"); } catch (e) { App.timer = null; } }
  App.startTimer = function (cat, label) {
    App.timer = { cat, label, start: Date.now() };
    try { localStorage.setItem(TKEY, JSON.stringify(App.timer)); } catch (e) { }
    paintTimer(); toast("Temporizador en marcha: " + label);
  };
  App.stopTimer = function (save) {
    if (!App.timer) return 0;
    const min = Math.min(180, (Date.now() - App.timer.start) / 60000);
    if (save !== false) addMinutes(App.timer.cat, min);
    App.timer = null;
    try { localStorage.removeItem(TKEY); } catch (e) { }
    paintTimer(); return min;
  };
  function paintTimer() {
    const el = $("#timerPill");
    if (!el) return;
    if (!App.timer) { el.hidden = true; return; }
    const m = Math.floor((Date.now() - App.timer.start) / 60000), s = Math.floor((Date.now() - App.timer.start) / 1000) % 60;
    el.hidden = false; el.textContent = "Temporizador " + m + ":" + String(s).padStart(2, "0") + " · " + (CATS[App.timer.cat] || "");
  }
  setInterval(paintTimer, 1000);

  /* ---------- Racha ---------- */
  function dayMinutes(l) { return l ? (l.vocab + l.input + l.gram + l.speak) : 0; }
  function streak() {
    const s = Store.state; let n = 0;
    const d = new Date();
    const key = x => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
    if (dayMinutes(s.log[key(d)]) < 10) d.setDate(d.getDate() - 1);
    while (dayMinutes(s.log[key(d)]) >= 10) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  App.streak = streak; App.dayMinutes = dayMinutes;

  /* ---------- Shell ---------- */
  function shell() {
    document.body.innerHTML = `
<header class="top">
  <div class="top-in">
    <a class="brand" href="#hoy"><b>DE</b> Deutsch täglich</a>
    <div class="top-status">
      <button class="pill timer-pill" id="timerPill" hidden></button>
      <span class="pill hide-s" id="streakPill" title="Días seguidos con al menos 10 minutos"></span>
      <span class="pill hide-s" id="syncPill"></span>
    </div>
  </div>
  <nav class="tabs" aria-label="Secciones">${NAV.map(([k, t]) => `<a href="#${k}" data-r="${k}">${t}</a>`).join("")}</nav>
</header>
<main id="main" tabindex="-1"></main>`;
    $("#timerPill").addEventListener("click", () => {
      if (!App.timer) return;
      modal(`<h2>Parar temporizador</h2><p>${esc(App.timer.label)}</p><p class="muted">Se registrarán ${Math.round((Date.now() - App.timer.start) / 60000)} min en «${CATS[App.timer.cat]}».</p>
      <div class="row"><button class="primary" id="tSave">Guardar y parar</button><button id="tDrop">Descartar</button></div>`, (box, close) => {
        $("#tSave", box).onclick = () => { const m = App.stopTimer(true); toast("Registrados " + Math.round(m) + " min"); close(); render(); };
        $("#tDrop", box).onclick = () => { App.stopTimer(false); close(); render(); };
      });
    });
  }

  function paintStatus() {
    const sp = $("#streakPill"); if (sp) { const n = streak(); sp.textContent = "Racha " + n + (n === 1 ? " día" : " días"); }
    const sy = $("#syncPill"); if (sy) {
      const st = Store.syncStatus;
      sy.textContent = Store.cloud ? (st === "error" ? "Sin sincronizar" : st === "syncing" ? "Guardando…" : "Guardado en tu cuenta") : "Guardado en este navegador";
      sy.title = Store.cloud ? "Tu progreso se guarda en tu cuenta de Claude y aparece en cualquier dispositivo." : "Tu progreso se guarda en este navegador. Exporta una copia desde Ajustes.";
    }
  }

  function route() {
    const h = (location.hash || "").replace("#", "");
    return ROUTES.includes(h) ? h : "hoy";
  }

  function render() {
    const r = route();
    if (App.cleanup) { try { App.cleanup(); } catch (e) { } App.cleanup = null; }
    Speech.stop();
    App.current = r;
    $$("nav.tabs a").forEach(a => a.setAttribute("aria-current", a.dataset.r === r ? "page" : "false"));
    const cur = $(`nav.tabs a[data-r="${r}"]`); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest", inline: "nearest" });
    const main = $("#main");
    const v = App.views[r];
    main.innerHTML = "";
    try { v ? v(main) : (main.innerHTML = "<p>Vista no encontrada.</p>"); }
    catch (e) { main.innerHTML = `<div class="empty"><h2>Algo ha fallado</h2><p>${esc(e && e.message)}</p></div>`; console.error(e); }
    paintStatus();
  }
  App.render = render;

  /* ---------- Vista: Hoy ---------- */
  const INPUT_PICKS = {
    A1: [["Nicos Weg A1 (DW): un episodio con subtítulos en alemán", "https://learngerman.dw.com/"], ["Lectura graduada de la app (A1) con audio", "#lectura"], ["Deutsch im Blick: un vídeo del capítulo actual", "https://coerll.utexas.edu/dib/"]],
    A2: [["Nicos Weg A2 (DW): un episodio", "https://learngerman.dw.com/"], ["Slow German: un episodio", "https://slowgerman.com/"], ["nachrichtenleicht: dos noticias", "https://www.nachrichtenleicht.de/"], ["Lectura graduada de la app (A2) con audio", "#lectura"]],
    B1: [["Easy German (YouTube): un vídeo con subtítulos en alemán", "https://www.youtube.com/@EasyGerman"], ["Nicos Weg B1 (DW): un episodio", "https://learngerman.dw.com/"], ["logo! (ZDF): las noticias del día", "https://www.zdf.de/kinder/logo"], ["Lectura graduada de la app (B1) con audio", "#lectura"]]
  };

  App.views.hoy = function (main) {
    const s = Store.state, g = s.settings.goal, L = dayLog();
    const cv = Deck.counts("vocab"), cg = Deck.counts("gram");
    const total = g.vocab + g.input + g.gram + g.speak;
    const done = dayMinutes(L);
    const nextLesson = Deck.grammar.find(l => !s.gram[l.id]);
    const picks = INPUT_PICKS[s.settings.level] || INPUT_PICKS.A1;
    const pick = picks[(new Date().getDate()) % picks.length];
    const secPerCard = (() => { let m = 0, n = 0; for (const k in s.log) { m += s.log[k].vocab; n += s.log[k].rev; } return n > 30 ? (m * 60 / n) : 10; })();
    const estVocab = Math.max(1, Math.round((cv.learning + cv.review) * secPerCard / 60 + cv.fresh * 2 * secPerCard / 60 + cv.fresh * 0.4));
    const pct = k => Math.min(100, L[k] / Math.max(1, total) * 100);
    const blk = (k) => L[k] >= g[k];
    const ev = window.DATA_EVIDENCE || [];
    const tip = ev[new Date().getDate() % ev.length];

    main.innerHTML = `
<div class="view-head"><div><h1>Hoy</h1><p>${esc(fmtDate())} · nivel ${esc(s.settings.level)}</p></div><button class="small" id="voiceTest" style="margin-left:auto">Probar el audio</button></div>
<div class="soft" id="diagBox" hidden style="margin-bottom:18px;border:1.5px solid var(--line)"></div>
${Speech.audioBroken ? `<div class="soft" style="border:1.5px solid var(--warn);margin-bottom:18px"><b class="warn">El audio no funciona en este dispositivo.</b> Prueba en Ajustes a cambiar la voz (Claude / Navegador). En el móvil, sube el volumen y desactiva el modo silencio. Si sigue sin sonar, abre la app en Chrome en el ordenador.</div>` : ""}
<div class="today">
  <section>
    <div class="row" style="justify-content:space-between"><b>${fmtMin(done)} de ${fmtMin(total)}</b><span class="muted">${done >= total ? "Objetivo cumplido" : "Quedan " + fmtMin(total - done)}</span></div>
    <div class="daybar" aria-label="Progreso del día">${Object.keys(CATS).map(k => `<span class="c-${k}" style="width:${pct(k)}%"></span>`).join("")}</div>
    <ol class="blocks">
      <li class="block">
        <div class="min">${g.vocab}<small>min</small></div>
        <div><h3><span class="dot c-vocab"></span>Vocabulario con repetición espaciada ${cv.total === 0 && L.rev > 0 ? '<span class="done-mark">Hecho</span>' : ""}</h3>
          <div>${cv.review + cv.learning} repasos · ${cv.fresh} palabras nuevas <span class="muted">· estimación ${estVocab} min</span></div>
          ${Deck.blocked() ? `<div class="warn" style="font-size:15px;margin-top:4px">Tienes más de ${Deck.backlogLimit()} repasos acumulados: hoy no hay palabras nuevas hasta ponerte al día. Así no se dispara la carga.</div>` : ""}
          <div class="acts"><button class="primary" data-go="repaso" ${cv.total ? "" : "disabled"}>${cv.total ? "Empezar repaso" : "Nada pendiente"}</button>${cv.total === 0 ? '<button data-more>Aprender 5 palabras más</button>' : ""}</div>
          <p class="why">Recuperar la palabra de memoria, justo antes de olvidarla, es lo que más fija (Karpicke y Roediger, 2008; Cepeda et al., 2006).</p>
        </div>
      </li>
      <li class="block">
        <div class="min">${g.input}<small>min</small></div>
        <div><h3><span class="dot c-input"></span>Escuchar y leer ${blk("input") ? '<span class="done-mark">Hecho</span>' : ""}</h3>
          <div>Hoy: ${pick[1].startsWith("#") ? `<a href="${pick[1]}">${esc(pick[0])}</a>` : `<a href="${pick[1]}" target="_blank" rel="noopener">${esc(pick[0])}</a>`}</div>
          <div class="muted">Llevas ${fmtMin(L.input)} hoy.</div>
          <div class="acts"><button class="primary" data-timer="input">${App.timer && App.timer.cat === "input" ? "Temporizador en marcha" : "Iniciar temporizador"}</button><button data-go="lectura">Lecturas con audio</button><button data-dict>Dictado</button><button data-add="input">+ Añadir minutos</button></div>
          <p class="why">Material que entiendas casi entero: hace falta conocer en torno al 98 % de las palabras (Hu y Nation, 2000).</p>
        </div>
      </li>
      <li class="block">
        <div class="min">${g.gram}<small>min</small></div>
        <div><h3><span class="dot c-gram"></span>Gramática ${blk("gram") ? '<span class="done-mark">Hecho</span>' : ""}</h3>
          <div>${cg.learning + cg.review ? (cg.learning + cg.review) + " ejercicios para repasar · " : ""}${nextLesson ? "Siguiente: " + esc(nextLesson.title) + ` <span class="tag lv">${nextLesson.level}</span>` : "Todas las lecciones completadas"}</div>
          <div class="acts">${cg.learning + cg.review ? '<button class="primary" data-go="repaso" data-filter="gram">Repasar ejercicios</button>' : ""}${nextLesson ? `<button ${cg.learning + cg.review ? "" : 'class="primary"'} data-lesson="${nextLesson.id}">Abrir lección</button>` : ""}</div>
          <p class="why">Explicación breve y práctica produciendo frases: la instrucción explícita supera a la implícita (Norris y Ortega, 2000).</p>
        </div>
      </li>
      <li class="block">
        <div class="min">${g.speak}<small>min</small></div>
        <div><h3><span class="dot c-speak"></span>Hablar con corrección ${blk("speak") ? '<span class="done-mark">Hecho</span>' : ""}</h3>
          <div>${Speech.hasAI ? "Conversa con el tutor por escrito o con dictado: te corrige cada frase." : "Practica la sombra con audio o registra tu clase con un profesor."}</div>
          <div class="acts"><button class="primary" data-go="hablar">${Speech.hasAI ? "Hablar con el tutor" : "Practicar"}</button><button data-pron>Pronunciación</button><button data-add="speak">+ Registrar clase</button></div>
          <p class="why">La corrección de errores mejora la precisión de forma duradera (Li, 2010; Lyster y Saito, 2010).</p>
        </div>
      </li>
    </ol>
  </section>
  <aside class="grid3" style="grid-template-columns:1fr">
    <div class="card">
      <div class="grid2" style="grid-template-columns:1fr 1fr;gap:18px">
        <div class="stat"><b>${streak()}</b><span>días de racha</span></div>
        <div class="stat"><b>${learnedWords()}</b><span>palabras aprendidas</span></div>
        <div class="stat"><b>${fmtHours()}</b><span>horas en total</span></div>
        <div class="stat"><b>${Object.keys(s.gram).length}/${Deck.grammar.length}</b><span>lecciones</span></div>
      </div>
      <p style="margin:14px 0 0"><a href="#progreso">Ver progreso completo</a></p>
    </div>
    ${tip ? `<div class="soft"><b>Dato del día</b><p style="margin:6px 0">${esc(tip.claim)}</p><small class="muted">${esc(tip.ref.split(".")[0])}.</small></div>` : ""}
    <div class="soft"><b>Cómo usar el plan</b><p style="margin:6px 0">Haz los cuatro bloques cada día, en este orden. Si solo tienes 15 minutos, haz el repaso: es lo que más se pierde si lo saltas.</p><a href="#metodo">Por qué este método</a></div>
  </aside>
</div>`;

    $("#voiceTest").onclick = () => {
      App.toast("Probando el audio…");
      const box = $("#diagBox"); box.hidden = false; box.innerHTML = "<b>Probando el audio…</b>";
      const paint = ok => {
        box.innerHTML = `<b>${ok === true ? "La app dice que el audio ha sonado. Si no lo has oído, sube el volumen y quita el modo silencio." : ok === false ? "El audio ha fallado." : "La prueba sigue sin terminar tras 25 s."}</b>
          ${ok === true && /iPhone|iPad/.test(navigator.userAgent) ? '<p style="margin:6px 0 0">En iPhone, el <b>modo silencio</b> (campana tachada arriba, interruptor o botón de acción del lateral) apaga el sonido de las webs aunque el volumen esté al máximo. Desactívalo y vuelve a probar.</p>' : ""}
          <p class="muted" style="font-size:13px;margin:6px 0 0">Haz una captura de este recuadro y envíamela.</p>
          <pre style="white-space:pre-wrap;font-size:12px;margin:6px 0 0">${esc(Speech.env.concat(["—"], Speech.diag).join("\n"))}</pre>`;
      };
      let settled = false;
      setTimeout(() => { if (!settled) paint(null); }, 25000);
      Speech.speak("Hallo! Ich lerne Deutsch.").then(ok => { settled = true; App.toast(ok ? "Audio correcto (" + Speech.voiceName + ")" : "El audio ha fallado: mira el recuadro"); paint(ok); });
    };
    $$("[data-go]", main).forEach(b => b.onclick = () => { App.sub.reviewFilter = b.dataset.filter || "vocab"; App.go(b.dataset.go); });
    $$("[data-lesson]", main).forEach(b => b.onclick = () => { App.sub.lesson = b.dataset.lesson; App.go("gramatica"); });
    $$("[data-timer]", main).forEach(b => b.onclick = () => {
      if (App.timer) { $("#timerPill").click(); return; }
      App.startTimer(b.dataset.timer, pick[0]); render();
    });
    $$("[data-add]", main).forEach(b => b.onclick = () => askMinutes(b.dataset.add));
    const dB = $("[data-dict]", main); if (dB) dB.onclick = () => { App.sub.text = "__dictado"; App.go("lectura"); };
    const pB = $("[data-pron]", main); if (pB) pB.onclick = () => { App.sub.speakTab = "pron"; App.go("hablar"); };
    const more = $("[data-more]", main);
    if (more) more.onclick = () => {
      Deck.moreNew(5); App.sub.reviewFilter = "vocab"; App.go("repaso");
    };
  };

  function askMinutes(cat) {
    modal(`<h2>Añadir minutos · ${esc(CATS[cat])}</h2><p class="muted">${cat === "speak" ? "Clase con profesor, intercambio o conversación real." : "Pódcast, serie, vídeo o lectura fuera de la app."}</p>
      <div class="chips" style="margin:10px 0 16px">${[10, 15, 20, 30, 45, 60].map(m => `<button class="chip" data-m="${m}">${m} min</button>`).join("")}</div>
      <label for="mOther">Otro</label><div class="row"><input id="mOther" type="number" min="1" max="300" inputmode="numeric" style="max-width:140px"><button class="primary" id="mOk">Añadir</button><button id="mX">Cancelar</button></div>`, (box, close) => {
      const add = m => { addMinutes(cat, m); toast("Añadidos " + m + " min"); close(); render(); };
      $$("[data-m]", box).forEach(b => b.onclick = () => add(+b.dataset.m));
      $("#mOk", box).onclick = () => { const v = +$("#mOther", box).value; if (v > 0 && v <= 300) add(v); };
      $("#mX", box).onclick = close;
    });
  }
  App.askMinutes = askMinutes;

  function learnedWords() {
    let n = 0; const c = Store.state.cards;
    for (const id in c) if (id.endsWith(":r") && c[id][6] === 2) n++;
    return n;
  }
  function totalMinutes() { let m = 0; const l = Store.state.log; for (const k in l) m += dayMinutes(l[k]); return m; }
  function fmtHours() { const h = totalMinutes() / 60; return h < 10 ? (Math.round(h * 10) / 10).toString().replace(".", ",") : Math.round(h).toString(); }
  App.learnedWords = learnedWords; App.totalMinutes = totalMinutes;

  /* ---------- Vista: Progreso ---------- */
  App.views.progreso = function (main) {
    const s = Store.state;
    const days = []; const d = new Date(); d.setDate(d.getDate() - 13);
    for (let i = 0; i < 14; i++) { const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); days.push([k, new Date(d)]); d.setDate(d.getDate() + 1); }
    const maxM = Math.max(30, ...days.map(([k]) => dayMinutes(s.log[k])));
    let ok = 0, tot = 0; const cut = new Date(); cut.setDate(cut.getDate() - 30);
    for (const k in s.log) if (new Date(k) >= cut) { ok += s.log[k].ok; tot += s.log[k].tot; }
    const ret = tot ? Math.round(ok / tot * 100) : null;
    let mature = 0, young = 0, learning = 0;
    for (const id in s.cards) { const c = s.cards[id]; if (c[7]) continue; if (c[6] === 2) { c[1] >= 21 ? mature++ : young++; } else if (c[6] === 1 || c[6] === 3) learning++; }
    const fc = Deck.forecast(7); const fmax = Math.max(1, ...fc);
    const lv = Deck.LEVELS.map(L => {
      const items = Deck.vocab.filter(v => v.level === L);
      let seen = 0, mat = 0;
      for (const it of items) { const c = s.cards["v:" + it.key + ":r"]; if (c) { seen++; if (c[6] === 2 && c[1] >= 21) mat++; } }
      return { L, n: items.length, seen, mat };
    });
    const hours = totalMinutes() / 60;
    const hard = Object.keys(s.cards).filter(id => !id.startsWith("g:") && s.cards[id][4] > 0).sort((a, b) => s.cards[b][4] - s.cards[a][4] || s.cards[a][1] - s.cards[b][1]).slice(0, 12).map(id => {
      const it = Deck.item(Deck.keyFromId(id)); return it ? { de: App.deHtml(it.de) + (id.endsWith(":p") ? ' <span class="tag">escribir</span>' : ""), es: it.es, l: s.cards[id][4] } : null;
    }).filter(Boolean);
    main.innerHTML = `
<div class="view-head"><div><h1>Progreso</h1><p>Datos de tu propio uso. La retención real es el porcentaje de repasos que recordaste (objetivo: ${Math.round(s.settings.retention * 100)} %).</p></div></div>
<div class="grid3">
  <div class="card stat"><b>${learnedWords()}</b><span>palabras en repaso</span></div>
  <div class="card stat"><b>${mature}</b><span>tarjetas maduras (≥ 21 días)</span></div>
  <div class="card stat"><b>${ret == null ? "—" : ret + " %"}</b><span>retención real (30 días, ${tot} repasos)</span></div>
  <div class="card stat"><b>${fmtHours()} h</b><span>tiempo total registrado</span></div>
  <div class="card stat"><b>${streak()}</b><span>días de racha</span></div>
  <div class="card stat"><b>${Object.keys(s.gram).length}/${Deck.grammar.length}</b><span>lecciones de gramática</span></div>
</div>
<hr>
<h2>Minutos por día</h2>
<div class="row" style="gap:16px;margin-top:8px">${Object.keys(CATS).map(k => `<span><span class="dot c-${k}"></span> ${CATS[k]}</span>`).join("")}</div>
<div class="bars" role="img" aria-label="Minutos de estudio de los últimos 14 días">${days.map(([k]) => { const l = s.log[k]; return `<div class="bar" title="${k}: ${fmtMin(dayMinutes(l))}">${l ? Object.keys(CATS).map(c => `<span class="c-${c}" style="height:${l[c] / maxM * 100}%"></span>`).join("") : ""}</div>`; }).join("")}</div>
<div class="bar-labels">${days.map(([, dt]) => `<span>${dt.getDate()}</span>`).join("")}</div>
<hr>
<div class="grid2">
  <div><h2>Repasos previstos</h2><p class="muted">Próximos 7 días (incluye los atrasados en hoy).</p>
    ${fc.map((n, i) => `<div class="hbar"><span>${i === 0 ? "Hoy" : i === 1 ? "Mañana" : "En " + i + " días"}</span><span class="tr"><span class="c-vocab" style="width:${n / fmax * 100}%"></span></span><b>${n}</b></div>`).join("")}
  </div>
  <div><h2>Vocabulario por nivel</h2><p class="muted">Vistas / maduras sobre el total del nivel.</p>
    ${lv.map(x => `<div class="hbar"><span>${x.L} · ${x.n}</span><span class="tr"><span class="c-speak" style="width:${x.mat / x.n * 100}%"></span><span class="c-input" style="width:${(x.seen - x.mat) / x.n * 100}%;opacity:.45"></span></span><b>${x.seen}</b></div>`).join("")}
    <p class="muted" style="font-size:14px">Tarjetas: ${young} jóvenes · ${mature} maduras · ${learning} aprendiendo.</p>
  </div>
</div>
<hr>
<div class="grid2">
  <div><h2>Retención por tipo de tarjeta</h2><p class="muted">Últimos 30 días. Si una está muy por debajo del ${Math.round(s.settings.retention * 100)} %, dedica más atención a ese tipo.</p>
    ${[["R", "Reconocer (alemán → español)"], ["P", "Escribir (español → alemán)"], ["G", "Gramática"]].map(([k, t]) => { let o = 0, n = 0; for (const d in s.log) if (new Date(d) >= cut) { o += s.log[d]["ok" + k] || 0; n += s.log[d]["tot" + k] || 0; } const pc = n ? Math.round(o / n * 100) : null; return `<div class="hbar" style="grid-template-columns:200px minmax(0,1fr) 64px"><span>${t}</span><span class="tr"><span class="c-speak" style="width:${pc || 0}%"></span></span><b>${pc == null ? "—" : pc + " %"}</b></div>`; }).join("")}
    <h2 style="margin-top:22px">Otras prácticas</h2>
    <p>Dictados: <b>${(s.dict && s.dict.done) || 0}</b> frases (${(s.dict && s.dict.ok) || 0} perfectas) · Sombra: <b>${(s.shadow && s.shadow.done) || 0}</b> frases · Lecturas: <b>${Object.keys(s.texts).length}/${(window.DATA_TEXTS || []).length}</b></p>
    <p>${Object.keys(App.DRILLS || {}).map(k => { const r = (s.drills || {})[k]; return `${App.DRILLS[k].title}: <b>${r ? r.best + " %" : "—"}</b>`; }).join(" · ")}</p>
    <p>Pronunciación: <b>${Object.keys(s.pron || {}).length}/${(window.DATA_PRON || []).length}</b> contrastes practicados${Object.keys(s.pron || {}).length ? " · " + (window.DATA_PRON || []).filter(c => s.pron[c.id] != null).map(c => `${esc(c.title)} <b>${s.pron[c.id]} %</b>`).join(" · ") : ""}</p>
  </div>
  <div><h2>Lo que más te cuesta</h2><p class="muted">Tarjetas que más has olvidado. Fíjate en el ejemplo y crea una frase propia con ellas.</p>
    ${hard.length ? `<ul class="list">${hard.map(h => `<li style="padding:9px 0;display:flex;gap:10px;justify-content:space-between"><span><b>${h.de}</b> <span class="muted">— ${esc(h.es)}</span></span><span class="tag">${h.l} ${h.l === 1 ? "fallo" : "fallos"}</span></li>`).join("")}</ul>` : '<p class="muted">Aún no hay datos suficientes.</p>'}
  </div>
</div>
<hr>
<h2>Horas acumuladas</h2>
<p class="muted">Referencia: el FSI estima unas 750 horas de clase para que un angloparlante alcance nivel profesional en alemán. Es una referencia orientativa, no una medida para hispanohablantes.</p>
<div class="hbar" style="grid-template-columns:90px minmax(0,1fr) 90px"><span>Tú</span><span class="tr"><span class="c-vocab" style="width:${Math.min(100, hours / 750 * 100)}%"></span></span><b>${fmtHours()} / 750</b></div>`;
  };

  /* ---------- Vista: Recursos ---------- */
  App.views.recursos = function (main) {
    const R = window.DATA_RESOURCES || [];
    const lv = Store.state.settings.level;
    main.innerHTML = `
<div class="view-head"><div><h1>Recursos</h1><p>Material externo seleccionado para el bloque de escuchar y leer y para hablar con personas. Los marcados como gratuitos no requieren pago.</p></div></div>
<div class="soft" style="margin-bottom:22px"><b>Para tu nivel (${esc(lv)}):</b> ${lv === "A1" ? "Nicos Weg A1 como columna vertebral + las lecturas de la app. Subtítulos en alemán, nunca en español." : lv === "A2" ? "Nicos Weg A2, Slow German y nachrichtenleicht. Empieza a quitar subtítulos en vídeos que ya hayas visto." : "Easy German, Nicos Weg B1, logo! y tagesschau in 100 Sekunden. Añade una serie alemana con subtítulos en alemán."}</div>
<div class="grid2">${R.map(cat => `<section class="card"><h2>${esc(cat.cat)}</h2>${cat.items.map(it => `
  <div class="res-item"><a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.name)}</a>
  <div class="row" style="gap:6px"><span class="tag lv">${esc(it.level)}</span><span class="tag">${it.free ? "Gratis" : "De pago"}</span></div>
  <span class="muted">${esc(it.why)}</span></div>`).join("")}</section>`).join("")}</div>`;
  };

  /* ---------- Vista: Método ---------- */
  App.views.metodo = function (main) {
    const E = window.DATA_EVIDENCE || [];
    const group = b => E.filter(e => e.block === b).map(e => `<div class="ev"><p>${esc(e.claim)}</p><small class="muted">${esc(e.ref)} ${e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.url.replace("https://", ""))}</a>` : ""}</small></div>`).join("");
    main.innerHTML = `
<div class="view-head"><div><h1>Por qué este método</h1><p>Ningún estudio ha probado que un único método comercial sea «el mejor». Lo que sí está demostrado son estos principios. La app los combina en un plan diario.</p></div></div>
<div class="grid2">
  <section class="card"><h2><span class="dot c-vocab"></span> 1. Vocabulario: repetición espaciada y recuperación activa</h2>
    <p>Cada palabra se repasa justo antes de que la olvides. El algoritmo FSRS calcula ese momento para cada tarjeta. Primero reconoces la palabra (alemán → español); al día siguiente tienes que producirla escribiéndola, con su artículo.</p>${group("Vocabulario")}</section>
  <section class="card"><h2><span class="dot c-input"></span> 2. Escuchar y leer mucho, a tu nivel</h2>
    <p>Material que entiendas casi entero. Por eso las lecturas son graduadas y los recursos se recomiendan por nivel.</p>${group("Input")}</section>
  <section class="card"><h2><span class="dot c-gram"></span> 3. Gramática explícita y producción</h2>
    <p>Explicaciones cortas y ejercicios en los que escribes tú la forma correcta. Al terminar cada lección, sus ejercicios entran en el repaso espaciado.</p>${group("Gramática")}</section>
  <section class="card"><h2><span class="dot c-speak"></span> 4. Hablar y recibir corrección</h2>
    <p>Conversación con un tutor (IA o persona) que corrige cada frase. La práctica de sombra entrena la pronunciación.</p>${group("Hablar")}</section>
</div>
<hr>
<h2>Lo que no funciona</h2>
<div class="grid2" style="margin-top:12px">${group("Método")}</div>
<hr>
<h2>Reglas del plan</h2>
<ol class="prose" style="padding-left:20px">
  <li>Haz el repaso todos los días. Saltarlo acumula tarjetas y baja la retención.</li>
  <li>No subas las palabras nuevas por encima de lo que puedas repasar: cada palabra nueva genera varios repasos en las semanas siguientes.</li>
  <li>Al repasar, di la respuesta antes de mirarla. Califica con honestidad: «Otra vez» si no la sabías.</li>
  <li>Escucha con subtítulos en alemán, no en español.</li>
  <li>Habla desde la primera semana, aunque sea poco, y pide siempre que te corrijan.</li>
</ol>`;
  };

  /* ---------- Vista: Ajustes ---------- */
  App.views.ajustes = function (main) {
    const s = Store.state, st = s.settings;
    main.innerHTML = `
<div class="view-head"><div><h1>Ajustes</h1><p>${Store.cloud ? "Tu progreso se guarda en tu cuenta y se sincroniza entre dispositivos." : "Tu progreso se guarda en este navegador. Haz una copia de vez en cuando."}</p></div></div>
<div class="grid2">
  <section class="card">
    <h2>Plan</h2>
    <label for="sLevel" style="margin-top:14px">Nivel de partida</label>
    <select id="sLevel">${["A1", "A2", "B1"].map(l => `<option ${l === st.level ? "selected" : ""}>${l}</option>`).join("")}</select>
    <p class="muted" style="font-size:14px">Define desde qué nivel salen las palabras nuevas y qué recursos se recomiendan.</p>
    <label for="sNew">Palabras nuevas al día: <b id="sNewV">${st.newPerDay}</b></label>
    <input id="sNew" type="range" min="0" max="30" step="1" value="${st.newPerDay}" style="width:100%">
    <p class="muted" style="font-size:14px">Cada palabra crea dos tarjetas (reconocer y escribir). 10 al día ≈ 3.600 al año.</p>
    <label for="sRet">Retención objetivo: <b id="sRetV">${Math.round(st.retention * 100)} %</b></label>
    <input id="sRet" type="range" min="80" max="95" step="1" value="${Math.round(st.retention * 100)}" style="width:100%">
    <p class="muted" style="font-size:14px">90 % es el valor por defecto de FSRS. Más alto = más repasos.</p>
    <h3 style="margin-top:18px">Minutos diarios por bloque</h3>
    <div class="grid2" style="grid-template-columns:1fr 1fr;gap:10px;margin-top:8px">${Object.keys(CATS).map(k => `<div><label for="g_${k}">${CATS[k]}</label><input id="g_${k}" type="number" min="0" max="240" value="${st.goal[k]}" inputmode="numeric"></div>`).join("")}</div>
  </section>
  <section class="card">
    <h2>Voz y repaso</h2>
    <label for="sEng" style="margin-top:14px">Voz alemana</label>
    <select id="sEng"><option value="auto">Automática (audio grabado primero)</option><option value="recorded">Solo audio grabado</option><option value="browser">Voz del navegador</option><option value="claude">Voz de Claude</option></select>
    <p class="muted" style="font-size:14px">En uso: ${esc(Speech.voiceName)}.</p>
    <label for="sRate">Velocidad: <b id="sRateV">${st.ttsRate}</b></label>
    <input id="sRate" type="range" min="0.7" max="1.2" step="0.05" value="${st.ttsRate}" style="width:100%">
    <div class="row" style="margin:8px 0 14px"><button class="small" id="sTest">Probar voz</button></div>
    <label class="row" style="gap:10px;font-weight:500"><input type="checkbox" id="sAuto" ${st.autoplay ? "checked" : ""} style="width:22px;height:22px"> Reproducir el audio automáticamente</label>
    <label class="row" style="gap:10px;font-weight:500"><input type="checkbox" id="sType" ${st.prodTyping ? "checked" : ""} style="width:22px;height:22px"> Escribir la respuesta en tarjetas de producción</label>
    <label class="row" style="gap:10px;font-weight:500"><input type="checkbox" id="sSlow" ${st.slowAudio ? "checked" : ""} style="width:22px;height:22px"> Reproducir siempre despacio</label>
    <label class="row" style="gap:10px;font-weight:500"><input type="checkbox" id="sEar" ${st.listenFirst ? "checked" : ""} style="width:22px;height:22px"> Modo oído: en las tarjetas de reconocimiento, primero solo audio</label>
  </section>
  <section class="card">
    <h2>Copia de seguridad</h2>
    <p>Exporta tu progreso para guardarlo o pasarlo a otro dispositivo.</p>
    <div class="row"><button id="sExp">Copiar copia de seguridad</button><button id="sImp">Importar</button></div>
    <textarea id="sBox" hidden style="margin-top:12px" aria-label="Datos exportados"></textarea>
  </section>
  <section class="card">
    <h2>Empezar de cero</h2>
    <p>Borra todo el progreso de este perfil.</p>
    <button id="sReset" style="border-color:var(--bad);color:var(--bad)">Borrar progreso</button>
  </section>
</div>`;
    $("#sEng").value = st.ttsEngine;
    const save = () => Store.touch("meta");
    $("#sLevel").onchange = e => { st.level = e.target.value; save(); toast("Nivel actualizado"); };
    $("#sNew").oninput = e => { st.newPerDay = +e.target.value; $("#sNewV").textContent = st.newPerDay; save(); };
    $("#sRet").oninput = e => { st.retention = +e.target.value / 100; $("#sRetV").textContent = e.target.value + " %"; save(); };
    Object.keys(CATS).forEach(k => $("#g_" + k).onchange = e => { st.goal[k] = Math.max(0, Math.min(240, +e.target.value || 0)); save(); });
    $("#sEng").onchange = e => { st.ttsEngine = e.target.value; save(); render(); };
    $("#sRate").oninput = e => { st.ttsRate = +e.target.value; $("#sRateV").textContent = st.ttsRate; save(); };
    $("#sTest").onclick = () => Speech.speak("Guten Tag! Ich lerne jeden Tag Deutsch.").then(ok => { if (!ok) toast("No hay voz alemana disponible en este navegador"); });
    $("#sAuto").onchange = e => { st.autoplay = e.target.checked; save(); };
    $("#sType").onchange = e => { st.prodTyping = e.target.checked; save(); };
    $("#sEar").onchange = e => { st.listenFirst = e.target.checked; save(); };
    $("#sSlow").onchange = e => { st.slowAudio = e.target.checked; save(); };
    $("#sExp").onclick = async () => {
      const data = JSON.stringify(Store.state);
      const box = $("#sBox"); box.hidden = false; box.value = data; box.select();
      try { await navigator.clipboard.writeText(data); toast("Copia guardada en el portapapeles"); } catch (e) { toast("Selecciona el texto y cópialo"); }
    };
    $("#sImp").onclick = () => modal(`<h2>Importar copia</h2><p>Pega aquí el texto de una copia de seguridad. Sustituirá el progreso actual.</p><textarea id="iBox"></textarea><div class="row" style="margin-top:12px"><button class="primary" id="iOk">Importar</button><button id="iX">Cancelar</button></div><p id="iErr" class="bad"></p>`, (box, close) => {
      $("#iX", box).onclick = close;
      $("#iOk", box).onclick = () => {
        let obj = null; try { obj = JSON.parse($("#iBox", box).value); } catch (e) { }
        if (!obj || typeof obj !== "object" || !obj.settings || !obj.cards) { $("#iErr", box).textContent = "El texto no es una copia válida."; return; }
        Store.replaceAll(obj); close(); toast("Progreso importado"); render();
      };
    });
    $("#sReset").onclick = () => modal(`<h2>¿Borrar todo?</h2><p>Se perderán tarjetas, lecciones e historial. No se puede deshacer.</p><div class="row"><button class="primary" id="rOk" style="background:var(--bad);border-color:var(--bad)">Sí, borrar</button><button id="rX">Cancelar</button></div>`, (box, close) => {
      $("#rX", box).onclick = close;
      $("#rOk", box).onclick = () => { Store.replaceAll(Store.defaults()); close(); toast("Progreso borrado"); onboarding(); render(); };
    });
  };

  /* ---------- Bienvenida ---------- */
  let obClose = null;
  function onboarding() {
    const st = Store.state.settings;
    obClose = modal(`<h2>Bienvenido a Deutsch täglich</h2>
<p>Un plan diario basado en los cuatro principios con más evidencia: <b>repetición espaciada</b>, <b>recuperación activa</b>, <b>mucho input a tu nivel</b> y <b>hablar con corrección</b>.</p>
<label style="margin-top:16px">¿Qué nivel tienes?</label>
<div class="chips" id="obL">${[["A1", "Empiezo de cero o casi"], ["A2", "Me defiendo en lo básico"], ["B1", "Mantengo conversaciones sencillas"]].map(([l, t]) => `<button class="chip" data-l="${l}" aria-pressed="${l === st.level}">${l} · ${t}</button>`).join("")}</div>
<label style="margin-top:16px">¿Cuánto tiempo al día?</label>
<div class="chips" id="obT">${[[30, "30 min"], [60, "60 min (recomendado)"], [90, "90 min"]].map(([m, t]) => `<button class="chip" data-m="${m}" aria-pressed="${m === 60}">${t}</button>`).join("")}</div>
<p class="muted" style="font-size:14px;margin-top:14px">Podrás cambiarlo en Ajustes.</p>
<div class="row" style="margin-top:16px"><button class="primary" id="obGo">Empezar</button></div>`, (box, close) => {
      let lvl = st.level, mins = 60;
      $$("#obL .chip", box).forEach(b => b.onclick = () => { lvl = b.dataset.l; $$("#obL .chip", box).forEach(x => x.setAttribute("aria-pressed", x === b)); });
      $$("#obT .chip", box).forEach(b => b.onclick = () => { mins = +b.dataset.m; $$("#obT .chip", box).forEach(x => x.setAttribute("aria-pressed", x === b)); });
      $("#obGo", box).onclick = () => {
        st.level = lvl;
        const plans = { 30: [10, 12, 5, 3, 6], 60: [15, 30, 10, 5, 10], 90: [20, 45, 15, 10, 14] };
        const p = plans[mins];
        st.goal = { vocab: p[0], input: p[1], gram: p[2], speak: p[3] }; st.newPerDay = p[4];
        st.onboarded = true; Store.touch("meta"); close(); obClose = null; render();
      };
    });
  }

  /* ---------- Arranque ---------- */
  function start() {
    Store.load(); Deck.build(); loadTimer();
    if (!Store.state.settings.audioV2) { Store.state.settings.ttsEngine = "auto"; Store.state.settings.audioV2 = true; Store.touch("meta"); }
    shell();
    window.addEventListener("hashchange", render);
    Store.on(k => { if (k === "sync") paintStatus(); });
    render();
    if (!Store.state.settings.onboarded) onboarding();
    Speech.init().then(() => { if (["hoy", "hablar", "ajustes"].includes(App.current) && !document.querySelector(".modal")) render(); });
    Speech.on(() => { });
    Store.connect().then(ok => { if (ok) { if (!Store.state.settings.audioV2) { Store.state.settings.ttsEngine = "auto"; Store.state.settings.audioV2 = true; Store.touch("meta"); } paintStatus(); if (Store.state.settings.onboarded && obClose) { obClose(); obClose = null; } if (App.current === "hoy" && !document.querySelector(".modal")) render(); if (!Store.state.settings.onboarded && !document.querySelector(".modal")) onboarding(); } });
    if ("serviceWorker" in navigator && location.protocol === "https:" && !window.claude) {
      try { navigator.serviceWorker.register("sw.js").catch(() => { }); } catch (e) { }
    }
    window.addEventListener("pagehide", () => { try { Store.flush(); } catch (e) { } });
  }
  App.start = start;
})();
