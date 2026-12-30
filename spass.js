'use strict';
// Spielen: 5-Minuten-Runde, Paare, Satz bauen, Hör-Quiz, Blitz, dazu Geschichten, Aussprache und die Reise von Kater Tinto
const LOB = { es: ['¡Eso!', '¡Qué chévere!', '¡Muy bien!', '¡Qué padre!', '¡Perfecto!', '¡Bacano!'], fr: ['Bravo !', 'Super !', 'Parfait !', 'Très bien !', 'Génial !'], en: ['Nice!', 'Awesome!', 'Nailed it!', 'You got it!', 'Sweet!'] };
const FAST = { es: 'Casi.', fr: 'Presque.', en: 'Almost.' };
const zufall = a => a[Math.floor(Math.random() * a.length)];
const wuerfle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
let audio;
function klick(gut) { // kurzer Ton, abschaltbar
  if (!set('toene', 1)) return;
  try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); (gut ? [523, 784] : [220]).forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .08; o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .17); }); } catch (e) { }
}

// ---------- Kater Tinto ----------
function kater(schlaf) {
  const auge = x => schlaf ? `<path d="M${x - 9} 62q9 7 18 0" stroke="#F4EBD0" stroke-width="3" fill="none" stroke-linecap="round"/>` : `<g class="auge"><ellipse cx="${x}" cy="61" rx="10" ry="11" fill="#F4EBD0"/><ellipse cx="${x + 1}" cy="62" rx="4" ry="8" fill="#1C1C1C"/></g>`;
  return `<svg viewBox="0 0 150 120" aria-hidden="true"><path d="M126 120c18-14 20-42 8-52" stroke="#1C1C1C" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M28 120V58L24 14q0-7 7-3l26 17q18-5 36 0l26-17q7-4 7 3l-4 44v62z" fill="#1C1C1C"/><path d="M34 26l4 20 12-10zM116 26l-4 20-12-10z" fill="#C8776B"/>${auge(55)}${auge(95)}<path d="M70 76h10l-5 6z" fill="#C8776B"/><path d="M75 82q-7 9-14 3M75 82q7 9 14 3" stroke="#F4EBD0" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M40 76l-24-5M40 83l-23 3M110 76l24-5M110 83l23 3" stroke="#8A8A8A" stroke-width="1.8" stroke-linecap="round"/><path d="M60 120q15-24 30 0z" fill="#F4EBD0"/></svg>`;
}
const TINTO = { es: [['¿Jugamos?', 'Spielen wir?'], ['Tengo hambre.', 'Ich habe Hunger.'], ['¡Dale, cinco minutos!', 'Los, fünf Minuten!'], ['Miau. Es decir: hola.', 'Miau. Das heisst: hallo.'], ['¿Me regala un pescado?', 'Kann ich einen Fisch haben?'], ['Hablas mejor que mi perro.', 'Du sprichst besser als mein Hund.']], fr: [['On joue ?', 'Spielen wir?'], ['J\'ai faim.', 'Ich habe Hunger.'], ['Allez, cinq minutes !', 'Los, fünf Minuten!'], ['Tu as du fromage ?', 'Hast du Käse?'], ['Miaou. Ça veut dire bonjour.', 'Miau. Das heisst guten Tag.']], en: [['Got a minute?', 'Hast du kurz Zeit?'], ['I\'m not lazy, I\'m on standby.', 'Ich bin nicht faul, ich bin in Bereitschaft.'], ['Let\'s do this!', 'Packen wir es an!'], ['You had me at tuna.', 'Bei Thunfisch hattest du mich.'], ['Five minutes. No excuses.', 'Fünf Minuten. Keine Ausreden.']] };
let katerN = -1;
function katerSagt() { const a = TINTO[L]; katerN = (katerN + 1) % a.length; const [f, d] = a[katerN], b = $('.blase'); if (!b) return; b.innerHTML = `<strong lang="${L}">${esc(f)}</strong><br>${esc(d)}`; b.hidden = false; letzterTon = ''; if (kannTon) sprich(f, L); }

// ---------- Reise ----------
const JE = 3; // Runden pro Etappe
const runden = l => Object.values(doc.d).reduce((s, t) => s + Object.values(t).reduce((a, g) => a + (g['r-' + l] || 0), 0), 0);
const etappe = l => Math.min(INH[l].reise.length - 1, Math.floor(runden(l) / JE));
function rundeGezaehlt(l) { const h = K.tag(), t = (doc.d[h] = doc.d[h] || {}), g = (t[geraet] = t[geraet] || {}), vor = etappe(l); g['r-' + l] = (g['r-' + l] || 0) + 1; speichern(); return etappe(l) > vor ? INH[l].reise[etappe(l)] : null; }
function reiseKurz() {
  const R = INH[L].reise, e = etappe(L), rest = JE - runden(L) % JE, n = R[e + 1];
  return `<h2>Tinto ist in ${esc(R[e][0])}</h2><div class="weg" role="img" aria-label="Etappe ${e + 1} von ${R.length}">${R.map((_, i) => `<i class="${i < e ? 'war' : i === e ? 'hier' : ''}"></i>`).join('')}</div><p>${n ? `Noch ${mz(rest, 'Runde', 'Runden')} bis ${esc(n[0])}.` : 'Er hat alles gesehen und bleibt noch ein bisschen.'} <a href="#spielen/reise">Postkarten ansehen</a></p>`;
}
const postkarte = ([o, f, d], neu) => `<li class="post${neu ? ' neu' : ''}"><div><b>${esc(o)}</b><p lang="${L}">${esc(f)}</p><p class="soft">${esc(d)}</p></div>${ton(f)}</li>`;
function reiseSeite() { const R = INH[L].reise, e = etappe(L); return seite(`<a class="zurueck" href="#fortschritt">Zurück zum Fortschritt</a><h1>Tintos Postkarten</h1><p style="margin-top:8px;max-width:36em">Jede Runde bringt Tinto weiter. Alle ${JE} Runden schreibt er dir aus einem neuen Ort.</p><ul class="posten">${R.slice(0, e + 1).reverse().map(p => postkarte(p)).join('')}</ul>${R[e + 1] ? `<p class="soft" style="margin-top:18px">Nächster Halt: ${esc(R[e + 1][0])}</p>` : ''}`); }

// ---------- Seite Spielen ----------
const rekord = n => { const r = doc.g[L + ':r-' + n]; return r ? r.r : null; };
function spielenSeite(id) {
  if (id === 'reise') return reiseSeite();
  if (id && /^[gbc]\d+$/.test(id)) return geschichte(id);
  const G = INH[L].geschichten, D = INH[L].dialoge, zaehl = (n, a, t) => n ? `${n} von ${a} ${t}` : `${a}`;
  if (id === 'geschichten') return seite(`<a class="zurueck" href="#spielen">Zurück zum Üben</a><h1>Geschichten mit Tinto</h1><p class="soft" style="margin-top:8px">Hör zu und lies mit. Verstehst du einen Satz nicht, tippe darauf.</p><ul class="liste">${G.map((g, i) => `<li class="thema"><a href="#spielen/${g.id}"><strong lang="${L}">${i + 1}. ${esc(g.t)}</strong><span class="soft">${esc(g.de)}</span></a><span class="fachnr">${doc.g[L + ':' + g.id] ? '✓ Gelesen' : ''}</span></li>`).join('')}</ul>`);
  if (id === 'dialoge') return seite(`<a class="zurueck" href="#spielen">Zurück zum Üben</a><h1>Dialoge</h1><p class="soft" style="margin-top:8px">Die andere Person redet, du antwortest laut.</p><ul class="liste">${D.map(x => `<li class="thema"><a href="#themen/d-${x.id}"><strong>${esc(x.t)}</strong></a><span class="fachnr">${doc.g[L + ':d-' + x.id] ? '✓ Geübt' : ''}</span></li>`).join('')}</ul>`);
  const tat = (a, t, u, r) => `<li><button class="spiel" ${a}><strong>${t}</strong><span>${u}</span>${r ? `<em>${r}</em>` : ''}</button></li>`, zeile = (h, t, u, n) => `<li class="thema"><a href="#${h}"><strong>${t}</strong><span class="soft">${u}</span></a><span class="fachnr">${n}</span></li>`, p = rekord('paare'), b = rekord('blitz');
  const zp = PRO.pruefung && PRO.pruefung[0] === L && INH[L].pruefungen.find(x => x.id === PRO.pruefung[1]);
  return seite(`<h1>Üben</h1>${zp ? `<a class="zielweg" href="#themen/p-${zp.id}"><strong>${esc(zp.t)}</strong><span>Dein Lernplan, Übungstests und alle Prüfungsteile</span></a>` : '<p class="soft" style="margin-top:6px">Such dir aus, worauf du Lust hast.</p>'}
  <h2 class="zw">Wörter</h2><ul class="spiele drei">${tat('data-los="karte"', 'Karten', 'Umdrehen')}${tat('data-los="sprechen"', 'Sprechen', 'Laut sagen')}${tat('data-los="schreiben"', 'Schreiben', 'Eintippen')}</ul>
  <h2 class="zw">Spiele</h2><ul class="spiele">${tat('data-spiel="paare"', 'Paare', 'Was gehört zusammen?', p ? 'Rekord: ' + p + ' Sek.' : '')}${tat('data-spiel="blitz"', 'Blitz', 'Richtig oder falsch?', b ? 'Rekord: ' + b : '')}${tat('data-spiel="satz"', 'Satz bauen', 'Wörter ordnen')}${kannTon ? tat('data-spiel="ohr"', 'Hören', 'Was hast du gehört?') : ''}${kannTon && L !== 'en' ? tat('data-spiel="zahl"', 'Zahlen', 'Hören und tippen, ' + ZBIS[zahlStufe()]) : ''}</ul>
  <h2 class="zw">Lesen, reden, verstehen</h2><ul class="liste">${zeile('spielen/geschichten', 'Geschichten', 'Kurz und lustig, zum Anhören', zaehl(G.filter(g => doc.g[L + ':' + g.id]).length, G.length, 'gelesen'))}${zeile('spielen/dialoge', 'Dialoge', 'Gespräche laut mitspielen', zaehl(D.filter(x => doc.g[L + ':d-' + x.id]).length, D.length, 'geübt'))}${zeile('themen/grammatik', 'Grammatik', 'Kurz erklärt, mit Übungen', INH[L].grammatik.length)}${zeile('themen/klang', 'Aussprache', 'Schwierige Laute hören und nachsprechen', INH[L].klang.length)}${INH[L].pruefungen.length ? zeile('themen/pruefung', zp ? 'Alle Prüfungen' : 'Prüfung', 'Üben für ein Sprachdiplom', INH[L].pruefungen.length) : ''}</ul>`);
}

// ---------- Geschichten ----------
let gOffen = new Set(), gFragen = {}, vorlesen = 0;
function geschichte(id) {
  const G = INH[L].geschichten, g = G.find(x => x.id === id); if (!g) return spielenSeite();
  const a = gFragen[L + id] = gFragen[L + id] || {}, fertig = g.q.every((q, i) => (a[i] || []).includes(q[1])), w = G[G.indexOf(g) + 1];
  return seite(`<a class="zurueck" href="#spielen/geschichten">Zurück zu den Geschichten</a><div class="titel"><h1 lang="${L}">${esc(g.t)}</h1><span class="minikater">${kater()}</span></div><div class="reihe">${kannTon ? '<button class="btn" data-lies>Vorlesen</button>' : ''}<button class="btn hell" data-alle>${gOffen.size >= g.s.length ? 'Deutsch ausblenden' : 'Alles auf Deutsch'}</button></div>
  <p class="soft" style="margin-top:14px">Tippe auf einen Satz, wenn du ihn nicht verstehst.</p><ol class="story">${g.s.map(([f, d], i) => `<li><button data-satz="${i}" aria-expanded="${gOffen.has(i)}"><span lang="${L}">${esc(f)}</span>${gOffen.has(i) ? `<span class="soft">${esc(d)}</span>` : ''}</button></li>`).join('')}</ol>
  <h2>Hast du es verstanden?</h2><ol class="uebung">${g.q.map((q, i) => { const x = a[i] || [], ok = x.includes(q[1]); return `<li><p lang="${L}">${esc(q[0])}</p><div class="opt" lang="${L}">${misch(q.slice(1), id + i).map(o => `<button data-gf="${id}" data-i="${i}" data-o="${esc(o)}" class="${x.includes(o) ? (o === q[1] ? 'ja' : 'nein') : ''}" ${ok || x.includes(o) ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div></li>`; }).join('')}</ol>
  ${fertig ? `<div class="reihe" role="status"><strong>${zufall(LOB[L])}</strong>${w ? `<a class="btn" href="#spielen/${w.id}">Nächste Geschichte</a>` : ''}</div>` : ''}`);
}
function stopp() { vorlesen++; still(); document.querySelectorAll('.story .liest').forEach(x => x.classList.remove('liest')); const b = $('[data-lies]'); if (b) b.textContent = 'Vorlesen'; }
function liesVor(g) {
  if ($('[data-lies]').textContent === 'Stopp') return stopp();
  stopp(); const lauf = vorlesen; $('[data-lies]').textContent = 'Stopp'; let i = 0;
  (function weiter() { if (lauf !== vorlesen) return; document.querySelectorAll('.story li').forEach((x, j) => x.classList.toggle('liest', j === i)); if (i >= g.s.length) return stopp(); letzterTon = ''; const u = sprich(g.s[i][0], L); i++; if (u) u.onend = () => setTimeout(weiter, 350); })();
}

// ---------- Aussprache ----------
let kAntw = {};
function klangSeite(id) {
  const A = INH[L].klang, k = A.find(x => x.id === id);
  if (!k) return kopfThemen('klang') + `<p style="margin-top:16px;max-width:38em">Kleine Laute, grosse Wirkung. Hör zu und sprich laut nach.</p><ul class="liste">${A.map(x => `<li class="thema"><a href="#themen/${x.id}"><strong>${esc(x.t)}</strong></a><span class="fachnr">${x.v && kannTon ? 'mit Hörtest' : ''}</span></li>`).join('')}</ul></div>`;
  const a = kAntw[L + id];
  return seite(`<a class="zurueck" href="#themen/klang">Zurück zur Aussprache</a><h1>${esc(k.t)}</h1><p style="margin-top:12px;max-width:38em">${esc(k.p)}</p><ul class="liste">${k.w.map(([f, d]) => `<li class="wort">${ton(f)}<p><b lang="${L}">${esc(f)}</b><br>${esc(d)}</p><span></span></li>`).join('')}</ul>${aufnahme()}
  ${k.v && kannTon ? `<section class="abschnitt"><h2>Was hörst du?</h2>${a ? `<div class="reihe"><button class="btn" data-ktest="${id}">${a.wahl ? 'Nächstes' : 'Nochmals hören'}</button></div><div class="opt gross" lang="${L}">${a.paar.map(o => `<button data-kwahl="${esc(o)}" class="${a.wahl ? (o === a.soll ? 'ja' : o === a.wahl ? 'nein' : '') : ''}" ${a.wahl ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div><p role="status" style="margin-top:12px">${a.wahl ? (a.wahl === a.soll ? zufall(LOB[L]) : FAST[L] + ' Es war «' + esc(a.soll) + '».') + ' ' : ''}${a.n ? a.r + ' von ' + a.n + ' richtig' : ''}</p>` : `<div class="reihe"><button class="btn" data-ktest="${id}">Hörtest starten</button></div>`}</section>` : ''}`);
}
function kTest(id) { const k = INH[L].klang.find(x => x.id === id), a = kAntw[L + id]; if (!a || a.wahl) { const p = zufall(k.v); kAntw[L + id] = { paar: p, soll: zufall(p), r: a ? a.r : 0, n: a ? a.n : 0 }; male(); } letzterTon = ''; sprich(kAntw[L + id].soll, L); }
// Eigene Stimme aufnehmen: bleibt im Arbeitsspeicher und wird nirgends gespeichert
let rek = null, rekUrl = '';
const aufnahme = () => navigator.mediaDevices && window.MediaRecorder ? `<div class="reihe aufnahme"><button class="btn klein hell" data-rek>${rek ? 'Aufnahme stoppen' : 'Mich aufnehmen'}</button>${rekUrl && !rek ? '<button class="btn klein hell" data-rekhoer>Meine Aufnahme hören</button>' : ''}</div>` : '';
async function aufnehmen() {
  if (rek) return rek.stop();
  try { const s = await navigator.mediaDevices.getUserMedia({ audio: true }), t = []; still(); rek = new MediaRecorder(s); rek.ondataavailable = e => t.push(e.data); rek.onstop = () => { s.getTracks().forEach(x => x.stop()); if (rekUrl) URL.revokeObjectURL(rekUrl); rekUrl = URL.createObjectURL(new Blob(t, { type: rek.mimeType })); rek = null; aufMalen(); }; rek.start(); const r = rek; setTimeout(() => { if (rek === r) r.stop(); }, 20000); aufMalen(); }
  catch (e) { toast('Kein Zugriff auf das Mikrofon.'); }
}
function aufMalen() { const e = $('.aufnahme'); if (e) e.outerHTML = aufnahme(); }

// ---------- Spiele ----------
let sp = null, spUhr;
const eindeutig = ks => { const a = new Set(), b = new Set(); return ks.filter(k => { const f = K.flach(k.f), d = K.flach(k.d); if (a.has(f) || b.has(d)) return false; a.add(f); b.add(d); return true; }); };
const kurzD = k => k.d.replace(/ \([^)]*\)/g, '');
function vorrat(min) { // zuerst Gelerntes, dann Karten aus dem Kasten, dann der Rest
  const ks = karten(L), da = ks.filter(k => doc.p[k.id] && doc.p[k.id].b); let r = da.length >= min ? da : da.concat(wuerfle(ks.filter(k => !da.includes(k))).slice(0, min - da.length + 6));
  if (r.length < min) r = r.concat(wuerfle(Object.values(FEST).filter(k => k.l === L && !r.includes(k))).slice(0, min)); return eindeutig(r);
}
const kacheln = s => s.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).map(w => w.replace(/^[¿¡«"]+|[.,;:!?…»"]+$/gu, ''));
const satzOk = k => { if (!k.x || /[–=]/.test(k.x)) return false; const n = kacheln(k.x).length; return n >= 3 && n <= 8; };
function falsche(k, n, feld) { const gleich = K.flach(k[feld]); return eindeutig(wuerfle(Object.values(FEST).filter(x => x.l === L && x.id !== k.id && K.flach(x[feld]) !== gleich && K.flach(x.d) !== K.flach(k.d) && Math.abs(x[feld].length - k[feld].length) < 14))).slice(0, n).map(x => feld === 'd' ? kurzD(x) : x.f); }
const ZBIS = ['bis 20', 'bis 100', 'bis 1000'], zahlStufe = () => Math.min(2, (doc.g[L + ':zs'] || { r: 0 }).r);
function starteSpiel(art) {
  stopp(); let schritte = [], rang = null;
  if (art === 'mix') {
    const s = stand(L), wahl = eindeutig([...s.faellig.slice(0, 5), ...s.neu.slice(0, Math.min(8 - Math.min(5, s.faellig.length), Math.max(2, s.neuHeute)))]).slice(0, 8), extra = vorrat(8).filter(k => !wahl.includes(k)), ks = wahl.concat(wuerfle(extra).slice(0, Math.max(0, 6 - wahl.length)));
    const neu = ks.filter(k => !(doc.p[k.id] && doc.p[k.id].b)); rang = new Map(wahl.map(k => [k.id, 0]));
    const arten = kannTon ? ['wahl', 'ohr', 'sag', 'wort'] : ['wahl', 'sag', 'wort'], ueb = wuerfle(ks).map((k, i) => ({ a: arten[i % arten.length], k }));
    neu.slice(0, 3).forEach(k => schritte.push({ a: 'neu', k })); schritte.push(...ueb.slice(0, 3)); neu.slice(3).forEach(k => schritte.push({ a: 'neu', k })); schritte.push({ a: 'paare', ks: wuerfle(ks).slice(0, 5) }, ...ueb.slice(3));
    const x = wuerfle(ks.filter(satzOk))[0] || wuerfle(vorrat(12).filter(satzOk))[0]; if (x) schritte.push({ a: 'satz', k: x });
  } else if (art === 'paare') { const v = wuerfle(vorrat(15)); for (let i = 0; i < 3; i++) schritte.push({ a: 'paare', ks: v.slice(i * 5, i * 5 + 5) }); }
  else if (art === 'satz') schritte = wuerfle(vorrat(30).filter(satzOk)).slice(0, 6).map(k => ({ a: 'satz', k }));
  else if (art === 'ohr') schritte = wuerfle(vorrat(10)).slice(0, 10).map(k => ({ a: 'ohr', k }));
  else if (art === 'blitz') schritte = [{ a: 'blitz', v: wuerfle(vorrat(20)) }];
  else if (art === 'zahl') { // hören und tippen, sehen und sagen
    const ort = L === 'fr' && set('st-fr', 'fr-FR') === 'fr-CH' ? 'ch' : '';
    schritte = wuerfle(K.zahlen(zahlStufe())).slice(0, 10).map((n, i) => ({ a: i % 3 === 2 ? 'sag' : 'zahl', k: { id: 'z' + n, l: L, f: K.zahlWort(L, n, ort), d: String(n) } }));
  }
  if (!schritte.length) return toast('Schalte zuerst ein Thema ein.');
  sp = { art, l: L, schritte, i: 0, ges: schritte.length, gut: 0, falsch: 0, rang, t0: Date.now(), patzer: new Set() };
  $('#app').inert = true; $('#lernen').hidden = false; document.body.style.overflow = 'hidden'; history.pushState({ lernen: 1 }, '', location.href); schritt();
}
function schritt() {
  clearInterval(spUhr); clearTimeout(spUhr); const s = sp.schritte[sp.i]; if (!s) return spielEnde();
  sp.st = Object.assign({ fertig: false }, s); const S = sp.st;
  if (S.a === 'wahl' || S.a === 'ohr') { S.feld = S.a === 'ohr' || Math.random() < .5 ? 'd' : 'f'; S.soll = S.feld === 'd' ? kurzD(S.k) : S.k.f; S.opt = wuerfle([S.soll, ...falsche(S.k, 3, S.feld)]); }
  if (S.a === 'satz') { S.soll = kacheln(S.k.x); S.pool = wuerfle(S.soll.map((w, i) => ({ w, i }))); if (S.pool.every((p, i) => p.i === i)) S.pool.reverse(); S.gelegt = []; }
  if (S.a === 'paare') { S.li = wuerfle(S.ks); S.re = wuerfle(S.ks); S.weg = new Set(); }
  if (S.a === 'blitz') { S.n = -1; S.punkte = 0; S.ende = Date.now() + 60000; blitzNeu(); spUhr = setInterval(() => { const r = Math.ceil((S.ende - Date.now()) / 1000), e = $('#bz'); if (r <= 0) { sp.punkte = S.punkte; sp.i++; return schritt(); } if (e) e.textContent = r; }, 200); }
  malSpiel();
  if (S.a === 'ohr' || S.a === 'neu' || S.a === 'zahl') sag(S.k.f);
  if (S.a === 'sag') spUhr = setTimeout(sagAuf, 1000 * set('sek', 5));
}
const sag = t => { letzterTon = ''; if (kannTon) sprich(t, sp ? sp.l : L); };
function blitzNeu() { const S = sp.st; S.n++; const k = S.v[S.n % S.v.length], w = Math.random() < .5; S.k = k; S.stimmt = w; S.zeigt = w ? kurzD(k) : falsche(k, 1, 'd')[0]; }
function malSpiel() {
  const S = sp.st, kopf = `<div class="l-kopf"><button data-ende>Beenden</button><div class="l-balken" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${sp.schritte.length}" aria-valuenow="${sp.i}"><i style="width:${100 * sp.i / sp.schritte.length}%"></i></div></div>`;
  const karte = (z, h) => `<div class="karte klein"><div class="zeile"><span>${z}</span>${S.k && (S.fertig || S.a === 'ohr' || S.a === 'neu') ? ton(S.k.f, S.k.l) : ''}</div><div class="inhalt">${h}</div></div>`;
  let m = '', f = '';
  if (S.a === 'neu') { m = karte('Neues Wort', `<span class="gross" lang="${L}">${esc(S.k.f)}</span><span class="de">${esc(S.k.d)}</span>${S.k.x ? `<span class="bsp" lang="${L}">${esc(S.k.x)}</span>` : ''}`); f = '<button class="voll" data-spw>Alles klar</button>'; }
  if (S.a === 'wahl' || S.a === 'ohr') { m = karte(S.a === 'ohr' ? 'Was hast du gehört?' : S.feld === 'f' ? 'Wie sagt man das?' : 'Was heisst das?', S.a === 'ohr' && !S.fertig ? `<span class="gross" aria-hidden="true">?</span>` : `<span class="gross">${esc(S.feld === 'f' ? kurzD(S.k) : S.k.f)}</span>`) + `<div class="ant" ${S.feld === 'f' ? `lang="${L}"` : ''}>${S.opt.map(o => `<button data-spo="${esc(o)}" class="${S.fertig ? (o === S.soll ? 'ja' : o === S.wahl ? 'nein' : 'matt') : ''}" ${S.fertig ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`; }
  if (S.a === 'zahl') { m = karte('Welche Zahl hörst du?', S.fertig ? `<span class="gross">${S.k.d}</span><span class="de" lang="${L}">${esc(S.k.f)}</span>` : `${ton(S.k.f, L).replace('class="ton"', 'class="ton riesig"')}<span class="soft">Nochmals antippen: langsam</span>`); if (!S.fertig) f = `<form class="tippfeld" data-zahl><label class="sr" for="tipp">Zahl</label><input id="tipp" type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="Zahl, z. B. 7"><button>Prüfen</button></form>`; }
  if (S.a === 'sag') { m = karte(S.offen ? 'Hör zu und sprich nach' : 'Sag es laut', S.offen ? `<span class="gross" lang="${L}">${esc(S.k.f)}</span><span class="de">${esc(S.k.d)}</span>` : `<span class="gross">${esc(S.k.d)}</span><span class="uhr" aria-hidden="true"><i style="animation-duration:${set('sek', 5)}s"></i></span>`); f = S.offen ? '<div class="noten zwei"><button data-spj="0">Noch nicht</button><button data-spj="1">Konnte ich</button></div>' : '<button class="voll" data-spauf>Gesagt, aufdecken</button>'; }
  if (S.a === 'wort') { m = karte('Schreib es', S.fertig ? `<span class="gross" lang="${L}">${esc(S.k.f)}</span><span class="de">${esc(S.k.d)}</span>` : `<span class="gross">${esc(kurzD(S.k))}</span><span class="soft" lang="${L}">${esc(S.k.f.replace(/\([^)]*\)/g, '').trim().split(' ').map(w => [...w].map((c, i) => i && /\p{L}/u.test(c) ? '_' : c).join('\u00a0')).join('\u00a0\u00a0\u00a0 '))}</span>`); if (!S.fertig) f = `${SPR[L].z ? '<div class="zeichen">' + [...SPR[L].z].map(z => `<button type="button" data-z="${z}" aria-label="Zeichen ${z}">${z}</button>`).join('') + '</div>' : ''}<form class="tippfeld" data-spt><label class="sr" for="tipp">Auf ${SPR[L].n}</label><input id="tipp" type="text" lang="${L}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Auf ${SPR[L].n}"><button>Prüfen</button></form>`; }
  if (S.a === 'satz') { m = `<p class="ansage">Bau den Satz. <span>Es geht um: ${esc(kurzD(S.k))}</span></p><div class="ablage" lang="${L}" aria-label="Dein Satz">${S.gelegt.map((p, i) => `<button data-spz="${i}" ${S.fertig ? 'disabled' : ''}>${esc(p.w)}</button>`).join('')}</div><div class="pool" lang="${L}">${S.pool.map((p, i) => `<button data-spk="${i}" ${S.gelegt.includes(p) ? 'disabled style="visibility:hidden"' : ''}>${esc(p.w)}</button>`).join('')}</div>${S.fertig ? `<p class="loesung" lang="${L}">${esc(S.k.x)} ${ton(S.k.x, L)}</p>` : ''}`; if (!S.fertig) f = `<button class="voll" data-sps ${S.gelegt.length === S.soll.length ? '' : 'disabled'}>Prüfen</button>`; }
  if (S.a === 'paare') m = `<p class="ansage">Was gehört zusammen?</p><div class="paare"><div lang="${L}">${S.li.map(k => pKnopf(k, 'f')).join('')}</div><div>${S.re.map(k => pKnopf(k, 'd')).join('')}</div></div>`;
  if (S.a === 'blitz') { m = `<div class="blitzkopf"><span><b id="bz">${Math.max(0, Math.ceil((S.ende - Date.now()) / 1000))}</b> Sekunden</span><span><b>${S.punkte}</b> Punkte</span></div>` + karte('Stimmt das?', `<span class="gross" lang="${L}">${esc(S.k.f)}</span><span class="de">${esc(S.zeigt)}</span>`); f = '<div class="noten zwei"><button data-bz="0">Falsch</button><button data-bz="1">Stimmt</button></div>'; }
  if (S.fertig) f = `<div class="rueck" role="status"><strong>${S.ok ? zufall(LOB[L]) : FAST[L]}</strong> ${esc(S.hin || '')}</div><button class="voll" data-spw>Weiter</button>`;
  $('#lernen').innerHTML = kopf + `<div class="l-mitte">${m}</div><div class="l-fuss">${f}</div>`;
  const z = $('#tipp') || $('#lernen [data-spw]') || $('#lernen [data-spauf]') || $('#lernen [data-spj="1"]'); if (z) z.focus({ preventScroll: true });
}
const pKnopf = (k, s) => { const S = sp.st; return `<button data-pp="${esc(k.id)}" data-ps="${s}" class="${S.weg.has(k.id) ? 'weg' : S.akt && S.akt.id === k.id && S.akt.s === s ? 'akt' : ''}${S.fehl && S.fehl.includes(k.id + s) ? ' fehl' : ''}" ${S.weg.has(k.id) ? 'disabled' : ''}>${esc(s === 'f' ? k.f : kurzD(k))}</button>`; };
function werte(ok, hin) { // Ergebnis eines Schritts; Patzer kommen am Schluss nochmals
  const S = sp.st, s = sp.schritte[sp.i]; S.fertig = true; S.ok = ok; S.hin = hin || ''; klick(ok); ok ? sp.gut++ : sp.falsch++;
  if (!ok) { if (S.k) sp.patzer.add(S.k.id); if (!s.nochmal && sp.art !== 'blitz') sp.schritte.push(Object.assign({}, s, { nochmal: 1 })); }
}
function sagAuf() { clearTimeout(spUhr); if (!sp || sp.st.a !== 'sag' || sp.st.offen) return; sp.st.offen = true; malSpiel(); sag(sp.st.k.f); }
function spielKlick(t, d) { // true, wenn verarbeitet
  if (!sp) return false; const S = sp.st;
  if (d.ende !== undefined) { spielZu(); return true; }
  if (d.nochmals !== undefined) { const a = sp.art; spielZu(); setTimeout(() => starteSpiel(a), 120); return true; }
  if (d.spw !== undefined) { sp.i++; schritt(); return true; }
  if (d.spo !== undefined) { S.wahl = d.spo; werte(d.spo === S.soll); malSpiel(); if (S.a === 'wahl') sag(S.k.f); return true; }
  if (d.spauf !== undefined) { sagAuf(); return true; }
  if (d.spj !== undefined) { werte(d.spj === '1'); sp.i++; schritt(); return true; }
  if (d.spk !== undefined) { S.gelegt.push(S.pool[d.spk]); malSpiel(); return true; }
  if (d.spz !== undefined) { S.gelegt.splice(+d.spz, 1); malSpiel(); return true; }
  if (d.sps !== undefined) { werte(S.gelegt.map(p => p.w).join(' ') === S.soll.join(' ')); malSpiel(); sag(S.k.x); return true; }
  if (d.bz !== undefined) { const ok = (d.bz === '1') === S.stimmt; klick(ok); if (ok) S.punkte++; else { sp.patzer.add(S.k.id); S.ende -= 2000; } blitzNeu(); malSpiel(); return true; }
  if (d.pp) {
    const j = { id: d.pp, s: d.ps }; S.fehl = null; if (j.s === 'f') sag(karteVon(j.id).f);
    if (!S.akt || S.akt.s === j.s) S.akt = j; else if (S.akt.id === j.id) { S.weg.add(j.id); S.akt = null; klick(true); } else { S.fehl = [S.akt.id + S.akt.s, j.id + j.s]; sp.patzer.add(S.akt.s === 'f' ? S.akt.id : j.id); sp.falsch++; S.akt = null; klick(false); }
    if (S.weg.size === S.ks.length) { sp.gut++; sp.i++; schritt(); return true; } malSpiel(); const b = [...document.querySelectorAll('[data-pp]')].find(x => x.dataset.pp === j.id && x.dataset.ps === j.s); if (b) b.focus({ preventScroll: true }); return true;
  }
  return false;
}
function spielEnde() {
  const h = K.tag(), zeit = Math.round((Date.now() - sp.t0) / 1000); let extra = '';
  if (sp.rang) for (const id of sp.rang.keys()) { const pt = sp.patzer.has(id); doc.p[id] = K.note(doc.p[id], 1, h, pt, Date.now()); if (pt) doc.p[id].f++; const t = (doc.d[h] = doc.d[h] || {}), g = (t[geraet] = t[geraet] || {}); g[sp.l] = (g[sp.l] || 0) + 1; }
  else for (const id of sp.patzer) if (doc.p[id] && doc.p[id].b) doc.p[id] = Object.assign({}, doc.p[id], { f: doc.p[id].f + 1, u: Date.now() });
  const best = (n, w, besser, satz) => { const a = rekord(n); if (a === null || besser(w, a)) { doc.g[L + ':r-' + n] = { r: w, u: Date.now() }; extra = `<p><strong>Neuer Rekord: ${satz}.</strong></p>`; } else extra = `<p>${satz}. Dein Rekord: ${a}.</p>`; };
  if (sp.art === 'paare') best('paare', zeit, (w, a) => w < a, zeit + ' Sekunden'); if (sp.art === 'blitz') best('blitz', sp.punkte || 0, (w, a) => w > a, mz(sp.punkte || 0, 'Punkt', 'Punkte'));
  if (sp.art === 'zahl') { const st = zahlStufe(), ok = 10 - sp.patzer.size; extra = `<p><strong>${ok} von 10 Zahlen gewusst.</strong></p>`; if (ok >= 9 && st < 2) { doc.g[L + ':zs'] = { r: st + 1, u: Date.now() }; extra += `<p>Stark! Ab jetzt übst du Zahlen ${ZBIS[st + 1]}.</p>`; } }
  const zk = new Map(sp.schritte.filter(x => x.k).map(x => [x.k.id, x.k]));
  const post = rundeGezaehlt(sp.l), pz = [...sp.patzer].map(i => karteVon(i) || zk.get(i)).filter(Boolean).slice(0, 5), rest = JE - runden(L) % JE, n = INH[L].reise[etappe(L) + 1];
  $('#lernen').innerHTML = `<div class="l-mitte fertig"><div class="endkater">${kater()}</div><h1 tabindex="-1">${{ es: '¡Lo lograste!', fr: 'Bien joué !', en: 'You did it!' }[L]}</h1>${extra}${pz.length ? `<p>Schau dir nochmals an: ${pz.map(k => `<strong lang="${L}">${esc(k.f)}</strong> (${esc(kurzD(k))})`).join(', ')}</p>` : sp.art === 'blitz' ? '' : '<p>Kein einziger Fehler.</p>'}${post ? `<p>Post von Tinto:</p><ul class="posten">${postkarte(post, 1)}</ul>` : n ? `<p>Noch ${mz(rest, 'Runde', 'Runden')} bis ${esc(n[0])}.</p>` : ''}<div class="reihe" style="margin-top:24px"><button class="btn" data-ende>Fertig</button><button class="btn zwei" data-nochmals>Nochmals</button></div></div>`;
  sp.st = {}; $('#lernen h1').focus(); if (!post) sag({ es: '¡Lo lograste!', fr: 'Bien joué !', en: 'You did it!' }[L]); ghSync();
}
function spielZu(zurueck) { if (!sp) return; clearInterval(spUhr); clearTimeout(spUhr); sp = null; still(); $('#lernen').hidden = true; $('#lernen').innerHTML = ''; $('#app').inert = false; document.body.style.overflow = ''; if (!zurueck) history.back(); male(); }

// ---------- Klicks und Blatt für die Lehrerin ----------
function spassKlick(t, d) {
  if (spielKlick(t, d)) return true;
  if (d.spiel) { starteSpiel(d.spiel); return true; }
  if (d.kater !== undefined) { katerSagt(); return true; }
  if (d.lies !== undefined) { liesVor(INH[L].geschichten.find(x => x.id === route()[1])); return true; }
  if (d.satz !== undefined) { const i = +d.satz; gOffen.has(i) ? gOffen.delete(i) : gOffen.add(i); const g = INH[L].geschichten.find(x => x.id === route()[1]); neuMalen(`[data-satz="${i}"]`); letzterTon = ''; stopp(); if (kannTon) sprich(g.s[i][0], L); return true; }
  if (d.alle !== undefined) { const n = INH[L].geschichten.find(x => x.id === route()[1]).s.length; gOffen = gOffen.size >= n ? new Set() : new Set(Array.from({ length: n }, (_, i) => i)); stopp(); neuMalen('[data-alle]'); return true; }
  if (d.gf) { const g = INH[L].geschichten.find(x => x.id === d.gf), a = gFragen[L + d.gf]; (a[d.i] = a[d.i] || []).push(d.o); klick(d.o === g.q[d.i][1]); if (g.q.every((q, i) => (a[i] || []).includes(q[1]))) { doc.g[L + ':' + d.gf] = { r: 1, u: Date.now() }; speichern(); } neuMalen(`[data-gf][data-i="${d.i}"]:not([disabled])`); return true; }
  if (d.ktest) { kTest(d.ktest); return true; }
  if (d.kwahl) { const id = route()[1], a = kAntw[L + id]; a.wahl = d.kwahl; a.n++; if (a.wahl === a.soll) a.r++; klick(a.wahl === a.soll); neuMalen('[data-ktest]'); return true; }
  if (d.rek !== undefined) { aufnehmen(); return true; }
  if (d.rekhoer !== undefined) { new Audio(rekUrl).play(); return true; }
  if (d.mission !== undefined) { doc.g[L + ':m-' + K.tag()] = { r: 1, u: Date.now() }; speichern(); klick(true); neuMalen('.mission'); return true; }
  if (d.lehr !== undefined) { navigator.clipboard.writeText(lehrText()).then(() => toast('Kopiert. Du kannst es deiner Lehrperson schicken.'), () => toast('Kopieren geht in diesem Browser nicht.')); return true; }
  return false;
}
function neuMalen(fokus) { const y = scrollY; male(); scrollTo(0, y); const e = fokus && $(fokus); if (e) e.focus({ preventScroll: true }); }
function lehrText() {
  const T = { es: ['Hola, estas son mis notas para la clase.', 'Palabras difíciles para mí', 'Palabras nuevas', 'Quiero hablar de'], fr: ['Bonjour, voici mes notes pour le cours.', 'Mots difficiles pour moi', 'Nouveaux mots', 'Je voudrais parler de'], en: ['Hi, here are my notes for our lesson.', 'Words I find difficult', 'New words', 'I\'d like to talk about'] }[L];
  const ks = karten(L).filter(k => doc.p[k.id] && doc.p[k.id].b), ab = K.plus(K.tag(), -7), l = a => a.map(k => '- ' + k.f).join('\n') || '-';
  const th = lektionThema();
  return `${T[0]}\n\n${T[1]}:\n${l(ks.filter(k => doc.p[k.id].f > 0).sort((a, b) => doc.p[b.id].f - doc.p[a.id].f).slice(0, 10))}\n\n${T[2]}:\n${l(ks.filter(k => doc.p[k.id].s >= ab).slice(0, 15))}\n\n${T[3]}:\n${th.q.map(q => '- ' + q).join('\n')}`;
}
const missionHeute = () => { const m = INH[L].mission, d = Math.floor(Date.parse(K.tag()) / 864e5), ok = doc.g[L + ':m-' + K.tag()]; return `<div class="mission" tabindex="-1"><h2>Mission für heute</h2><p>${esc(m[d % m.length])}</p>${ok ? '<p><strong>Erledigt.</strong></p>' : '<button class="btn klein" data-mission>Gemacht</button>'}</div>`; };
