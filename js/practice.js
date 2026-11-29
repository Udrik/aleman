/* Pronunciación (pares mínimos) y entrenadores rápidos (artículos, plurales, verbos). */
(function () {
  const { $, $$, esc } = App;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- Pronunciación ---------- */
  App.pronView = function (pane) {
    const st = Store.state; st.pron = st.pron || {};
    const P = window.DATA_PRON || [];
    const sel = App.sub.pron;
    if (!sel) {
      pane.innerHTML = `<p>Pares de palabras que solo se distinguen por un sonido difícil para hispanohablantes. Primero escucha y repite los pares; luego haz la prueba: oirás una de las dos y tendrás que elegir cuál es. Enseñar pronunciación de forma explícita mejora los resultados (metaanálisis de Lee, Jang y Plonsky, 2015).</p>
      <p class="muted" style="font-size:14px">La voz es sintética: sirve para distinguir los sonidos, pero contrasta con audio real en Forvo cuando dudes.</p>
      <div class="grid3">${P.map(c => { const r = st.pron[c.id]; return `<button class="card" data-c="${c.id}" style="text-align:left;flex-direction:column;align-items:flex-start;height:auto;padding:16px;white-space:normal;border-color:var(--line)"><b style="font-size:18px">${esc(c.title)}</b><span class="muted" style="font-weight:500">${c.pairs.length} pares${r ? " · mejor resultado " + r + " %" : ""}</span></button>`; }).join("")}</div>`;
      $$("[data-c]", pane).forEach(b => b.onclick = () => { App.sub.pron = b.dataset.c; App.render(); });
      return;
    }
    const c = P.find(x => x.id === sel); App.sub.pron = null;
    if (!c) return App.pronView(pane);
    pane.innerHTML = `<p><a href="#hablar" id="pb">← Todos los contrastes</a></p>
      <div class="grid2" style="align-items:start">
        <div class="card"><h2>${esc(c.title)}</h2><p>${esc(c.tip)}</p>
          <ul class="list">${c.pairs.map((p, i) => `<li style="display:flex;gap:8px;align-items:center;padding:8px 0;flex-wrap:wrap">
            <button class="small" data-s="${esc(p[0])}">▶ ${esc(p[0])}</button><span class="muted" style="min-width:90px">${esc(p[2])}</span>
            <button class="small" data-s="${esc(p[1])}">▶ ${esc(p[1])}</button><span class="muted">${esc(p[3])}</span>
            <button class="small ghost" data-sl="${i}">Ambas lentas</button></li>`).join("")}</ul>
          <p class="muted" style="font-size:14px">Repite cada par en voz alta varias veces, exagerando la diferencia.</p></div>
        <div class="card" id="quiz"></div></div>`;
    $("#pb").onclick = e => { e.preventDefault(); App.sub.pron = null; App.render(); };
    $$("[data-s]", pane).forEach(b => b.onclick = () => { Speech.speak(b.dataset.s); App.activity("speak"); });
    $$("[data-sl]", pane).forEach(b => b.onclick = async () => { const p = c.pairs[+b.dataset.sl]; await Speech.speak(p[0], { slow: true }); await Speech.speak(p[1], { slow: true }); App.activity("speak"); });
    const quiz = $("#quiz");
    let round = 0, ok = 0; const N = 10;
    function intro() {
      quiz.innerHTML = `<h2>Prueba de oído</h2><p>${N} rondas. Oirás una palabra de un par: elige cuál era.</p><button class="primary" id="qs">Empezar prueba</button>`;
      $("#qs").onclick = next;
    }
    function next() {
      if (round >= N) return end();
      const p = c.pairs[Math.floor(Math.random() * c.pairs.length)];
      const k = Math.random() < 0.5 ? 0 : 1;
      quiz.innerHTML = `<div class="row" style="justify-content:space-between"><b>Ronda ${round + 1} de ${N}</b><span class="muted">${ok} aciertos</span></div>
        <div class="row" style="justify-content:center;margin:18px 0"><button class="primary" id="rp">▶ Escuchar otra vez</button><button id="rpS">Lento</button></div>
        <div class="grades" style="grid-template-columns:1fr 1fr"><button data-k="0" style="font-size:20px">${esc(p[0])}<small>${esc(p[2])}</small></button><button data-k="1" style="font-size:20px">${esc(p[1])}<small>${esc(p[3])}</small></button></div>
        <div id="fb" style="margin-top:12px;text-align:center"></div>`;
      const say = () => Speech.speak(p[k]);
      $("#rp").onclick = say; $("#rpS").onclick = () => Speech.speak(p[k], { slow: true }); setTimeout(say, 200);
      let answered = false;
      $$("[data-k]", quiz).forEach(b => b.onclick = () => {
        if (answered) return; answered = true; App.activity("speak");
        const right = +b.dataset.k === k; if (right) ok++;
        b.style.borderColor = right ? "var(--ok)" : "var(--bad)"; b.style.color = right ? "var(--ok)" : "var(--bad)";
        $("#fb").innerHTML = `<div class="verdict ${right ? "ok" : "bad"}">${right ? "Correcto" : "Era «" + esc(p[k]) + "»"}</div>
          <div class="row" style="justify-content:center;margin-top:8px"><button class="small" data-s2="${esc(p[0])}">▶ ${esc(p[0])}</button><button class="small" data-s2="${esc(p[1])}">▶ ${esc(p[1])}</button><button class="primary small" id="nx">Siguiente</button></div>`;
        $$("[data-s2]", quiz).forEach(x => x.onclick = () => Speech.speak(x.dataset.s2, { slow: true }));
        round++; $("#nx").onclick = next; $("#nx").focus();
      });
    }
    function end() {
      const pct = Math.round(ok / N * 100);
      st.pron[c.id] = Math.max(st.pron[c.id] || 0, pct); Store.touch("meta");
      quiz.innerHTML = `<h2>Resultado</h2><p class="stat"><b>${pct} %</b><span>${ok} de ${N}</span></p>
        <p>${pct >= 90 ? "Distingues bien este contraste. Pasa a otro." : "Vuelve a escuchar los pares, repítelos en voz alta y repite la prueba mañana."}</p>
        <button class="primary" id="again">Repetir</button>`;
      $("#again").onclick = () => { round = 0; ok = 0; next(); };
    }
    intro();
  };

  /* ---------- Entrenadores ---------- */
  const DRILLS = {
    art: { title: "der, die, das", desc: "Elige el artículo de 20 sustantivos. Es el error más frecuente en alemán." },
    pl: { title: "Plurales", desc: "Escribe el plural de 15 sustantivos." },
    verb: { title: "Formas verbales", desc: "Presente (er/sie/es), Präteritum y Perfekt de 15 verbos." }
  };
  App.DRILLS = DRILLS;
  const RULES = [
    [/(ung|heit|keit|schaft|ion|tät|ik|ie|ei|ur)$/, "die", "Terminación -ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ie, -ei, -ur → casi siempre die."],
    [/(chen|lein|ment|um)$/, "das", "Terminación -chen, -lein, -ment, -um → das."],
    [/(ling|ismus|or)$/, "der", "Terminación -ling, -ismus, -or → der."],
    [/e$/, "die", "Las terminadas en -e suelen ser die (con excepciones como der Name, der Junge, das Ende)."]
  ];

  function pool(type) {
    const st = Store.state;
    const learned = it => !!st.cards["v:" + it.key + ":r"];
    let base;
    if (type === "art") base = Deck.vocab.filter(v => v.type === "n" && /^(der|die|das) /.test(v.de));
    else if (type === "pl") base = Deck.vocab.filter(v => v.type === "n" && /^die /.test(v.info || "") && !/\(/.test(v.info));
    else base = Deck.vocab.filter(v => v.type === "v" && (v.info || "").split("·").length === 3 && !/\//.test(v.info) && !/^es /.test(v.info));
    const mine = base.filter(learned);
    const lv = Deck.LEVELS.indexOf(st.settings.level);
    const fallback = base.filter(v => Deck.LEVELS.indexOf(v.level) <= Math.max(0, lv));
    return { items: mine.length >= 12 ? mine : fallback, mine: mine.length >= 12 };
  }

  App.drillView = function (main, type) {
    const st = Store.state; st.drills = st.drills || {};
    const D = DRILLS[type];
    const { items, mine } = pool(type);
    const N = type === "art" ? 20 : 15;
    const qs = shuffle(items.slice()).slice(0, N);
    let k = 0, ok = 0; const wrong = [];
    main.innerHTML = `<p><a href="#gramatica" id="db">← Gramática</a></p>
      <div class="view-head"><div><h1>${esc(D.title)}</h1><p>${esc(D.desc)} ${mine ? "Con palabras que ya estás aprendiendo." : "Con palabras de tu nivel."}</p></div></div>
      <div class="study"><div class="flash" id="dz"></div><p class="kbd" id="kb"></p></div>`;
    $("#db").onclick = e => { e.preventDefault(); App.render(); };
    const dz = $("#dz");
    let onKey = null;

    function q() {
      App.activity("gram");
      if (k >= qs.length) return end();
      const it = qs[k];
      const head = `<div class="kind"><span class="tag">${k + 1} / ${qs.length}</span><span class="muted">${ok} aciertos</span></div>`;
      if (type === "art") {
        const noun = it.de.replace(/^(der|die|das) /, "");
        dz.innerHTML = `${head}<div class="front">${esc(noun)}</div><div class="sub">${esc(it.es)}</div>
          <div class="grades" style="grid-template-columns:repeat(3,minmax(0,1fr))">${["der", "die", "das"].map((a, i) => `<button class="${a}" data-a="${a}" style="font-size:22px;border-color:currentColor">${a}<small>${i + 1}</small></button>`).join("")}</div><div id="fb"></div>`;
        $("#kb").textContent = "Teclas 1, 2, 3";
        let done = false;
        const pick = a => {
          if (done) return; done = true;
          const right = Deck.gender(it.de);
          const good = a === right; if (good) ok++; else wrong.push(it);
          const rule = RULES.find(r => r[0].test(noun.toLowerCase()));
          $("#fb").innerHTML = `<div class="answer"><div class="verdict ${good ? "ok" : "bad"}">${good ? "Correcto" : "Es «" + right + "»"}</div><div class="big">${App.deHtml(it.de)}</div>
            ${rule ? `<div class="muted" style="font-size:15px">${esc(rule[2])}${rule[1] !== right ? " Esta palabra es una excepción." : ""}</div>` : ""}<button class="primary" id="nx">Siguiente</button></div>`;
          Speech.speak(Deck.answerOf(it.de));
          $("#nx").onclick = () => { k++; q(); }; $("#nx").focus();
        };
        $$("[data-a]", dz).forEach(b => b.onclick = () => pick(b.dataset.a));
        onKey = e => { if (["1", "2", "3"].includes(e.key) && !$("#nx")) pick(["der", "die", "das"][+e.key - 1]); };
        return;
      }
      let prompt, expected, label;
      if (type === "pl") { prompt = App.deHtml(it.de); expected = (it.info || "").split("/").map(x => x.trim().replace(/^die /, "")); label = "Escribe el plural (sin «die»)"; }
      else {
        const parts = it.info.split("·").map(x => x.trim());
        const which = Math.floor(Math.random() * 3);
        label = ["Presente: er / sie / es …", "Präteritum: er / sie / es …", "Perfekt: er / sie / es …"][which];
        expected = [parts[which]];
        prompt = esc(it.de.replace(/\s*\([^)]*\)/g, ""));
      }
      dz.innerHTML = `${head}<div class="front">${prompt}</div><div class="sub">${esc(it.es)}</div><div class="sub" style="font-weight:600;color:var(--ink)">${esc(label)}</div>
        <form class="typein" id="f" autocomplete="off"><input id="in" type="text" lang="de" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Respuesta"><button class="primary">Comprobar</button></form>${App.umlautBar()}<div id="fb"></div>`;
      $("#kb").textContent = "Intro para comprobar y pasar";
      const inp = $("#in"); App.wireUmlauts(dz, inp); inp.focus();
      let done = false;
      $("#f").onsubmit = e => {
        e.preventDefault();
        if (done) { k++; return q(); }
        done = true;
        let val = inp.value.trim(); if (type === "pl") val = val.replace(/^die\s+/i, "");
        const v = App.checkAnswer(val, expected);
        const good = ["ok", "case", "umlaut"].includes(v.level); if (good) ok++; else wrong.push(it);
        const V = App.VERDICT[v.level];
        $("#fb").innerHTML = `<div class="answer"><div class="verdict ${V[0]}">${V[1]}</div>${!good && val ? `<div class="diff" style="font-size:19px">${App.diffHtml(val, v.exp)}</div>` : ""}
          <div class="big" style="font-size:26px">${esc(type === "pl" ? "die " + expected[0] : expected[0])}</div><div class="forms">${esc(it.de)} · ${esc(it.info)}</div></div>`;
        Speech.speak(type === "pl" ? "die " + expected[0] : expected[0]);
        inp.readOnly = true; const b = $("#f button"); b.textContent = "Siguiente"; b.focus();
        const um = $(".umlauts", dz); if (um && um.parentNode) um.parentNode.removeChild(um);
      };
    }
    function end() {
      const r = st.drills[type] || { n: 0, ok: 0, best: 0 };
      r.n += qs.length; r.ok += ok; r.best = Math.max(r.best || 0, Math.round(ok / qs.length * 100));
      st.drills[type] = r; Store.touch("meta");
      const toAdd = wrong.filter(it => !st.cards["v:" + it.key + ":r"]);
      dz.innerHTML = `<h2>Resultado: ${ok} / ${qs.length}</h2>
        ${wrong.length ? `<p>Para repasar:</p><ul class="list">${wrong.map(it => `<li style="padding:8px 0"><b>${App.deHtml(it.de)}</b> · ${esc(it.info || "")} <span class="muted">— ${esc(it.es)}</span></li>`).join("")}</ul>` : "<p>Sin errores.</p>"}
        <div class="row" style="margin-top:12px"><button class="primary" id="ag">Otra ronda</button>${toAdd.length ? `<button id="addw">Añadir ${toAdd.length} al repaso</button>` : ""}<a class="btn" href="#hoy">Volver a Hoy</a></div>`;
      $("#kb").textContent = "";
      $("#ag").onclick = () => App.drillView(main, type);
      const aw = $("#addw"); if (aw) aw.onclick = () => { toAdd.forEach(it => { const c = FSRS.newCard(); c.due = Date.now(); Deck.setCard("v:" + it.key + ":r", c); }); App.toast("Añadidas al repaso de hoy"); aw.disabled = true; };
    }
    const kh = e => { if (onKey && !(e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) onKey(e); };
    document.addEventListener("keydown", kh);
    App.cleanup = () => document.removeEventListener("keydown", kh);
    q();
  };
})();
