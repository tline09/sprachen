// Sammelt alle Texte, die vorgelesen werden, und schreibt werkzeug/texte.json: { ordner: { name: text } }
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..') + '/', K = require(D + 'kern.js');
const BASIS = ['es', 'fr', 'en', 'sprechen', 'spass', 'mehr-es', 'mehr-fr', 'mehr-en', 'pruefung'].map(x => 'inhalt/' + x);
const MEHR = { es: ['¡Lo lograste!'], fr: ['Bien joué !'], en: ['You did it!'] };
const tinto = eval('(' + fs.readFileSync(D + 'spass.js', 'utf8').match(/const TINTO = (\{.*\});/)[1] + ')');
const aus = { es: {}, fr: {}, 'en-US': {}, 'en-GB': {}, 'en-GB-m': {}, 'en-GB-w2': {}, 'en-GB-m2': {} };
function lauf(dateien, en) {
  global.window = {}; for (const d of dateien) { delete require.cache[require.resolve(D + d + '.js')]; require(D + d + '.js'); }
  for (const l of ['es', 'fr', 'en']) {
    const N = window.INHALT[l], rein = (t, wer) => { t = K.tonText(t); if (!t) return; const z = aus[(l === 'en' ? en : l) + (typeof wer === 'string' ? wer : '')]; const n = K.tonName(t); if (z[n] && z[n] !== t) throw new Error('Gleicher Name: ' + t + ' / ' + z[n]); z[n] = t; };
    K.themen({ [l]: N });
    N.themen.forEach(t => { t.karten.forEach(k => { rein(k.f); if (k.x) rein(k.x); }); (t.q || []).forEach(rein); });
    N.dialoge.forEach(d => d.z.forEach(x => rein(x[1]))); N.geschichten.forEach(g => g.s.forEach(x => rein(x[0]))); N.reise.forEach(x => rein(x[1]));
    N.klang.forEach(k => { k.w.forEach(x => rein(x[0])); (k.v || []).flat().forEach(rein); }); tinto[l].forEach(x => rein(x[0])); MEHR[l].forEach(rein);
    N.pruefungen.forEach(p => p.auf.forEach(a => [a.art === 'hoeren' || a.hoer ? a.x : '', a.m || ''].forEach(x => K.hoerteile(x).forEach(([w, s]) => rein(s, w)))));
  }
}
lauf([...BASIS, 'inhalt/start'], 'en-US');
for (const l of ['es', 'fr']) for (const ort of l === 'fr' ? ['', 'ch'] : ['']) for (const st of [0, 1, 2]) for (const n of K.zahlen(st)) { const t = K.zahlWort(l, n, ort); aus[l][K.tonName(t)] = t; }
 lauf([...BASIS, 'inhalt/c1-en', 'anja/britisch', 'anja/persona', 'inhalt/c1-test1', 'inhalt/c1-test2', 'inhalt/c1-training', 'inhalt/c1-training2', 'inhalt/b2-es', 'inhalt/b2-fr'], 'en-GB');
fs.writeFileSync(__dirname + '/texte.json', JSON.stringify(aus)); for (const k in aus) console.log(k, Object.keys(aus[k]).length, Object.values(aus[k]).join('').length);
