/* Mazo: vocabulario, ejercicios de gramática y palabras propias; cola diaria. */
(function () {
  const LEVELS = ["A1", "A2", "B1"];
  const TYPE_ES = { n: "sustantivo", v: "verbo", adj: "adjetivo", adv: "adverbio", pron: "pronombre", prep: "preposición", konj: "conjunción", num: "número", phr: "expresión", w: "palabra funcional" };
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

  function newLeft() {
    const s = S();
    if (s.newDay.date !== today()) return s.settings.newPerDay;
    return Math.max(0, s.settings.newPerDay - s.newDay.count);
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
    newLeft, countNew, newQueue, rId, pId, keyFromId, dueList, counts, session, forecast, today, customItems,
    get vocab() { build(); return VOCAB; },
    get grammar() { build(); return window.DATA_GRAMMAR || []; }
  };
})();
