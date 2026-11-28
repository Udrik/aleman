/* Voz: síntesis (alemán) y dictado, con las capacidades de claude.ai
   cuando existen y las del navegador como alternativa. También envuelve
   la llamada al modelo para el tutor de conversación. */
(function () {
  let claudeTts = null, claudeDict = null, sample = null;
  let ready = { tts: false, dict: false, ai: false };
  const subs = new Set();
  const notify = () => subs.forEach(f => { try { f(); } catch (e) { } });

  /* ---------- Síntesis de voz ---------- */
  function browserVoice() {
    if (!("speechSynthesis" in window)) return null;
    const vs = window.speechSynthesis.getVoices() || [];
    const de = vs.filter(v => /^de(-|_|$)/i.test(v.lang));
    if (!de.length) return null;
    const pref = de.find(v => /google|premium|enhanced|natural|neural/i.test(v.name)) || de.find(v => /de-DE/i.test(v.lang)) || de[0];
    return pref;
  }
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.onvoiceschanged = notify; window.speechSynthesis.getVoices(); } catch (e) { }
  }

  const hasSynth = () => "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
  let failNotified = false, lastOk = null;

  /* Orden de preferencia de motores para esta llamada. */
  function engines() {
    const pref = (window.Store && Store.state && Store.state.settings.ttsEngine) || "auto";
    const list = [];
    const add = e => { if (e && !list.includes(e)) list.push(e); };
    if (pref === "claude") add(claudeTts && "claude");
    if (pref === "browser") add(hasSynth() && "browser");
    if (browserVoice()) add("browser");      /* voz alemana instalada: la más rápida */
    add(claudeTts && "claude");               /* voz de Claude en claude.ai */
    add(hasSynth() && "browser");             /* navegador sin voz alemana detectada: se intenta igualmente */
    return list;
  }
  function engine() { return engines()[0] || null; }

  function rate() { return (window.Store && Store.state && Store.state.settings.ttsRate) || 0.9; }

  function speakBrowser(text, r) {
    return new Promise(res => {
      let started = false, done = false;
      const finish = ok => { if (!done) { done = true; res(ok); } };
      try {
        const ss = window.speechSynthesis;
        ss.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const v = browserVoice(); if (v) u.voice = v;
        u.lang = (v && v.lang) || "de-DE"; u.rate = r;
        u.onstart = () => { started = true; };
        u.onend = () => finish(true);
        u.onerror = ev => finish(!!(ev && (ev.error === "interrupted" || ev.error === "canceled")));
        ss.speak(u);
        try { ss.resume(); } catch (e) { }
        /* Si en 3 s no ha empezado a sonar, el navegador no puede hablar aquí. */
        setTimeout(() => { if (!started) { try { ss.cancel(); } catch (e) { } finish(false); } }, 3000);
        /* Tope de seguridad para frases largas. */
        setTimeout(() => finish(started), 30000 + text.length * 120);
      } catch (err) { finish(false); }
    });
  }

  async function speakClaude(text, r) {
    try { await claudeTts.speak(text, { language: "de", rate: Math.min(1.5, Math.max(0.7, r)) }); return true; }
    catch (err) { return !!(err && (err.code === "viewer_stopped" || err.reason === "viewer_stopped")); }
  }

  async function speak(text, opts) {
    opts = opts || {};
    const r = opts.rate || rate();
    if (!text) return false;
    for (const e of engines()) {
      const ok = e === "browser" ? await speakBrowser(text, r) : await speakClaude(text, r);
      if (ok) { lastOk = e; return true; }
    }
    lastOk = false;
    if (!failNotified && window.App && App.toast) {
      failNotified = true;
      App.toast("No se ha podido reproducir el audio. Ve a Ajustes → Probar voz.");
    }
    notify();
    return false;
  }

  function stop() {
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) { }
    try { if (claudeTts) claudeTts.stop(); } catch (e) { }
  }

  /* ---------- Dictado (alemán) ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function canDictate() { return !!claudeDict || !!SR; }

  /* Inicia el dictado. Debe llamarse directamente desde un clic.
     handlers: { partial(text), final(text), state(listening:boolean, reason) } */
  function dictate(h) {
    if (claudeDict) {
      const offs = [];
      try {
        offs.push(claudeDict.onPartial(({ text }) => h.partial && h.partial(text)));
        offs.push(claudeDict.onFinal(({ text }) => h.final && h.final(text)));
        offs.push(claudeDict.onState(({ state, reason }) => h.state && h.state(state === "listening", reason)));
      } catch (e) { }
      const p = claudeDict.start();
      p.catch(err => { h.state && h.state(false, (err && err.code) || "error"); });
      return { stop: () => { try { claudeDict.stop(); } catch (e) { } offs.forEach(o => { try { typeof o === "function" && o(); } catch (e) { } }); } };
    }
    if (SR) {
      const rec = new SR();
      rec.lang = "de-DE"; rec.interimResults = true; rec.continuous = false;
      rec.onresult = ev => {
        let fin = "", part = "";
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const t = ev.results[i][0].transcript;
          if (ev.results[i].isFinal) fin += t; else part += t;
        }
        if (part && h.partial) h.partial(part);
        if (fin && h.final) h.final(fin);
      };
      rec.onstart = () => h.state && h.state(true);
      rec.onend = () => h.state && h.state(false, "stopped");
      rec.onerror = e => h.state && h.state(false, e.error || "error");
      try { rec.start(); } catch (e) { h.state && h.state(false, "error"); }
      return { stop: () => { try { rec.stop(); } catch (e) { } } };
    }
    h.state && h.state(false, "unsupported");
    return { stop() { } };
  }

  /* ---------- Tutor IA ---------- */
  async function ask(messages, opts) {
    if (!sample) throw { code: "not_available" };
    const res = await sample(messages, Object.assign({ cache: false }, opts || {}));
    return (res && res.text) || "";
  }

  function parseJSON(text) {
    if (!text) return null;
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) return null;
    try { return JSON.parse(m[0]); } catch (e) { return null; }
  }

  /* Carga perezosa de capacidades de claude.ai */
  /* Cada capacidad se activa en cuanto llega, sin esperar a las demás. */
  function init() {
    if (!window.claude || typeof window.claude.use !== "function") { notify(); return Promise.resolve(); }
    const one = (name, set) => window.claude.use(name).then(v => { set(v || null); notify(); }).catch(() => null);
    return Promise.all([
      one("tts", v => { claudeTts = v; ready.tts = !!v; }),
      one("dictation", v => { claudeDict = v; ready.dict = !!v; }),
      one("sample", v => { sample = v; ready.ai = !!v; })
    ]);
  }

  window.Speech = {
    init, speak, stop, dictate, canDictate, ask, parseJSON, engine,
    get hasTTS() { return !!engine(); },
    get audioBroken() { return lastOk === false; },
    get hasAI() { return !!sample; },
    get voiceName() { const e = engine(); if (e === "browser") { const v = browserVoice(); return v ? v.name : "navegador (sin voz alemana detectada)"; } return e === "claude" ? "Claude" : "ninguna"; },
    get claudeVoice() { return !!claudeTts; },
    on(f) { subs.add(f); return () => subs.delete(f); },
    disableAI() { sample = null; notify(); }
  };
})();
