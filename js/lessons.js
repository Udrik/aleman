/* Gramática (lecciones + ejercicios) y Escuchar y leer (lecturas graduadas con audio). */
(function () {
  const { $, $$, esc } = App;

  /* ---------- Gramática ---------- */
  App.views.gramatica = function (main) {
    const st = Store.state;
    const id = App.sub.lesson; App.sub.lesson = null;
    if (id) return lesson(main, id);
    const cg = Deck.counts("gram");
    main.innerHTML = `
<div class="view-head"><div><h1>Gramática</h1><p>${Deck.grammar.length} lecciones de A1 a B1. Lee la explicación (2–3 min) y haz los ejercicios escribiendo la respuesta. Al terminar, los ejercicios pasan al repaso espaciado.</p></div>
${cg.learning + cg.review ? `<button class="primary" id="rev" style="margin-left:auto">Repasar ${cg.learning + cg.review} ejercicios</button>` : ""}</div>
${["A1", "A2", "B1"].map(L => `<h2 style="margin:22px 0 6px">${L}</h2><ul class="list">${Deck.grammar.filter(l => l.level === L).map((l, k) => {
      const g = st.gram[l.id];
      return `<li><a class="lesson-row" href="#gramatica" data-l="${l.id}"><span class="num">${l.id.slice(1)}</span><span class="t"><b>${esc(l.title)}</b><span class="muted">${esc(l.goal)}</span></span>${g ? `<span class="tag" style="color:var(--ok)">Hecha · ${g.score}/${g.total}</span>` : '<span class="tag">Pendiente</span>'}</a></li>`;
    }).join("")}</ul>`).join("")}`;
    $$("[data-l]", main).forEach(a => a.onclick = e => { e.preventDefault(); App.sub.lesson = a.dataset.l; App.render(); window.scrollTo(0, 0); });
    const r = $("#rev"); if (r) r.onclick = () => { App.sub.reviewFilter = "gram"; App.go("repaso"); };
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
        ${l.type === "listen" ? `<p class="ex-prompt">Escucha y escribe</p><button id="say">▶ Escuchar</button>` : `<p class="ex-prompt">${esc(e.q)}</p><p class="muted">${esc(e.es)}</p>`}
        <form class="typein" id="f" autocomplete="off" style="margin-top:12px"><input id="in" type="text" lang="de" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Respuesta"><button class="primary">Comprobar</button></form>
        ${App.umlautBar()}<div id="fb" style="margin-top:12px"></div>`;
      const inp = $("#in"); App.wireUmlauts(box, inp); inp.focus();
      if (l.type === "listen") { $("#say").onclick = () => Speech.speak(e.q); Speech.speak(e.q); }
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
          <button class="small ghost" id="sayA">▶ Escuchar la frase</button>`;
        const full = l.type === "listen" ? e.q : e.q.includes("___") ? e.q.replace(/\s*\([^)]*\)\s*$/, "").replace(/→.*$/, "").replace("___", e.answers[0]).replace(/___/g, "") : e.answers[0];
        $("#sayA").onclick = () => Speech.speak(full);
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
  <section class="card">
    <h2>Fuera de la app</h2>
    <p>Elige algo que entiendas casi entero. Activa subtítulos en alemán. Pulsa el temporizador y se sumará a tu día.</p>
    <div class="row" style="margin:10px 0 18px"><button class="primary" id="tm">${App.timer ? "Parar temporizador" : "Iniciar temporizador"}</button><button id="addm">+ Añadir minutos</button></div>
    ${(window.DATA_RESOURCES || []).filter(c => /Vídeo|Audio|Lectura/.test(c.cat)).map(c => `<h3 style="margin-top:12px">${esc(c.cat)}</h3>${c.items.map(it => `<div class="res-item"><a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.name)}</a><span class="row" style="gap:6px"><span class="tag lv">${esc(it.level)}</span></span><span class="muted">${esc(it.why)}</span></div>`).join("")}`).join("")}
  </section>
</div>`;
    $$("[data-t]", main).forEach(a => a.onclick = e => { e.preventDefault(); App.sub.text = a.dataset.t; App.render(); window.scrollTo(0, 0); });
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
      /* Marca las palabras del glosario; el resto se puede pulsar para buscar. */
      let html = esc(s);
      glossKeys.forEach(k => {
        const re = new RegExp("(^|[^\\wäöüÄÖÜß])(" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=[^\\wäöüÄÖÜß]|$)", "i");
        html = html.replace(re, `$1<span class="w-g" data-g="${esc(k)}">$2</span>`);
      });
      return `<span class="sent" data-i="${idx}">${html}</span> `;
    }
    let n = 0;
    main.innerHTML = `
<p><a href="#lectura" id="back">← Todas las lecturas</a></p>
<div class="view-head"><div><span class="tag lv">${t.level}</span><h1 style="margin-top:8px">${esc(t.title)}</h1><p>Escucha primero sin mirar. Luego lee y escucha frase a frase. Pulsa una palabra subrayada para ver su significado, o cualquier frase para oírla.</p></div></div>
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
        const ok = await Speech.speak(flat[k], rate ? { rate } : undefined);
        if (!ok) { App.toast("No hay voz alemana disponible en este navegador"); break; }
      }
      playing = false; hi(-1); $("#play").textContent = "▶ Escuchar todo";
    }
    $("#play").onclick = () => { if (playing) { playing = false; Speech.stop(); return; } playFrom(0); };
    $("#slow").onclick = () => { playing = false; Speech.stop(); setTimeout(() => playFrom(Math.max(0, cur), 0.75), 50); };
    $("#hide").onchange = e => { rd.style.filter = e.target.checked ? "blur(7px)" : ""; };
    rd.addEventListener("click", e => {
      const g = e.target.closest(".w-g");
      if (g) { e.stopPropagation(); return pop(g, g.dataset.g); }
      const s = e.target.closest(".sent");
      if (s) { playing = false; Speech.stop(); const i = +s.dataset.i; hi(i); cur = i; Speech.speak(flat[i]); App.activity("input"); }
    });

    function pop(el, key) {
      $$(".pop").forEach(p => p.remove());
      const p = document.createElement("div"); p.className = "pop";
      p.innerHTML = `<b>${esc(key)}</b><br>${esc(gloss[key])}<div class="row" style="margin-top:8px;gap:8px"><button class="small yellow" id="pAdd">Añadir a mis tarjetas</button><button class="small" id="pSay">▶</button></div>`;
      document.body.appendChild(p);
      const r = el.getBoundingClientRect();
      p.style.left = Math.max(8, Math.min(window.innerWidth - p.offsetWidth - 8, r.left)) + "px";
      p.style.top = (r.bottom + 8 + p.offsetHeight > window.innerHeight ? r.top - p.offsetHeight - 8 : r.bottom + 8) + "px";
      $("#pSay", p).onclick = () => Speech.speak(key);
      $("#pAdd", p).onclick = () => { p.remove(); App.addWord({ de: key, es: gloss[key], type: /^[A-ZÄÖÜ]/.test(key) && !/ /.test(key) ? "n" : "phr", ex: (flat.find(s => s.includes(key)) || ""), exEs: "" }); };
      setTimeout(() => document.addEventListener("click", function off(ev) { if (!p.contains(ev.target)) { p.remove(); document.removeEventListener("click", off); } }), 0);
    }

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
    App.cleanup = () => { playing = false; $$(".pop").forEach(p => p.remove()); };
  }
})();
