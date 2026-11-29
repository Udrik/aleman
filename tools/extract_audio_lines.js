// Uso: node tools/extract_audio_lines.js lines.json
// Extrae todas las frases que la app reproduce, con la misma lógica que la app.
global.window = {};
const D = require("path").join(__dirname, "..", "js", "data") + "/";
for (const f of ['vocab-a1', 'vocab-a2', 'vocab-b1', 'vocab-b1b', 'grammar', 'texts', 'texts2', 'pron']) require(D + f + '.js');
const answerOf = de => de.replace(/\([^)]*\)/g, '').replace(/…/g, '').replace(/\s+/g, ' ').trim().replace(/[!?.]+$/, '').trim();
const split = text => text.split('\n').map(p => (p.match(/[^.!?]+[.!?]+["»“]?\s*|[^.!?]+$/g) || [p]).map(s => s.trim()).filter(Boolean));
const out = []; const seen = new Set();
// v: voz ('m' Thorsten, 'f' Kerstin)
const add = (t, group, v) => { t = String(t || '').trim(); if (t && !seen.has(t)) { seen.add(t); out.push({ t, g: group, v: v || 'm' }); } };
// Personajes femeninos de los diálogos y textos escritos por mujeres.
const FEMALE_SPEAKERS = ['Kellnerin', 'Anna', 'Ärztin', 'Angestellte'];
const FEMALE_TEXTS = ['t13', 't15', 't16'];
const LV = ['A1', 'A2', 'B1'];
for (const blk of window.DATA_VOCAB.sort((a, b) => LV.indexOf(a.level) - LV.indexOf(b.level))) {
  for (const line of blk.raw.split('\n')) {
    if (!line.trim()) continue;
    const [type, de, info, es, ex] = line.split('|');
    add(answerOf(de), 'w-' + blk.level);
    add(ex, 'e-' + blk.level);
  }
}
for (const l of window.DATA_GRAMMAR) {
  for (const raw of l.ex) {
    const [q, a] = raw.split('|');
    if (l.type === 'listen') add(q, 'g');
    else {
      const ans = a.split('/')[0];
      const full = q.includes('___') ? q.replace(/\s*\([^)]*\)\s*$/, '').replace(/→.*$/, '').replace('___', ans).replace(/___/g, '') : ans;
      if (!/^Ordena/.test(q)) add(full, 'g');
      add(ans, 'g');
    }
  }
}
for (const t of window.DATA_TEXTS) {
  for (const line of t.text.split('\n')) {
    const who = (/^([^:]{2,20}):\s/.exec(line) || [])[1];
    const v = FEMALE_TEXTS.includes(t.id) || FEMALE_SPEAKERS.includes(who) ? 'f' : 'm';
    split(line).forEach(p => p.forEach(s => add(s, v === 'f' ? 'f' : 't', v)));
  }
  Object.keys(t.gloss || {}).forEach(k => add(k, 't'));
}
for (const c of window.DATA_PRON) c.pairs.forEach(p => { add(p[0], 'p'); add(p[1], 'p'); });
['Hallo! Ich lerne Deutsch.', 'Guten Tag! Ich lerne jeden Tag Deutsch.'].forEach(s => add(s, 'm'));
require('fs').writeFileSync(process.argv[2], JSON.stringify(out));
const by = {}; out.forEach(o => by[o.g] = (by[o.g] || 0) + 1);
console.log(out.length, by);
