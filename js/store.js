/* Estado de la app: localStorage siempre; en claude.ai además se sincroniza
   con la base de datos privada del usuario (data/users/<id>/…). */
(function () {
  const KEY = "deutsch-taeglich.v1";
  const CHUNKS = ["meta", "c0", "c1", "c2", "c3"];
  const listeners = new Set();
  let state = null;
  let db = null, uid = null;
  let dirty = new Set();
  let timer = null, writing = false;
  let syncStatus = "local"; // local | syncing | synced | error

  function defaults() {
    return {
      v: 1,
      settings: {
        level: "A1", newPerDay: 10, retention: 0.9,
        goal: { vocab: 15, input: 30, gram: 10, speak: 5 },
        ttsEngine: "auto", ttsRate: 0.9, autoplay: true, prodTyping: true, listenFirst: false,
        onboarded: false, started: Date.now()
      },
      cards: {}, custom: [], gram: {}, texts: {}, log: {}, newDay: { date: "", count: 0 },
      shadow: { done: 0 }, pron: {}, drills: {}, dict: { done: 0, ok: 0 }, t: {}
    };
  }

  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  const chunkOf = id => "c" + (hash(id) % 4);

  function load() {
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { }
    let s = null;
    if (raw) { try { s = JSON.parse(raw); } catch (e) { s = null; } }
    state = deepMerge(defaults(), s || {});
    return state;
  }

  function deepMerge(base, over) {
    for (const k of Object.keys(over || {})) {
      const v = over[k];
      if (v && typeof v === "object" && !Array.isArray(v) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
        base[k] = deepMerge(base[k], v);
      } else base[k] = v;
    }
    return base;
  }

  function saveLocal() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { }
  }

  /* Marca qué partes han cambiado. what: "meta" o un id de tarjeta. */
  function touch(what) {
    const ch = what === "meta" ? "meta" : chunkOf(what);
    state.t[ch] = Date.now();
    dirty.add(ch);
    saveLocal();
    schedulePush();
    listeners.forEach(fn => { try { fn(); } catch (e) { } });
  }

  function chunkData(ch) {
    if (ch === "meta") {
      const m = Object.assign({}, state); delete m.cards; return m;
    }
    const out = {};
    for (const id in state.cards) if (chunkOf(id) === ch) out[id] = state.cards[id];
    return out;
  }

  function schedulePush() {
    if (!db || !uid) return;
    clearTimeout(timer);
    timer = setTimeout(push, 3000);
  }

  async function push() {
    if (!db || !uid || writing || !dirty.size) return;
    writing = true; setStatus("syncing");
    const todo = Array.from(dirty); dirty.clear();
    try {
      for (const ch of todo) {
        await db.doc(`data/users/${uid}/${ch}`).set({ t: state.t[ch] || Date.now(), j: JSON.stringify(chunkData(ch)) });
      }
      setStatus("synced");
    } catch (e) {
      todo.forEach(c => dirty.add(c));
      setStatus("error");
      if (e && e.code === "unavailable") setTimeout(push, 4000 + Math.random() * 3000);
    } finally {
      writing = false;
      if (dirty.size) schedulePush();
    }
  }

  function setStatus(s) { syncStatus = s; listeners.forEach(fn => { try { fn("sync"); } catch (e) { } }); }

  /* Conecta con la base de datos de claude.ai si está disponible. */
  async function connect() {
    if (!window.claude || typeof window.claude.use !== "function") return false;
    try {
      const [d, u] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
      if (!d || !u) return false;
      const id = await u.id();
      if (!id) return false;
      db = d; uid = id; setStatus("syncing");
      const snaps = await Promise.all(CHUNKS.map(ch => db.doc(`data/users/${uid}/${ch}`).get().catch(() => null)));
      let changed = false;
      snaps.forEach((snap, i) => {
        const ch = CHUNKS[i];
        if (!snap || !snap.exists) { if (hasLocal(ch)) dirty.add(ch); return; }
        const body = snap.data() || {};
        const rt = Number(body.t) || 0, lt = state.t[ch] || 0;
        if (rt > lt) {
          let data = null; try { data = JSON.parse(String(body.j || "")); } catch (e) { }
          if (data && typeof data === "object") { apply(ch, data, rt); changed = true; }
        } else if (lt > rt) dirty.add(ch);
      });
      if (changed) { saveLocal(); listeners.forEach(fn => { try { fn(); } catch (e) { } }); }
      setStatus("synced");
      if (dirty.size) push();
      return true;
    } catch (e) { setStatus("error"); return false; }
  }

  function hasLocal(ch) {
    if (ch === "meta") return !!state.t.meta;
    for (const id in state.cards) if (chunkOf(id) === ch) return true;
    return false;
  }

  function apply(ch, data, t) {
    if (ch === "meta") {
      const cards = state.cards;
      const merged = deepMerge(defaults(), data);
      merged.cards = cards; merged.t = Object.assign({}, state.t, data.t || {}); merged.t.meta = t;
      state = merged;
    } else {
      for (const id in state.cards) if (chunkOf(id) === ch) delete state.cards[id];
      Object.assign(state.cards, data);
      state.t[ch] = t;
    }
  }

  function replaceAll(obj) {
    state = deepMerge(defaults(), obj || {});
    CHUNKS.forEach(ch => { state.t[ch] = Date.now(); dirty.add(ch); });
    saveLocal(); schedulePush();
    listeners.forEach(fn => { try { fn(); } catch (e) { } });
  }

  window.Store = {
    load, touch, connect, replaceAll, defaults,
    get state() { return state; },
    get syncStatus() { return syncStatus; },
    get cloud() { return !!(db && uid); },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    flush() { clearTimeout(timer); return push(); }
  };
})();
