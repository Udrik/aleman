/* Sesión de repaso (FSRS) y explorador de vocabulario. */
(function () {
  const { $, $$, esc } = App;
  const GRADE = { 1: "Otra vez", 2: "Difícil", 3: "Bien", 4: "Fácil" };

  /* ---------- Comprobación de respuestas escritas ---------- */
  const norm = s => String(s || "").replace(/[„“”"«»]/g, "").replace(/\s+/g, " ").trim().replace(/[.!?¡¿,;:]+$/g, "").trim();
  const deUml = s => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function check(input, expected) {
    const inp = norm(input);
    let best = { level: "wrong", exp: norm(expected[0]), dist: 1e9 };
    for (const e0 of expected) {
      const e = norm(e0);
      if (inp === e) return { level: "ok", exp: e };
      if (inp.toLowerCase() === e.toLowerCase()) return { level: "case", exp: e };
      if (deUml(inp) === deUml(e)) return { level: "umlaut", exp: e };
      const ma = /^(der|die|das) (.+)$/i.exec(e), mi = /^(der|die|das) (.+)$/i.exec(inp);
      if (ma && mi && mi[2].toLowerCase() === ma[2].toLowerCase() && mi[1].toLowerCase() !== ma[1].toLowerCase()) return { level: "article", exp: e };
      if (ma && !mi && inp.toLowerCase() === ma[2].toLowerCase()) return { level: "noarticle", exp: e };
      const d = lev(deUml(inp), deUml(e));
      if (d < best.dist) best = { level: "wrong", exp: e, dist: d };
    }
    const L = best.exp.length;
    if (inp && ((L >= 4 && best.dist <= 1) || (L >= 10 && best.dist <= 2))) return { level: "typo", exp: best.exp };
    return best;
  }
  const VERDICT = {
    ok: ["ok", "Correcto", 3], case: ["ok", "Correcto (ojo con las mayúsculas)", 3], umlaut: ["ok", "Correcto (escribe ä, ö, ü, ß)", 3],
    typo: ["warn", "Casi: una pequeña errata", 2], article: ["bad", "Artículo incorrecto", 1], noarticle: ["bad", "Falta el artículo", 1], wrong: ["bad", "Incorrecto", 1]
  };
  function diffHtml(a, b) {
    /* Diferencias por caracteres entre lo escrito (a) y lo correcto (b). */
    const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    let i = 0, j = 0, out = "";
    while (i < m && j < n) {
      if (a[i] === b[j]) { out += esc(a[i]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { out += "<del>" + esc(a[i]) + "</del>"; i++; }
      else { out += "<ins>" + esc(b[j]) + "</ins>"; j++; }
    }
    while (i < m) out += "<del>" + esc(a[i++]) + "</del>";
    while (j < n) out += "<ins>" + esc(b[j++]) + "</ins>";
    return out;
  }
  /* Sustituye la palabra del hueco solo cuando aparece como palabra completa. */
  function clozeHtml(sentence, word) {
    const lo = sentence.toLowerCase(), w = word.toLowerCase(), isL = ch => /[a-zäöüß]/i.test(ch || "");
    let j = -1, from = 0;
    while ((from = lo.indexOf(w, from)) >= 0) { if (!isL(sentence[from - 1]) && !isL(sentence[from + w.length])) { j = from; break; } from++; }
    if (j < 0) j = lo.indexOf(w);
    if (j < 0) return esc(sentence);
    return esc(sentence.slice(0, j)) + "<b>_____</b>" + esc(sentence.slice(j + w.length));
  }
  App.checkAnswer = check; App.diffHtml = diffHtml; App.VERDICT = VERDICT;

  /* Muestra un sustantivo con el artículo coloreado */
  function deHtml(de) {
    const g = Deck.gender(de);
    const clean = esc(de).replace(/\(([^)]*)\)/g, '<small class="muted">($1)</small>');
    if (!g) return clean;
    return `<span class="${g}">${g}</span>${clean.slice(g.length)}`;
  }
  App.deHtml = deHtml;

  /* Cada botón de escuchar ([data-say]) recibe al lado un botón «Lento». */
  App.wireSay = function (root) {
    $$("[data-say]", root).forEach(b => {
      b.onclick = () => Speech.speak(b.dataset.say);
      const nx = b.nextElementSibling;
      if (!(nx && nx.dataset && nx.dataset.slow != null)) {
        const s = document.createElement("button");
        s.type = "button"; s.className = "small ghost"; s.dataset.slow = ""; s.textContent = "Lento";
        s.setAttribute("aria-label", "Escuchar despacio");
        b.insertAdjacentElement("afterend", s);
      }
      b.nextElementSibling.onclick = () => Speech.speak(b.dataset.say, { slow: true });
    });
  };

  function umlautBar(input) {
    return `<div class="umlauts">${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map(c => `<button type="button" class="ghost" data-u="${c}" tabindex="-1">${c}</button>`).join("")}</div>`;
  }
  function wireUmlauts(root, input) {
    $$("[data-u]", root).forEach(b => b.onmousedown = e => e.preventDefault());
    $$("[data-u]", root).forEach(b => b.onclick = () => {
      const s = input.selectionStart ?? input.value.length, e = input.selectionEnd ?? input.value.length;
      input.value = input.value.slice(0, s) + b.dataset.u + input.value.slice(e);
      input.focus(); input.setSelectionRange(s + 1, s + 1);
    });
  }
  App.umlautBar = umlautBar; App.wireUmlauts = wireUmlauts;

  /* ---------- Vista de repaso ---------- */
  App.views.repaso = function (main) {
    const filter = App.sub.reviewFilter || "vocab";
    App.sub.reviewFilter = "vocab";
    const cat = filter === "gram" ? "gram" : "vocab";
    const steps = Deck.session(filter);
    const st = Store.state;
    let i = 0, phase = "front", typed = "", verdict = null, undo = null;
    const stats = { n: 0, ok: 0, start: Date.now() };

    if (!steps.length) {
      main.innerHTML = `<div class="empty"><h2>No tienes repasos pendientes</h2><p>Vuelve mañana o aprende algunas palabras más.</p>
      <div class="row" style="justify-content:center;margin-top:16px"><button class="primary" id="more">Aprender 5 palabras más</button><a class="btn" href="#hoy">Volver a Hoy</a></div>
      <p class="muted" style="margin-top:20px">${Deck.forecast(2)[1]} repasos previstos para mañana.</p></div>`;
      $("#more").onclick = () => { Deck.moreNew(5); App.render(); };
      return;
    }

    main.innerHTML = `<div class="study"><div class="study-top"><div class="counts" id="cnt"></div><div class="row"><button class="small ghost" id="undo" disabled>Deshacer</button><a class="btn small ghost" href="#hoy">Salir</a></div></div>
      <div class="progress"><span id="prog" style="width:0"></span></div><div id="stage" style="margin-top:16px"></div></div>`;
    const stage = $("#stage");

    function remaining() {
      let n = 0, l = 0, r = 0;
      for (let k = i; k < steps.length; k++) {
        const s = steps[k];
        if (s.intro) { n++; continue; }
        const c = Deck.card(s.id); if (!c) continue;
        if (c.st === 0 && !c.reps && Deck.parseId(s.id).dir === "r") continue;
        (c.st === 2 ? r++ : l++);
      }
      return { n, l, r };
    }
    function paintCounts() {
      const { n, l, r } = remaining();
      $("#cnt").innerHTML = `<span class="n" title="Nuevas">${n} nuevas</span><span class="l" title="Aprendiendo">${l} aprendiendo</span><span class="r" title="Repasos">${r} repasos</span>`;
      $("#prog").style.width = Math.min(100, i / Math.max(1, steps.length) * 100) + "%";
      $("#undo").disabled = !undo;
    }

    function current() { return steps[i]; }

    function show() {
      App.activity(cat);
      paintCounts();
      if (i >= steps.length) return finish();
      const s = current();
      phase = "front"; typed = ""; verdict = null;
      if (s.intro) return showIntro(s.intro);
      const c = Deck.card(s.id); if (!c) { i++; return show(); }
      const p = Deck.parseId(s.id);
      if (p.kind === "g") return showGram(s.id, c);
      const it = Deck.item(Deck.keyFromId(s.id));
      if (!it) { i++; return show(); }
      if (p.dir === "r") showRec(s.id, c, it); else showProd(s.id, c, it);
    }

    function kindLine(it, label) {
      return `<div class="kind"><span class="tag">${esc(label)}</span><span class="row" style="gap:6px"><span class="tag">${esc(Deck.TYPE_ES[it.type] || "")}</span><span class="tag lv">${esc(it.level)}</span></span></div>`;
    }

    const isFrase = it => it.type === "frase";
    const sayText = it => isFrase(it) ? it.de : Deck.answerOf(it.de);
    const frontHtml = it => isFrase(it) ? `<div class="front es" lang="de" style="font-size:clamp(22px,4vw,30px)">${esc(it.de)}</div>` : `<div class="front">${deHtml(it.de)}</div>`;
    function answerBlock(it) {
      if (isFrase(it)) return `<div class="answer"><div class="big" style="font-size:clamp(20px,3.6vw,26px)" lang="de">${esc(it.de)}</div>
        <div style="font-size:19px">${it.es ? esc(it.es) : '<span class="muted">Sin traducción guardada. Compruébala con el diccionario.</span>'}</div>
        ${it.info ? `<div class="forms">${esc(it.info)}</div>` : ""}</div>`;
      return `<div class="answer">
        <div class="big">${deHtml(it.de)}</div>
        ${it.info ? `<div class="forms">${it.type === "n" ? "Plural: " : it.type === "v" ? "" : ""}${esc(it.info)}</div>` : ""}
        <div style="font-size:20px">${esc(it.es)}</div>
        ${it.ex ? `<div class="ex">${esc(it.ex)} <button class="small ghost icon-btn" data-say="${esc(it.ex)}" aria-label="Escuchar ejemplo">▶</button><i>${esc(it.exEs)}</i></div>` : ""}
      </div>`;
    }

    function showIntro(key) {
      const it = Deck.item(key);
      if (!it) { i++; return show(); }
      stage.innerHTML = `<div class="flash anim">${kindLine(it, isFrase(it) ? "Frase nueva" : "Palabra nueva")}
        ${frontHtml(it)}
        <div class="row" style="justify-content:center"><button class="small" data-say="${esc(sayText(it))}">▶ Escuchar</button></div>
        ${isFrase(it) ? answerBlock(it) : answerBlock(it).replace('<div class="big">' + deHtml(it.de) + '</div>', "")}
        <p class="muted" style="text-align:center;font-size:14px;margin:0">Léela en voz alta y fíjate en ${it.type === "n" ? "el artículo y el plural" : it.type === "v" ? "las formas del verbo" : "el ejemplo"}. Te la preguntaré en unos segundos.</p>
        <div class="grades" style="grid-template-columns:minmax(0,1fr) minmax(0,2fr);margin-top:0"><button id="known" title="La marca como sabida y la programa para dentro de unas semanas">Ya la sé <small>(S)</small></button><button class="primary" id="go">Entendido <small>(espacio)</small></button></div></div>`;
      wireSay();
      if (st.settings.autoplay) Speech.speak(sayText(it));
      $("#known").onclick = () => {
        const now = Date.now(), id = Deck.rId(it);
        const res = FSRS.schedule(FSRS.newCard(), 4, now, st.settings.retention);
        Deck.setCard(id, res.card);
        if (Deck.hasProd(it) && !st.cards[Deck.pId(it)]) { const pc = FSRS.newCard(); pc.due = FSRS.startOfDay(now) + FSRS.DAY + 4 * 3600 * 1000; Deck.setCard(Deck.pId(it), pc); }
        stats.known = (stats.known || 0) + 1;
        const nx = Deck.newQueue().find(x => !steps.some(z => z.intro === x.key));
        if (nx) steps.push({ intro: nx.key });
        i++; show();
      };
      $("#go").onclick = () => {
        const id = Deck.rId(it);
        if (!st.cards[id]) { Deck.setCard(id, FSRS.newCard()); Deck.countNew(); App.dayLog().new++; }
        steps.splice(Math.min(steps.length, i + 4), 0, { id });
        i++; show();
      };
      $("#go").focus();
    }

    function showRec(id, c, it) {
      const ear = st.settings.listenFirst;
      stage.innerHTML = `<div class="flash anim">${kindLine(it, ear ? "Escucha: ¿qué significa?" : "¿Qué significa?")}
        ${ear ? `<div class="front es" id="hid">Escucha</div>` : frontHtml(it)}
        <div class="row" style="justify-content:center"><button class="small ${ear ? "" : "ghost"}" data-say="${esc(sayText(it))}">▶ Escuchar</button></div>
        <form class="typein" id="rf" autocomplete="off"><input type="text" id="rin" placeholder="Escribe qué significa (opcional)" aria-label="Significado en español"><button class="primary" id="reveal">Mostrar <small style="opacity:.7">(Intro)</small></button></form>
        <div id="ans"></div>
        <div id="grades"></div></div>
        <p class="kbd">Escribe o di en voz alta qué significa y pulsa Intro. Luego compara y califica con honestidad.</p>`;
      wireSay();
      if (st.settings.autoplay || ear) Speech.speak(sayText(it));
      $("#rf").onsubmit = ev => {
        ev.preventDefault();
        if (phase !== "front") return;
        phase = "back";
        const guess = $("#rin").value.trim();
        if (ear) $("#hid").outerHTML = frontHtml(it);
        const m = guess ? meaningMatch(guess, it.es) : null;
        const vh = guess ? `<div class="verdict ${m ? "ok" : "warn"}">${m ? "Coincide con la traducción" : "No coincide con la traducción guardada: compara y decide tú"}</div>` : "";
        $("#ans").innerHTML = vh + (isFrase(it) ? answerBlock(it) : answerBlock(it).replace('<div class="big">' + deHtml(it.de) + "</div>", ""));
        $("#rin").readOnly = true; $("#reveal").remove(); wireSay(); grades(id, c, guess ? (m ? 3 : 1) : 0);
      };
      $("#rin").focus();
    }

    function showProd(id, c, it) {
      const cloze = isFrase(it) && it.cloze;
      const typing = st.settings.prodTyping || cloze;
      const expected = cloze ? it.cloze : Deck.answerOf(it.de);
      const hint = cloze ? "Escribe la palabra que falta." : it.type === "n" ? "Escribe el sustantivo con su artículo (der, die, das)." : it.type === "v" ? "Escribe el infinitivo." : "Escríbelo en alemán.";
      const gap = cloze ? clozeHtml(it.de, it.cloze) : "";
      stage.innerHTML = `<div class="flash anim">${kindLine(it, cloze ? "Completa la frase" : "¿Cómo se dice en alemán?")}
        ${cloze ? `<div class="front es" lang="de" style="font-size:clamp(22px,4vw,30px)">${gap}</div>${it.es ? `<div class="sub">«${esc(it.es)}»</div>` : ""}` : `<div class="front es">${esc(it.es)}</div>
        ${it.exEs ? `<div class="sub">«${esc(it.exEs)}»</div>` : ""}`}
        <div class="sub" style="font-size:14px">${hint}</div>
        ${typing ? `<form class="typein" id="f" autocomplete="off"><input type="text" id="in" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" aria-label="Tu respuesta"><button class="primary">Comprobar</button></form>${umlautBar()}` : `<button class="primary" id="reveal">Mostrar respuesta <small style="opacity:.7">(espacio)</small></button>`}
        <div id="ans"></div><div id="grades"></div></div>`;
      const reveal = sugg => {
        phase = "back";
        let vh = "";
        if (typing) {
          const v = VERDICT[verdict.level];
          vh = `<div class="verdict ${v[0]}">${v[1]}</div>${verdict.level !== "ok" && typed ? `<div class="diff" style="text-align:center;font-size:20px">${diffHtml(norm(typed), verdict.exp)}</div>` : ""}`;
        }
        $("#ans").innerHTML = vh + answerBlock(it);
        wireSay();
        Speech.speak(sayText(it));
        grades(id, c, sugg);
      };
      if (typing) {
        const inp = $("#in"); wireUmlauts(stage, inp); inp.focus();
        $("#f").onsubmit = e => {
          e.preventDefault();
          if (phase !== "front") return;
          typed = inp.value;
          verdict = check(typed, [expected]);
          inp.disabled = true; $("#f button").remove();
          $$("[data-u]", stage).forEach(b => b.closest(".umlauts").remove());
          reveal(VERDICT[verdict.level][2]);
        };
      } else {
        $("#reveal").onclick = () => { $("#reveal").remove(); reveal(0); };
        $("#reveal").focus();
      }
    }

    function showGram(id, c) {
      const ex = Deck.gramEx(id);
      if (!ex) { i++; return show(); }
      stage.innerHTML = `<div class="flash anim"><div class="kind"><span class="tag">Gramática · ${esc(ex.lesson.title)}</span><span class="tag lv">${esc(ex.lesson.level)}</span></div>
        ${ex.listen ? `<div class="front es">Escucha y escribe</div><div class="row" style="justify-content:center"><button data-say="${esc(ex.q)}">▶ Escuchar</button></div>` : `<div class="front es" style="font-size:clamp(22px,4vw,30px)">${esc(ex.q)}</div><div class="sub">${esc(ex.es)}</div>`}
        <form class="typein" id="f" autocomplete="off"><input type="text" id="in" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" aria-label="Tu respuesta"><button class="primary">Comprobar</button></form>${umlautBar()}
        <div id="ans"></div><div id="grades"></div></div>`;
      wireSay();
      if (ex.listen) Speech.speak(ex.q);
      const inp = $("#in"); wireUmlauts(stage, inp); inp.focus();
      $("#f").onsubmit = e => {
        e.preventDefault(); if (phase !== "front") return;
        phase = "back"; typed = inp.value;
        verdict = check(typed, ex.answers);
        inp.disabled = true; $("#f button").remove(); $(".umlauts", stage).remove();
        const v = VERDICT[verdict.level];
        $("#ans").innerHTML = `<div class="answer"><div class="verdict ${v[0]}">${v[1]}</div>
          ${verdict.level !== "ok" && typed ? `<div class="diff" style="font-size:20px">${diffHtml(norm(typed), verdict.exp)}</div>` : ""}
          <div class="big" style="font-size:26px">${esc(ex.answers[0])}</div>${ex.listen ? `<div>${esc(ex.es)}</div>` : ""}</div>`;
        grades(id, c, v[2]);
      };
    }

    function grades(id, c, sugg) {
      const pv = FSRS.preview(c, Date.now(), st.settings.retention);
      $("#grades").innerHTML = `<div class="grades">${[1, 2, 3, 4].map(g => `<button class="g${g}${g === sugg ? " sugg" : ""}" data-g="${g}">${GRADE[g]}<small>${pv[g]}</small></button>`).join("")}</div>
        <p class="kbd">Teclas 1–4 · Intro = ${sugg ? GRADE[sugg] : "Bien"}</p>`;
      $$("[data-g]", stage).forEach(b => b.onclick = () => answer(id, c, +b.dataset.g));
      stage.dataset.sugg = sugg || 3;
      const sb = $(".grades .sugg", stage) || $(".grades .g3", stage); if (sb) sb.focus({ preventScroll: true });
    }

    function answer(id, c, g) {
      const now = Date.now();
      const L = App.dayLog();
      const prev = { id, card: Object.assign({}, c), log: Object.assign({}, L), i, stepsLen: steps.length, pCard: null, pId: null };
      const res = FSRS.schedule(c, g, now, st.settings.retention);
      L.rev++; stats.n++;
      if (c.st === 2) {
        L.tot++; if (g > 1) L.ok++;
        const pk = Deck.parseId(id), kk = pk.kind === "g" ? "G" : pk.dir === "p" ? "P" : "R";
        L["tot" + kk] = (L["tot" + kk] || 0) + 1; if (g > 1) L["ok" + kk] = (L["ok" + kk] || 0) + 1;
      }
      if (g > 1) stats.ok++;
      Deck.setCard(id, res.card);
      const p = Deck.parseId(id);
      /* Al consolidar el reconocimiento, se crea la tarjeta de producción para mañana. */
      const itm = p.kind !== "g" ? Deck.item(Deck.keyFromId(id)) : null;
      if (itm && Deck.hasProd(itm) && p.dir === "r" && !res.again) {
        const pid = id.replace(/:r$/, ":p");
        if (!st.cards[pid]) {
          const pc = FSRS.newCard(); pc.due = FSRS.startOfDay(now) + FSRS.DAY + 4 * 3600 * 1000;
          prev.pId = pid; Deck.setCard(pid, pc);
        }
      }
      if (res.again) steps.splice(Math.min(steps.length, i + (g === 1 ? 4 : 8)), 0, { id });
      undo = prev;
      i++; show();
    }

    $("#undo").onclick = () => {
      if (!undo) return;
      Deck.setCard(undo.id, undo.card);
      if (undo.pId) { delete st.cards[undo.pId]; Store.touch(undo.pId); }
      Object.assign(App.dayLog(), undo.log); Store.touch("meta");
      if (steps.length > undo.stepsLen) {
        for (let k = steps.length - 1; k > undo.i; k--) if (steps[k].id === undo.id) { steps.splice(k, 1); break; }
      }
      i = undo.i; stats.n = Math.max(0, stats.n - 1); undo = null; show();
    };

    function finish() {
      const min = Math.round((Date.now() - stats.start) / 60000);
      const c = Deck.counts("vocab");
      stage.innerHTML = `<div class="flash" style="text-align:center;justify-content:center"><h2>Sesión terminada</h2>
        <div class="grid3" style="margin:16px 0"><div class="stat"><b>${stats.n}</b><span>respuestas</span></div><div class="stat"><b>${stats.n ? Math.round(stats.ok / stats.n * 100) : 0} %</b><span>acertadas</span></div><div class="stat"><b>${min}</b><span>minutos</span></div>${stats.known ? `<div class="stat"><b>${stats.known}</b><span>ya sabidas</span></div>` : ""}</div>
        <div class="row" style="justify-content:center">${c.total ? `<button class="primary" id="again">Seguir (${c.total})</button>` : ""}<a class="btn ${c.total ? "" : "primary"}" href="#hoy">Volver a Hoy</a></div></div>`;
      const a = $("#again"); if (a) a.onclick = () => { App.sub.reviewFilter = filter; App.render(); };
      paintCounts();
    }

    function wireSay() { App.wireSay(stage); }

    /* Comparación flexible del significado en español (sin tildes, artículos ni signos). */
    function meaningMatch(guess, es) {
      const n = x => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[¡!¿?.«»"]/g, " ")
        .replace(/\b(el|la|los|las|un|una|unos|unas|lo|a|de|se)\b/g, " ").replace(/\s+/g, " ").trim();
      const g = n(guess); if (g.length < 2) return false;
      return es.split(/[,;/()]|\by\b|\bo\b/).map(n).filter(x => x.length > 1).some(m => m === g || (g.length >= 4 && (m.includes(g) || g.includes(m))) || (m.length >= 5 && lev(m, g) <= 2));
    }
    const onKey = e => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !e.target.disabled) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (phase === "front" && (e.key === "s" || e.key === "S") && $("#known")) { e.preventDefault(); $("#known").click(); return; }
      if (phase === "front" && (e.key === " " || e.key === "Enter")) {
        const b = $("#go") || $("#reveal"); if (b) { e.preventDefault(); b.click(); }
      } else if (phase === "back") {
        if (["1", "2", "3", "4"].includes(e.key)) { e.preventDefault(); const b = $(`[data-g="${e.key}"]`, stage); if (b) b.click(); }
        else if (e.key === "Enter" || e.key === " ") { if (document.activeElement && document.activeElement.dataset && document.activeElement.dataset.g) return; e.preventDefault(); const b = $(`[data-g="${stage.dataset.sugg || 3}"]`, stage); if (b) b.click(); }
      }
      if (e.key === "p" || e.key === "P") { const b = $("[data-say]", stage); if (b) b.click(); }
      if ((e.key === "l" || e.key === "L") && phase !== "front") { const b = $("[data-slow]", stage); if (b) b.click(); }
    };
    document.addEventListener("keydown", onKey);
    App.cleanup = () => document.removeEventListener("keydown", onKey);
    show();
  };

  /* ---------- Vista: vocabulario ---------- */
  App.views.vocabulario = function (main) {
    const st = Store.state;
    const f = App.sub.vf || (App.sub.vf = { q: "", level: "", type: "", state: "", limit: 120 });
    main.innerHTML = `
<div class="view-head"><div><h1>Vocabulario</h1><p>${Deck.vocab.length} palabras de nivel A1–B1 con artículo, plural o formas verbales y un ejemplo. Puedes añadir las tuyas.</p></div>
<button class="primary" id="add" style="margin-left:auto">Añadir palabra</button></div>
<div class="row" style="margin-bottom:14px">
  <input type="search" id="q" placeholder="Buscar en alemán o en español" value="${esc(f.q)}" style="flex:2 1 220px" aria-label="Buscar">
  <select id="lv" style="flex:1 1 110px" aria-label="Nivel"><option value="">Todos los niveles</option>${["A1", "A2", "B1", "Mío"].map(l => `<option ${f.level === l ? "selected" : ""}>${l}</option>`).join("")}</select>
  <select id="ty" style="flex:1 1 140px" aria-label="Tipo"><option value="">Todos los tipos</option>${Object.entries(Deck.TYPE_ES).map(([k, v]) => `<option value="${k}" ${f.type === k ? "selected" : ""}>${v}</option>`).join("")}</select>
  <select id="stt" style="flex:1 1 140px" aria-label="Estado"><option value="">Cualquier estado</option><option value="new" ${f.state === "new" ? "selected" : ""}>Sin ver</option><option value="learn" ${f.state === "learn" ? "selected" : ""}>Aprendiendo</option><option value="rev" ${f.state === "rev" ? "selected" : ""}>En repaso</option><option value="sus" ${f.state === "sus" ? "selected" : ""}>Suspendidas</option></select>
</div>
<p class="muted" id="cnt"></p>
<ul class="list" id="list"></ul>
<div class="row" style="justify-content:center;margin-top:16px"><button id="moreBtn" hidden>Ver más</button></div>`;

    function state(it) {
      const c = st.cards[Deck.rId(it)];
      if (!c) return "new"; if (c[7]) return "sus"; return c[6] === 2 ? "rev" : "learn";
    }
    const LBL = { new: "Sin ver", learn: "Aprendiendo", rev: "En repaso", sus: "Suspendida" };
    function list() {
      const q = f.q.toLowerCase().trim();
      const all = Deck.customItems().concat(Deck.vocab);
      const res = all.filter(it => (!f.level || it.level === f.level) && (!f.type || it.type === f.type) && (!f.state || state(it) === f.state) &&
        (!q || it.de.toLowerCase().includes(q) || it.es.toLowerCase().includes(q)));
      $("#cnt").textContent = res.length + " resultados";
      $("#list").innerHTML = res.slice(0, f.limit).map(it => {
        const s = state(it), c = Deck.card(Deck.rId(it));
        const due = c && c.st === 2 ? new Date(c.due).toLocaleDateString("es-ES", { day: "numeric", month: "short" }) : "";
        return `<li><button class="wrow" data-k="${esc(it.key)}"><span class="w">${deHtml(it.de)}</span><span class="es">${esc(it.es)}</span><span class="tag">${LBL[s]}${due ? " · " + due : ""}</span></button></li>`;
      }).join("");
      $("#moreBtn").hidden = res.length <= f.limit;
      $$("[data-k]").forEach(b => b.onclick = () => detail(b.dataset.k));
    }
    $("#q").oninput = e => { f.q = e.target.value; f.limit = 120; list(); };
    $("#lv").onchange = e => { f.level = e.target.value; list(); };
    $("#ty").onchange = e => { f.type = e.target.value; list(); };
    $("#stt").onchange = e => { f.state = e.target.value; list(); };
    $("#moreBtn").onclick = () => { f.limit += 200; list(); };
    $("#add").onclick = addWord;
    list();

    function detail(key) {
      const it = Deck.item(key); if (!it) return;
      const rid = Deck.rId(it), pid = Deck.pId(it);
      const r = Deck.card(rid), p = Deck.card(pid);
      const info = c => !c ? "—" : c.st === 2 ? `próximo repaso ${new Date(c.due).toLocaleDateString("es-ES")} · estabilidad ${FSRS.fmtDays(Math.max(1, Math.round(c.s)))}` : "aprendiendo";
      App.modal(`<div class="row" style="justify-content:space-between"><span class="tag lv">${esc(it.level)}</span><span class="tag">${esc(Deck.TYPE_ES[it.type] || "")}</span></div>
        <h2 style="margin-top:10px;font-size:32px">${deHtml(it.de)}</h2>
        ${it.info ? `<p class="forms">${esc(it.info)}</p>` : ""}<p style="font-size:20px">${esc(it.es)}</p>
        ${it.ex ? `<p>${esc(it.ex)}<br><span class="muted">${esc(it.exEs)}</span></p>` : ""}
        <div class="row"><button class="small" id="dSay">▶ Palabra</button>${it.ex ? '<button class="small" id="dSayEx">▶ Ejemplo</button>' : ""}</div>
        <hr><p class="muted" style="font-size:15px">Reconocer: ${info(r)}<br>Escribir: ${info(p)}</p>
        <div class="row">${!r ? '<button class="primary" id="dLearn">Aprender ahora</button>' : ""}${r ? `<button id="dSus">${r.sus ? "Reactivar" : "Suspender"}</button><button id="dReset">Reiniciar</button>` : ""}${it.custom ? '<button id="dDel" style="color:var(--bad);border-color:var(--bad)">Eliminar</button>' : ""}<button id="dX">Cerrar</button></div>`, (box, close) => {
        $("#dSay", box).onclick = () => Speech.speak(Deck.answerOf(it.de));
        const se = $("#dSayEx", box); if (se) { se.onclick = () => Speech.speak(it.ex); se.insertAdjacentHTML("afterend", '<button class="small" id="dSlow">Ejemplo lento</button>'); $("#dSlow", box).onclick = () => Speech.speak(it.ex, { slow: true }); }
        $("#dX", box).onclick = close;
        const L = $("#dLearn", box); if (L) L.onclick = () => {
          const c = FSRS.newCard(); c.due = Date.now(); Deck.setCard(rid, c); App.dayLog().new++; Store.touch("meta");
          close(); App.toast("Añadida al repaso de hoy"); list();
        };
        const S = $("#dSus", box); if (S) S.onclick = () => {
          for (const id of [rid, pid]) { const c = Deck.card(id); if (c) { c.sus = c.sus ? 0 : 1; Deck.setCard(id, c); } }
          close(); list();
        };
        const R = $("#dReset", box); if (R) R.onclick = () => { delete st.cards[rid]; delete st.cards[pid]; Store.touch(rid); Store.touch(pid); close(); list(); };
        const D = $("#dDel", box); if (D) D.onclick = () => {
          st.custom = st.custom.filter(c => "u:" + c.n !== it.key); delete st.cards[rid]; delete st.cards[pid];
          Store.touch("meta"); Store.touch(rid); close(); list();
        };
      });
    }
  };

  /* Añadir palabra propia (también desde el lector) */
  function addWord(pre) {
    pre = pre && pre.de ? pre : {};
    App.modal(`<h2>Añadir palabra</h2><p class="muted">Entrará en tu repaso como cualquier otra. Los sustantivos, con artículo.</p>
      <form id="aw" class="grid2" style="grid-template-columns:1fr 1fr;gap:12px">
        <div><label for="awT">Tipo</label><select id="awT">${Object.entries(Deck.TYPE_ES).map(([k, v]) => `<option value="${k}" ${pre.type === k ? "selected" : ""}>${v}</option>`).join("")}</select></div>
        <div><label for="awD">Alemán</label><input id="awD" type="text" required lang="de" value="${esc(pre.de || "")}" placeholder="der Tisch"></div>
        <div><label for="awI">Plural o formas</label><input id="awI" type="text" lang="de" value="${esc(pre.info || "")}" placeholder="die Tische"></div>
        <div><label for="awE">Español</label><input id="awE" type="text" required value="${esc(pre.es || "")}" placeholder="la mesa"></div>
        <div style="grid-column:1/-1"><label for="awX">Ejemplo en alemán (opcional)</label><input id="awX" type="text" lang="de" value="${esc(pre.ex || "")}"></div>
        <div style="grid-column:1/-1"><label for="awY">Traducción del ejemplo (opcional)</label><input id="awY" type="text" value="${esc(pre.exEs || "")}"></div>
        <div class="row" style="grid-column:1/-1"><button class="primary">Guardar</button><button type="button" id="awX2">Cancelar</button></div>
      </form>`, (box, close) => {
      $("#awX2", box).onclick = close;
      $("#aw", box).onsubmit = e => {
        e.preventDefault();
        const st = Store.state;
        const de = $("#awD", box).value.trim(), es = $("#awE", box).value.trim();
        if (!de || !es) return;
        const n = (st.custom.reduce((m, c) => Math.max(m, c.n), 0) || 0) + 1;
        const ty = $("#awT", box).value;
        if (ty === "frase") { close(); return saveSentence({ de, es }); }
        st.custom.push({ n, type: ty, de, info: $("#awI", box).value.trim(), es, ex: $("#awX", box).value.trim(), exEs: $("#awY", box).value.trim() });
        Store.touch("meta"); close(); App.toast("Palabra añadida: saldrá entre las nuevas"); if (App.current === "vocabulario") App.render();
      };
    });
  }
  App.addWord = addWord;

  /* ---------- Texto con palabras pulsables ---------- */
  function wordsHtml(t) {
    return String(t || "").split(/([A-Za-zÄÖÜäöüß]+)/).map((w, i) => i % 2 ? `<span class="wd">${esc(w)}</span>` : esc(w)).join("");
  }
  App.wordsHtml = wordsHtml;

  /* Ventana de diccionario junto a una palabra */
  function closePops() { $$(".pop").forEach(p => p.parentNode && p.parentNode.removeChild(p)); }
  App.closePops = closePops;
  function wordPop(el, word, sentence, glossText) {
    closePops();
    const it = Deck.lookup(word);
    const st = Store.state;
    const known = it && !it.pseudo && (st.cards[Deck.rId(it)]);
    const p = document.createElement("div"); p.className = "pop"; p.setAttribute("role", "dialog");
    const enc = encodeURIComponent(word);
    p.innerHTML = `<b style="font-size:17px">${esc(word)}</b>
      ${glossText ? `<div>${esc(glossText)}</div>` : ""}
      ${it ? `<div style="margin-top:4px">${it.pseudo || (it.de.toLowerCase() === word.toLowerCase() && !it.info) ? "" : `<span style="opacity:.75">${esc(it.de)}${it.info ? " · " + esc(it.info) : ""}</span><br>`}${esc(it.es)}</div>` : (glossText ? "" : `<div style="opacity:.8">No está en el vocabulario de la app.</div>`)}
      <div class="row" style="margin-top:10px;gap:6px">
        <button class="small" data-a="w">▶ Palabra</button>${sentence ? '<button class="small" data-a="s">▶ Frase</button><button class="small" data-a="sl">Frase lenta</button>' : ""}
        ${it && !it.pseudo && !known ? '<button class="small yellow" data-a="learn">Aprender</button>' : ""}
        ${it && !it.pseudo && known ? '<span class="tag">Ya en tu repaso</span>' : ""}
        ${sentence ? '<button class="small yellow" data-a="save">Guardar frase</button>' : ""}
      </div>
      <div style="margin-top:8px;font-size:14px"><a href="https://es.pons.com/traducción/alemán-español/${enc}" target="_blank" rel="noopener">PONS</a> · <a href="https://www.dwds.de/wb/${enc}" target="_blank" rel="noopener">DWDS</a> · <a href="https://de.wiktionary.org/wiki/${enc}" target="_blank" rel="noopener">Wiktionary</a></div>`;
    document.body.appendChild(p);
    const r = el.getBoundingClientRect();
    p.style.left = Math.max(8, Math.min(window.innerWidth - p.offsetWidth - 8, r.left)) + "px";
    p.style.top = Math.max(8, (r.bottom + 8 + p.offsetHeight > window.innerHeight ? r.top - p.offsetHeight - 8 : r.bottom + 8)) + "px";
    p.addEventListener("click", e => {
      const a = e.target.closest("[data-a]"); if (!a) return;
      const act = a.dataset.a;
      if (act === "w") Speech.speak(it && !it.pseudo && it.type === "n" ? Deck.answerOf(it.de) : word);
      if (act === "s") Speech.speak(sentence);
      if (act === "sl") Speech.speak(sentence, { slow: true });
      if (act === "learn") { const c = FSRS.newCard(); c.due = Date.now(); Deck.setCard(Deck.rId(it), c); App.dayLog().new++; Store.touch("meta"); App.toast("Añadida: «" + it.de + "» sale en tu próximo repaso"); closePops(); }
      if (act === "save") { closePops(); saveSentence({ de: sentence, cloze: word, source: App.sub.source || "" }); }
    });
    setTimeout(() => document.addEventListener("click", function off(ev) { if (!p.contains(ev.target)) { closePops(); document.removeEventListener("click", off); } }), 0);
  }
  App.wordPop = wordPop;

  /* Guardar una frase como tarjeta (comprensión + hueco opcional) */
  function saveSentence(o) {
    App.modal(`<h2>Guardar frase</h2><p class="muted">Aprender palabras dentro de frases reales que has entendido. Si marcas una palabra, también tendrás que escribirla en el hueco.</p>
      <label for="ssD">Frase en alemán</label><textarea id="ssD" lang="de" style="min-height:80px">${esc(o.de || "")}</textarea>
      <div class="grid2" style="grid-template-columns:1fr 1fr;gap:12px;margin-top:10px">
        <div><label for="ssC">Palabra del hueco (opcional)</label><input id="ssC" type="text" lang="de" value="${esc(o.cloze || "")}"></div>
        <div><label for="ssE">Traducción (opcional)</label><input id="ssE" type="text" value="${esc(o.es || "")}"></div>
      </div>
      <p id="ssMsg" class="muted" style="font-size:14px"></p>
      <div class="row" style="margin-top:8px"><button class="primary" id="ssOk">Guardar</button>${Speech.hasAI ? '<button id="ssAI">Traducir con IA</button>' : ""}<button id="ssX">Cancelar</button></div>`, (box, close) => {
      $("#ssX", box).onclick = close;
      const ai = $("#ssAI", box);
      if (ai) ai.onclick = async () => {
        ai.disabled = true; $("#ssMsg", box).textContent = "Traduciendo…";
        try {
          const t = await Speech.ask("Traduce al español de España esta frase alemana. Devuelve solo la traducción, sin comillas ni comentarios:\n" + $("#ssD", box).value.trim(), { modelTier: "quick" });
          $("#ssE", box).value = String(t || "").trim().replace(/^["«]|["»]$/g, ""); $("#ssMsg", box).textContent = "";
        } catch (e) { $("#ssMsg", box).textContent = "No se ha podido traducir."; }
        ai.disabled = false;
      };
      $("#ssOk", box).onclick = () => {
        const de = $("#ssD", box).value.trim(); const cz = $("#ssC", box).value.trim();
        if (!de) return;
        if (cz && !de.toLowerCase().includes(cz.toLowerCase())) { $("#ssMsg", box).textContent = "La palabra del hueco tiene que aparecer en la frase."; return; }
        Deck.addSentence({ de, cloze: cz, es: $("#ssE", box).value.trim(), source: o.source });
        close(); App.toast("Frase guardada: saldrá entre las nuevas");
      };
    });
  }
  App.saveSentence = saveSentence;
})();
