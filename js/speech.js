/* Voz: síntesis (alemán) y dictado, con las capacidades de claude.ai
   cuando existen y las del navegador como alternativa. También envuelve
   la llamada al modelo para el tutor de conversación. */
(function () {
  let claudeTts = null, claudeDict = null, sample = null;
  let ready = { tts: false, dict: false, ai: false };
  const subs = new Set();
  const notify = () => subs.forEach(f => { try { f(); } catch (e) { } });

  /* ---------- Síntesis de voz ---------- */
  const FEM = /\b(anna|helena|petra|hedda|katja|amala|louisa|vicki|marlene|sandy|shelley|grandma|seraphina|elke|gisela|ingrid|katharina|klarissa|maja|tanja|google deutsch)\b/i;
  const MAS = /\b(markus|yannick|martin|stefan|conrad|killian|hans|grandpa|reed|rocko|eddy|bernd|christoph|kasper|ralf|florian|jonas|kai)\b/i;
  /* gender: "f" o "m" para elegir una voz que coincida con quien habla; null si no hay ninguna de ese género. */
  function browserVoice(gender) {
    if (!("speechSynthesis" in window)) return null;
    const vs = window.speechSynthesis.getVoices() || [];
    let de = vs.filter(v => /^de(-|_|$)/i.test(v.lang));
    if (gender) de = de.filter(v => (gender === "f" ? FEM : MAS).test(v.name));
    if (!de.length) return null;
    return de.find(v => /premium|enhanced|natural|neural/i.test(v.name)) || de.find(v => /de-DE/i.test(v.lang)) || de[0];
  }
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.onvoiceschanged = notify; window.speechSynthesis.getVoices(); } catch (e) { }
  }

  /* ---------- Audio grabado (Piper, voz Thorsten, CC0) ----------
     Los clips están agrupados en paquetes MP3; index.json da paquete, inicio y longitud. */
  let rIndex = null, rIndexP = null, rEl = null, unlocked = false, actx = null;
  const packs = {};
  const AUDIO_V = "4"; /* subir al regenerar el audio, para no mezclar paquetes en caché */
  /* Registro de diagnóstico: qué se ha intentado y qué ha fallado. */
  const diag = [];
  function note(msg) { diag.push(new Date().toLocaleTimeString("es-ES") + " " + msg); if (diag.length > 12) diag.shift(); }
  function timeout(pr, ms, label) {
    return Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error(label + ": sin respuesta en " + Math.round(ms / 1000) + " s")), ms))]);
  }
  function loadIndex() {
    if (!rIndexP) rIndexP = timeout(fetch("audio/index.json?v=" + AUDIO_V), 12000, "índice de audio")
      .then(r => { if (!r.ok) throw new Error("índice de audio: HTTP " + r.status); return r.json(); })
      .then(j => { rIndex = j; note("índice de audio cargado (" + Object.keys(j).length + " clips)"); notify(); prefetch(); return j; })
      .catch(e => { note("ERROR " + (e && e.message || e)); rIndexP = null; return null; });
    return rIndexP;
  }
  /* Versión lenta (generada más despacio, no estirada): se carga al pedirla por primera vez. */
  let sIndex = null, sIndexP = null;
  function loadSlowIndex() {
    if (!sIndexP) sIndexP = timeout(fetch("audio/index-slow.json?v=" + AUDIO_V), 12000, "índice lento")
      .then(r => { if (!r.ok) throw new Error("índice lento: HTTP " + r.status); return r.json(); })
      .then(j => { sIndex = j; return j; })
      .catch(e => { note("ERROR " + (e && e.message || e)); sIndexP = null; return null; });
    return sIndexP;
  }
  function getPack(name) {
    if (!packs[name]) packs[name] = timeout(fetch("audio/" + name + "?v=" + AUDIO_V), 20000, "paquete " + name)
      .then(r => { if (!r.ok) throw new Error("paquete " + name + ": HTTP " + r.status); return r.arrayBuffer(); })
      .catch(e => { delete packs[name]; note("ERROR " + (e && e.message || e)); throw e; });
    return packs[name];
  }
  function prefetch() {
    const lv = ((window.Store && Store.state && Store.state.settings.level) || "A1").toLowerCase();
    /* Precarga el primer paquete de palabras y de ejemplos del nivel, sea cual sea su prefijo. */
    const names = new Set(Object.values(rIndex || {}).map(v => v[0]));
    names.forEach(n => { if (new RegExp("(^|-)(w|e)-" + lv + "-1\\.mp3$").test(n)) getPack(n).catch(() => { }); });
  }
  function audioEl() {
    if (!rEl) { rEl = new Audio(); rEl.preload = "auto"; try { rEl.preservesPitch = true; } catch (e) { } }
    return rEl;
  }
  /* WAV de silencio para desbloquear el audio en el primer toque (iOS/Android). */
  function silentUrl() {
    const n = 441, b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 22050, true); v.setUint32(28, 44100, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true);
    return URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
  }
  function unlock() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !actx) actx = new AC();
      if (actx && actx.state === "suspended") actx.resume().catch(() => { });
    } catch (e) { }
    if (unlocked) return; unlocked = true;
    try {
      const a = audioEl();
      if (a.src && !a.paused) return;
      a.src = silentUrl(); const p = a.play();
      if (p && p.catch) p.catch(err => { if (err && err.name === "NotAllowedError") unlocked = false; });
    } catch (e) { unlocked = false; }
  }
  ["pointerdown", "touchstart", "keydown"].forEach(ev => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  const hasRec = text => !!(rIndex && rIndex[text]);
  /* Alternativa: Web Audio API, por si el elemento <audio> está bloqueado. */
  async function playWebAudio(bytes, r) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { note("Web Audio no disponible"); return false; }
    try {
      if (!actx) actx = new AC();
      if (actx.state === "suspended") await timeout(actx.resume(), 2000, "activar Web Audio");
      const ab = await new Promise((res, rej) => { const pr = actx.decodeAudioData(bytes, res, rej); if (pr && pr.then) pr.then(res, rej); });
      return await new Promise(res => {
        const src = actx.createBufferSource(); src.buffer = ab; src.playbackRate.value = r;
        src.connect(actx.destination); src.onended = () => res(true); src.start();
        setTimeout(() => res(true), ab.duration * 1000 / r + 1500);
      });
    } catch (e) { note("ERROR Web Audio: " + (e && (e.name || e.message) || e)); return false; }
  }

  async function speakRecorded(text, r, slow) {
    let ent = rIndex && rIndex[text]; if (!ent) return false;
    if (slow) {
      if (!sIndex) await Promise.race([loadSlowIndex(), new Promise(res => setTimeout(res, 4000))]);
      if (sIndex && sIndex[text]) { ent = sIndex[text]; r = 0.9; }   /* clip lento: se reproduce tal cual */
      else r = 0.68;                                                    /* sin clip lento: se estira */
    }
    let buf; try { buf = await getPack(ent[0]); } catch (e) { return false; }
    const ok = await playElement(buf, ent, r);
    if (ok) return true;
    return playWebAudio(buf.slice(ent[1], ent[1] + ent[2]), Math.abs(r - 0.9) < 0.01 ? 1 : r / 0.9);
  }

  function playElement(buf, ent, r) {
    const a = audioEl();
    const url = URL.createObjectURL(new Blob([buf.slice(ent[1], ent[1] + ent[2])], { type: "audio/mpeg" }));
    return new Promise(res => {
      let done = false;
      const fin = ok => { if (done) return; done = true; a.onended = a.onerror = null; setTimeout(() => URL.revokeObjectURL(url), 1000); res(ok); };
      a.onended = () => fin(true); a.onerror = () => fin(false);
      let playing = false;
      a.onplaying = () => { playing = true; };
      try {
        /* El audio grabado ya viene generado a la velocidad adecuada: con la velocidad por
           defecto (0,9) se reproduce tal cual, sin estirarlo (estirar lo emborrona). */
        const pr = Math.abs(r - 0.9) < 0.01 ? 1 : Math.min(1.5, Math.max(0.5, r / 0.9));
        a.pause(); a.src = url; a.playbackRate = pr;
        const p = a.play();
        if (p && p.catch) p.catch(err => { if (err && err.name === "AbortError") return fin(true); note("ERROR <audio>: " + (err && err.name)); fin(false); });
      } catch (e) { note("ERROR <audio>: " + (e && e.name)); fin(false); }
      /* Si en 5 s no ha empezado a sonar, se da por fallido y se prueba otra vía. */
      setTimeout(() => { if (!playing && !done) { note("ERROR <audio>: no empezó a sonar en 5 s"); try { a.pause(); } catch (e) { } fin(false); } }, 5000);
      setTimeout(() => fin(true), 60000);
    });
  }

  const hasSynth = () => "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
  let failNotified = false, lastOk = null;

  /* Orden de preferencia de motores para esta llamada. */
  function engines(gender) {
    const pref = (window.Store && Store.state && Store.state.settings.ttsEngine) || "auto";
    const list = [];
    const add = e => { if (e && !list.includes(e)) list.push(e); };
    if (gender && browserVoice(gender)) add("browser");   /* voz del género de quien habla */
    if (pref === "auto" || pref === "recorded") add(rIndex && "recorded");
    if (pref === "claude") add(claudeTts && "claude");
    if (pref === "browser") add(hasSynth() && "browser");
    if (browserVoice()) add("browser");      /* voz alemana instalada: la más rápida */
    add(claudeTts && "claude");               /* voz de Claude en claude.ai */
    add(hasSynth() && "browser");             /* navegador sin voz alemana detectada: se intenta igualmente */
    return list;
  }
  function engine() { return engines()[0] || null; }

  function rate() { return (window.Store && Store.state && Store.state.settings.ttsRate) || 0.9; }

  function speakBrowser(text, r, gender) {
    return new Promise(res => {
      let started = false, done = false;
      const finish = ok => { if (!done) { done = true; res(ok); } };
      try {
        const ss = window.speechSynthesis;
        ss.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const v = (gender && browserVoice(gender)) || browserVoice(); if (v) u.voice = v;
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
    const slow = !!(opts.slow || (window.Store && Store.state && Store.state.settings.slowAudio));
    /* Voces sin grabar (tutor, frases propias): normal un poco más lenta que la voz original y lenta bastante más. */
    const r = opts.rate || (slow ? 0.6 : rate() * 0.85);
    if (!text) return false;
    if (!rIndex) await Promise.race([loadIndex(), new Promise(res => setTimeout(res, 4000))]);
    for (const e of engines(opts.gender)) {
      if (e === "recorded" && !hasRec(text)) continue;
      const ok = e === "recorded" ? await speakRecorded(text, rate(), slow) : e === "browser" ? await speakBrowser(text, r, opts.gender) : await speakClaude(text, r);
      if (ok) { lastOk = e; note("OK: sonó con " + (e === "recorded" ? "audio grabado" : e === "browser" ? "voz del navegador" : "voz de Claude")); return true; }
      note("falló: " + e);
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
    try { if (rEl) rEl.pause(); } catch (e) { }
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
    loadIndex();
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
    get diag() { return diag.slice(); },
    get env() {
      return ["voz elegida en Ajustes: " + ((window.Store && Store.state && Store.state.settings.ttsEngine) || "auto"), "claude.ai: " + (window.claude ? "sí" : "no"), "índice de audio: " + (rIndex ? "cargado" : "no"), "voz de Claude: " + (claudeTts ? "sí" : "no"),
        "voz del navegador: " + (hasSynth() ? ((window.speechSynthesis.getVoices() || []).length + " voces") : "no"),
        "Web Audio: " + (window.AudioContext || window.webkitAudioContext ? "sí" : "no"), "navegador: " + navigator.userAgent.slice(0, 120)];
    },
    get hasAI() { return !!sample; },
    get voiceName() { const e = engine(); if (e === "recorded") return "audio grabado (voz Thorsten)"; if (e === "browser") { const v = browserVoice(); return v ? v.name : "navegador (sin voz alemana detectada)"; } return e === "claude" ? "Claude" : "ninguna"; },
    get claudeVoice() { return !!claudeTts; },
    on(f) { subs.add(f); return () => subs.delete(f); },
    disableAI() { sample = null; notify(); }
  };
})();
