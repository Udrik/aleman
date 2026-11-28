/* Mazo: vocabulario, ejercicios de gramática y palabras propias; cola diaria. */
(function () {
  const LEVELS = ["A1", "A2", "B1"];
  const TYPE_ES = { n: "sustantivo", v: "verbo", adj: "adjetivo", adv: "adverbio", pron: "pronombre", prep: "preposición", konj: "conjunción", num: "número", phr: "expresión", w: "palabra funcional", frase: "frase" };
  let VOCAB = [], BYKEY = {}, GRAM = {}, built = false;

  function build() {
    if (built) return;
    VOCAB = []; BYKEY = {};
    const blocks = (window.DATA_VOCAB || []).slice().sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level));
    let order = 0;
    for (const blk of blocks) {
      for (const line of blk.raw.split("\n")) {
        if (!line.trim()) continue;
        const [type, de, info, es, ex, exEs] = line.split("|");
        const key = type + ":" + de;
        if (BYKEY[key]) continue;
        const it = { key, type, de, info, es, ex, exEs, level: blk.level, order: order++ };
        VOCAB.push(it); BYKEY[key] = it;
      }
    }
    for (const l of window.DATA_GRAMMAR || []) GRAM[l.id] = l;
    built = true;
  }

  const S = () => Store.state;

  function customItems() {
    return (S().custom || []).map(c => Object.assign({ level: "Mío", order: 1e6 + c.n, key: "u:" + c.n, custom: true }, c));
  }

  function item(key) {
    build();
    if (key.startsWith("u:")) return customItems().find(c => c.key === key) || null;
    return BYKEY[key] || null;
  }

  /* Texto que hay que escribir en las tarjetas de producción. */
  function answerOf(de) {
    return de.replace(/\([^)]*\)/g, "").replace(/…/g, "").replace(/\s+/g, " ").trim().replace(/[!?.]+$/, "").trim();
  }

  function gender(de) {
    const m = /^(der|die|das)\s/.exec(de);
    return m ? m[1] : "";
  }

  /* ---------- Tarjetas ---------- */
  const unpack = a => a ? { due: a[0], s: a[1], d: a[2], reps: a[3], lapses: a[4], last: a[5], st: a[6], sus: a[7] || 0 } : null;
  const pack = c => [c.due, round(c.s), round(c.d), c.reps, c.lapses, c.last, c.st, c.sus || 0];
  function round(x) { return Math.round((x || 0) * 1000) / 1000; }
  function card(id) { return unpack(S().cards[id]); }
  function setCard(id, c) { S().cards[id] = pack(c); Store.touch(id); }

  function cardIds(filter) {
    const out = [];
    for (const id in S().cards) {
      if (filter === "gram" && !id.startsWith("g:")) continue;
      if (filter === "vocab" && id.startsWith("g:")) continue;
      out.push(id);
    }
    return out;
  }

  function parseId(id) {
    const p = id.split(":");
    if (p[0] === "g") return { kind: "g", lesson: p[1], idx: +p[2] };
    const dir = p[p.length - 1];
    const key = p.slice(1, p.length - 1).join(":");
    return { kind: p[0], key, dir };
  }

  /* Ejercicio de gramática a partir de su id */
  function gramEx(id) {
    build();
    const { lesson, idx } = parseId(id);
    const l = GRAM[lesson]; if (!l) return null;
    const raw = l.ex[idx]; if (!raw) return null;
    const [q, a, es] = raw.split("|");
    return { lesson: l, q, answers: a.split("/"), es, listen: l.type === "listen" };
  }

  /* ---------- Nuevas palabras ---------- */
  function today() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  /* Si se acumulan demasiados repasos, se pausan las palabras nuevas ese día
     (salvo que el usuario pida más). Evita la espiral de atasco. */
  function backlogLimit() { return Math.max(120, S().settings.newPerDay * 12); }
  function dueCount() { const d = dueList("vocab"); return d.learning.length + d.review.length; }
  function blocked() {
    const s = S();
    if (s.newDay.date === today() && s.newDay.override) return false;
    return dueCount() > backlogLimit();
  }
  function newLeft() {
    const s = S();
    if (blocked()) return 0;
    if (s.newDay.date !== today()) return s.settings.newPerDay;
    return Math.max(0, s.settings.newPerDay - s.newDay.count);
  }
  function moreNew(n) {
    const s = S();
    if (s.newDay.date !== today()) s.newDay = { date: today(), count: 0 };
    s.newDay.count = Math.max(-50, s.newDay.count - n);
    s.newDay.override = true;
    Store.touch("meta");
  }

  function countNew() {
    const s = S();
    if (s.newDay.date !== today()) s.newDay = { date: today(), count: 0 };
    s.newDay.count++;
    Store.touch("meta");
  }

  function newQueue() {
    build();
    const s = S();
    const start = LEVELS.indexOf(s.settings.level);
    const lv = l => { const i = LEVELS.indexOf(l); return i >= start ? i - start : 10 + i; };
    const cands = customItems().concat(VOCAB).filter(it => !s.cards["v:" + it.key + ":r"] && !s.cards[it.key + ":r"]);
    return cands.sort((a, b) => (a.custom ? -1 : b.custom ? 1 : 0) || lv(a.level) - lv(b.level) || a.order - b.order);
  }

  /* Las frases sin palabra marcada solo tienen tarjeta de comprensión. */
  function hasProd(it) { return !(it.type === "frase" && !it.cloze); }

  /* Guarda una frase (de una lectura, del tutor o de un dictado) como tarjeta. */
  function addSentence(o) {
    const s = S();
    const de = String(o.de || "").trim(); if (!de) return null;
    const dup = s.custom.find(c => c.type === "frase" && c.de === de && (c.cloze || "") === (o.cloze || ""));
    if (dup) return dup;
    const n = (s.custom.reduce((m, c) => Math.max(m, c.n), 0) || 0) + 1;
    const c = { n, type: "frase", de, es: String(o.es || "").trim(), cloze: String(o.cloze || "").trim(), info: o.source || "", ex: "", exEs: "" };
    s.custom.push(c); Store.touch("meta");
    return c;
  }

  /* ---------- Diccionario: forma flexionada → entrada ---------- */
  let IDX = null;
  const FUNC = {
    der: "el (m. nom.) / la (f. dat. y gen.) / de los (gen. pl.)", die: "la (f.) / los, las (pl.)", das: "el, lo (neutro); eso", den: "el (m. acus.) / a los (dat. pl.)",
    dem: "al, el (m. y n. dat.)", des: "del (m. y n. gen.)", ein: "un, uno", eine: "una", einen: "un (m. acus.)", einem: "a un (dat.)", einer: "a una (f. dat.); uno (pron.)", eines: "de un (gen.)",
    am: "an + dem: en el / el (día)", im: "in + dem: en el", ins: "in + das: al, a la", ans: "an + das: al, a la", zum: "zu + dem: al", zur: "zu + der: a la", vom: "von + dem: del", beim: "bei + dem: en el, al",
    keine: "ninguna, ningunos (no + sust.)", keinen: "ningún (m. acus.)", meine: "mi, mis", meinen: "mi (m. acus.), mis (dat.)", seine: "su, sus (de él)", ihre: "su, sus (de ella / ellos)", unsere: "nuestra(s)",
    es: "ello; lo", gibt: "es gibt = hay", gab: "es gab = había", zu: "a; demasiado; (+ infinitivo)", so: "así; tan", wie: "cómo; como", als: "cuando; que (comparación)", sich: "se (reflexivo)"
  };
  function addF(f, key) { f = (f || "").toLowerCase().trim(); if (f && !/\s/.test(f) && !IDX[f]) IDX[f] = key; }
  function indexItem(it) {
    let base = answerOf(it.de).replace(/^sich\s+/, "");
    const parts = (it.info || "").split("·").map(x => x.trim());
    if (it.type === "n") {
      const noun = base.replace(/^(der|die|das)\s+/, "");
      addF(noun, it.key); ["s", "es", "n", "en"].forEach(e => addF(noun + e, it.key));
      const pl = (it.info || "").split("/")[0].trim();
      if (/^die\s/.test(pl)) { const p = pl.slice(4).trim(); addF(p, it.key); addF(p + "n", it.key); }
    } else if (it.type === "v") {
      const words = base.split(" "); const inf = words[words.length - 1];
      addF(inf, it.key);
      const p3 = (parts[0] || "").split(" ");
      const prefix = p3.length > 1 && !/^(es|sich)$/.test(p3[0]) ? p3[p3.length - 1] : "";
      const core = prefix && inf.startsWith(prefix) ? inf.slice(prefix.length) : inf;
      const stem = core.endsWith("en") ? core.slice(0, -2) : core.endsWith("n") ? core.slice(0, -1) : core;
      ["e", "st", "t", "en", "est", "et", "te", "test", "ten", "tet", "end"].forEach(e => addF(stem + e, it.key));
      addF(core, it.key);
      const pres = p3.filter(w => !/^(es|sich)$/.test(w))[0]; if (pres) addF(pres, it.key);
      const prt = (parts[1] || "").split(" ").filter(w => !/^(es|sich)$/.test(w))[0];
      if (prt) { addF(prt, it.key); ["en", "st", "t", "est", "n"].forEach(e => addF(prt + e, it.key)); }
      const pp = (parts[2] || "").split(" ").pop(); if (pp) addF(pp, it.key);
      if (prefix) addF("zu" + core, it.key);
    } else if (it.type === "adj") {
      addF(base, it.key); ["e", "en", "er", "es", "em"].forEach(e => addF(base + e, it.key));
      parts.forEach(x => { const w = x.replace(/^am\s+/, ""); if (w) { addF(w, it.key); ["e", "en", "er", "es", "em"].forEach(e => addF(w + e, it.key)); } });
    } else {
      addF(base, it.key);
    }
  }
  function lookup(word) {
    build();
    if (!IDX) { IDX = {}; VOCAB.forEach(indexItem); }
    const w = String(word || "").toLowerCase().replace(/[^a-zäöüß-]/g, "");
    if (!w) return null;
    if (FUNC[w]) return { key: "", de: w, es: FUNC[w], type: "w", info: "", pseudo: true, level: "" };
    for (const c of customItems()) if (c.type !== "frase" && answerOf(c.de).toLowerCase().replace(/^(der|die|das)\s+/, "") === w) return c;
    const k = IDX[w] || IDX[w.replace(/(e|en|er|es|em|n|s)$/, "")];
    return k ? BYKEY[k] : null;
  }

  function rId(it) { return (it.custom ? "" : "v:") + it.key + ":r"; }
  function pId(it) { return (it.custom ? "" : "v:") + it.key + ":p"; }
  function keyFromId(id) { const p = parseId(id); return p.kind === "u" ? "u:" + p.key : p.key; }

  /* ---------- Cola de la sesión ---------- */
  function dueList(filter, now) {
    now = now || Date.now();
    const learning = [], review = [];
    for (const id of cardIds(filter)) {
      const c = card(id);
      if (!c || c.sus || (c.st === 0 && !c.due)) continue;
      if (c.due <= now) (c.st === 2 ? review : learning).push(id);
    }
    const byDue = (a, b) => card(a).due - card(b).due;
    learning.sort(byDue);
    /* Repasos: primero los más atrasados en proporción a su intervalo. */
    review.sort((a, b) => overdue(b, now) - overdue(a, now));
    return { learning, review };
  }
  function overdue(id, now) { const c = card(id); return (now - c.due) / Math.max(1, c.s) / FSRS.DAY; }

  function counts(filter) {
    const { learning, review } = dueList(filter);
    const nl = filter === "gram" ? 0 : Math.min(newLeft(), newQueue().length);
    return { learning: learning.length, review: review.length, fresh: nl, total: learning.length + review.length + nl };
  }

  /* Construye la lista de pasos de la sesión. Paso: {id} o {intro:key} */
  function session(filter) {
    const { learning, review } = dueList(filter);
    const steps = learning.map(id => ({ id }));
    const fresh = filter === "gram" ? [] : newQueue().slice(0, newLeft());
    let fi = 0, gap = fresh.length ? Math.max(2, Math.floor(review.length / (fresh.length || 1))) : 0;
    gap = Math.min(gap, 5);
    let ri = 0;
    while (ri < review.length || fi < fresh.length) {
      for (let k = 0; k < (gap || 1) && ri < review.length; k++) steps.push({ id: review[ri++] });
      if (fi < fresh.length) steps.push({ intro: fresh[fi++].key });
      if (!review.length) continue;
    }
    return steps;
  }

  /* Previsión de repasos para los próximos días */
  function forecast(daysN) {
    const out = new Array(daysN).fill(0);
    const t0 = FSRS.startOfDay(Date.now());
    for (const id in S().cards) {
      const c = card(id); if (!c || c.sus || (c.st === 0 && !c.due)) continue;
      const d = Math.floor((c.due - t0) / FSRS.DAY);
      if (d < 0) out[0]++; else if (d < daysN) out[d]++;
    }
    return out;
  }

  window.Deck = {
    LEVELS, TYPE_ES, build, item, answerOf, gender, card, setCard, cardIds, parseId, gramEx,
    newLeft, countNew, newQueue, blocked, backlogLimit, dueCount, moreNew, hasProd, addSentence, lookup, rId, pId, keyFromId, dueList, counts, session, forecast, today, customItems,
    get vocab() { build(); return VOCAB; },
    get grammar() { build(); return window.DATA_GRAMMAR || []; }
  };
})();
