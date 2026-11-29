/* Gramática (lecciones + ejercicios) y Escuchar y leer (lecturas graduadas con audio). */
(function () {
  const { $, $$, esc } = App;

  /* ---------- Gramática ---------- */
  App.views.gramatica = function (main) {
    const st = Store.state;
    const id = App.sub.lesson; App.sub.lesson = null;
    if (id) return lesson(main, id);
    const dr = App.sub.drill; App.sub.drill = null;
    if (dr) return App.drillView(main, dr);
    const cg = Deck.counts("gram");
    main.innerHTML = `
<div class="view-head"><div><h1>Gramática</h1><p>${Deck.grammar.length} lecciones de A1 a B1. Lee la explicación (2–3 min) y haz los ejercicios escribiendo la respuesta. Al terminar, los ejercicios pasan al repaso espaciado.</p></div>
${cg.learning + cg.review ? `<button class="primary" id="rev" style="margin-left:auto">Repasar ${cg.learning + cg.review} ejercicios</button>` : ""}</div>
<h2 style="margin:6px 0 10px">Entrenadores rápidos</h2>
<div class="grid3">${Object.entries(App.DRILLS).map(([k, d]) => { const r = (st.drills || {})[k]; return `<button class="card" data-dr="${k}" style="text-align:left;flex-direction:column;align-items:flex-start;height:auto;padding:16px;white-space:normal;border-color:var(--line)"><b style="font-size:18px">${esc(d.title)}</b><span class="muted" style="font-weight:500">${esc(d.desc)}${r ? " Mejor: " + r.best + " %." : ""}</span></button>`; }).join("")}</div>
${["A1", "A2", "B1"].map(L => `<h2 style="margin:22px 0 6px">${L}</h2><ul class="list">${Deck.grammar.filter(l => l.level === L).map((l, k) => {
      const g = st.gram[l.id];
      return `<li><a class="lesson-row" href="#gramatica" data-l="${l.id}"><span class="num">${l.id.slice(1)}</span><span class="t"><b>${esc(l.title)}</b><span class="muted">${esc(l.goal)}</span></span>${g ? `<span class="tag" style="color:var(--ok)">Hecha · ${g.score}/${g.total}</span>` : '<span class="tag">Pendiente</span>'}</a></li>`;
    }).join("")}</ul>`).join("")}`;
    $$("[data-l]", main).forEach(a => a.onclick = e => { e.preventDefault(); App.sub.lesson = a.dataset.l; App.render(); window.scrollTo(0, 0); });
    const r = $("#rev"); if (r) r.onclick = () => { App.sub.reviewFilter = "gram"; App.go("repaso"); };
    $$("[data-dr]", main).forEach(b => b.onclick = () => { App.sub.drill = b.dataset.dr; App.render(); window.scrollTo(0, 0); });
  };

  function lesson(main, id) {
    const l = Deck.grammar.find(x => x.id === id);
    if (!l) return App.views.gramatica(main);
    const st = Store.state;
    const exs = l.ex.map(raw => { const [q, a, es] = raw.split("|"); return { q, answers: a.split("/"), es }; });
    main.innerHTML = `
<p><a href="#gramatica" id="back">← Todas las lecciones</a></p>
<div class="view-head"><div><span class="tag lv">${l.level}</span><h1 style="margin-top:8px">${esc(l.title)}</h1><p>${esc(l.goal)}</p></div></div>
<div class="grid2" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:start">
  <article class="prose card"><div class="tw">${l.html}</div></article>
  <section class="card ex-box" id="exb"></section>
</div>`;
    $("#back").onclick = e => { e.preventDefault(); App.render(); };
    if (window.innerWidth < 820) $(".grid2", main).style.gridTemplateColumns = "minmax(0,1fr)";
    /* Envuelve las tablas para que no ensanchen la pantalla */
    $$(".prose table", main).forEach(t => { const w = document.createElement("div"); w.className = "scroll"; t.parentNode.insertBefore(w, t); w.appendChild(t); });

    const box = $("#exb");
    let k = 0, firstTry = [], score = 0, phase = "q";
    function intro() {
      box.innerHTML = `<h2>Práctica</h2><p>${exs.length} ejercicios. Escribe solo lo que falta${l.type === "listen" ? " (escucha la palabra y escríbela)" : ""}. Lee primero la explicación.</p>
        <button class="primary" id="start">Empezar ejercicios</button>`;
      $("#start").onclick = () => { k = 0; firstTry = []; score = 0; q(); };
    }
    function q() {
      App.activity("gram");
      if (k >= exs.length) return done();
      const e = exs[k]; phase = "q";
      box.innerHTML = `<div class="row" style="justify-content:space-between"><b>Ejercicio ${k + 1} de ${exs.length}</b><span class="muted">${score} aciertos</span></div>
        <div class="progress" style="margin:10px 0"><span style="width:${k / exs.length * 100}%"></span></div>
        ${l.type === "listen" ? `<p class="ex-prompt">Escucha y escribe</p><button id="say">▶ Escuchar</button> <button id="sayS">Lento</button>${Speech.audioBroken || !Speech.hasTTS ? `<p class="warn" style="margin-top:8px">Sin audio en este dispositivo. Léela, pronúnciala en voz alta y escríbela: <b lang="de">${esc(e.q)}</b></p>` : ""}` : `<p class="ex-prompt">${esc(e.q)}</p><p class="muted">${esc(e.es)}</p>`}
        <form class="typein" id="f" autocomplete="off" style="margin-top:12px"><input id="in" type="text" lang="de" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Respuesta"><button class="primary">Comprobar</button></form>
        ${App.umlautBar()}<div id="fb" style="margin-top:12px"></div>`;
      const inp = $("#in"); App.wireUmlauts(box, inp); inp.focus();
      if (l.type === "listen") { $("#say").onclick = () => Speech.speak(e.q); $("#sayS").onclick = () => Speech.speak(e.q, { slow: true }); Speech.speak(e.q); }
      $("#f").onsubmit = ev => {
        ev.preventDefault();
        if (phase === "fb") { k++; return q(); }
        const v = App.checkAnswer(inp.value, e.answers);
        const okk = ["ok", "case", "umlaut"].includes(v.level);
        if (okk) score++;
        firstTry[k] = okk;
        const V = App.VERDICT[v.level];
        $("#fb").innerHTML = `<div class="verdict ${V[0]}" style="text-align:left">${V[1]}</div>
          ${!okk && inp.value ? `<div class="diff" style="font-size:19px">${App.diffHtml(inp.value.trim(), v.exp)}</div>` : ""}
          <p style="margin:6px 0"><b>${esc(e.answers[0])}</b>${l.type === "listen" ? " · " + esc(e.es) : ""}</p>
          <button class="small ghost" id="sayA">▶ Escuchar la frase</button> <button class="small ghost" id="sayAS">Lento</button>`;
        const full = l.type === "listen" ? e.q : e.q.includes("___") ? e.q.replace(/\s*\([^)]*\)\s*$/, "").replace(/→.*$/, "").replace("___", e.answers[0]).replace(/___/g, "") : e.answers[0];
        $("#sayA").onclick = () => Speech.speak(full); $("#sayAS").onclick = () => Speech.speak(full, { slow: true });
        inp.disabled = true; phase = "fb";
        const btn = $("#f button"); btn.textContent = k + 1 < exs.length ? "Siguiente" : "Terminar";
        inp.disabled = false; inp.readOnly = true; btn.focus();
        $(".umlauts", box).remove();
      };
    }
    function done() {
      const now = Date.now();
      st.gram[l.id] = { done: now, score, total: exs.length };
      exs.forEach((e, idx) => {
        const cid = "g:" + l.id + ":" + idx;
        if (st.cards[cid]) return;
        const g = firstTry[idx] ? 3 : 1;
        const res = FSRS.schedule(FSRS.newCard(), g, now, st.settings.retention);
        const c = res.card;
        if (res.again) { c.st = 1; c.due = FSRS.startOfDay(now) + FSRS.DAY + 4 * 3600 * 1000; }
        Deck.setCard(cid, c);
      });
      Store.touch("meta");
      const next = Deck.grammar.find(x => !st.gram[x.id]);
      box.innerHTML = `<h2>Lección completada</h2><p class="stat"><b>${score}/${exs.length}</b><span>aciertos al primer intento</span></p>
        <p>Los ${exs.length} ejercicios se han añadido a tu repaso. Los fallados saldrán mañana; los acertados, en unos días.</p>
        <div class="row">${next ? `<button class="primary" id="nx">Siguiente: ${esc(next.title)}</button>` : ""}<button id="rp">Repetir práctica</button><a class="btn" href="#hoy">Volver a Hoy</a></div>`;
      const n = $("#nx"); if (n) n.onclick = () => { App.sub.lesson = next.id; App.render(); window.scrollTo(0, 0); };
      $("#rp").onclick = () => { k = 0; score = 0; firstTry = []; q(); };
    }
    intro();
  }

  /* ---------- Escuchar y leer ---------- */
  App.views.lectura = function (main) {
    const id = App.sub.text; App.sub.text = null;
    if (id === "__dictado") return dictado(main);
    if (id) return reader(main, id);
    const st = Store.state, T = window.DATA_TEXTS || [];
    const lv = st.settings.level;
    main.innerHTML = `
<div class="view-head"><div><h1>Escuchar y leer</h1><p>El bloque más largo del día. Usa las lecturas de la app (con audio frase a frase) y material externo de tu nivel con el temporizador.</p></div></div>
<div class="grid2" style="align-items:start">
  <section>
    <h2>Lecturas graduadas</h2>
    ${["A1", "A2", "B1"].map(L => `<h3 style="margin:16px 0 4px">${L}${L === lv ? ' <span class="tag lv">tu nivel</span>' : ""}</h3><ul class="list">${T.filter(t => t.level === L).map(t => {
      const d = st.texts[t.id];
      return `<li><a class="lesson-row" href="#lectura" data-t="${t.id}"><span class="t"><b>${esc(t.title)}</b><span class="muted">${t.text.split(/\s+/).length} palabras · ${t.q.length} preguntas</span></span>${d ? `<span class="tag" style="color:var(--ok)">Leído · ${d.score}/${d.total}</span>` : '<span class="tag">Nuevo</span>'}</a></li>`;
    }).join("")}</ul>`).join("")}
  </section>
  <section>
  <div class="card" style="margin-bottom:16px;border-color:var(--ink)">
    <h2>Dictado</h2>
    <p>Escuchas una frase y la escribes. Entrena el oído y la ortografía a la vez, y te obliga a recuperar cada palabra.</p>
    <button class="primary" id="dict">Empezar dictado</button> <span class="muted" style="margin-left:8px">${st.dict && st.dict.done ? st.dict.done + " frases hechas" : ""}</span>
  </div>
  <div class="card">
    <h2>Fuera de la app</h2>
    <p>Elige algo que entiendas casi entero. Activa subtítulos en alemán. Pulsa el temporizador y se sumará a tu día.</p>
    <div class="row" style="margin:10px 0 18px"><button class="primary" id="tm">${App.timer ? "Parar temporizador" : "Iniciar temporizador"}</button><button id="addm">+ Añadir minutos</button></div>
    ${(window.DATA_RESOURCES || []).filter(c => /Vídeo|Audio|Lectura/.test(c.cat)).map(c => `<h3 style="margin-top:12px">${esc(c.cat)}</h3>${c.items.map(it => `<div class="res-item"><a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.name)}</a><span class="row" style="gap:6px"><span class="tag lv">${esc(it.level)}</span></span><span class="muted">${esc(it.why)}</span></div>`).join("")}`).join("")}
  </div></section>
</div>`;
    $$("[data-t]", main).forEach(a => a.onclick = e => { e.preventDefault(); App.sub.text = a.dataset.t; App.render(); window.scrollTo(0, 0); });
    $("#dict").onclick = () => { App.sub.text = "__dictado"; App.render(); window.scrollTo(0, 0); };
    $("#tm").onclick = () => { if (App.timer) { const m = App.stopTimer(true); App.toast("Registrados " + Math.round(m) + " min"); } else App.startTimer("input", "Escuchar y leer"); App.render(); };
    $("#addm").onclick = () => App.askMinutes("input");
  };

  function splitSentences(text) {
    return text.split("\n").map(p => (p.match(/[^.!?]+[.!?]+["»“]?\s*|[^.!?]+$/g) || [p]).map(s => s.trim()).filter(Boolean));
  }

  function reader(main, id) {
    const t = (window.DATA_TEXTS || []).find(x => x.id === id);
    if (!t) return App.views.lectura(main);
    const st = Store.state;
    const paras = splitSentences(t.text);
    const flat = []; paras.forEach(p => p.forEach(s => flat.push(s)));
    const gloss = t.gloss || {};
    const glossKeys = Object.keys(gloss).sort((a, b) => b.length - a.length);
    let playing = false, cur = -1;

    function markup(s, idx) {
      /* Glosario del texto subrayado; cualquier otra palabra se puede pulsar para buscarla. */
      const ranges = [], lower = s.toLowerCase(), isL = ch => /[a-zäöüß]/i.test(ch || "");
      glossKeys.forEach(k => {
        const kl = k.toLowerCase(); let from = 0;
        while (true) {
          const j = lower.indexOf(kl, from); if (j < 0) break;
          if (!isL(s[j - 1]) && !isL(s[j + kl.length]) && !ranges.some(r => j < r[1] && j + kl.length > r[0])) { ranges.push([j, j + kl.length, k]); break; }
          from = j + 1;
        }
      });
      ranges.sort((a, b) => a[0] - b[0]);
      let out = "", pos = 0;
      for (const [a, b, k] of ranges) { out += App.wordsHtml(s.slice(pos, a)); out += `<span class="w-g" data-g="${esc(k)}">${esc(s.slice(a, b))}</span>`; pos = b; }
      out += App.wordsHtml(s.slice(pos));
      return `<span class="sent" data-i="${idx}">${out}</span> `;
    }
    let n = 0;
    main.innerHTML = `
<p><a href="#lectura" id="back">← Todas las lecturas</a></p>
<div class="view-head"><div><span class="tag lv">${t.level}</span><h1 style="margin-top:8px">${esc(t.title)}</h1><p>Escucha primero sin mirar. Luego lee y escucha frase a frase. Pulsa cualquier palabra para ver su significado y guardar la frase como tarjeta. Pulsa entre palabras para oír la frase.</p></div></div>
<div class="row" style="margin-bottom:16px;position:sticky;top:104px;z-index:5;background:var(--bg);padding:8px 0">
  <button class="primary" id="play">▶ Escuchar todo</button>
  <button id="slow">Más despacio</button>
  <label class="row" style="gap:8px;font-weight:500;margin:0"><input type="checkbox" id="hide" style="width:20px;height:20px"> Ocultar texto</label>
</div>
<div class="reader" id="rd">${paras.map(p => `<p>${p.map(s => markup(s, n++)).join("")}</p>`).join("")}</div>
<hr><h2>Comprensión</h2><div id="qs"></div>`;
    $("#back").onclick = e => { e.preventDefault(); App.render(); };
    const rd = $("#rd");
    function hi(i) { $$(".sent", rd).forEach(e => e.classList.toggle("on", +e.dataset.i === i)); }
    async function playFrom(i, rate) {
      playing = true; $("#play").textContent = "■ Parar";
      for (let k = i; k < flat.length && playing; k++) {
        cur = k; hi(k); App.activity("input");
        const ok = await Speech.speak(flat[k], rate ? { slow: true } : undefined);
        if (!ok) { App.toast("No hay voz alemana disponible en este navegador"); break; }
      }
      playing = false; hi(-1); $("#play").textContent = "▶ Escuchar todo";
    }
    $("#play").onclick = () => { if (playing) { playing = false; Speech.stop(); return; } playFrom(0); };
    $("#slow").onclick = () => { playing = false; Speech.stop(); setTimeout(() => playFrom(Math.max(0, cur), true), 50); };
    $("#hide").onchange = e => { rd.style.filter = e.target.checked ? "blur(7px)" : ""; };
    rd.addEventListener("click", e => {
      const sEl = e.target.closest(".sent"), sentence = sEl ? flat[+sEl.dataset.i] : "";
      App.sub.source = t.title;
      const g = e.target.closest(".w-g");
      if (g) { e.stopPropagation(); return App.wordPop(g, g.textContent, sentence, gloss[g.dataset.g]); }
      const w = e.target.closest(".wd");
      if (w) { e.stopPropagation(); return App.wordPop(w, w.textContent, sentence); }
      const s = e.target.closest(".sent");
      if (s) { playing = false; Speech.stop(); const i = +s.dataset.i; hi(i); cur = i; Speech.speak(flat[i]); App.activity("input"); }
    });

    const answers = [];
    $("#qs").innerHTML = t.q.map((q, qi) => `<div class="q card"><b>${qi + 1}. ${esc(q.q)}</b><div class="opts">${q.o.map((o, oi) => `<button data-q="${qi}" data-o="${oi}">${esc(o)}</button>`).join("")}</div></div>`).join("") +
      `<p id="qres" class="muted"></p>`;
    $$("[data-q]", main).forEach(b => b.onclick = () => {
      const qi = +b.dataset.q, oi = +b.dataset.o;
      if (answers[qi] != null) return;
      answers[qi] = oi === t.q[qi].a;
      $$(`[data-q="${qi}"]`, main).forEach(x => { if (+x.dataset.o === t.q[qi].a) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
      App.activity("input");
      if (answers.filter(a => a != null).length === t.q.length) {
        const sc = answers.filter(Boolean).length;
        st.texts[t.id] = { done: Date.now(), score: sc, total: t.q.length }; Store.touch("meta");
        $("#qres").innerHTML = `<b>${sc}/${t.q.length}</b> correctas. ${sc === t.q.length ? "Perfecto: puedes pasar al siguiente texto." : "Vuelve a escuchar el texto y fíjate en las frases de las preguntas falladas."}`;
      }
    });
    App.cleanup = () => { playing = false; App.closePops(); };
  }

  /* ---------- Dictado ---------- */
  function dictado(main) {
    const st = Store.state;
    const LV = ["A1", "A2", "B1"];
    const lvMax = LV.indexOf(st.settings.level);
    /* Frases con palabras que ya repasas; si hay pocas, frases de tu nivel y de los textos leídos. */
    let pool = Deck.vocab.filter(v => v.ex && st.cards["v:" + v.key + ":r"]).map(v => ({ de: v.ex, es: v.exEs }));
    if (pool.length < 15) pool = pool.concat(Deck.vocab.filter(v => v.ex && LV.indexOf(v.level) <= Math.max(0, lvMax)).map(v => ({ de: v.ex, es: v.exEs })));
    let item = null, phase = "q", n = 0, ok = 0;
    const pick = () => pool[Math.floor(Math.random() * pool.length)];
    const norm = x => x.toLowerCase().replace(/[.,!?;:«»„“"–-]/g, " ").replace(/\s+/g, " ").trim();
    function show() {
      item = pick(); phase = "q";
      main.innerHTML = `<p><a href="#lectura" id="back">← Escuchar y leer</a></p>
<div class="study"><div class="study-top"><h2>Dictado</h2><span class="muted">${n} frases · ${ok} perfectas</span></div>
<div class="flash anim">
  <div class="kind"><span class="tag">Escucha y escribe la frase completa</span></div>
  <div class="row" style="justify-content:center;margin:10px 0"><button class="primary" id="p1">▶ Escuchar</button><button id="p2">▶ Lento</button></div>
  <form class="typein" id="f" autocomplete="off"><input id="in" type="text" lang="de" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Lo que oyes"><button class="primary">Comprobar</button></form>
  ${App.umlautBar()}
  <div id="res"></div>
</div><p class="kbd">Escucha las veces que necesites. Mayúsculas y puntuación no cuentan; las diéresis sí.</p></div>`;
      $("#back").onclick = e => { e.preventDefault(); App.render(); };
      const inp = $("#in"); App.wireUmlauts(main, inp); inp.focus();
      $("#p1").onclick = () => { Speech.speak(item.de); App.activity("input"); };
      $("#p2").onclick = () => { Speech.speak(item.de, { slow: true }); App.activity("input"); };
      setTimeout(() => Speech.speak(item.de), 250);
      $("#f").onsubmit = e => {
        e.preventDefault();
        if (phase === "a") return show();
        phase = "a"; App.activity("input");
        const a = norm(inp.value), b = norm(item.de);
        const T = b.split(" "), H = a.split(" ");
        let hit = 0; const hs = H.slice();
        T.forEach(w => { const j = hs.indexOf(w); if (j >= 0) { hs.splice(j, 1); hit++; } });
        const pct = Math.round(hit / Math.max(1, T.length) * 100);
        const pool2 = H.slice();
        const marked = item.de.split(/\s+/).map(tok => {
          const k = norm(tok), j = pool2.indexOf(k);
          if (k && j >= 0) { pool2.splice(j, 1); return `<span class="ok">${esc(tok)}</span>`; }
          return `<span class="bad" style="text-decoration:underline">${esc(tok)}</span>`;
        }).join(" ");
        n++; if (a === b) ok++;
        const cnt = $(".study-top .muted", main); if (cnt) cnt.textContent = n + " frases · " + ok + " perfectas";
        st.dict = st.dict || { done: 0, ok: 0 }; st.dict.done++; if (a === b) st.dict.ok++; Store.touch("meta");
        $("#res").innerHTML = `<div class="answer"><div class="verdict ${a === b ? "ok" : pct >= 70 ? "warn" : "bad"}">${a === b ? "Perfecto" : pct + " % de las palabras"}</div>
          ${a !== b ? `<div style="font-size:19px">${marked}</div><div class="muted" style="font-size:14px">Verde: bien escrita · rojo: falta o tiene errores</div>` : ""}
          <div class="big" style="font-size:22px" lang="de">${App.wordsHtml(item.de)}</div><div>${esc(item.es || "")}</div>
          <div class="row" style="justify-content:center"><button class="small" id="sv">Guardar frase</button></div></div>`;
        $("#sv").onclick = () => App.saveSentence({ de: item.de, es: item.es, source: "Dictado" });
        $$("#res .wd", main).forEach(w => w.onclick = ev => { ev.stopPropagation(); App.wordPop(w, w.textContent, item.de); });
        const btn = $("#f button"); btn.textContent = "Siguiente"; inp.readOnly = true; btn.focus();
        const um = $(".umlauts", main); if (um && um.parentNode) um.parentNode.removeChild(um);
      };
    }
    show();
  }
})();
