/* FSRS-4.5 (Free Spaced Repetition Scheduler), parámetros por defecto.
   Referencia: Ye, Su y Cao (2022), KDD; wiki open-spaced-repetition/fsrs4anki "The Algorithm".
   Curva de olvido: R(t,S) = (1 + FACTOR·t/S)^DECAY, DECAY = -0.5, FACTOR = 19/81.
   Notas: 1 Again (otra vez) · 2 Hard (difícil) · 3 Good (bien) · 4 Easy (fácil). */
(function () {
  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5, FACTOR = 19 / 81, DAY = 86400000, MAX_IVL = 3650;
  const clampD = d => Math.min(10, Math.max(1, d));

  const retrievability = (t, s) => Math.pow(1 + FACTOR * t / s, DECAY);
  const interval = (s, r) => (s / FACTOR) * (Math.pow(r, 1 / DECAY) - 1);
  const initS = g => W[g - 1];
  const initD = g => clampD(W[4] - (g - 3) * W[5]);
  const nextD = (d, g) => clampD(W[7] * initD(3) + (1 - W[7]) * (d - W[6] * (g - 3)));
  const recallS = (d, s, r, g) =>
    s * (Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) *
      (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1) + 1);
  const forgetS = (d, s, r) =>
    Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));

  /* Tarjeta: { due, s, d, reps, lapses, last, st }  st: 0 nueva, 1 aprendiendo, 2 repaso, 3 reaprendiendo */
  function newCard() { return { due: 0, s: 0, d: 0, reps: 0, lapses: 0, last: 0, st: 0 }; }

  function days(ivl, fuzz) {
    let n = Math.max(1, Math.round(ivl));
    if (fuzz && n > 2) {
      const span = Math.max(1, Math.round(n * 0.05));
      n += Math.round((Math.random() * 2 - 1) * span);
    }
    return Math.min(MAX_IVL, Math.max(1, n));
  }

  /* Calcula el nuevo estado sin modificar el original.
     Devuelve { card, again } — again=true si debe volver a salir en esta sesión. */
  function schedule(c, g, now, retention, opts) {
    const fuzz = !(opts && opts.noFuzz);
    const n = Object.assign({}, c);
    const elapsed = c.last ? (now - c.last) / DAY : 0;
    const sameDay = c.last && Math.floor(c.last / DAY) === Math.floor(now / DAY);

    if (c.st === 0) {
      n.s = initS(g); n.d = initD(g); n.reps = 1;
    } else if ((c.st === 1 || c.st === 3) && sameDay) {
      /* Repetición dentro de la misma sesión de aprendizaje: FSRS-4.5 no modela
         el corto plazo, así que la estabilidad no cambia; solo el paso. */
      n.reps = c.reps + 1;
      if (g === 4) n.s = Math.max(n.s, initS(4) * 0.5);
    } else {
      const r = retrievability(Math.max(elapsed, 0), c.s || initS(3));
      n.d = nextD(c.d || initD(3), g);
      n.s = g === 1 ? forgetS(c.d || initD(3), c.s || initS(3), r) : recallS(c.d || initD(3), c.s || initS(3), r, g);
      n.reps = c.reps + 1;
      if (g === 1 && c.st === 2) n.lapses = c.lapses + 1;
    }
    n.last = now;

    if (g === 1) {
      n.st = (c.st === 2 || c.st === 3) ? 3 : 1;
      n.due = now + 60 * 1000;
      return { card: n, again: true };
    }
    if (g === 2 && (c.st === 0 || c.st === 1 || c.st === 3)) {
      n.st = c.st === 0 ? 1 : c.st;
      n.due = now + 5 * 60 * 1000;
      return { card: n, again: true };
    }
    const ivl = days(interval(n.s, retention), fuzz);
    n.st = 2;
    n.due = startOfDay(now) + ivl * DAY + 4 * 3600 * 1000;
    return { card: n, again: false, ivl };
  }

  /* Intervalos previstos para mostrar en los botones. */
  function preview(c, now, retention) {
    const out = {};
    for (const g of [1, 2, 3, 4]) {
      const r = schedule(c, g, now, retention, { noFuzz: true });
      out[g] = r.again ? (g === 1 ? "1 min" : "5 min") : fmtDays(r.ivl);
    }
    return out;
  }

  function fmtDays(n) {
    if (n < 30) return n + " d";
    if (n < 365) return (Math.round(n / 30 * 10) / 10).toString().replace(".", ",") + " m";
    return (Math.round(n / 365 * 10) / 10).toString().replace(".", ",") + " a";
  }

  function startOfDay(t) {
    const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime();
  }

  window.FSRS = { W, retrievability, interval, schedule, preview, newCard, startOfDay, fmtDays, DAY };
})();
