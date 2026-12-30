// Reine Logik ohne Oberfläche: Karten, Fächer, Zusammenführen, Prüfen von Antworten.
(function (g) {
  const TAGE = [0, 1, 2, 5, 12, 30]; // Abstand in Tagen pro Fach
  const pad = n => String(n).padStart(2, '0');
  const tag = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const plus = (t, n) => { const [y, m, d] = t.split('-').map(Number); return tag(new Date(y, m - 1, d + n)); };
  const putz = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\([^)]*\)/g, ' ').replace(/\+ (verb|nomen)/g, ' ').replace(/[¿?¡!.,;:«»"…]/g, ' ').replace(/\s+/g, ' ').trim();
  const merk = new Map(), flach = s => { let r = merk.get(s); if (r === undefined) { r = flach0(s); if (merk.size > 20000) merk.clear(); merk.set(s, r); } return r; };
  const flach0 = s => putz(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
  const ohneArtikel = s => s.replace(/^(el|la|los|las|un|una|le|les|des|une|to|the|a|an) /, '').replace(/^l'/, '');
  function abstand(a, b) {
    let v = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const w = [i]; for (let j = 1; j <= b.length; j++) w[j] = Math.min(v[j] + 1, w[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = w; }
    return v[b.length];
  }
  // -> { ok, hinweis }
  function pruefe(eingabe, soll) {
    const a = putz(eingabe), b = putz(soll);
    if (!a) return { ok: false, hinweis: '' };
    if (a === b) return { ok: true, hinweis: '' };
    if (flach(a) === flach(b)) return { ok: true, hinweis: 'Achte auf die Akzente.' };
    const fa = ohneArtikel(flach(a)), fb = ohneArtikel(flach(b));
    if (fa === fb) return { ok: true, hinweis: /^to /.test(b) ? '' : 'Achte auf den Artikel.' };
    if (fb.length >= 6 && abstand(fa, fb) === 1) return { ok: true, hinweis: 'Kleiner Tippfehler, vergleiche die Schreibweise.' };
    return { ok: false, hinweis: '' };
  }
  function themen(inhalt) { // Zeilen in Karten umwandeln
    const alle = {};
    for (const l of Object.keys(inhalt)) for (const t of inhalt[l].themen) {
      t.karten = t.w.trim().split('\n').map(z => { const [f, d, x] = z.split('|').map(s => s.trim()); const k = { id: l + ':' + flach(f).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), l, f, d, x, t: t.id }; if (alle[k.id]) k.id += '-' + t.id; alle[k.id] = k; return k; });
    }
    return alle;
  }
  // Zahlen in Worten für den Zahlentrainer. ort 'ch': septante, huitante, nonante
  const ES = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' ');
  const ES10 = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'], ES100 = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
  const FR = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split(' '), FR10 = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'septante', 'huitante', 'nonante'];
  function zahlWort(l, n, ort) {
    if (n === 1000) return l === 'es' ? 'mil' : 'mille';
    const h = Math.floor(n / 100), r = n % 100, z = Math.floor(n / 10), e = n % 10;
    if (l === 'es') { if (n === 100) return 'cien'; if (h) return ES100[h] + (r ? ' ' + zahlWort(l, r) : ''); return n < 30 ? ES[n] : ES10[z] + (e ? ' y ' + ES[e] : ''); }
    if (h) return (h > 1 ? FR[h] + ' ' : '') + (h > 1 && !r ? 'cents' : 'cent') + (r ? ' ' + zahlWort(l, r, ort) : '');
    if (n < 20) return FR[n];
    if (ort !== 'ch' && z === 7) return n === 71 ? 'soixante et onze' : 'soixante-' + FR[n - 60];
    if (ort !== 'ch' && z > 7) return n === 80 ? 'quatre-vingts' : 'quatre-vingt-' + FR[n - 80];
    return FR10[z] + (e === 1 ? ' et un' : e ? '-' + FR[e] : '');
  }
  const zahlen = stufe => Array.from({ length: 1001 }, (_, i) => i).filter(n => stufe === 0 ? n <= 20 : stufe === 1 ? n >= 11 && n <= 100 : n > 100 && (n % 100 === 0 || n % 13 === 3));
  // Vertonte Texte: gleicher Text ergibt immer den gleichen Dateinamen (siehe werkzeug/)
  const tonText = t => t.replace(/\([^)]*\)/g, '').replace(/\+ (Verb|Nomen)/g, '').replace(/\.\.\./g, ' ').replace(/[«»]/g, '').replace(/\s+/g, ' ').trim();
  // Hörtexte in Sätze teilen. Zeilen mit «W: », «M: », «W2: », «M2: » bekommen eine eigene Stimme
  const STIMME = { W: '', M: '-m', W2: '-w2', M2: '-m2' };
  const hoerteile = text => text.split('\n').flatMap(z => { const m = /^(W2?|M2?): /.exec(z), s = m ? STIMME[m[1]] : ''; return ((m ? z.slice(m[0].length) : z).match(/[^.!?\n]+[.!?]*/g) || []).map(x => x.trim()).filter(x => /\p{L}|\d/u.test(x)).map(x => [s, x]); });
  function tonName(t) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (const z of tonText(t)) { const c = z.codePointAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return ((4294967296 * (2097151 & b) + (a >>> 0)) % 2821109907456).toString(36).padStart(8, '0');
  }
  const leer = () => ({ app: 'sprachen', v: 1, w: {}, p: {}, a: {}, g: {}, k: {}, s: { u: 0 }, d: {} });
  const sortiert = o => o && typeof o === 'object' && !Array.isArray(o) ? Object.keys(o).sort().reduce((r, k) => (r[k] = sortiert(o[k]), r), {}) : o;
  const text = o => JSON.stringify(sortiert(o));
  const neuer = (x, y) => !x ? y : !y ? x : (x.u || 0) !== (y.u || 0) ? ((x.u || 0) > (y.u || 0) ? x : y) : (text(x) >= text(y) ? x : y);
  function misch(a, b) { // zwei Stände zusammenführen: pro Eintrag gewinnt der neuere
    const r = leer();
    for (const doc of [a, b]) {
      if (!doc || doc.app !== 'sprachen') continue;
      for (const f of ['w', 'p', 'a', 'g', 'k']) for (const id of Object.keys(doc[f] || {})) if (/^[\p{L}\p{N}:_-]{1,120}$/u.test(id) && id !== '__proto__' && doc[f][id] && typeof doc[f][id] === 'object') r[f][id] = neuer(r[f][id], doc[f][id]);
      r.s = neuer(r.s, doc.s);
      for (const t of Object.keys(doc.d || {})) if (/^\d{4}-\d\d-\d\d$/.test(t)) for (const ger of Object.keys(doc.d[t])) if (/^g\w{1,12}$/.test(ger)) { const z = ((r.d[t] = r.d[t] || {})[ger] = r.d[t][ger] || {}); for (const l in doc.d[t][ger]) z[l] = Math.max(z[l] || 0, +doc.d[t][ger][l] || 0); }
    }
    return r;
  }
  function note(p, wie, heute, patzer, jetzt) { // wie: 0 nochmal, 1 gewusst, 2 einfach
    const alt = p && p.b || 0;
    let b = wie === 0 ? 1 : patzer ? 1 : Math.min(5, wie === 2 ? Math.max(3, alt + 2) : alt + 1);
    const n = { b, due: wie === 0 ? heute : plus(heute, TAGE[b]), n: (p && p.n || 0) + 1, f: (p && p.f || 0) + (wie === 0 ? 1 : 0), s: p && p.s || heute, u: jetzt };
    return n;
  }
  function zerlege(zeile) { // «Wort = Übersetzung», Tab, Strichpunkt oder « - »
    const z = zeile.trim(); if (!z) return null;
    const m = z.match(/^(.+?)(?:\t+|\s*[=;|→]\s*|\s+[-–—]\s+|:\s+)(.+)$/);
    if (!m) return { a: z, b: '' };
    const rest = m[2].split(/\t+|\s*[|;]\s*/);
    return { a: m[1].trim(), b: rest[0].trim(), x: (rest[1] || '').trim() };
  }
  g.KERN = { hoerteile, zahlWort, zahlen, tonText, tonName, TAGE, tag, plus, putz, flach, ohneArtikel, pruefe, themen, leer, misch, text, note, zerlege };
  if (typeof module !== 'undefined') module.exports = g.KERN;
})(typeof window !== 'undefined' ? window : globalThis);
