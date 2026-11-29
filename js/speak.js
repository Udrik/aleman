/* Hablar: tutor de conversación con IA, corrección de textos, sombra y clases. */
(function () {
  const { $, $$, esc } = App;
  const TABS = [["tutor", "Tutor de conversación"], ["escribir", "Corregir un texto"], ["pron", "Pronunciación"], ["sombra", "Sombra"], ["clase", "Clase con profesor"]];
  const chats = {}; // historial por escenario, solo en esta visita

  const WRITING = {
    A1: ["Preséntate: nombre, origen, trabajo y aficiones (5 frases).", "Describe tu piso o tu casa.", "¿Qué haces un día normal? Escribe tu rutina.", "Escribe un mensaje a un amigo para quedar el sábado."],
    A2: ["Cuenta qué hiciste el fin de semana pasado (Perfekt).", "Describe tus últimas vacaciones.", "Escribe un correo a tu casero: la calefacción no funciona.", "¿Qué te gustaba hacer de niño? (Präteritum de sein/haben y modales)"],
    B1: ["¿Teletrabajo u oficina? Da tu opinión con argumentos.", "Escribe una reclamación por un pedido que llegó roto.", "¿Qué harías si te tocara la lotería? (Konjunktiv II)", "Describe las ventajas y desventajas de vivir en una gran ciudad."]
  };

  App.views.hablar = function (main) {
    const tab = App.sub.speakTab || "tutor";
    main.innerHTML = `
<div class="view-head"><div><h1>Hablar</h1><p>Producir y recibir corrección. Pide siempre que te corrijan: la corrección explícita y las pistas para autocorregirte son lo que más aporta.</p></div></div>
<div class="chips" role="tablist" style="margin-bottom:18px">${TABS.map(([k, t]) => `<button class="chip" role="tab" data-tab="${k}" aria-pressed="${k === tab}">${t}</button>`).join("")}</div>
<div id="pane"></div>`;
    $$("[data-tab]", main).forEach(b => b.onclick = () => { App.sub.speakTab = b.dataset.tab; App.render(); });
    const pane = $("#pane");
    ({ tutor, escribir, sombra, clase, pron: App.pronView })[tab](pane);
  };

  function noAI(pane, what) {
    const sc = window.DATA_SCENARIOS || [];
    const lv = Store.state.settings.level;
    const prompt = `Actúa como mi tutor de alemán. Mi nivel es ${lv}. Habla conmigo solo en alemán sencillo de nivel ${lv}, con frases cortas. Después de cada mensaje mío, corrige mis errores en español (forma correcta + explicación breve) y luego continúa la conversación con una pregunta. Escenario: ${what || sc[0].title}.`;
    pane.innerHTML = `<div class="card"><h2>El tutor con IA solo funciona dentro de Claude</h2>
      <p>Abre esta app desde claude.ai para conversar con corrección automática. Mientras tanto, copia este guion y pégalo en cualquier asistente de IA:</p>
      <textarea id="pr" readonly style="min-height:140px">${esc(prompt)}</textarea>
      <div class="row" style="margin-top:10px"><button class="primary" id="cp">Copiar guion</button><button id="tm">Iniciar temporizador de conversación</button></div></div>`;
    $("#cp").onclick = async () => { try { await navigator.clipboard.writeText(prompt); App.toast("Guion copiado"); } catch (e) { $("#pr").select(); App.toast("Selecciona y copia el texto"); } };
    $("#tm").onclick = () => { App.startTimer("speak", "Conversación"); };
  }

  /* ---------- Tutor ---------- */
  function tutor(pane) {
    const st = Store.state, lv = st.settings.level;
    const SC = window.DATA_SCENARIOS || [];
    const scId = App.sub.scenario || "libre";
    const sc = SC.find(s => s.id === scId) || SC[0];
    if (!Speech.hasAI) return noAI(pane, sc.title);
    const hist = chats[sc.id] || (chats[sc.id] = [{ role: "ai", text: sc.start, es: "" }]);
    pane.innerHTML = `
<div class="row" style="margin-bottom:12px"><label for="scn" style="margin:0">Situación</label>
<select id="scn" style="max-width:360px">${SC.map(s => `<option value="${s.id}" ${s.id === sc.id ? "selected" : ""}>${esc(s.title)} (${s.level})</option>`).join("")}</select>
<button class="small ghost" id="reset">Reiniciar</button></div>
<div class="card"><div class="chat" id="chat" aria-live="polite"></div>
<form class="composer" id="cf"><textarea id="msg" lang="de" placeholder="Escribe en alemán… (Intro para enviar)" aria-label="Tu mensaje"></textarea>
${Speech.canDictate() ? '<button type="button" class="icon-btn mic" id="mic" aria-label="Dictar">Dictar</button>' : ""}<button class="primary" id="send">Enviar</button></form>
${App.umlautBar()}
<p class="muted" style="font-size:14px;margin:8px 0 0">El tutor responde en alemán de nivel ${lv} y corrige cada mensaje tuyo en español. ${Speech.canDictate() ? "Con «Dictar» puedes hablar en vez de escribir." : ""}</p></div>`;
    const chat = $("#chat"), msg = $("#msg");
    App.wireUmlauts(pane, msg);
    $("#scn").onchange = e => { App.sub.scenario = e.target.value; App.render(); };
    $("#reset").onclick = () => { delete chats[sc.id]; App.render(); };

    function paint() {
      chat.innerHTML = hist.map((m, i) => {
        if (m.role === "ai") return `<div class="msg ai"><div lang="de" data-sent="${i}">${App.wordsHtml(m.text)}</div>${m.es ? `<div class="tr" hidden data-tr="${i}">${esc(m.es)}</div>` : ""}<div class="acts"><button class="ghost" data-say="${i}">▶ Escuchar</button><button class="ghost" data-sayslow="${i}">Lento</button>${m.es ? `<button class="ghost" data-show="${i}">Traducir</button>` : ""}</div></div>`;
        if (m.role === "me") return `<div class="msg me" lang="de">${esc(m.text)}</div>`;
        if (m.role === "corr") return `<div class="corr ${m.ok ? "good" : ""}">${m.ok ? "<b>Correcto.</b> " : `<b>Mejor así:</b> <span lang="de">${esc(m.fixed)}</span><br>`}${esc(m.why || "")}${!m.ok && m.fixed ? `<div class="row" style="gap:6px;margin-top:6px"><button class="small ghost" data-fsay="${i}">▶</button><button class="small ghost" data-fsave="${i}">Guardar como tarjeta</button></div>` : ""}</div>`;
        if (m.role === "wait") return `<div class="msg ai muted">Escribiendo…</div>`;
        if (m.role === "err") return `<div class="corr">${esc(m.text)}</div>`;
        return "";
      }).join("");
      chat.scrollTop = chat.scrollHeight;
      $$("[data-say]", chat).forEach(b => b.onclick = () => Speech.speak(hist[+b.dataset.say].text, { gender: sc.g }));
      $$("[data-sayslow]", chat).forEach(b => b.onclick = () => Speech.speak(hist[+b.dataset.sayslow].text, { gender: sc.g, slow: true }));
      $$("[data-show]", chat).forEach(b => b.onclick = () => { const t = $(`[data-tr="${b.dataset.show}"]`, chat); t.hidden = !t.hidden; });
      $$("[data-fsay]", chat).forEach(b => b.onclick = () => Speech.speak(hist[+b.dataset.fsay].fixed));
      $$("[data-fsave]", chat).forEach(b => b.onclick = () => { const m = hist[+b.dataset.fsave]; App.saveSentence({ de: m.fixed, es: m.fixedEs || "", source: "Tutor: " + sc.title }); });
      $$(".msg.ai .wd", chat).forEach(w => w.onclick = ev => { ev.stopPropagation(); const k = +w.closest("[data-sent]").dataset.sent; App.wordPop(w, w.textContent, hist[k].text); });
    }
    paint();

    let busy = false;
    async function send() {
      const text = msg.value.trim();
      if (!text || busy) return;
      busy = true; $("#send").disabled = true;
      msg.value = ""; App.activity("speak");
      hist.push({ role: "me", text }); hist.push({ role: "wait" }); paint();
      const convo = hist.filter(m => m.role === "me" || m.role === "ai").slice(-12).map(m => (m.role === "me" ? "ALUMNO: " : "TÚ: ") + m.text).join("\n");
      const prompt = `Eres ${sc.role}. Estás practicando alemán con un alumno hispanohablante de nivel ${lv} (MCER). Situación: ${sc.title}.
Reglas:
- Responde SOLO en alemán de nivel ${lv}: frases cortas, vocabulario frecuente, 1–3 frases, y termina normalmente con una pregunta para que el alumno siga hablando.
- Mantente en tu papel.
- Evalúa el ÚLTIMO mensaje del alumno: si tiene errores de gramática, vocabulario u ortografía (incluidos artículos, mayúsculas de sustantivos, orden del verbo, umlauts), da la versión corregida completa y una explicación breve en español de España (máx. 2 frases). Si es correcto pero poco natural, da una versión más natural. Si es correcto, ok=true.
Conversación hasta ahora:
${convo}
Devuelve SOLO un objeto JSON válido, sin texto adicional:
{"ok": true|false, "fixed": "frase corregida en alemán o cadena vacía", "fixed_es": "traducción al español de la frase corregida o cadena vacía", "why": "explicación en español o cadena vacía", "reply": "tu respuesta en alemán", "reply_es": "traducción al español de tu respuesta"}`;
      try {
        const out = await Speech.ask(prompt, { modelTier: "default" });
        const j = Speech.parseJSON(out);
        hist.pop();
        if (j && j.reply) {
          hist.push({ role: "corr", ok: !!j.ok && !j.fixed, fixed: String(j.fixed || ""), fixedEs: String(j.fixed_es || ""), why: String(j.why || "") });
          hist.push({ role: "ai", text: String(j.reply), es: String(j.reply_es || "") });
          if (Store.state.settings.autoplay) Speech.speak(String(j.reply), { gender: sc.g });
        } else {
          hist.push({ role: "ai", text: String(out || "").slice(0, 800), es: "" });
        }
      } catch (e) {
        hist.pop();
        const code = e && e.code;
        hist.push({ role: "err", text: code === "rate_limited" ? "Demasiadas peticiones seguidas. Espera un momento y vuelve a intentarlo." : code === "not_granted" ? "No se ha concedido permiso para usar el tutor." : "No se ha podido contactar con el tutor. Inténtalo de nuevo." });
        if (code === "not_granted") Speech.disableAI();
      }
      busy = false; $("#send").disabled = false; App.activity("speak"); paint(); msg.focus();
    }
    $("#cf").onsubmit = e => { e.preventDefault(); send(); };
    msg.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } });
    const mic = $("#mic");
    if (mic) {
      let ctl = null, base = "";
      mic.onclick = () => {
        if (ctl) { ctl.stop(); return; }
        base = msg.value ? msg.value.trim() + " " : "";
        ctl = Speech.dictate({
          partial: t => { msg.value = base + t; },
          final: t => { base = base + t + " "; msg.value = base; },
          state: (on, reason) => {
            mic.classList.toggle("on", on); mic.textContent = on ? "Parar" : "Dictar";
            if (!on) { ctl = null; if (reason && !["stopped", "viewer_stopped", "hidden"].includes(reason)) App.toast(reason === "not_granted" ? "Sin permiso de micrófono" : "Dictado no disponible"); }
          }
        });
      };
    }
    App.cleanup = () => { };
  }

  /* ---------- Corregir texto ---------- */
  function escribir(pane) {
    const lv = Store.state.settings.level;
    const ideas = WRITING[lv] || WRITING.A1;
    const idea = ideas[new Date().getDate() % ideas.length];
    pane.innerHTML = `<div class="grid2" style="align-items:start">
      <div class="card"><h2>Escribe</h2><p class="muted">Tema de hoy (${lv}): <b>${esc(idea)}</b></p>
        <textarea id="tx" lang="de" placeholder="Schreib hier…" style="min-height:220px"></textarea>${App.umlautBar()}
        <div class="row" style="margin-top:10px"><button class="primary" id="go" ${Speech.hasAI ? "" : "disabled"}>Corregir</button><span class="muted" id="wc">0 palabras</span></div>
        ${Speech.hasAI ? "" : '<p class="muted" style="font-size:14px">La corrección automática funciona dentro de Claude. Fuera, pide la corrección a tu profesor o en HelloTalk.</p>'}</div>
      <div class="card" id="out"><h2>Corrección</h2><p class="muted">Aquí verás tu texto corregido, cada error explicado y una valoración.</p></div></div>`;
    const tx = $("#tx"); App.wireUmlauts(pane, tx);
    tx.oninput = () => { $("#wc").textContent = (tx.value.trim().split(/\s+/).filter(Boolean).length) + " palabras"; App.activity("speak"); };
    $("#go").onclick = async () => {
      const text = tx.value.trim(); if (!text) return;
      $("#go").disabled = true; $("#out").innerHTML = "<h2>Corrección</h2><p class='muted'>Corrigiendo…</p>";
      const prompt = `Eres profesor de alemán. Corrige este texto de un alumno hispanohablante de nivel ${lv}. Tema: «${idea}».
Devuelve SOLO JSON válido:
{"corrected":"texto completo corregido en alemán","errors":[{"wrong":"fragmento erróneo","right":"corrección","why":"explicación breve en español de España"}],"comment":"valoración general en español (2-3 frases), con un punto fuerte y una prioridad de mejora","level":"nivel MCER estimado del texto"}
Texto del alumno:
"""${text.slice(0, 4000)}"""`;
      try {
        const j = Speech.parseJSON(await Speech.ask(prompt, { modelTier: "default" }));
        if (!j) throw { code: "parse" };
        const errs = Array.isArray(j.errors) ? j.errors : [];
        $("#out").innerHTML = `<h2>Corrección</h2><p lang="de" style="font-size:18px">${esc(j.corrected)}</p><button class="small ghost" id="sayc">▶ Escuchar</button>
          <h3 style="margin-top:16px">${errs.length} ${errs.length === 1 ? "error" : "errores"}</h3>
          <ul style="padding-left:18px">${errs.map(e => `<li style="margin:6px 0"><span class="bad" style="text-decoration:line-through">${esc(e.wrong)}</span> → <b class="ok">${esc(e.right)}</b><br><span class="muted">${esc(e.why)}</span></li>`).join("")}</ul>
          <div class="soft"><b>Valoración</b>${j.level ? ` <span class="tag lv">${esc(j.level)}</span>` : ""}<p style="margin:6px 0 0">${esc(j.comment)}</p></div>`;
        $("#sayc").onclick = () => Speech.speak(String(j.corrected || ""));
      } catch (e) {
        $("#out").innerHTML = `<h2>Corrección</h2><p class="bad">${e && e.code === "rate_limited" ? "Demasiadas peticiones. Espera un momento." : "No se ha podido corregir. Inténtalo de nuevo."}</p>`;
      }
      $("#go").disabled = false; App.activity("speak");
    };
  }

  /* ---------- Sombra ---------- */
  function sombra(pane) {
    const st = Store.state;
    /* Frases de palabras que ya estás aprendiendo; si aún no hay, del nivel actual. */
    let pool = Deck.vocab.filter(v => st.cards["v:" + v.key + ":r"] && v.ex);
    if (pool.length < 10) pool = Deck.vocab.filter(v => v.level === st.settings.level && v.ex);
    let item = pool[Math.floor(Math.random() * pool.length)];
    let ctl = null;
    function paint(result) {
      pane.innerHTML = `<div class="study"><div class="flash">
        <div class="kind"><span class="tag">Escucha · repite a la vez · compara</span><span class="tag lv">${esc(item.level)}</span></div>
        <div class="front es" lang="de" style="font-size:clamp(24px,4.5vw,34px)">${esc(item.ex)}</div>
        <div class="sub">${esc(item.exEs)}</div>
        <div class="row" style="justify-content:center"><button class="primary" id="p1">▶ Normal</button><button id="p2">▶ Lento</button>${Speech.canDictate() ? '<button id="rec" class="mic">Grabar y comparar</button>' : ""}</div>
        <div id="res">${result || ""}</div>
        <div class="row" style="justify-content:center"><button class="ghost" id="nx">Otra frase</button><button class="ghost" id="ok">Hecha (+1)</button></div></div>
        <p class="kbd">Técnica: escucha una vez, luego repite en voz alta a la vez que el audio, imitando ritmo y entonación. ${Speech.canDictate() ? "Al grabar, se compara lo reconocido con la frase." : ""}</p></div>`;
      $("#p1").onclick = () => { Speech.speak(item.ex); App.activity("speak"); };
      $("#p2").onclick = () => { Speech.speak(item.ex, { slow: true }); App.activity("speak"); };
      $("#nx").onclick = () => { item = pool[Math.floor(Math.random() * pool.length)]; paint(); };
      $("#ok").onclick = () => { st.shadow.done = (st.shadow.done || 0) + 1; Store.touch("meta"); App.activity("speak"); item = pool[Math.floor(Math.random() * pool.length)]; paint(); App.toast("Frases practicadas: " + st.shadow.done); };
      const rec = $("#rec");
      if (rec) rec.onclick = () => {
        if (ctl) { ctl.stop(); return; }
        let heard = "";
        ctl = Speech.dictate({
          partial: t => { $("#res").innerHTML = `<p class="muted" style="text-align:center">${esc(t)}</p>`; },
          final: t => { heard += (heard ? " " : "") + t; },
          state: (on, reason) => {
            rec.classList.toggle("on", on); rec.textContent = on ? "Parar" : "Grabar y comparar";
            if (!on) { ctl = null; App.activity("speak"); if (heard) $("#res").innerHTML = compare(heard, item.ex); else if (reason && !["stopped", "viewer_stopped", "hidden"].includes(reason)) App.toast("Dictado no disponible"); }
          }
        });
      };
    }
    function compare(heard, target) {
      const w = s => s.toLowerCase().replace(/[.,!?;:«»„“"]/g, "").split(/\s+/).filter(Boolean);
      const T = w(target), H = w(heard);
      const hs = H.slice();
      let hit = 0;
      const marked = target.split(/\s+/).map(tok => {
        const k = tok.toLowerCase().replace(/[.,!?;:«»„“"]/g, "");
        const j = hs.indexOf(k);
        if (j >= 0) { hs.splice(j, 1); hit++; return `<span class="ok">${esc(tok)}</span>`; }
        return `<span class="bad" style="text-decoration:underline">${esc(tok)}</span>`;
      }).join(" ");
      const pct = Math.round(hit / Math.max(1, T.length) * 100);
      return `<div class="answer"><div class="verdict ${pct >= 85 ? "ok" : pct >= 60 ? "warn" : "bad"}">${pct} % de palabras reconocidas</div><div style="font-size:19px">${marked}</div><div class="muted" style="font-size:14px">Reconocido: «${esc(heard)}»</div></div>`;
    }
    paint();
    App.cleanup = () => { if (ctl) ctl.stop(); };
  }

  /* ---------- Clase con profesor ---------- */
  function clase(pane) {
    pane.innerHTML = `<div class="grid2" style="align-items:start">
      <div class="card"><h2>Registrar una clase o intercambio</h2><p>Suma el tiempo de clases con profesor (italki u otro), intercambios (Tandem) o conversaciones reales.</p>
        <div class="row"><button class="primary" id="tm">${App.timer ? "Parar temporizador" : "Iniciar temporizador"}</button><button id="add">+ Añadir minutos</button></div></div>
      <div class="card"><h2>Cómo sacarle más partido</h2><ol style="padding-left:20px;margin:8px 0">
        <li>Pide al profesor que te corrija <b>siempre</b>, y que a veces te dé solo una pista para que te corrijas tú.</li>
        <li>Procura hablar tú la mayor parte del tiempo.</li>
        <li>Prepara 3 temas con el vocabulario que estás repasando.</li>
        <li>Al terminar, añade a tus tarjetas las 5 frases corregidas más útiles (Vocabulario → Añadir palabra).</li>
        <li>Mejor clases cortas y frecuentes que una larga de vez en cuando: también aquí funciona el espaciado.</li></ol></div></div>`;
    $("#tm").onclick = () => { if (App.timer) { const m = App.stopTimer(true); App.toast("Registrados " + Math.round(m) + " min"); } else App.startTimer("speak", "Clase / conversación"); App.render(); };
    $("#add").onclick = () => App.askMinutes("speak");
  }
})();
