'use strict';
const K = window.KERN, INH = window.INHALT, FEST = K.themen(INH);
const SPR = { es: { n: 'Spanisch', st: { 'es-CO': 'Kolumbien', 'es-MX': 'Mexiko' }, z: 'áéíóúñü¿¡', tl: 'es' }, fr: { n: 'Französisch', st: { 'fr-FR': 'Frankreich', 'fr-CH': 'Schweiz' }, z: 'éèêàùçôîïœ', tl: 'fr' }, en: { n: 'Englisch', st: { 'en-US': 'USA', 'en-GB': 'Grossbritannien' }, z: '', tl: 'en' } };
const KEY = PV + 'v1', GHKEY = PV + 'gh', LKEY = PV + 'lang', GKEY = PV + 'geraet';
const $ = s => document.querySelector(s), main = $('#main');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const laden = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const merken = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const mz = (n, eins, viele) => n + ' ' + (n === 1 ? eins : viele);

let doc = K.misch(laden(KEY, null), null);
if (window.BRITISCH) SPR.en.st = { 'en-GB': 'Grossbritannien', 'en-US': 'USA' }; // erste Stimme = Voreinstellung
let L = laden(LKEY, PRO.start || 'es'); if (!SPR[L]) L = 'es';
let geraet = laden(GKEY, null); if (!geraet) { geraet = 'g' + Math.random().toString(36).slice(2, 8); merken(GKEY, geraet); }
const set = (k, d) => doc.s[k] === undefined ? d : doc.s[k];
function speichern() { if (!merken(KEY, doc)) toast('Speicher voll oder gesperrt. Bitte Sicherung machen.'); ghBald(); }
function setze(k, v) { doc.s[k] = v; doc.s.u = Date.now(); speichern(); }
let tT; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('an'); clearTimeout(tT); tT = setTimeout(() => e.classList.remove('an'), 2600); }

// ---------- Karten ----------
const START = ['verb1', 'zahl1', 'ferien'], START_EN = ['alltagus'];
// Lernweg: Reihenfolge aus den Gruppen, neue Themen ohne Gruppe kommen unter «Weitere»
const gruppen = l => { const T = INH[l].themen, G = (INH[l].gruppen || []).map(g => ({ t: g.t, d: g.d, th: g.ids.map(i => T.find(x => x.id === i)).filter(Boolean) })), drin = new Set(G.flatMap(g => g.th)), rest = T.filter(x => !drin.has(x)); return rest.length ? G.concat({ t: 'Weitere', d: 'Neu dazugekommen', th: rest }) : G; };
const naechstesThema = l => gruppen(l).flatMap(g => g.th).find(t => !aktiv(l, t.id) && fortschritt(t) < .3);
const offeneGruppen = {};
const aktiv = (l, t) => { const a = doc.a[l + ':' + t]; return a ? !!a.on : ((PRO.erste && PRO.erste[l]) || (l === 'en' ? START_EN : START)).includes(t); };
const eigene = l => Object.entries(doc.w).filter(([, w]) => !w.del && w.l === l).map(([id, w]) => ({ id, l, f: w.f, d: w.d, x: w.x || '', q: w.q || '', c: w.c || 0, eigen: true }));
function karten(l) { // eigene Wörter plus eingeschaltete Themen, ohne Doppelte
  const e = eigene(l).sort((a, b) => a.c - b.c), da = new Set(e.map(k => K.flach(k.f)));
  for (const t of INH[l].themen) if (aktiv(l, t.id)) for (const k of t.karten) if (!da.has(K.flach(k.f)) && !(doc.p[k.id] && doc.p[k.id].x)) { e.push(k); da.add(K.flach(k.f)); }
  return e;
}
// Eigene Themen: alle eigenen Wörter mit demselben Themennamen
const eigeneThemen = l => { const m = new Map(); for (const k of eigene(l)) if (k.q) { const s = K.flach(k.q); if (!m.has(s)) m.set(s, { id: 'e-' + encodeURIComponent(s), t: k.q, karten: [], q: [], eigen: true }); m.get(s).karten.push(k); } return [...m.values()].sort((a, b) => Math.max(...b.karten.map(k => k.c)) - Math.max(...a.karten.map(k => k.c))); }; // neuste zuerst
const themaVon = (l, id) => id && (/^(gr|p)-/.test(id) ? sammlung(l, id) : id.startsWith('e-') ? eigeneThemen(l).find(x => x.id === 'e-' + encodeURIComponent(id.slice(2)) || x.id === id) : INH[l].themen.find(x => x.id === id));
const karteVon = id => FEST[id] || (doc.w[id] && !doc.w[id].del ? Object.assign({ id, eigen: true }, doc.w[id]) : null);
function stand(l) {
  const h = K.tag(), ks = karten(l), r = { faellig: [], neu: [], fach: [0, 0, 0, 0, 0, 0], alle: ks };
  let heuteNeu = 0;
  for (const k of ks) { const p = doc.p[k.id]; if (!p || !p.b) { r.neu.push(k); continue; } r.fach[p.b]++; if (p.s === h && !k.eigen) heuteNeu++; if (p.due <= h) r.faellig.push(k); }
  // Neue Wörter: eigene zuerst, dann reihum aus den gewählten Themen, damit es abwechslungsreich bleibt
  const reihen = new Map(); for (const k of r.neu) { const t = k.eigen ? '' : k.t; if (!reihen.has(t)) reihen.set(t, []); reihen.get(t).push(k); }
  const eig = reihen.get('') || []; reihen.delete(''); const bunt = []; for (let i = 0, voll = 1; voll; i++) { voll = 0; for (const a of reihen.values()) if (a[i]) { bunt.push(a[i]); voll = 1; } } r.neu = eig.concat(bunt);
  r.faellig.sort((a, b) => doc.p[a.id].due < doc.p[b.id].due ? -1 : 1);
  const ei = r.neu.filter(k => k.eigen).length; // eigene Wörter sofort, das Tageslimit gilt nur für Themen
  r.neuHeute = ei + Math.max(0, Math.min(r.neu.length - ei, set('neu', 10) - heuteNeu));
  return r;
}
const gelernt = (t, l) => Object.values(doc.d[t] || {}).reduce((s, g) => s + (g[l] || 0), 0);

// ---------- Aussprache ----------
const kannTon = 'speechSynthesis' in window || !!window.TON;
if ('speechSynthesis' in window) speechSynthesis.getVoices();
let letzterTon = '', langsam = false;
const TON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
// Fertige Aufnahmen aus ton/. Fehlt eine (eigene Wörter), liest die Stimme des Geräts vor.
const WURZEL = new URL('.', document.querySelector('script[src$="kern.js"]').src).href, band = new Audio(); let bandLauf = null;
const vertont = {}; for (const [o, namen] of Object.entries(window.TON || {})) vertont[o] = new Set(namen.match(/.{8}/g));
function still() { bandLauf = null; band.pause(); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
band.onended = () => { const x = bandLauf; bandLauf = null; if (x && x.onend) x.onend(); };
// Aufnahmen zu eigenen Wörtern: liegen in der privaten Ablage, werden nachts erzeugt und hier im Browser behalten
const eigenTon = new Map(); let eigenLauf = false;
const tonOrdner = l => l === 'en' ? set('st-en', Object.keys(SPR.en.st)[0]) : l;
async function holeEigeneToene() {
  if (!gh || eigenLauf || !window.caches) return; eigenLauf = true;
  try {
    const c = await caches.open('eigen-ton'), roh = pfad => fetch('https://api.github.com/repos/' + gh.repo + '/contents/' + pfad, { cache: 'no-store', headers: { Authorization: 'Bearer ' + gh.token, Accept: 'application/vnd.github.raw+json' } });
    let da = null; const wort = Object.values(doc.w).filter(w => !w.del && SPR[w.l]).flatMap(w => [w.f, w.x].filter(Boolean).map(t => [tonOrdner(w.l), K.tonName(t)]));
    for (const [o, n] of wort) {
      const k = o + '/' + n; if (eigenTon.has(k) || (vertont[o] && vertont[o].has(n))) continue;
      const url = WURZEL + 'eigen/' + k; let a = await c.match(url);
      if (!a) {
        if (!da) { const q = await roh('ton/liste.json'); da = q.ok ? await q.json() : {}; }
        if (!(da[o] || []).includes(n)) continue;
        const q = await roh('ton/' + k + '.mp3'); if (!q.ok) continue;
        a = new Response(await q.blob(), { headers: { 'Content-Type': 'audio/mpeg' } }); await c.put(url, a.clone());
      }
      eigenTon.set(k, URL.createObjectURL(new Blob([await a.arrayBuffer()], { type: 'audio/mpeg' })));
    }
  } catch (e) { } // ohne Internet: die Stimme des Geräts
  eigenLauf = false;
}
function aufnahmeVon(s, l, art, wer = '') { if (wer) { const o = art + wer, n = K.tonName(s); return vertont[o] && vertont[o].has(n) ? WURZEL + 'ton/' + o + '/' + n + '.mp3' : ''; }
  const n = K.tonName(s), eigen = eigenTon.get((l === 'en' ? art : l) + '/' + n); if (eigen) return eigen; const o = l === 'en' ? art : l; return vertont[o] && vertont[o].has(n) ? WURZEL + 'ton/' + o + '/' + n + '.mp3' : ''; }
function sprich(t, l, wer) {
  if (!kannTon) return toast('Dieser Browser kann nicht vorlesen.');
  const s = K.tonText(t), art = set('st-' + l, Object.keys(SPR[l].st)[0]);
  langsam = letzterTon === s ? !langsam : false; letzterTon = s; // zweites Antippen: langsam
  still();
  const url = aufnahmeVon(s, l, art, wer);
  if (!url) return vomGeraet(s, l, art);
  const lauf = bandLauf = { onend: null };
  band.src = url; band.defaultPlaybackRate = band.playbackRate = langsam ? .7 : 1; band.preservesPitch = true;
  const ersatz = e => { if (bandLauf !== lauf || (e && e.name === 'AbortError') || (e && e.name === 'NotAllowedError')) return; bandLauf = null; const u = vomGeraet(s, l, art); if (u) u.onend = () => lauf.onend && lauf.onend(); }; // z. B. offline
  band.onerror = () => ersatz(); band.play().catch(ersatz);
  return lauf;
}
// Beste Stimme des Geräts: gute zuerst, Spassstimmen von macOS nie
const GUT = [/natural|neural|premium|enhanced|erweitert|siri/i, /google/i, /samantha|ava|allison|zoe|daniel|serena|kate|jamie|paulina|juan|angelica|soledad|thomas|audrey|aurelie|amélie|marie/i];
const SCHLECHT = /albert|bad news|good news|bahh|bells|boing|bubbles|cellos|fred|jester|junior|kathy|katrin|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical|princess|flüstern|glocken|nachrichten|neuigkeiten|monster|orgel|seifenblasen|spa(ss|ß)vogel|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i;
const stimmwert = v => { const i = GUT.findIndex(r => r.test(v.name)); return SCHLECHT.test(v.name) ? 9 : i < 0 ? 5 : i; };
function geraetStimme(l, art) {
  const sp = v => v.lang.replace('_', '-'), alle = speechSynthesis.getVoices().filter(v => sp(v).startsWith(l));
  const orte = l === 'es' ? [art, 'es-419', 'es-MX', 'es-US', 'es-CO', 'es-AR'] : [art]; // kolumbianische Stimmen sind selten
  const rang = v => { const i = orte.indexOf(sp(v)); return (stimmwert(v) > 8 ? 100 : 0) + (i < 0 ? 20 : i) * 10 + stimmwert(v); };
  return alle.sort((a, b) => rang(a) - rang(b))[0];
}
function vomGeraet(s, l, art) {
  if (!('speechSynthesis' in window)) return null;
  const u = new SpeechSynthesisUtterance(s), v = geraetStimme(l, art); u.lang = v ? v.lang : art; if (v) u.voice = v; u.rate = langsam ? .6 : .92;
  speechSynthesis.speak(u); return u;
}
const ton = (t, l = L) => kannTon ? `<button type="button" class="ton" data-ton="${esc(t)}" data-tl="${l}" aria-label="${esc(t)} anhören">${TON}</button>` : '<span></span>';

// ---------- Seiten ----------
const seite = h => '<div class="seite">' + h + '</div>';
function heute() {
  const s = stand(L), h = K.tag(), a = s.faellig.length, b = s.neuHeute, da = gelernt(h, L) > 0, wd = (new Date().getDay() + 6) % 7, mo = K.plus(h, -wd);
  const nt = s.neu.filter(k => !k.eigen).length < 5 && naechstesThema(L), gruss = TINTO[L][0][0];
  return `<section class="held"><h1>${da ? 'Super, heute schon gelernt!' : 'Bereit für 5 Minuten?'}</h1>
  <p class="unter">${a && b ? `${mz(a, 'Wort', 'Wörter')} zum Auffrischen und ${b} neue.` : a ? mz(a, 'Wort', 'Wörter') + ' zum Auffrischen.' : b ? mz(b, 'neues Wort wartet.', 'neue Wörter warten.') : 'Für heute ist alles gelernt. Eine Extrarunde geht immer.'}</p>
  <div class="start"><button class="btn gross" data-spiel="mix">${da ? 'Noch eine Runde' : 'Jetzt lernen'}</button></div>
  <div class="regal"><div class="blase" aria-live="polite"><strong lang="${L}">${esc(gruss)}</strong></div><button class="tinto" data-kater aria-label="Kater Tinto, antippen">${kater(!a && !b && da)}</button></div></section>
  ${seite(`${nt ? `<div class="hinweis" style="margin-bottom:24px"><p><strong>Zeit für neue Wörter.</strong> Als Nächstes passt «${esc(nt.t)}».</p><button class="btn klein" data-aktiv="${nt.id}">Dazunehmen</button></div>` : ''}${zielKarte()}<div class="zwei-sp">
  <section class="kachel"><h2>${PRO.nachher}</h2><p>Trag ein, was neu war. Du übst es gleich in der nächsten Runde.</p><div class="reihe"><a class="btn klein" href="#neu">Wörter eintragen</a><a class="link inzeile" href="#lektion">Nächste Lektion vorbereiten</a></div></section>
  <section class="kachel"><h2>Diese Woche gelernt</h2>${wocheHtml(mo, wd)}<a class="link inzeile" href="#fortschritt">Mein Fortschritt</a></section></div>
  ${gh || !Object.keys(doc.d).length ? '' : '<div class="hinweis" style="margin-top:24px"><p>Dein Fortschritt ist erst auf diesem Gerät gespeichert.</p><a class="btn klein hell" href="#mehr/abgleich">Auf allen Geräten nutzen</a></div>'}`)}`;
}
const wocheHtml = (mo, wd) => `<ul class="woche">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((t, i) => { const c = gelernt(K.plus(mo, i), L); return `<li class="${c ? 'ja' : ''}${i === wd ? ' heute' : ''}"><span>${c || ''}</span>${t}</li>`; }).join('')}</ul>`;
const STUFE = ['Neu', 'Frisch', 'Frisch', 'Sitzt bald', 'Sitzt', 'Sitzt'];
function fortschrittSeite() {
  const f = stand(L).fach, neu = stand(L).neu.length, z = [['Neu', 'Noch nie geübt', neu], ['Frisch', 'Kommt nach 1 bis 2 Tagen wieder', f[1] + f[2]], ['Sitzt bald', 'Kommt nach 5 Tagen wieder', f[3]], ['Sitzt', 'Kommt nach 12 bis 30 Tagen wieder', f[4] + f[5]]], max = Math.max(1, ...z.map(x => x[2]));
  return seite(`<a class="zurueck" href="#heute">Zurück</a><h1>Mein Fortschritt</h1><ul class="stufen">${z.map(([t, u, n]) => `<li><strong>${t}</strong><span class="soft">${u}</span><b>${n}</b><span class="balken"><i style="width:${100 * n / max}%"></i></span></li>`).join('')}</ul>
  <p style="margin-top:16px;max-width:38em">Weisst du ein Wort, kommt es später wieder. Weisst du es nicht, kommt es morgen nochmals.</p><section class="abschnitt reise">${reiseKurz()}</section>${missionHeute()}`);
}
const fortschritt = t => t.karten.reduce((s, k) => s + Math.min(3, doc.p[k.id] && doc.p[k.id].b || 0), 0) / (3 * t.karten.length);
const niveauText = () => `${L === 'es' ? 'Spanisch aus Kolumbien und Mexiko' : L === 'en' ? (window.BRITISCH ? 'Britisches Englisch' : 'Amerikanisches Englisch') : SPR[L].n}, Niveau ${(PRO.niveau || {})[L] || (L === 'en' ? 'B1 bis B2' : 'A1 bis A2')}`;
const kopfThemen = s => `<div class="seite"><a class="zurueck" href="#spielen">Zurück zum Üben</a><h1>${{ grammatik: 'Grammatik', klang: 'Aussprache', pruefung: 'Prüfung' }[s]}</h1>`;
function themenSeite(id) {
  if (id === 'pruefung') return pruefungListe();
  if (id && id.startsWith('p-')) { const [x, nr] = id.slice(2).split('/'); return pruefungSeite(x, nr); }
  if (id && id.startsWith('gr-')) { const [x, y] = id.slice(3).split('/'); return gruppeSeite(x, y); }
  if (id === 'klang' || /^k\d+$/.test(id || '')) return klangSeite(id);
  if (id && id.startsWith('g-')) return grammatik(id.slice(2));
  const t = themaVon(L, id);
  if (t) return seite(`<a class="zurueck" href="#themen">Zurück zu allen Themen</a><h1>${esc(t.t)}</h1><div class="reihe"><button class="btn" data-thema="${t.id}">Dieses Thema lernen</button>${t.eigen ? `<a class="btn hell" href="#neu/${t.id}">Wörter dazu</a>` : schalter(t)}</div>
  ${t.eigen ? '' : `<section class="abschnitt"><h2>Zum Reden</h2><ul class="fragen">${t.q.map(q => `<li lang="${L}">${esc(q)}${ton(q)}</li>`).join('')}</ul><div class="reihe"><button class="btn klein hell" data-kopie="${t.id}">Fragen kopieren</button></div></section>`}
  <section class="abschnitt"><h2>${t.karten.length} Wörter</h2><ul class="liste">${t.karten.map(wortZeile).join('')}</ul></section>`);
  if (id && id.startsWith('d-')) return dialog(id.slice(2));
  if (id === 'grammatik') return kopfThemen(id) + `<p class="soft" style="margin-top:8px">Eine kurze Erklärung, dann ein paar Übungen.</p><ul class="liste">${INH[L].grammatik.map(x => { const r = doc.g[L + ':' + x.id]; return `<li class="thema"><a href="#themen/g-${x.id}"><strong>${esc(x.t)}</strong></a><span class="fachnr">${r ? r.r + ' von ' + x.ex.length + ' richtig' : ''}</span></li>`; }).join('')}</ul></div>`;
  return seite(`<h1>Themen</h1><p class="soft" style="margin-top:6px">${niveauText()}</p><label class="sr" for="tsuche">Thema oder Wort suchen</label><input type="search" id="tsuche" placeholder="Thema oder Wort suchen" value="${esc(tSuche)}" style="margin-top:14px" autocomplete="off"><div id="tl">${themenListe()}</div>`);
}
let tSuche = '';
function themenListe() {
  if (tSuche.trim().length > 1) {
    const q = K.flach(tSuche), th = [...new Set(eigeneThemen(L).concat(INH[L].themen).filter(t => K.flach(t.t).includes(q)).concat(passend(tSuche, []).themen))].slice(0, 8), ks = [...new Map(eigene(L).concat(Object.values(FEST)).filter(k => k.l === L && K.flach(k.f + ' ' + k.d).includes(q)).map(k => [K.flach(k.f), k])).values()].slice(0, 40);
    return `${th.length ? `<h2 class="zw">Themen</h2><ul class="liste">${th.map(themaZeile).join('')}</ul>` : ''}${ks.length ? `<h2 class="zw">Wörter</h2><ul class="liste">${ks.map(wortZeile).join('')}</ul>` : ''}${th.length || ks.length ? '' : `<div class="leerzustand"><p>Dazu gibt es noch nichts Fertiges.</p><div class="reihe"><a class="btn klein" href="#neu">Eigene Wörter eintragen</a></div></div>`}`;
  }
  const e = eigeneThemen(L), da = INH[L].themen.filter(t => aktiv(L, t.id));
  return `<h2 class="zw">Das lernst du gerade</h2><ul class="liste">${e.concat(da).map(themaZeile).join('')}</ul>${e.length + da.length ? '' : '<p class="soft" style="margin-top:8px">Noch nichts. Nimm unten ein Thema dazu.</p>'}
  <h2 class="zw">Weitere Themen</h2><p class="soft">Tippe auf eine Gruppe und nimm dazu, was dich interessiert.</p>${gruppenListe()}
  <div class="reihe" style="margin-top:24px"><a class="btn klein hell" href="#woerter">Alle meine Wörter</a></div>
  <details class="falt" ${ordnung === 'weg' ? '' : 'open'}><summary>Themen anders ordnen</summary>${ordnungsWahl()}</details>`;
}
// Findet zu einem Lektionsthema und seinen Wörtern die passenden fertigen Themen und Grammatikseiten
const GLEICH = { urlaub: 'ferien reisen', arzt: 'gesundheit', krank: 'gesundheit', korper: 'gesundheit', job: 'arbeit beruf', buro: 'arbeit', kleider: 'einkaufen', shopping: 'einkaufen', markt: 'einkaufen', hobby: 'freizeit', hobbys: 'freizeit', sport: 'freizeit training', kochen: 'kuche', bestellen: 'restaurant', wetter: 'natur', haus: 'wohnen', wohnung: 'wohnen', gestern: 'vergangenheit', perfekt: 'vergangenheit', flug: 'flughafen reisen', auto: 'unterwegs', stadt: 'unterwegs orte', freunde: 'verabreden freizeit', vorstellen: 'kennenlernen', vergangenheit: 'erzahlen', comida: 'essen', viaje: 'reisen ferien', trabajo: 'arbeit', casa: 'wohnen', salud: 'gesundheit', clima: 'natur', nourriture: 'essen', voyage: 'reisen ferien', travail: 'arbeit', maison: 'wohnen', sante: 'gesundheit', travel: 'reisen', food: 'essen', health: 'gesundheit', work: 'beruf' };
function passend(titel, woerter) {
  const roh = K.flach(titel).split(/[^\p{L}\d]+/u).filter(w => w.length > 3 || GLEICH[w]), stamm = [...new Set(roh.concat(roh.flatMap(w => (GLEICH[w] || '').split(' '))))].filter(w => w.length > 3 && !/^(lektion|italki|thema|neue|woerter|worter|uber|oder|eine|mein|meine|clase|class|lesson|lecon|cours)$/.test(w)).map(w => w.slice(0, Math.max(4, w.length - (w.length > 8 ? 3 : w.length > 6 ? 2 : 1))));
  const f = new Set(woerter.map(w => K.ohneArtikel(K.flach(w)))), hat = (t, w) => (' ' + t).includes(' ' + w);
  const punkte = t => stamm.reduce((s, w) => s + (hat(K.flach(t.t), w) ? 10 : 0) + Math.min(3, t.karten.filter(k => hat(K.flach(k.d), w) || hat(K.ohneArtikel(K.flach(k.f)), w)).length), 0) + 2 * t.karten.filter(k => f.has(K.ohneArtikel(K.flach(k.f)))).length;
  const alle = INH[L].themen.map(t => [punkte(t), t]).filter(x => x[0] > 1).sort((a, b) => b[0] - a[0]);
  const gr = [g => g.t].concat(alle.length ? [] : g => g.id + ' ' + g.p).map(f => INH[L].grammatik.filter(g => stamm.some(w => hat(K.flach(f(g)), w)))).find(x => x.length) || [];
  return { themen: alle.filter(x => x[0] >= alle[0][0] / 3).slice(0, 3).map(x => x[1]), grammatik: gr.slice(0, 2) };
}
function gruppenListe() {
  if (ordnung === 'meine') return meineListe();
  const key = L + ordnung, G = ordnung === 'niveau' ? nachNiveau(L) : gruppen(L), offen = offeneGruppen[key] = offeneGruppen[key] || new Set();
  return G.map((g, i) => { const f = Math.round(100 * g.th.reduce((s, t) => s + fortschritt(t), 0) / g.th.length); return `<details class="gruppe" data-gr="${i}" ${offen.has(i) ? 'open' : ''}><summary><span><strong>${esc(g.t)}</strong><span class="soft">${esc(g.d)}</span></span><span class="fachnr">${mz(g.th.length, 'Thema', 'Themen')}${f ? '<br>' + f + ' %' : ''}</span></summary><ul class="liste">${g.th.map(themaZeile).join('')}</ul></details>`; }).join('');
}
document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.gr !== undefined && d.isConnected) { const o = offeneGruppen[L + ordnung]; if (o) d.open ? o.add(+d.dataset.gr) : o.delete(+d.dataset.gr); } }, true);
const schalter = t => { const a = aktiv(L, t.id); return `<button class="schalter" data-aktiv="${t.id}" aria-pressed="${a}" aria-label="${esc(t.t)}: ${a ? 'ist dabei, entfernen' : 'dazunehmen'}">${a ? '✓ Dabei' : 'Dazunehmen'}</button>`; };
function wortZeile(k) {
  const p = doc.p[k.id];
  return `<li class="wort">${ton(k.f, k.l)}<div><p><b lang="${k.l}">${esc(k.f)}</b><br>${esc(k.d)}</p>${k.x ? `<p class="bsp" lang="${k.l}">${esc(k.x)}</p>` : ''}</div><div class="fachnr">${p && p.x ? 'Weggelegt' : STUFE[p && p.b || 0]}${k.eigen ? `<br><button class="link" data-edit="${esc(k.id)}" aria-label="${esc(k.f)} ändern">Ändern</button>` : p && p.x ? `<br><button class="link" data-weg="${esc(k.id)}">Zurückholen</button>` : ''}</div></li>`;
}
function mitLuecke(s, w) { const l = w ? '<strong>' + esc(w) + '</strong>' : '<span aria-label="Lücke">____</span>'; return esc(s).replace(w.endsWith("'") ? '___ ' : '___', l); }
let dSt = {};
function dialog(id) {
  const x = INH[L].dialoge.find(y => y.id === id); if (!x) return spielenSeite();
  const s = dSt[L + id] = dSt[L + id] || { n: 0, auf: false }, ende = s.n >= x.z.length, jetzt = x.z[s.n], ich = !ende && jetzt[0] === 'i';
  const zeile = ([w, f, d], i) => `<li class="${w === 'i' ? 'ich' : ''}"><div><p lang="${L}"><strong>${esc(f)}</strong></p><p>${esc(d)}</p></div>${ton(f)}</li>`;
  return seite(`<a class="zurueck" href="#spielen/dialoge">Zurück zu den Dialogen</a><h1>${esc(x.t)}</h1><ol class="dialog">${x.z.slice(0, ich && !s.auf ? s.n : s.n + 1).map(zeile).join('')}</ol>
  <div class="dran" aria-live="polite">${ende ? `<h2>Geschafft</h2><p>Noch einmal, diesmal ohne lange zu überlegen?</p><div class="reihe"><button class="btn" data-dneu="${id}">Nochmals</button><a class="btn hell" href="#spielen/dialoge">Anderer Dialog</a></div>`
    : ich && !s.auf ? `<p class="soft">Du bist dran. Sag laut:</p><p class="sag">${esc(jetzt[2])}</p><button class="btn" data-dzeig="${id}">So sagt man es</button>${aufnahme()}`
    : `<button class="btn" data-dweiter="${id}">${ich ? 'Weiter' : s.n + 1 < x.z.length ? 'Antworten' : 'Fertig'}</button>${ich && rekUrl ? aufnahme() : ''}`}</div>`);
}
function dTon(id) { const x = INH[L].dialoge.find(y => y.id === id), s = dSt[L + id], z = x.z[s.n]; if (z && (z[0] === 'a' || s.auf)) { letzterTon = ''; if (kannTon) sprich(z[1], L); } const b = main.querySelector('.dran .btn'); if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); } }
let gAntw = {};
function grammatik(id) {
  const g = INH[L].grammatik.find(x => x.id === id); if (!g) return themenSeite('grammatik');
  const kopf = g.tab[0][0] === '' || g.tab[0][0] === 'falsch', z = kopf ? g.tab.slice(1) : g.tab, satz = g.tab[0].length === 2;
  const a = gAntw[L + id] = gAntw[L + id] || {}, fertig = g.ex.every((_, i) => a[i]), r = g.ex.filter((e, i) => a[i] && a[i][0] === e[1]).length;
  return seite(`<a class="zurueck" href="#themen/grammatik">Zurück zur Grammatik</a><h1>${esc(g.t)}</h1><p style="margin-top:12px;max-width:38em">${esc(g.p)}</p>
  <div class="tabelle${satz ? ' satz' : ''}" tabindex="0" role="region" aria-label="Tabelle"><table>${kopf ? '<thead><tr>' + g.tab[0].map(c => `<th scope="col">${esc(c)}</th>`).join('') + '</tr></thead>' : ''}<tbody>${z.map(r => '<tr>' + r.map(c => `<td>${esc(c)}</td>`).join('') + '</tr>').join('')}</tbody></table></div>
  <h2>Was passt?</h2><ol class="uebung">${g.ex.map((e, i) => { const w = a[i] || [], ok = w[w.length - 1] === e[1]; return `<li><p lang="${L}">${mitLuecke(e[0], ok ? e[1] : '')}</p><div class="opt" lang="${L}">${misch(e.slice(1), id + i).map(o => `<button data-g="${id}" data-i="${i}" data-o="${esc(o)}" class="${w.includes(o) ? (o === e[1] ? 'ja' : 'nein') : ''}" ${ok || w.includes(o) ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div></li>`; }).join('')}</ol>
  ${fertig && g.ex.every((e, i) => a[i].includes(e[1])) ? `<p style="margin-top:18px" role="status"><strong>${r} von ${g.ex.length} auf Anhieb richtig.</strong></p><div class="reihe"><button class="btn klein" data-gneu="${id}">Nochmals üben</button></div>` : ''}`);
}
function misch(a, saat) { let h = 7; for (const c of saat) h = (h * 31 + c.charCodeAt(0)) >>> 0; const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; }

// ---------- Wörter eintragen ----------
let entwurf = { t: '', von: 'f', q: '', zeilen: null };
function neuSeite() {
  const n = SPR[L].n;
  if (entwurf.zeilen) {
    const z = entwurf.zeilen;
    return seite(`<h1>Stimmt das so?</h1><p class="soft" style="margin-top:6px;max-width:36em">Übersetzungen aus dem Internet sind Vorschläge. Du kannst alles ändern.</p>
    <ul class="liste" id="vorliste">${z.map((r, i) => `<li class="vor"><input type="text" data-vf="${i}" value="${esc(r.f)}" lang="${L}" aria-label="${n}" placeholder="${n}" autocapitalize="off"><input type="text" data-vd="${i}" value="${esc(r.d)}" aria-label="Deutsch" placeholder="${r.sucht ? 'sucht ...' : 'Deutsch'}" autocapitalize="off"><button class="weg" data-vweg="${i}" aria-label="Zeile entfernen">×</button>${r.info ? `<p class="info">${esc(r.info)}</p>` : ''}</li>`).join('')}</ul>
    <div class="reihe"><button class="btn" data-vok ${z.length ? '' : 'disabled'}>${mz(z.length, 'Wort', 'Wörter')} speichern</button><button class="btn hell" data-vtausch>Seiten tauschen</button><button class="link" data-vzurueck>Zurück zur Eingabe</button></div>`);
  }
  if (abschluss) return abschlussSeite();
  const e = eigeneThemen(L);
  return seite(`<h1>Was hast du gelernt?</h1><p style="margin-top:8px;max-width:36em">${PRO.woher}</p>
  <form data-liste><label class="feld" for="quelle">1. Worum ging es?</label><input type="text" id="quelle" list="themenliste" value="${esc(entwurf.q)}" placeholder="Zum Beispiel: ${{ es: 'Im Restaurant', fr: 'Reisen', en: window.BRITISCH ? 'Medien' : 'Meetings' }[L]}" maxlength="40" autocomplete="off"><datalist id="themenliste">${e.map(x => `<option value="${esc(x.t)}">`).join('')}</datalist>
  <label class="feld" for="liste">2. Welche Wörter waren neu? <small>Eines pro Zeile. Die Übersetzung findet die Seite für dich.</small></label><textarea id="liste" autocapitalize="off" spellcheck="false" placeholder="${{ es: 'la bufanda\nel paraguas = der Schirm\n¡Qué nota!', fr: 'la montre\nle parapluie = der Schirm\nÇa marche !', en: 'to procrastinate\numbrella = Schirm\nfair enough' }[L]}">${esc(entwurf.t)}</textarea>
  <div class="zeilenwahl"><span id="vonL">Ich schreibe auf</span><div class="wahl" role="group" aria-labelledby="vonL"><button type="button" data-von="f" aria-pressed="${entwurf.von === 'f'}">${n}</button><button type="button" data-von="d" aria-pressed="${entwurf.von === 'd'}">Deutsch</button></div></div>
  <div class="reihe" style="margin-top:20px"><button class="btn breit">Weiter</button></div></form>
  ${e.length ? `<section class="abschnitt"><h2>Schon eingetragen</h2><ul class="liste">${e.slice(0, 5).map(themaZeile).join('')}</ul></section>` : ''}
  <details class="falt"><summary>Gut zu wissen</summary><p>Du weisst nur noch das Thema? Lass die Wörter leer, dann bekommst du passende fertige Wörter. Aus Excel kannst du zwei Spalten direkt einfügen. Für die Übersetzung geht nur das einzelne Wort an den Dienst MyMemory, trag darum nichts Vertrauliches ein.</p></details>`);
}
let abschluss = null; // { n, q, themen, grammatik } nach dem Speichern
function abschlussSeite() {
  const a = abschluss, eig = a.n && eigeneThemen(L).find(x => K.flach(x.t) === K.flach(a.q));
  return seite(`<h1 tabindex="-1">${a.n ? mz(a.n, 'Wort', 'Wörter') + ' gespeichert' : esc(a.q)}</h1><p style="margin-top:8px">${a.n ? 'Sie kommen in deiner nächsten Runde.' : a.themen.length || a.grammatik.length ? 'Das habe ich dazu gefunden.' : 'Dazu gibt es noch nichts Fertiges. Trag ein paar eigene Wörter ein, dann übst du sie hier.'}</p>
  ${a.n ? `<div class="reihe"><button class="btn breit" ${eig ? `data-thema="${eig.id}"` : 'data-spiel="mix"'}>Gleich üben</button></div>` : ''}
  ${a.themen.length ? `<section class="abschnitt"><h2>${a.n ? 'Das passt dazu' : 'Fertige Wörter'}</h2><p class="soft">Nimm es dazu, dann übst du es mit.</p><ul class="liste">${a.themen.map(themaZeile).join('')}</ul></section>` : ''}
  ${a.grammatik.length ? `<section class="abschnitt"><h2>Grammatik dazu</h2><ul class="liste">${a.grammatik.map(g => `<li class="thema"><a href="#themen/g-${g.id}"><strong>${esc(g.t)}</strong></a><span class="fachnr">Ansehen</span></li>`).join('')}</ul></section>` : ''}
  <div class="reihe" style="margin-top:26px"><button class="btn klein hell" data-nochmehr>${a.n || a.themen.length ? 'Mehr eintragen' : 'Wörter eintragen'}</button><a class="link inzeile" href="#lektion">Nächste Lektion vorbereiten</a></div>`);
}
// Vor der Lektion: Thema wählen, Fragen üben, Notizen für die Lehrperson
let lekThema = {};
const lektionThema = () => INH[L].themen.find(t => t.id === lekThema[L]) || (e => e && passend(e.t, e.karten.map(k => k.f)).themen[0])(eigeneThemen(L)[0]) || INH[L].themen.find(t => aktiv(L, t.id) && fortschritt(t) < 1) || INH[L].themen[0];
function lektionSeite() {
  const t = lektionThema(), schwer = karten(L).filter(k => doc.p[k.id] && doc.p[k.id].f > 0).sort((a, b) => doc.p[b.id].f - doc.p[a.id].f).slice(0, 5);
  return seite(`<a class="zurueck" href="#heute">Zurück</a><h1>Nächste Lektion</h1><label class="feld" for="lthema">Worüber möchtest du reden?</label><select id="lthema">${gruppen(L).map(g => `<optgroup label="${esc(g.t)}">${g.th.map(x => `<option value="${x.id}" ${x === t ? 'selected' : ''}>${esc(x.t)}</option>`).join('')}</optgroup>`).join('')}</select>
  <section class="abschnitt"><h2>Diese Fragen kannst du üben</h2><p class="soft">Hör zu und antworte laut.</p><ul class="fragen">${t.q.map(q => `<li lang="${L}">${esc(q)}${ton(q)}</li>`).join('')}</ul></section>
  ${schwer.length ? `<section class="abschnitt"><h2>Frag danach</h2><p class="soft">Diese Wörter waren bisher schwierig.</p><ul class="liste">${schwer.map(wortZeile).join('')}</ul></section>` : ''}
  <div class="reihe" style="margin-top:24px"><button class="btn breit" data-lehr>Notizen für die Lehrperson kopieren</button></div><p class="soft" style="margin-top:10px;max-width:36em">Enthält das Thema, die Fragen, deine neuen und deine schwierigen Wörter, alles auf ${SPR[L].n}.</p>`);
}
// Die Übersetzungshilfe schlägt oft Wörter aus Spanien vor
const LATAM = { coche: 'carro', zumo: 'jugo', ordenador: 'computador', patata: 'papa', patatas: 'papas', 'teléfono móvil': 'celular', móvil: 'celular', autobús: 'bus', camarero: 'mesero', camarera: 'mesera', conducir: 'manejar', aparcamiento: 'parqueadero', aparcar: 'parquear', fontanero: 'plomero', melocotón: 'durazno', enfadado: 'bravo', coger: 'tomar', vosotros: 'ustedes' };
const latam = (t, l) => l !== 'es' ? t : t.replace(/teléfono móvil|\p{L}+/giu, w => { const n = LATAM[w.toLowerCase()]; return n ? (/^\p{Lu}/u.test(w) ? n[0].toUpperCase() + n.slice(1) : n) : w; }).replace(/^El (?=\p{Ll}+$)/u, 'el ').replace(/^La (?=\p{Ll}+$)/u, 'la ');
async function uebersetze(w, von, l) { // zuerst die eigenen Inhalte, dann MyMemory
  const s = K.ohneArtikel(K.flach(w));
  for (const k of Object.values(FEST)) if (k.l === l) {
    if (von === 'f' && K.ohneArtikel(K.flach(k.f)) === s) return { f: k.f, d: k.d, x: k.x, info: '' };
    if (von === 'd' && k.d.split(/[,;]/).some(d => K.flach(d).replace(/^(der|die|das|ein|eine) /, '') === K.flach(w).replace(/^(der|die|das|ein|eine) /, ''))) return { f: k.f, d: k.d, x: k.x, info: '' };
  }
  const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(w.slice(0, 300)) + '&langpair=' + (von === 'f' ? l + '|de' : 'de|' + l));
  const j = await r.json(), t = j && j.responseData && j.responseData.translatedText;
  if (!r.ok || +j.responseStatus !== 200 || !t || /MYMEMORY WARNING|INVALID/i.test(t)) throw new Error('keine');
  const sauber = t.replace(/ß/g, 'ss').trim();
  return von === 'f' ? { f: w, d: sauber, info: 'Vorschlag aus dem Internet' } : { f: l === 'en' && window.BRITISCH ? window.BRITISCH.wort(sauber) : latam(sauber, l), d: w, info: 'Vorschlag aus dem Internet' };
}
function pruefeListe(text, von, q) {
  const vorhanden = new Set(eigene(L).map(k => K.flach(k.f))), l = L; q = q.trim();
  const z = text.split('\n').map(K.zerlege).filter(Boolean).slice(0, 200).map(r => r.b ? { f: r.a, d: r.b, x: r.x } : von === 'f' ? { f: r.a, d: '', sucht: 1 } : { f: '', d: r.a, sucht: 1 });
  if (!z.length) { if (!q) return toast('Trag ein Thema oder ein Wort ein.'); abschluss = Object.assign({ n: 0, q }, passend(q, [])); entwurf.q = ''; return geh('neu', true); }
  z.forEach(r => { if (r.f && vorhanden.has(K.flach(r.f))) r.info = 'Dieses Wort hast du schon. Beim Speichern wird es aktualisiert.'; });
  entwurf = { t: text, von, q, zeilen: z };
  geh('neu', true);
  (async () => { for (const r of z) { if (!r.sucht) continue;
    try { const u = await uebersetze(r.f || r.d, von, l); if (!r.f) r.f = u.f; if (!r.d) r.d = u.d; if (u.x) r.x = u.x; r.info = r.info || u.info; }
    catch (e) { r.info = navigator.onLine === false ? 'Kein Internet. Bitte selbst ergänzen.' : 'Keine Übersetzung gefunden. Bitte selbst ergänzen.'; }
    r.sucht = 0;
    const i = z.indexOf(r); if (entwurf.zeilen !== z || i < 0) continue;
    const a = $(`[data-vf="${i}"]`), b = $(`[data-vd="${i}"]`); if (!a) continue;
    a.value = r.f; b.value = r.d; b.placeholder = 'Deutsch';
    if (r.info && !a.parentNode.querySelector('.info')) a.parentNode.insertAdjacentHTML('beforeend', `<p class="info">${esc(r.info)}</p>`);
  } })();
}
function speichereListe() {
  const z = entwurf.zeilen, ok = z.filter(r => r.f.trim() && r.d.trim()), jetzt = Date.now(), da = new Map(eigene(L).map(k => [K.flach(k.f), k.id]));
  if (!ok.length) return toast('Es braucht das Wort und die Übersetzung.');
  ok.forEach((r, i) => { const alt = da.get(K.flach(r.f)), id = alt || 'u' + jetzt.toString(36) + i + Math.random().toString(36).slice(2, 5), v = doc.w[alt] || {};
    doc.w[id] = { l: L, f: r.f.trim(), d: r.d.trim(), x: r.x || v.x || '', q: entwurf.q.trim() || v.q || 'Lektion ' + new Date().toLocaleDateString('de-CH', { day: 'numeric', month: 'long' }), c: v.c || jetzt + i, u: jetzt }; da.set(K.flach(r.f), id); });
  speichern();
  const rest = z.filter(r => !ok.includes(r));
  if (rest.length) { entwurf.zeilen = rest; geh('neu', true); toast(mz(ok.length, 'Wort', 'Wörter') + ' gespeichert. Beim Rest fehlt die Übersetzung.'); }
  else { const q = doc.w[da.get(K.flach(ok[0].f))].q; abschluss = Object.assign({ n: ok.length, q }, passend(q, ok.map(r => r.f))); abschluss.themen = abschluss.themen.filter(t => !aktiv(L, t.id)); entwurf = { t: '', von: entwurf.von, q: '', zeilen: null }; geh('neu', true); }
}

// ---------- Wörterliste ----------
let suche = '', filter = 'kasten';
function woerterListe() {
  const q = K.flach(suche);
  let ks = filter === 'eigene' ? eigene(L).sort((a, b) => b.c - a.c) : karten(L);
  if (filter === 'schwer') ks = ks.filter(k => doc.p[k.id] && doc.p[k.id].f >= 2).sort((a, b) => doc.p[b.id].f - doc.p[a.id].f);
  if (q) { ks = (filter === 'kasten' ? karten(L).concat(Object.values(FEST).filter(k => k.l === L && !karten(L).some(x => x.id === k.id))) : ks).filter(k => K.flach(k.f + ' ' + k.d).includes(q)); }
  if (!ks.length) return `<div class="leerzustand"><p>${q ? 'Kein Wort gefunden.' : filter === 'schwer' ? 'Hier erscheinen Wörter, die du mindestens zweimal nicht gewusst hast.' : 'Du hast noch keine eigenen Wörter.'}</p>${filter === 'eigene' && !q ? '<div class="reihe"><a class="btn klein" href="#neu">Wörter eintragen</a></div>' : ''}</div>`;
  return `<p class="soft" style="margin-top:14px">${mz(ks.length, 'Wort', 'Wörter')}</p><ul class="liste">${ks.slice(0, 400).map(wortZeile).join('')}</ul>`;
}
const woerter = () => seite(`<a class="zurueck" href="#themen">Zurück zu den Themen</a><h1>Meine Wörter</h1><label class="sr" for="suche">Suchen</label><input type="search" id="suche" placeholder="Suchen, auf Deutsch oder ${SPR[L].n}" value="${esc(suche)}" style="margin-top:14px"><div class="wahl">${[['kasten', 'Alle'], ['eigene', 'Eigene'], ['schwer', 'Schwierige']].map(([k, t]) => `<button data-filter="${k}" aria-pressed="${filter === k}">${t}</button>`).join('')}</div>${filter === 'schwer' && karten(L).some(k => doc.p[k.id] && doc.p[k.id].f >= 2) ? '<div class="reihe"><button class="btn klein" data-los="schwer">Schwierige üben</button></div>' : ''}<div id="wl">${woerterListe()}</div>`);
function aendern(id) {
  const w = doc.w[id]; if (!w || w.del) return woerter();
  return seite(`<a class="zurueck" href="#woerter">Zurück zu den Wörtern</a><h1>Wort ändern</h1><form data-aendern="${esc(id)}"><label class="feld">${SPR[w.l].n}<input type="text" name="f" value="${esc(w.f)}" lang="${w.l}" autocapitalize="off" required></label><label class="feld">Deutsch<input type="text" name="d" value="${esc(w.d)}" autocapitalize="off" required></label><label class="feld">Beispielsatz<input type="text" name="x" value="${esc(w.x)}" lang="${w.l}"></label><label class="feld">Thema<input type="text" name="q" value="${esc(w.q)}"></label><div class="reihe" style="margin-top:20px"><button class="btn">Speichern</button><button type="button" class="link" data-loesch="${esc(id)}">Wort löschen</button></div></form>`);
}

// ---------- Mehr ----------
const wahl = (k, d, o) => `<div class="wahl" role="group">${o.map(([v, t]) => `<button data-set="${k}" data-v="${esc(v)}" aria-pressed="${set(k, d) === v}">${t}</button>`).join('')}</div>`;
function mehr(auf) {
  const falt = (id, t, u, h) => `<details class="falt gross" ${auf === id ? 'open' : ''}><summary><span>${t}<small>${u}</small></span></summary>${h}</details>`;
  return seite(`<h1>Einstellungen</h1><section style="margin-top:8px"><p class="feld">Neue Wörter pro Tag</p>${wahl('neu', 10, [[5, '5'], [10, '10'], [20, '20']])}${kannTon ? `<p class="feld">Wörter automatisch vorlesen</p>${wahl('auto', 1, [[1, 'Ja'], [0, 'Nein']])}` : ''}</section>
  <section class="abschnitt">${falt('abgleich', 'Auf Handy und Computer nutzen', gh ? 'Eingerichtet' : 'Noch nicht eingerichtet', `${gh ? `<p style="margin-top:8px">Verbunden mit <strong>${esc(gh.repo)}</strong>, Datei <strong>${esc(gh.file)}</strong>.</p><p class="soft" id="ghMsg" role="status">${esc(ghText)}</p><div class="reihe"><button class="btn klein" data-gh="sync">Jetzt abgleichen</button><button class="link" data-gh="aus">Trennen</button></div>`
    : `<p style="margin-top:8px;max-width:38em">Einmal einrichten, dann sind deine Wörter auf Handy und Computer gleich. Du brauchst dafür einen Schlüssel von GitHub. Er öffnet deine private Ablage «sprachen-daten». Danach bekommen auch deine eigenen Wörter über Nacht eine schöne Stimme.</p><ol style="margin-top:10px"><li><a href="https://github.com/settings/personal-access-tokens/new?name=sprachen-${PRO.name.toLowerCase()}&description=Abgleich+Sprachen+${PRO.name}&contents=write" target="_blank" rel="noopener">Schlüssel auf GitHub erstellen</a></li><li>Bei «Repository access»: «Only select repositories», dann <strong>sprachen-daten</strong> wählen</li><li>Bei «Permissions»: «Contents» auf <strong>Read and write</strong></li><li>Schlüssel kopieren und hier einfügen, auf jedem Gerät einmal</li></ol><form data-ghform><label class="feld">Schlüssel <small>Beginnt mit github_pat_ und bleibt auf diesem Gerät</small><input type="password" name="token" autocomplete="off" autocapitalize="off" spellcheck="false"></label><label class="feld">Ablage<input type="text" name="repo" value="tline09/sprachen-daten" autocapitalize="off" spellcheck="false"></label><p id="ghMsg" role="status" class="soft"></p><div class="reihe"><button class="btn klein">Verbinden</button></div></form>`}`)}
  ${falt('app', 'Als App aufs Handy', 'Mit eigenem Symbol, auch ohne Internet', `<ol><li>iPhone: Seite in Safari öffnen, auf «Teilen» tippen, dann «Zum Home-Bildschirm».</li><li>Android: Seite in Chrome öffnen, Menü mit den drei Punkten, dann «App installieren».</li></ol>`)}
  ${falt('mehr', 'Mehr Einstellungen', 'Rundenlänge, Töne, Sprechzeit, Stimme', `<p class="feld">Wörter pro Kartenrunde</p>${wahl('menge', 10, [[5, '5'], [10, '10'], [20, '20'], [40, '40']])}<p class="feld">Töne bei richtig und falsch</p>${wahl('toene', 1, [[1, 'Ja'], [0, 'Nein']])}<p class="feld">Zeit zum Antworten beim Sprechen</p>${wahl('sek', 5, [[8, '8 Sek.'], [5, '5 Sek.'], [3, '3 Sek.']])}<p class="feld">Karten zeigen zuerst</p>${wahl('dir', 'mix', [['mix', 'Gemischt'], ['f', SPR[L].n], ['d', 'Deutsch']])}${kannTon ? `<p class="feld">Aussprache</p>${wahl('st-' + L, Object.keys(SPR[L].st)[0], Object.entries(SPR[L].st))}<p class="soft" style="margin-top:10px;max-width:38em">Fertige Wörter und Sätze sind aufgenommen. Eigene Wörter liest zuerst dein Gerät vor. Ist der Abgleich eingerichtet, bekommen sie über Nacht eine richtige Aufnahme.</p>` : ''}`)}
  ${falt('sicherung', 'Daten sichern', 'Alles in einer Datei speichern oder laden', `<div class="reihe"><button class="btn klein" data-sich="json">Sicherung speichern</button><button class="btn klein hell" data-sich="csv">Wörter als Tabelle</button><label class="link" style="display:inline-flex;align-items:center;cursor:pointer">Sicherung laden<input type="file" id="datei" accept=".json,application/json" class="sr"></label></div>`)}</section>`);
}
function datei(name, text, typ) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: typ })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

// ---------- Lernrunde ----------
let runde = null, uhr;
function los(art, themaId) {
  const s = stand(L), menge = set('menge', 10); let ks, modus = 'karte', extra = false;
  if (themaId) { ks = themaVon(L, themaId).karten.filter(k => !(doc.p[k.id] && doc.p[k.id].x)).sort((a, b) => (doc.p[a.id] && doc.p[a.id].b || 0) - (doc.p[b.id] && doc.p[b.id].b || 0)).slice(0, menge); if (!/^(e|gr|p)-/.test(themaId) && !aktiv(L, themaId)) { doc.a[L + ':' + themaId] = { on: 1, u: Date.now() }; speichern(); } }
  else if (art === 'extra') { ks = s.alle.filter(k => doc.p[k.id] && doc.p[k.id].b).sort((a, b) => doc.p[a.id].b - doc.p[b.id].b || doc.p[b.id].f - doc.p[a.id].f).slice(0, menge); extra = true; }
  else if (art === 'schwer') ks = s.alle.filter(k => doc.p[k.id] && doc.p[k.id].f >= 2).sort((a, b) => doc.p[b.id].f - doc.p[a.id].f).slice(0, menge);
  else if (art === 'mehr') ks = s.neu.slice(0, 5);
  else { modus = art; ks = s.faellig.slice(0, menge); ks = ks.concat(s.neu.slice(0, Math.min(s.neuHeute, menge - ks.length))); }
  if (!ks.length && /^(karte|sprechen|schreiben)$/.test(art) && !themaId) { ks = s.alle.filter(k => doc.p[k.id] && doc.p[k.id].b).sort((a, b) => doc.p[a.id].b - doc.p[b.id].b).slice(0, menge); extra = true; }
  if (!ks.length) return toast('Hier gibt es gerade nichts zu üben.');
  runde = { l: L, modus, extra, reihe: ks.map(k => k.id), total: ks.length, fertig: 0, patzer: new Set(), offen: false, art, themaId };
  $('#app').inert = true; $('#lernen').hidden = false; document.body.style.overflow = 'hidden';
  history.pushState({ lernen: 1 }, '', location.href);
  naechste();
}
function naechste() {
  const r = runde; r.offen = false; r.urteil = null; r.eingabe = '';
  while (r.reihe.length && !karteVon(r.reihe[0])) r.reihe.shift();
  if (!r.reihe.length) return fertig();
  const k = karteVon(r.reihe[0]), b = doc.p[k.id] && doc.p[k.id].b || 0, dir = set('dir', 'mix');
  r.vorn = r.modus === 'schreiben' || r.modus === 'sprechen' ? 'd' : r.modus === 'hoeren' ? 'ton' : dir === 'mix' ? (b < 2 ? 'f' : Math.random() < .5 ? 'f' : 'd') : dir;
  maleKarte(); clearTimeout(uhr);
  if (r.modus === 'sprechen') uhr = setTimeout(umdrehen, 1000 * set('sek', 5));
  if (r.vorn === 'ton' || (r.vorn === 'f' && set('auto', 1))) { letzterTon = ''; if (kannTon) sprich(k.f, k.l); }
}
function maleKarte(dreh) {
  const r = runde, k = karteVon(r.reihe[0]), p = doc.p[k.id], b = p && p.b || 0, U = r.urteil;
  const vorn = r.vorn === 'f' ? `<span class="gross" lang="${k.l}">${esc(k.f)}</span>` : r.vorn === 'd' ? `${r.modus === 'sprechen' ? '<span class="soft">Sag es laut</span>' : ''}<span class="gross">${esc(k.d)}</span>${r.modus === 'sprechen' ? `<span class="uhr" aria-hidden="true"><i style="animation-duration:${set('sek', 5)}s"></i></span>` : ''}` : `<span class="soft">Was hörst du?</span>${ton(k.f, k.l).replace('class="ton"', 'class="ton" style="width:96px;height:96px;background:var(--hell);transform:scale(1)"')}`;
  const hinten = `${r.modus === 'sprechen' ? '<span class="soft">Hör zu und sprich nach</span>' : ''}${U ? `<span class="urteil ${U.ok ? 'ja' : 'nein'}" role="status">${U.ok ? 'Richtig. ' + esc(U.hinweis) : r.eingabe ? 'Du hast geschrieben: ' + esc(r.eingabe) : 'Schau sie dir an:'}</span>` : ''}<span class="gross" lang="${k.l}">${esc(k.f)}</span><span class="de">${esc(k.d)}</span>${k.x ? `<span class="bsp" lang="${k.l}">${esc(k.x)}</span>${ton(k.x, k.l)}` : ''}`;
  const tage = w => { const n = K.note(p, w, K.tag(), r.patzer.has(k.id), 0), d = K.TAGE[n.b]; return w === 0 ? 'gleich' : d === 1 ? 'morgen' : 'in ' + d + ' Tagen'; };
  const fuss = r.offen ? (U ? `<button class="voll" data-weiter>Weiter</button>${U.ok ? '' : '<button class="link" data-doch style="color:inherit;width:100%;margin-top:6px">War doch richtig</button>'}` : `<div class="noten"><button data-note="0">Nochmal<small>${tage(0)}</small></button><button data-note="1">Gewusst<small>${tage(1)}</small></button><button data-note="2">Einfach<small>${tage(2)}</small></button></div>`)
    : r.modus === 'schreiben' ? `${SPR[k.l].z ? '<div class="zeichen">' + [...SPR[k.l].z].map(z => `<button type="button" data-z="${z}" aria-label="Zeichen ${z}">${z}</button>`).join('') + '</div>' : ''}<form class="tippfeld" data-tipp><label class="sr" for="tipp">Auf ${SPR[k.l].n}</label><input id="tipp" type="text" lang="${k.l}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Auf ${SPR[k.l].n}"><button>Prüfen</button></form>`
    : '<button class="voll" data-um>' + (r.modus === 'sprechen' ? 'Gesagt, aufdecken' : 'Umdrehen') + '</button>';
  $('#lernen').innerHTML = `<div class="l-kopf"><button data-ende>Beenden</button><div class="l-balken" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${r.total}" aria-valuenow="${r.fertig}"><i style="width:${100 * r.fertig / r.total}%"></i></div><span>${r.fertig} / ${r.total}</span></div>
  <div class="l-mitte"><div class="karte${dreh ? ' dreh' : ''}" ${r.offen || r.modus === 'schreiben' ? '' : 'data-um style="cursor:pointer"'}><div class="zeile"><span>${b ? 'Zum Auffrischen' : 'Neues Wort'}</span>${r.vorn === 'f' || r.offen ? ton(k.f, k.l) : ''}</div><div class="inhalt">${r.offen ? hinten : vorn}</div></div>${!k.eigen && r.offen && !U ? '<button class="link" data-weglegen style="color:inherit;margin:10px auto 0">Kann ich schon, weglegen</button>' : ''}</div><div class="l-fuss">${fuss}</div>`;
  const f = $('#tipp') || $('#lernen [data-weiter]') || $('#lernen [data-note="1"]') || $('#lernen .voll'); if (f) f.focus({ preventScroll: true });
}
function umdrehen() { clearTimeout(uhr); if (!runde || runde.offen) return; const k = karteVon(runde.reihe[0]); runde.offen = true; maleKarte(true); if (runde.vorn === 'd' && (set('auto', 1) || runde.modus === 'sprechen') && kannTon) { letzterTon = ''; sprich(k.f, k.l); } }
function bewerte(w) {
  const r = runde, id = r.reihe.shift(), h = K.tag();
  if (!r.extra || w === 0) { doc.p[id] = K.note(doc.p[id], w, h, r.patzer.has(id), Date.now()); }
  const t = (doc.d[h] = doc.d[h] || {}), g = (t[geraet] = t[geraet] || {});
  if (w === 0) { r.patzer.add(id); r.reihe.splice(Math.min(3, r.reihe.length), 0, id); }
  else { r.fertig++; g[r.l] = (g[r.l] || 0) + 1; if (r.extra && r.patzer.has(id)) doc.p[id] = K.note(doc.p[id], 1, h, true, Date.now()); }
  speichern(); naechste();
}
function fertig() {
  const post = rundeGezaehlt(runde.l), r = runde, s = stand(r.l), n = s.faellig.length + s.neuHeute, sicher = r.total - r.patzer.size;
  $('#lernen').innerHTML = `<div class="l-mitte fertig"><h1 tabindex="-1">${{ es: '¡Muy bien!', fr: 'Très bien !', en: 'Well done!' }[r.l]}</h1><p>${mz(r.total, 'Karte', 'Karten')} gelernt, ${sicher} davon auf Anhieb gewusst.</p>${r.patzer.size ? `<p>Diese kommen morgen wieder: ${[...r.patzer].map(karteVon).filter(Boolean).slice(0, 6).map(k => `<strong lang="${k.l}">${esc(k.f)}</strong>`).join(', ')}</p>` : ''}${post ? `<p>Post von Tinto:</p><ul class="posten">${postkarte(post, 1)}</ul>` : ''}<div class="reihe" style="margin-top:26px"><button class="btn" data-ende>Fertig</button>${n && !r.themaId ? `<button class="btn zwei" data-nochmal>Noch eine Runde</button>` : ''}</div></div>`;
  $('#lernen h1').focus(); ghSync();
}
function schliesse(zurueck) { clearTimeout(uhr); if (!runde) return; runde = null; still(); $('#lernen').hidden = true; $('#lernen').innerHTML = ''; $('#app').inert = false; document.body.style.overflow = ''; if (!zurueck) history.back(); male(); }

// ---------- Abgleich über GitHub: eigenes privates Repo, eigener Schlüssel ----------
let gh = laden(GHKEY, null), ghText = '', ghTage = null, ghT, ghBusy = false, ghNochmal = false; if (gh && (!(gh.repo && gh.file && gh.token) || /\/gymplan-daten$/.test(gh.repo))) { gh = null; merken(GHKEY, null); } // Sprachen gehören nicht zu den Trainingsdaten
const b64e = t => { const b = new TextEncoder().encode(t); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(s); };
const b64d = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g, '')), c => c.charCodeAt(0)));
function punkt(st, t) { const e = $('#sync'); e.className = 'sync ' + st; $('#syncT').textContent = { '': 'Nur auf diesem Gerät', busy: 'Gleicht ab ...', ok: 'Abgeglichen', err: 'Abgleich prüfen', aus: 'Offline' }[st === 'err' && navigator.onLine === false ? 'aus' : st]; if (t !== undefined) { ghText = t; const m = $('#ghMsg'); if (m) m.textContent = t; } }
const ghReq = (m, b, pfad = '/contents/' + encodeURIComponent(gh.file)) => fetch('https://api.github.com/repos/' + gh.repo + pfad, { method: m, cache: 'no-store', body: b && JSON.stringify(b), headers: { Authorization: 'Bearer ' + gh.token, Accept: 'application/vnd.github+json' } });
function ghBald() { if (!gh) return; clearTimeout(ghT); ghT = setTimeout(ghSync, 6000); }
async function warum(st) {
  if (st === 401) return 'Der Schlüssel ist ungültig oder abgelaufen.';
  if (st === 403 || st === 404) { try { const r = await ghReq('GET', null, ''); if (r.status === 404) return 'Der Schlüssel sieht das Repo nicht. Beim Schlüssel auf GitHub unter «Repository access» das Repo auswählen.'; if (r.ok) return 'Der Schlüssel darf nicht schreiben. Auf GitHub «Contents» auf «Read and write» stellen.'; } catch (e) { } }
  return 'GitHub meldet Fehler ' + st + '. Bitte später nochmals versuchen.';
}
async function ghSync() {
  if (!gh) return; clearTimeout(ghT); if (ghBusy) { ghNochmal = true; return; }
  ghBusy = true; punkt('busy', 'Gleicht ab ...'); let ok = false, t = '';
  try {
    for (let n = 0; n < 4 && !ok; n++) {
      const r = await ghReq('GET'); const ab = r.headers.get('github-authentication-token-expiration'); if (ab) { const n = Math.ceil((Date.parse(ab.replace(' UTC', 'Z').replace(' ', 'T')) - Date.now()) / 864e5); ghTage = isNaN(n) ? null : n; } let fern = null, sha;
      if (r.ok) { const j = await r.json(); sha = j.sha; let roh = j.content; if (!roh && j.size) { const b = await (await ghReq('GET', null, '/git/blobs/' + sha)).json(); roh = b.content; } if (roh) { fern = JSON.parse(b64d(roh)); if (fern.app !== 'sprachen') throw new Error('Die Datei im Repo gehört zu einer anderen App.'); } }
      else if (r.status !== 404) throw new Error(await warum(r.status));
      if (!gh) throw new Error('');
      const vorher = K.text(doc); doc = K.misch(doc, fern); merken(KEY, doc);
      if (K.text(doc) !== vorher && !runde && !sp && !document.activeElement.matches('input,textarea') && !(entwurf.zeilen)) male();
      if (fern && K.text(K.misch(fern, null)) === K.text(doc)) { ok = true; break; }
      const p = await ghReq('PUT', Object.assign({ message: 'Sprachen: Abgleich', content: b64e(JSON.stringify(doc)) }, sha ? { sha } : {}));
      if (p.ok) ok = true; else if (p.status === 409 || p.status === 422) { await new Promise(z => setTimeout(z, 400 * (n + 1))); continue; } else throw new Error(await warum(p.status));
    }
    t = ok ? 'Zuletzt abgeglichen um ' + new Date().toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' }) + '.' + (ghTage !== null && ghTage < 21 ? ' Dein Schlüssel läuft in ' + mz(ghTage, 'Tag', 'Tagen') + ' ab. Erneuere ihn auf GitHub.' : '') : 'Das Repo war beschäftigt. Ich versuche es gleich nochmals.';
    if (!ok) ghNochmal = true;
  } catch (e) { t = e instanceof TypeError ? 'Keine Verbindung. Deine Daten sind auf diesem Gerät gespeichert und werden später abgeglichen.' : e instanceof SyntaxError ? 'Die Datei im Repo ist beschädigt. Ich überschreibe sie nicht.' : e.message; }
  ghBusy = false; if (ok) holeEigeneToene(); if (gh) punkt(ok ? 'ok' : 'err', t); else punkt('', '');
  if (ghNochmal) { ghNochmal = false; ghBald(); }
}
function verbinde(repo, token) { gh = { repo, token, file: PRO.datei }; merken(GHKEY, gh); male(); ghSync(); }

// ---------- Navigation und Ereignisse ----------
const SEITEN = { heute, spielen: spielenSeite, themen: themenSeite, neu: neuSeite, woerter: id => id ? aendern(id) : woerter(), mehr, lektion: lektionSeite, fortschritt: fortschrittSeite };
const route = () => { let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) { } const [a, ...z] = h.split('/'), b = z.length ? z.join('/') : undefined; return SEITEN[a] ? [a, b] : ['heute']; };
function male() {
  const [a, b] = route(); document.body.dataset.l = L;
  document.querySelectorAll('.reiter button').forEach(x => x.setAttribute('aria-pressed', x.dataset.lang === L));
  document.querySelectorAll('.nav a').forEach(x => x.getAttribute('href') === '#' + (a === 'woerter' ? 'themen' : a === 'lektion' || a === 'fortschritt' ? 'heute' : a === 'themen' && /^(d-|g-|p-|k\d|grammatik|klang|pruefung)/.test(b || '') ? 'spielen' : a) ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  if (a === 'neu' && b && !entwurf.zeilen) { const t = themaVon(L, b); if (t) entwurf.q = t.t; }
  main.innerHTML = SEITEN[a](b);
}
function geh(h, gleich) { if (location.hash === '#' + h || (gleich && route()[0] === h)) { male(); scrollTo(0, 0); } else location.hash = h; }
addEventListener('hashchange', () => { abschluss = null; if (runde) schliesse(true); if (sp) spielZu(true); stopp(); gOffen = new Set(); if (rek) rek.stop(); if (rekUrl) { URL.revokeObjectURL(rekUrl); rekUrl = ''; } male(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
addEventListener('popstate', () => { if (runde) schliesse(true); if (sp) spielZu(true); });
document.addEventListener('click', async e => {
  const t = e.target.closest('button,[data-um]'); if (!t) return; const d = t.dataset;
  if (d.ton !== undefined) { sprich(d.ton, d.tl); return; }
  if (spassKlick(t, d) || planKlick(t, d)) return;
  if (d.lang) { if (L !== d.lang) { stopp(); gOffen = new Set(); L = d.lang; merken(LKEY, L); entwurf.zeilen = null; abschluss = null; suche = tSuche = ''; const [a, b] = route(); if (b && a !== 'neu') geh(a === 'themen' && /^g(-|rammatik)/.test(b) ? 'themen/grammatik' : a === 'themen' && /^p(-|ruefung)/.test(b) ? 'themen/pruefung' : a === 'themen' && /^k(\d|lang)/.test(b) ? 'themen/klang' : a === 'themen' && /^d-/.test(b) ? 'spielen/dialoge' : a === 'spielen' && /^(geschichten|dialoge|reise)$/.test(b) ? 'spielen/' + b : a); else male(); } return; }
  if (t.id === 'sync') { if (gh) ghSync(); if (route()[0] !== 'mehr') geh('mehr/abgleich'); return; }
  if (d.nochmehr !== undefined) { abschluss = null; male(); scrollTo(0, 0); $('#quelle').focus(); return; }
  if (d.los) return los(d.los); if (d.thema) return los('karte', d.thema);
  if (d.geh) return geh(d.geh);
  if (d.aktiv) { const an = !aktiv(L, d.aktiv); doc.a[L + ':' + d.aktiv] = { on: an ? 1 : 0, u: Date.now() }; speichern(); const y = scrollY; male(); scrollTo(0, y); const b = $(`[data-aktiv="${d.aktiv}"]`); if (b) b.focus({ preventScroll: true }); toast(an ? 'Thema ist dabei.' : 'Thema entfernt. Dein Fortschritt bleibt gespeichert.'); return; }
  if (d.kopie) { const th = INH[L].themen.find(x => x.id === d.kopie); try { await navigator.clipboard.writeText(th.q.join('\n')); toast('Fragen kopiert.'); } catch (x) { toast('Kopieren geht in diesem Browser nicht.'); } return; }
  if (d.g) { const g = INH[L].grammatik.find(x => x.id === d.g), a = gAntw[L + d.g]; (a[d.i] = a[d.i] || []).push(d.o); if (g.ex.every((x, i) => a[i] && a[i].includes(x[1]))) { doc.g[L + ':' + d.g] = { r: g.ex.filter((x, i) => a[i][0] === x[1]).length, u: Date.now() }; speichern(); } const y = scrollY; male(); scrollTo(0, y); const w = main.querySelector(`[data-i="${d.i}"]:not([disabled])`) || main.querySelector('[data-g]:not([disabled])'); if (w) w.focus({ preventScroll: true }); return; }
  if (d.dzeig) { dSt[L + d.dzeig].auf = true; male(); return dTon(d.dzeig); }
  if (d.dweiter) { const s = dSt[L + d.dweiter]; s.n++; s.auf = false; if (rekUrl) { URL.revokeObjectURL(rekUrl); rekUrl = ''; } if (s.n >= INH[L].dialoge.find(x => x.id === d.dweiter).z.length) { doc.g[L + ':d-' + d.dweiter] = { r: 1, u: Date.now() }; rundeGezaehlt(L); } male(); return dTon(d.dweiter); }
  if (d.dneu) { dSt[L + d.dneu] = { n: 0, auf: false }; male(); scrollTo(0, 0); return dTon(d.dneu); }
  if (d.gneu) { gAntw[L + d.gneu] = {}; male(); scrollTo(0, 0); return; }
  if (d.von) { entwurf.t = $('#liste').value; entwurf.q = $('#quelle').value; entwurf.von = d.von; male(); return; }
  if (d.vweg !== undefined) { entwurf.zeilen.splice(+d.vweg, 1); if (!entwurf.zeilen.length) entwurf.zeilen = null; male(); return; }
  if (d.vtausch !== undefined) { entwurf.zeilen.forEach(r => { [r.f, r.d] = [r.d, r.f]; }); male(); return; }
  if (d.vzurueck !== undefined) { entwurf.zeilen = null; male(); return; }
  if (d.vok !== undefined) return speichereListe();
  if (d.filter) { filter = d.filter; male(); return; }
  if (d.edit) return geh('woerter/' + d.edit);
  if (d.weg) { doc.p[d.weg] = { b: 0, u: Date.now() }; speichern(); male(); return; }
  if (d.loesch) { if (!d.sicher) { d.sicher = 1; t.textContent = 'Wirklich löschen? Nochmals tippen'; return; } doc.w[d.loesch] = { del: 1, l: doc.w[d.loesch].l, u: Date.now() }; speichern(); geh('woerter'); toast('Wort gelöscht.'); return; }
  if (d.set) { const v = /^\d+$/.test(d.v) ? +d.v : d.v; setze(d.set, v); const y = scrollY; male(); scrollTo(0, y); const b = $(`[data-set="${d.set}"][data-v="${d.v}"]`); if (b) b.focus({ preventScroll: true }); return; }
  if (d.gh === 'sync') return ghSync();
  if (d.gh === 'aus') { gh = null; merken(GHKEY, null); punkt('', ''); male(); return; }
  if (d.sich === 'json') return datei(PV + 'sicherung-' + K.tag() + '.json', JSON.stringify(doc), 'application/json');
  if (d.sich === 'csv') { const c = s => '"' + String(s || '').replace(/^([=+@-])/, "'$1").replace(/"/g, '""') + '"'; return datei(PV + 'woerter-' + L + '.csv', '\ufeff' + [['Wort', 'Deutsch', 'Beispiel', 'Fach']].concat(karten(L).map(k => [k.f, k.d, k.x, doc.p[k.id] && doc.p[k.id].b || 'neu'])).map(r => r.map(c).join(';')).join('\r\n'), 'text/csv'); }
  if (d.z) { const i = $('#tipp'), p = i.selectionStart; i.value = i.value.slice(0, p) + d.z + i.value.slice(i.selectionEnd); i.focus(); i.setSelectionRange(p + 1, p + 1); return; }
  if (!runde) return;
  if (d.ende !== undefined) return schliesse(); if (d.nochmal !== undefined) { const a = runde.modus; schliesse(); setTimeout(() => los(a), 120); return; }
  if (d.um !== undefined) return umdrehen(); if (d.note) return bewerte(+d.note);
  if (d.weiter !== undefined) return bewerte(runde.urteil.ok ? 1 : 0); if (d.doch !== undefined) return bewerte(1);
  if (d.weglegen !== undefined) { const id = runde.reihe.shift(); doc.p[id] = Object.assign({}, doc.p[id], { x: 1, u: Date.now() }); runde.total--; speichern(); toast('Weggelegt. Du findest das Wort im Thema wieder.'); return naechste(); }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, d = f.dataset;
  if (d.schnell !== undefined) return pruefeListe($('#schnell').value, 'f', '');
  if (d.liste !== undefined) return pruefeListe($('#liste').value, entwurf.von, $('#quelle').value);
  if (d.zahl !== undefined && sp) { const k = sp.st.k, w = $('#tipp').value.replace(/\D/g, ''); if (!w) return; sp.st.wahl = w; werte(w === k.d, w === k.d ? '' : 'Du hast ' + w + ' geschrieben.'); return malSpiel(); }
  if (d.spt !== undefined && sp) { const u = K.pruefe($('#tipp').value, sp.st.k.f); werte(u.ok, u.hinweis); malSpiel(); return sag(sp.st.k.f); }
  if (d.tipp !== undefined) { const k = karteVon(runde.reihe[0]), v = $('#tipp').value; runde.eingabe = v.trim(); runde.urteil = K.pruefe(v, k.f); runde.offen = true; maleKarte(true); if (set('auto', 1) && kannTon) { letzterTon = ''; sprich(k.f, k.l); } return; }
  if (d.aendern) { const w = doc.w[d.aendern], g = n => f.elements[n].value.trim(); if (!g('f') || !g('d')) return toast('Es braucht das Wort und die Übersetzung.'); Object.assign(w, { f: g('f'), d: g('d'), x: g('x'), q: g('q'), u: Date.now() }); speichern(); geh('woerter'); toast('Gespeichert.'); return; }
  if (d.c1erg !== undefined) { const e = [0, 1, 2, 3, 4].map(i => parseInt(f.elements['b' + i].value, 10)); if (!e.every(x => x >= 100 && x <= 230)) return toast('Trag alle fünf Zahlen ein, sie liegen zwischen 142 und 210.'); setze('c1erg', e.join(',')); male(); scrollTo(0, 0); return toast('Gespeichert. Dein Plan ist angepasst.'); }
  if (d.ghform !== undefined) { const r = f.elements.repo.value.trim(), k = f.elements.token.value.trim(); if (!/^[\w.-]+\/[\w.-]+$/.test(r) || k.length < 20) { $('#ghMsg').textContent = 'Bitte Schlüssel und Repo (name/repo) prüfen.'; return; } verbinde(r, k); }
});
document.addEventListener('input', e => {
  const d = e.target.dataset;
  if (e.target.id === 'tsuche') { tSuche = e.target.value; $('#tl').innerHTML = themenListe(); }
  if (e.target.id === 'suche') { suche = e.target.value; $('#wl').innerHTML = woerterListe(); }
  if (d.vf !== undefined) entwurf.zeilen[d.vf].f = e.target.value; if (d.vd !== undefined) entwurf.zeilen[d.vd].d = e.target.value;
});
document.addEventListener('change', e => { if (e.target.id === 'lthema') { lekThema[L] = e.target.value; neuMalen('#lthema'); } });
document.addEventListener('change', async e => {
  if (e.target.id !== 'datei' || !e.target.files[0]) return;
  try { const j = JSON.parse(await e.target.files[0].text()); if (j.app !== 'sprachen') throw 0; doc = K.misch(doc, j); speichern(); male(); toast('Sicherung übernommen.'); } catch (x) { toast('Das ist keine Sicherung dieser Seite.'); }
});
document.addEventListener('keydown', e => {
  if (sp && e.key === 'Escape') return spielZu();
  if (sp && sp.st.a === 'blitz' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { const b = $(`[data-bz="${e.key === 'ArrowRight' ? 1 : 0}"]`); if (b) b.click(); return; }
  if (!runde || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape') return schliesse();
  if (e.target.matches('input')) return;
  if (!runde.offen && runde.reihe.length && e.key === ' ' && !e.target.closest('[data-ton],[data-ende]')) { e.preventDefault(); umdrehen(); }
  else if (runde.offen && !runde.urteil && '123'.includes(e.key)) { e.preventDefault(); bewerte(+e.key - 1); }
});
addEventListener('online', () => ghSync()); document.addEventListener('visibilitychange', () => { if (document.hidden ? ghT : true) ghSync(); });
addEventListener('storage', e => { if (e.key === KEY) { doc = K.misch(doc, laden(KEY, null)); if (!runde && !sp && !document.activeElement.matches('input,textarea')) male(); } });
punkt(gh ? 'busy' : ''); male(); ghSync();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
