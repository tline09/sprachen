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
const START = ['ferien', 'smalltalk'], START_EN = ['alltagus'];
// Lernweg: Reihenfolge aus den Gruppen, neue Themen ohne Gruppe kommen unter «Weitere»
const gruppen = l => { const T = INH[l].themen, G = (INH[l].gruppen || []).map(g => ({ t: g.t, d: g.d, th: g.ids.map(i => T.find(x => x.id === i)).filter(Boolean) })), drin = new Set(G.flatMap(g => g.th)), rest = T.filter(x => !drin.has(x)); return rest.length ? G.concat({ t: 'Weitere', d: 'Neu dazugekommen', th: rest }) : G; };
const naechstesThema = l => gruppen(l).flatMap(g => g.th).find(t => !aktiv(l, t.id) && fortschritt(t) < .3);
const offeneGruppen = {};
const aktiv = (l, t) => { const a = doc.a[l + ':' + t]; return a ? !!a.on : ((PRO.erste && PRO.erste[l]) || (l === 'en' ? START_EN : START)).includes(t); };
const eigene = l => Object.entries(doc.w).filter(([, w]) => !w.del && w.l === l).map(([id, w]) => ({ id, l, f: w.f, d: w.d, x: w.x || '', q: w.q || '', c: w.c || 0, eigen: true }));
function karten(l) { // eigene Wörter plus eingeschaltete Themen, ohne Doppelte
  const e = eigene(l).sort((a, b) => a.c - b.c), da = new Set(e.map(k => K.flach(k.f)));
  for (const t of INH[l].themen) if (aktiv(l, t.id)) for (const k of t.karten) if (!da.has(K.flach(k.f)) && !(doc.p[k.id] && doc.p[k.id].x)) e.push(k);
  return e;
}
// Eigene Themen: alle eigenen Wörter mit demselben Themennamen
const eigeneThemen = l => { const m = new Map(); for (const k of eigene(l)) if (k.q) { const s = K.flach(k.q); if (!m.has(s)) m.set(s, { id: 'e-' + encodeURIComponent(s), t: k.q, karten: [], q: [], eigen: true }); m.get(s).karten.push(k); } return [...m.values()]; };
const themaVon = (l, id) => id && (/^(gr|p)-/.test(id) ? sammlung(l, id) : id.startsWith('e-') ? eigeneThemen(l).find(x => x.id === 'e-' + encodeURIComponent(id.slice(2)) || x.id === id) : INH[l].themen.find(x => x.id === id));
const karteVon = id => FEST[id] || (doc.w[id] && !doc.w[id].del ? Object.assign({ id, eigen: true }, doc.w[id]) : null);
function stand(l) {
  const h = K.tag(), ks = karten(l), r = { faellig: [], neu: [], fach: [0, 0, 0, 0, 0, 0], alle: ks };
  let heuteNeu = 0;
  for (const k of ks) { const p = doc.p[k.id]; if (!p || !p.b) { r.neu.push(k); continue; } r.fach[p.b]++; if (p.s === h && !k.eigen) heuteNeu++; if (p.due <= h) r.faellig.push(k); }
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
function aufnahmeVon(s, l, art) { const n = K.tonName(s); const o = l === 'en' ? art : l; return vertont[o] && vertont[o].has(n) ? WURZEL + 'ton/' + o + '/' + n + '.mp3' : ''; }
function sprich(t, l) {
  if (!kannTon) return toast('Dieser Browser kann nicht vorlesen.');
  const s = K.tonText(t), art = set('st-' + l, Object.keys(SPR[l].st)[0]);
  langsam = letzterTon === s ? !langsam : false; letzterTon = s; // zweites Antippen: langsam
  still();
  const url = aufnahmeVon(s, l, art);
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
  const s = stand(L), h = K.tag(), n = s.faellig.length + s.neuHeute, max = Math.max(1, ...s.fach), da = gelernt(h, L) > 0;
  const wd = (new Date().getDay() + 6) % 7, mo = K.plus(h, -wd), faecher = ['täglich', '2 Tage', '5 Tage', '12 Tage', '30 Tage'];
  const thema = INH[L].themen.find(t => aktiv(L, t.id) && fortschritt(t) < 1) || INH[L].themen[0], dlg = INH[L].dialoge.find(x => !doc.g[L + ':d-' + x.id]) || INH[L].dialoge[0], gs = INH[L].geschichten.find(x => !doc.g[L + ':' + x.id]);
  const nt = s.neu.filter(k => !k.eigen).length < 5 && naechstesThema(L);
  return `<section class="held"><h1 lang="${L}">${{ es: da ? '¡Eso! ¿Otra ronda?' : '¿Jugamos?', fr: da ? 'Bravo ! Encore une ?' : 'On joue ?', en: da ? 'Nice! One more?' : 'Ready to play?' }[L]}</h1>
  <p class="unter">${n ? (s.faellig.length ? mz(s.faellig.length, 'Wort', 'Wörter') + ' zum Wiederholen' : '') + (s.faellig.length && s.neuHeute ? ', ' : '') + (s.neuHeute ? mz(s.neuHeute, 'neues Wort', 'neue Wörter') : '') + ' für heute.' : s.alle.length ? 'Für heute alles gelernt. Spielen geht trotzdem.' : 'Schalte ein Thema ein oder trag eigene Wörter ein.'}</p>
  <div class="start"><button class="btn gross" data-spiel="mix">Los, 5 Minuten</button></div>
  <div class="mehrarten"><span>Oder nur:</span> <button data-los="${n ? 'karte' : 'extra'}">Karten</button>${n ? '<button data-los="sprechen">Sprechen</button><button data-los="schreiben">Schreiben</button>' : ''}</div>
  <div class="regal"><div class="blase" hidden aria-live="polite"></div><button class="tinto" data-kater aria-label="Kater Tinto, antippen">${kater(!n && da)}</button>
  <ol class="kasten" aria-label="Karteikasten mit fünf Fächern">${faecher.map((f, i) => { const c = s.fach[i + 1]; return `<li class="fach"><div class="stapel${c ? '' : ' leer'}" style="height:${c ? Math.round(38 + 42 * Math.sqrt(c / max)) : 34}px"><b><span class="sr">Fach ${i + 1}: </span>${c}<span class="sr"> Karten</span></b></div><div class="front"><b>Fach ${i + 1}</b>${f}</div></li>`; }).join('')}</ol></div></section>
  ${seite(`${nt ? `<div class="hinweis" style="margin-bottom:30px"><p><strong>Zeit für neue Wörter.</strong> Als Nächstes auf deinem Lernweg: «${esc(nt.t)}».</p><button class="btn klein" data-aktiv="${nt.id}">Thema hinzufügen</button></div>` : ''}${zielKarte()}<div class="zwei-sp"><section class="block"><div class="reise">${reiseKurz()}</div>${missionHeute()}
  <h2>Diese Woche</h2><ul class="woche">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((t, i) => { const c = gelernt(K.plus(mo, i), L); return `<li class="${c ? 'ja' : ''}${i === wd ? ' heute' : ''}"><span>${c || ''}</span>${t}</li>`; }).join('')}</ul><p class="soft" style="margin-top:8px">Gelernte Karten pro Tag. Pausen sind erlaubt.</p></section>
  <section class="block"><h2>Heute zum Hören und Reden</h2><ul class="liste" style="margin:0 0 30px">${gs ? `<li class="thema"><a href="#spielen/${gs.id}"><strong lang="${L}">${esc(gs.t)}</strong><span class="soft">Geschichte mit Tinto</span></a></li>` : ''}<li class="thema"><a href="#themen/d-${dlg.id}"><strong>${esc(dlg.t)}</strong><span class="soft">Dialog, du antwortest</span></a></li></ul>
  <h2>${PRO.lektion}</h2><ul class="fragen">${thema.q.slice(0, 3).map(q => `<li lang="${L}">${esc(q)}${ton(q)}</li>`).join('')}</ul>
  <div class="reihe"><button class="btn klein hell" data-lehr>Notizen für die Lektion kopieren</button><a class="btn klein hell" href="#neu/lektion">Neue Wörter eintragen</a></div>
  ${gh ? '' : '<div class="hinweis" style="margin-top:28px"><p><strong>Noch nur auf diesem Gerät.</strong> Mit dem Abgleich hast du alles überall.</p><a class="btn klein" href="#mehr">Abgleich einrichten</a></div>'}</section></div>`)}`;
}
const fortschritt = t => t.karten.reduce((s, k) => s + Math.min(3, doc.p[k.id] && doc.p[k.id].b || 0), 0) / (3 * t.karten.length);
const kopfThemen = s => `<div class="seite"><h1>Themen</h1><p class="soft" style="margin-top:6px">${L === 'es' ? 'Spanisch aus Kolumbien und Mexiko' : L === 'en' ? (window.BRITISCH ? 'Britisches Englisch' : 'Amerikanisches Englisch') : SPR[L].n}, Niveau ${(PRO.niveau || {})[L] || (L === 'en' ? 'B1 bis B2' : 'A1 bis A2')}</p><div class="wahl">${[['themen', 'Wörter'], ['themen/grammatik', 'Grammatik'], ['themen/klang', 'Aussprache'], ['themen/pruefung', 'Prüfung']].map(([h, t]) => `<button data-geh="${h}" aria-pressed="${h === (s ? 'themen/' + s : 'themen')}">${t}</button>`).join('')}</div>`;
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
  const g = id === 'grammatik';
  return kopfThemen(g ? 'grammatik' : '') + `${g ? '' : '<p style="margin-top:14px"><a href="#woerter">Alle meine Wörter ansehen und suchen</a></p>' + eigenBlock() + gruppenListe()}<ul class="liste" ${g ? '' : 'hidden'}>${g ? INH[L].grammatik.map(x => { const r = doc.g[L + ':' + x.id]; return `<li class="thema"><a href="#themen/g-${x.id}"><strong>${esc(x.t)}</strong></a><span class="fachnr">${r ? r.r + ' von ' + x.ex.length + ' richtig' : x.ex.length + ' Übungen'}</span></li>`; }).join('')
    : ''}</ul></div>`;
}
const eigenBlock = () => { const e = eigeneThemen(L); return `<h2 style="margin-top:22px">Eigene Themen</h2>${e.length ? `<ul class="liste">${e.map(x => { const f = Math.round(100 * fortschritt(x)); return `<li class="thema"><a href="#themen/${x.id}"><strong>${esc(x.t)}</strong><span class="soft">${mz(x.karten.length, 'Wort', 'Wörter')}${f ? ', ' + f + ' % gelernt' : ''}</span><span class="balken"><i style="width:${f}%"></i></span></a></li>`; }).join('')}</ul>` : '<p class="soft" style="margin-top:6px">Gib beim Eintragen einen Themennamen an, dann erscheint das Thema hier.</p>'}<div class="reihe"><a class="btn klein hell" href="#neu">Neues Thema anlegen</a></div><h2 style="margin-top:32px">Fertige Themen</h2><p class="soft">${INH[L].themen.length} Themen, ${INH[L].themen.reduce((s, t) => s + t.karten.length, 0)} Wörter und Sätze. Ordne sie, wie es dir passt.</p>` + ordnungsWahl(); };
function gruppenListe() {
  if (ordnung === 'meine') return meineListe();
  const key = L + ordnung, G = ordnung === 'niveau' ? nachNiveau(L) : gruppen(L), jetzt = G.findIndex(g => g.th.some(t => aktiv(L, t.id) && fortschritt(t) < .99)), offen = offeneGruppen[key] = offeneGruppen[key] || new Set([Math.max(0, jetzt)]);
  return G.map((g, i) => { const f = Math.round(100 * g.th.reduce((s, t) => s + fortschritt(t), 0) / g.th.length); return `<details class="gruppe" data-gr="${i}" ${offen.has(i) ? 'open' : ''}><summary><span><strong>${esc(g.t)}</strong><span class="soft">${esc(g.d)}</span></span><span class="fachnr">${mz(g.th.length, 'Thema', 'Themen')}${f ? '<br>' + f + ' %' : ''}</span></summary><ul class="liste">${g.th.map(themaZeile).join('')}</ul></details>`; }).join('');
}
document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.gr !== undefined && d.isConnected) { const o = offeneGruppen[L + ordnung]; if (o) d.open ? o.add(+d.dataset.gr) : o.delete(+d.dataset.gr); } }, true);
const schalter = t => { const a = aktiv(L, t.id); return `<button class="schalter" data-aktiv="${t.id}" aria-pressed="${a}" aria-label="${esc(t.t)}: ${a ? 'im Kasten, herausnehmen' : 'in den Kasten legen'}">${a ? 'Im Kasten' : 'Hinzufügen'}</button>`; };
function wortZeile(k) {
  const p = doc.p[k.id];
  return `<li class="wort">${ton(k.f, k.l)}<div><p><b lang="${k.l}">${esc(k.f)}</b><br>${esc(k.d)}</p>${k.x ? `<p class="bsp" lang="${k.l}">${esc(k.x)}</p>` : ''}</div><div class="fachnr">${p && p.x ? 'Weggelegt' : p && p.b ? 'Fach ' + p.b : 'Neu'}${k.eigen ? `<br><button class="link" data-edit="${esc(k.id)}" aria-label="${esc(k.f)} ändern">Ändern</button>` : p && p.x ? `<br><button class="link" data-weg="${esc(k.id)}">Zurückholen</button>` : ''}</div></li>`;
}
function mitLuecke(s, w) { const l = w ? '<strong>' + esc(w) + '</strong>' : '<span aria-label="Lücke">____</span>'; return esc(s).replace(w.endsWith("'") ? '___ ' : '___', l); }
let dSt = {};
function dialog(id) {
  const x = INH[L].dialoge.find(y => y.id === id); if (!x) return spielenSeite();
  const s = dSt[L + id] = dSt[L + id] || { n: 0, auf: false }, ende = s.n >= x.z.length, jetzt = x.z[s.n], ich = !ende && jetzt[0] === 'i';
  const zeile = ([w, f, d], i) => `<li class="${w === 'i' ? 'ich' : ''}"><div><p lang="${L}"><strong>${esc(f)}</strong></p><p>${esc(d)}</p></div>${ton(f)}</li>`;
  return seite(`<a class="zurueck" href="#spielen">Zurück zum Spielen</a><h1>${esc(x.t)}</h1><ol class="dialog">${x.z.slice(0, ich && !s.auf ? s.n : s.n + 1).map(zeile).join('')}</ol>
  <div class="dran" aria-live="polite">${ende ? `<h2>Geschafft</h2><p>Noch einmal, diesmal ohne lange zu überlegen?</p><div class="reihe"><button class="btn" data-dneu="${id}">Nochmals</button><a class="btn hell" href="#spielen">Anderer Dialog</a></div>`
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
    return seite(`<h1>Kurz prüfen</h1><p class="soft" style="margin-top:6px;max-width:36em">Übersetzungen aus dem Internet sind Vorschläge. Schau besonders auf den Artikel.</p>
    <ul class="liste" id="vorliste">${z.map((r, i) => `<li class="vor"><input type="text" data-vf="${i}" value="${esc(r.f)}" lang="${L}" aria-label="${n}" placeholder="${n}" autocapitalize="off"><input type="text" data-vd="${i}" value="${esc(r.d)}" aria-label="Deutsch" placeholder="${r.sucht ? 'sucht ...' : 'Deutsch'}" autocapitalize="off"><button class="weg" data-vweg="${i}" aria-label="Zeile entfernen">×</button>${r.info ? `<p class="info">${esc(r.info)}</p>` : ''}</li>`).join('')}</ul>
    <div class="reihe"><button class="btn" data-vok ${z.length ? '' : 'disabled'}>${mz(z.length, 'Karte', 'Karten')} speichern</button><button class="btn hell" data-vtausch>Seiten tauschen</button><button class="link" data-vzurueck>Zurück zur Eingabe</button></div>`);
  }
  return seite(`<h1>Wörter eintragen</h1><p style="margin-top:8px;max-width:38em">Ein Wort oder Satz pro Zeile. Ohne Übersetzung sucht die Seite eine für dich.</p>
  <form data-liste><label class="feld" for="liste">Deine Wörter</label><textarea id="liste" autocapitalize="off" spellcheck="false" placeholder="${{ es: 'la bufanda = der Schal\nel paraguas\n¡Qué nota! = Wie cool!', fr: 'le parapluie = der Regenschirm\nla montre\nÇa marche ! = Abgemacht!', en: 'umbrella = Regenschirm\nto procrastinate\nfair enough = na gut' }[L]}">${esc(entwurf.t)}</textarea>
  <p class="feld" id="vonL">Wörter ohne Übersetzung sind auf</p><div class="wahl" role="group" aria-labelledby="vonL"><button type="button" data-von="f" aria-pressed="${entwurf.von === 'f'}">${n}</button><button type="button" data-von="d" aria-pressed="${entwurf.von === 'd'}">Deutsch</button></div>
  <label class="feld" for="quelle">Thema <small>Freiwillig. Neuer Name = neues Thema, zum Beispiel «Backen» oder «${PRO.quelle}»</small></label><input type="text" id="quelle" list="themenliste" value="${esc(entwurf.q)}" maxlength="40" autocomplete="off"><datalist id="themenliste">${eigeneThemen(L).map(x => `<option value="${esc(x.t)}">`).join('')}</datalist>
  <div class="reihe" style="margin-top:20px"><button class="btn">Weiter</button></div></form>
  <p class="soft" style="margin-top:22px;max-width:38em;font-size:15px">Aus Excel oder einem Dokument kannst du zwei Spalten direkt einfügen. Für die Übersetzung geht nur das einzelne Wort an den Dienst MyMemory, trag darum nichts Vertrauliches ein.</p>`);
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
  if (!z.length) return toast('Trag zuerst ein Wort ein.');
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
  if (!ok.length) return toast('Jede Karte braucht beide Seiten.');
  ok.forEach((r, i) => { const alt = da.get(K.flach(r.f)), id = alt || 'u' + jetzt.toString(36) + i + Math.random().toString(36).slice(2, 5), v = doc.w[alt] || {};
    doc.w[id] = { l: L, f: r.f.trim(), d: r.d.trim(), x: r.x || v.x || '', q: entwurf.q.trim() || v.q || '', c: v.c || jetzt + i, u: jetzt }; da.set(K.flach(r.f), id); });
  speichern();
  const rest = z.filter(r => !ok.includes(r));
  if (rest.length) { entwurf.zeilen = rest; geh('neu', true); toast(mz(ok.length, 'Karte', 'Karten') + ' gespeichert. Beim Rest fehlt eine Seite.'); }
  else { const th = entwurf.q.trim(); entwurf = { t: '', von: entwurf.von, q: '', zeilen: null }; geh(th ? 'themen/e-' + encodeURIComponent(K.flach(th)) : 'heute'); toast(mz(ok.length, 'Karte', 'Karten') + ' gespeichert.'); }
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
const woerter = () => seite(`<h1>Wörter</h1><label class="sr" for="suche">Suchen</label><input type="search" id="suche" placeholder="Suchen, auf Deutsch oder ${SPR[L].n}" value="${esc(suche)}" style="margin-top:14px"><div class="wahl">${[['kasten', 'Im Kasten'], ['eigene', 'Eigene'], ['schwer', 'Schwierige']].map(([k, t]) => `<button data-filter="${k}" aria-pressed="${filter === k}">${t}</button>`).join('')}</div>${filter === 'schwer' && karten(L).some(k => doc.p[k.id] && doc.p[k.id].f >= 2) ? '<div class="reihe"><button class="btn klein" data-los="schwer">Schwierige üben</button></div>' : ''}<div id="wl">${woerterListe()}</div>`);
function aendern(id) {
  const w = doc.w[id]; if (!w || w.del) return woerter();
  return seite(`<a class="zurueck" href="#woerter">Zurück zu den Wörtern</a><h1>Karte ändern</h1><form data-aendern="${esc(id)}"><label class="feld">${SPR[w.l].n}<input type="text" name="f" value="${esc(w.f)}" lang="${w.l}" autocapitalize="off" required></label><label class="feld">Deutsch<input type="text" name="d" value="${esc(w.d)}" autocapitalize="off" required></label><label class="feld">Beispielsatz<input type="text" name="x" value="${esc(w.x)}" lang="${w.l}"></label><label class="feld">Thema<input type="text" name="q" value="${esc(w.q)}"></label><div class="reihe" style="margin-top:20px"><button class="btn">Speichern</button><button type="button" class="link" data-loesch="${esc(id)}">Karte löschen</button></div></form>`);
}

// ---------- Mehr ----------
const wahl = (k, d, o) => `<div class="wahl" role="group">${o.map(([v, t]) => `<button data-set="${k}" data-v="${esc(v)}" aria-pressed="${set(k, d) === v}">${t}</button>`).join('')}</div>`;
function mehr() {
  return seite(`<h1>Mehr</h1><section class="mehr-bl" style="border:0"><h2>Abgleich zwischen Geräten</h2>${gh ? `<p style="margin-top:8px">Verbunden mit <strong>${esc(gh.repo)}</strong>, Datei <strong>${esc(gh.file)}</strong>.</p><p class="soft" id="ghMsg" role="status">${esc(ghText)}</p><div class="reihe"><button class="btn klein" data-gh="sync">Jetzt abgleichen</button><button class="link" data-gh="aus">Trennen</button></div>`
    : `<p style="margin-top:8px;max-width:38em">Deine Wörter liegen in deinem privaten Repo «sprachen-daten». Dafür brauchst du einen eigenen Schlüssel.</p><ol style="margin-top:10px"><li><a href="https://github.com/settings/personal-access-tokens/new?name=sprachen-${PRO.name.toLowerCase()}&description=Abgleich+Sprachen+${PRO.name}&contents=write" target="_blank" rel="noopener">Schlüssel auf GitHub erstellen</a></li><li>Bei «Repository access»: «Only select repositories», dann <strong>sprachen-daten</strong> wählen</li><li>Bei «Permissions»: «Contents» auf <strong>Read and write</strong></li><li>Schlüssel kopieren und hier einfügen, auf jedem Gerät einmal</li></ol><form data-ghform><label class="feld">Schlüssel <small>Beginnt mit github_pat_ und bleibt auf diesem Gerät</small><input type="password" name="token" autocomplete="off" autocapitalize="off" spellcheck="false"></label><label class="feld">Repo<input type="text" name="repo" value="tline09/sprachen-daten" autocapitalize="off" spellcheck="false"></label><p id="ghMsg" role="status" class="soft"></p><div class="reihe"><button class="btn klein">Verbinden</button></div></form>`}</section>
  <section class="mehr-bl"><h2>Lernen</h2><p class="feld">Karten pro Runde</p>${wahl('menge', 10, [[5, '5'], [10, '10'], [20, '20'], [40, '40']])}<p class="feld">Neue Themenwörter pro Tag und Sprache</p>${wahl('neu', 10, [[5, '5'], [10, '10'], [20, '20']])}<p class="feld">Töne bei richtig und falsch</p>${wahl('toene', 1, [[1, 'Ja'], [0, 'Nein']])}<p class="feld">Zeit beim Sprechen</p>${wahl('sek', 5, [[8, '8 Sek.'], [5, '5 Sek.'], [3, '3 Sek.']])}<p class="feld">Vorderseite der Karte</p>${wahl('dir', 'mix', [['mix', 'Gemischt'], ['f', 'Fremdsprache'], ['d', 'Deutsch']])}${kannTon ? `<p class="feld">Wort automatisch vorlesen</p>${wahl('auto', 1, [[1, 'Ja'], [0, 'Nein']])}<p class="feld">Aussprache ${SPR[L].n}</p>${wahl('st-' + L, Object.keys(SPR[L].st)[0], Object.entries(SPR[L].st))}<p class="soft" style="margin-top:10px;max-width:38em">Die fertigen Inhalte sind vertont. Nur deine eigenen Wörter liest die Stimme deines Geräts vor.</p>` : ''}</section>
  <section class="mehr-bl"><h2>So funktionieren die Fächer</h2><p style="margin-top:8px;max-width:38em">Gewusst: Die Karte rückt ein Fach weiter und kommt später wieder. Nicht gewusst: Sie geht zurück ins Fach 1. So übst du oft, was noch nicht sitzt, und selten, was du schon kannst. Tippe zweimal auf den Lautsprecher, um ein Wort langsam zu hören.</p></section>
  <section class="mehr-bl"><h2>Als App aufs Handy</h2><ol style="margin-top:8px"><li>iPhone: Seite in Safari öffnen, auf «Teilen» tippen, dann «Zum Home-Bildschirm».</li><li>Android: Seite in Chrome öffnen, Menü mit den drei Punkten, dann «App installieren».</li><li>App öffnen und den Schlüssel unter «Mehr» einmal eintragen.</li></ol></section>
  <section class="mehr-bl"><h2>Sicherung</h2><p style="margin-top:8px">Eine Datei mit allen Wörtern und Fortschritten.</p><div class="reihe"><button class="btn klein" data-sich="json">Sicherung speichern</button><button class="btn klein hell" data-sich="csv">Wörter als CSV</button><label class="link" style="display:inline-flex;align-items:center;cursor:pointer">Sicherung laden<input type="file" id="datei" accept=".json,application/json" class="sr"></label></div></section>`);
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
  <div class="l-mitte"><div class="karte${dreh ? ' dreh' : ''}" ${r.offen || r.modus === 'schreiben' ? '' : 'data-um style="cursor:pointer"'}><div class="zeile"><span>${b ? 'Fach ' + b : 'Neues Wort'}</span>${r.vorn === 'f' || r.offen ? ton(k.f, k.l) : ''}</div><div class="inhalt">${r.offen ? hinten : vorn}</div></div>${!k.eigen && r.offen && !U ? '<button class="link" data-weglegen style="color:inherit;margin:10px auto 0">Kann ich schon, weglegen</button>' : ''}</div><div class="l-fuss">${fuss}</div>`;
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
  ghBusy = false; if (gh) punkt(ok ? 'ok' : 'err', t); else punkt('', '');
  if (ghNochmal) { ghNochmal = false; ghBald(); }
}
function verbinde(repo, token) { gh = { repo, token, file: PRO.datei }; merken(GHKEY, gh); male(); ghSync(); }

// ---------- Navigation und Ereignisse ----------
const SEITEN = { heute, spielen: spielenSeite, themen: themenSeite, neu: neuSeite, woerter: id => id ? aendern(id) : woerter(), mehr };
const route = () => { let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) { } const [a, ...z] = h.split('/'), b = z.length ? z.join('/') : undefined; return SEITEN[a] ? [a, b] : ['heute']; };
function male() {
  const [a, b] = route(); document.body.dataset.l = L;
  document.querySelectorAll('.reiter button').forEach(x => x.setAttribute('aria-pressed', x.dataset.lang === L));
  document.querySelectorAll('.nav a').forEach(x => x.getAttribute('href') === '#' + (a === 'woerter' ? 'themen' : a === 'themen' && /^d-/.test(b || '') ? 'spielen' : a) ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  if (a === 'neu' && b && !entwurf.zeilen) { const t = b === 'lektion' ? { t: PRO.quelle } : themaVon(L, b); if (t) entwurf.q = t.t; }
  main.innerHTML = SEITEN[a](b);
}
function geh(h, gleich) { if (location.hash === '#' + h || (gleich && route()[0] === h)) { male(); scrollTo(0, 0); } else location.hash = h; }
addEventListener('hashchange', () => { if (runde) schliesse(true); if (sp) spielZu(true); stopp(); gOffen = new Set(); if (rek) rek.stop(); if (rekUrl) { URL.revokeObjectURL(rekUrl); rekUrl = ''; } male(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
addEventListener('popstate', () => { if (runde) schliesse(true); if (sp) spielZu(true); });
document.addEventListener('click', async e => {
  const t = e.target.closest('button,[data-um]'); if (!t) return; const d = t.dataset;
  if (d.ton !== undefined) { sprich(d.ton, d.tl); return; }
  if (spassKlick(t, d) || planKlick(t, d)) return;
  if (d.lang) { if (L !== d.lang) { stopp(); gOffen = new Set(); L = d.lang; merken(LKEY, L); entwurf.zeilen = null; suche = ''; const [a, b] = route(); if (b && a !== 'neu') geh(a === 'themen' && /^g(-|rammatik)/.test(b) ? 'themen/grammatik' : a === 'themen' && /^p(-|ruefung)/.test(b) ? 'themen/pruefung' : a === 'themen' && /^k(\d|lang)/.test(b) ? 'themen/klang' : a === 'themen' && /^d-/.test(b) ? 'spielen' : a); else male(); } return; }
  if (t.id === 'sync') { if (gh) ghSync(); if (route()[0] !== 'mehr') geh('mehr'); return; }
  if (d.los) return los(d.los); if (d.thema) return los('karte', d.thema);
  if (d.geh) return geh(d.geh);
  if (d.aktiv) { const an = !aktiv(L, d.aktiv); doc.a[L + ':' + d.aktiv] = { on: an ? 1 : 0, u: Date.now() }; speichern(); const y = scrollY; male(); scrollTo(0, y); const b = $(`[data-aktiv="${d.aktiv}"]`); if (b) b.focus({ preventScroll: true }); toast(an ? 'Thema ist im Kasten.' : 'Thema herausgenommen. Dein Fortschritt bleibt gespeichert.'); return; }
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
  if (d.loesch) { if (!d.sicher) { d.sicher = 1; t.textContent = 'Wirklich löschen? Nochmals tippen'; return; } doc.w[d.loesch] = { del: 1, l: doc.w[d.loesch].l, u: Date.now() }; speichern(); geh('woerter'); toast('Karte gelöscht.'); return; }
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
  if (d.spt !== undefined && sp) { const u = K.pruefe($('#tipp').value, sp.st.k.f); werte(u.ok, u.hinweis); malSpiel(); return sag(sp.st.k.f); }
  if (d.tipp !== undefined) { const k = karteVon(runde.reihe[0]), v = $('#tipp').value; runde.eingabe = v.trim(); runde.urteil = K.pruefe(v, k.f); runde.offen = true; maleKarte(true); if (set('auto', 1) && kannTon) { letzterTon = ''; sprich(k.f, k.l); } return; }
  if (d.aendern) { const w = doc.w[d.aendern], g = n => f.elements[n].value.trim(); if (!g('f') || !g('d')) return toast('Jede Karte braucht beide Seiten.'); Object.assign(w, { f: g('f'), d: g('d'), x: g('x'), q: g('q'), u: Date.now() }); speichern(); geh('woerter'); toast('Gespeichert.'); return; }
  if (d.ghform !== undefined) { const r = f.elements.repo.value.trim(), k = f.elements.token.value.trim(); if (!/^[\w.-]+\/[\w.-]+$/.test(r) || k.length < 20) { $('#ghMsg').textContent = 'Bitte Schlüssel und Repo (name/repo) prüfen.'; return; } verbinde(r, k); }
});
document.addEventListener('input', e => {
  const d = e.target.dataset;
  if (e.target.id === 'suche') { suche = e.target.value; $('#wl').innerHTML = woerterListe(); }
  if (d.vf !== undefined) entwurf.zeilen[d.vf].f = e.target.value; if (d.vd !== undefined) entwurf.zeilen[d.vd].d = e.target.value;
});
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
