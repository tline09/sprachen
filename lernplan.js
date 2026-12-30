'use strict';
const PRO = window.PROFIL || { name: 'Timo', vor: 'sprachen-', datei: 'sprachen.json', lektion: 'Für deine italki-Lektion', quelle: 'italki' }, PV = PRO.vor; // Eigene Version pro Person, siehe anja/profil.js
// Lernplan: Themen ordnen (Lernweg, Niveau, eigene Gruppen) und Prüfungen vorbereiten
let ordnung = laden0(PV + 'ordnung') || 'weg';
function laden0(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
const stufeVon = (l, id) => { const s = INH[l].stufen || {}; return Object.keys(s).find(k => s[k].includes(id)) || INH[l].stufe; };
function nachNiveau(l) { const m = {}; for (const t of gruppen(l).flatMap(g => g.th)) (m[stufeVon(l, t.id)] = m[stufeVon(l, t.id)] || []).push(t); return Object.keys(m).sort().map(s => ({ t: 'Niveau ' + s, d: { A1: 'Einfache Sätze über dich und den Alltag', A2: 'Erzählen, Probleme lösen, Meinung sagen', B1: 'Sicher durch den Alltag', B2: 'Beruf, Diskussion und Feinheiten', C1: 'Nuancen, Stil und die Cambridge-Prüfung' }[s] || '', th: m[s] })); }
// Eigene Gruppen: { l, t: Name, i: [Themen-IDs] }
const meineGruppen = l => Object.entries(doc.k).filter(([, g]) => !g.del && g.l === l).map(([id, g]) => ({ id, t: g.t, th: (g.i || []).map(x => themaVon(l, x)).filter(Boolean) })).sort((a, b) => a.t.localeCompare(b.t));
const ohneDoppelte = ks => [...new Map(ks.map(k => [k.id, k])).values()];
function sammlung(l, id) { // Gruppe oder Prüfung als grosses Thema zum Lernen
  if (id.startsWith('gr-')) { const g = meineGruppen(l).find(x => x.id === id.slice(3)); return g && { id, t: g.t, th: g.th, q: [], karten: ohneDoppelte(g.th.flatMap(t => t.karten)) }; }
  const p = INH[l].pruefungen.find(x => x.id === id.slice(2)); if (!p) return null;
  const th = p.themen.map(x => INH[l].themen.find(t => t.id === x)); return { id, t: p.t, th, q: [], karten: ohneDoppelte(th.flatMap(t => t.karten)) };
}
const themaZeile = x => { const p = Math.round(100 * fortschritt(x)); return `<li class="thema"><a href="#themen/${x.id}"><strong>${esc(x.t)}</strong><span class="soft">${x.eigen ? '' : 'Niveau ' + stufeVon(L, x.id) + ', '}${mz(x.karten.length, 'Wort', 'Wörter')}${p ? ', ' + p + ' % gelernt' : ''}</span><span class="balken"><i style="width:${p}%"></i></span></a>${x.eigen ? '<span></span>' : schalter(x)}</li>`; };
function ordnungsWahl() { return `<div class="wahl" role="group" aria-label="Themen ordnen">${[['weg', 'Lernweg'], ['niveau', 'Niveau'], ['meine', 'Meine Gruppen']].map(([k, t]) => `<button data-ord="${k}" aria-pressed="${ordnung === k}">${t}</button>`).join('')}</div>`; }
function meineListe() {
  const G = meineGruppen(L);
  return `${G.length ? `<ul class="liste">${G.map(g => { const s = { karten: ohneDoppelte(g.th.flatMap(t => t.karten)) }, p = s.karten.length ? Math.round(100 * fortschritt(s)) : 0; return `<li class="thema"><a href="#themen/gr-${g.id}"><strong>${esc(g.t)}</strong><span class="soft">${mz(g.th.length, 'Thema', 'Themen')}, ${mz(s.karten.length, 'Wort', 'Wörter')}${p ? ', ' + p + ' % gelernt' : ''}</span><span class="balken"><i style="width:${p}%"></i></span></a></li>`; }).join('')}</ul>` : '<p class="leerzustand">Stell dir Themen zusammen, zum Beispiel «Kolumbien-Reise» oder «Nächste Lektion».</p>'}<div class="reihe"><a class="btn klein" href="#themen/gr-neu">Neue Gruppe</a></div>`;
}
let gEntwurf = null;
function gruppeSeite(id, bearbeiten) {
  const neu = id === 'neu', g = neu ? null : doc.k[id];
  if (!neu && (!g || g.del)) return themenSeite();
  if (!neu && !bearbeiten) { const s = sammlung(L, 'gr-' + id); if (!s) return themenSeite();
    return seite(`<a class="zurueck" href="#themen">Zurück zu allen Themen</a><h1>${esc(s.t)}</h1><p class="soft" style="margin-top:6px">${mz(s.th.length, 'Thema', 'Themen')}, ${mz(s.karten.length, 'Wort', 'Wörter')}</p><div class="reihe">${s.karten.length ? `<button class="btn" data-thema="gr-${id}">Diese Gruppe lernen</button>` : ''}<a class="btn hell" href="#themen/gr-${id}/aendern">Ändern</a></div><ul class="liste">${s.th.map(themaZeile).join('')}</ul>`); }
  if (!gEntwurf || gEntwurf.id !== id) gEntwurf = { id, t: g ? g.t : '', i: new Set(g ? g.i : []) };
  const wahl = t => `<li><label class="haken"><input type="checkbox" data-gt="${esc(t.id)}" ${gEntwurf.i.has(t.id) ? 'checked' : ''}><span>${esc(t.t)}</span></label></li>`, e = eigeneThemen(L);
  return seite(`<a class="zurueck" href="#themen">Zurück zu allen Themen</a><h1>${neu ? 'Neue Gruppe' : 'Gruppe ändern'}</h1><form data-gruppe="${esc(id)}"><label class="feld" for="gname">Name</label><input type="text" id="gname" maxlength="40" value="${esc(gEntwurf.t)}" placeholder="Kolumbien-Reise" required><p class="feld">Themen auswählen</p>${e.length ? `<h3 class="hakent">Eigene Themen</h3><ul class="hakenl">${e.map(wahl).join('')}</ul>` : ''}${gruppen(L).map(x => `<h3 class="hakent">${esc(x.t)}</h3><ul class="hakenl">${x.th.map(wahl).join('')}</ul>`).join('')}<div class="reihe" style="margin-top:24px"><button class="btn">Gruppe speichern</button>${neu ? '' : `<button type="button" class="link" data-gweg="${esc(id)}">Gruppe löschen</button>`}</div></form>`);
}

// Karte auf der Startseite, wenn jemand auf eine Prüfung hinarbeitet
function zielKarte() {
  const p = PRO.pruefung && INH[PRO.pruefung[0]].pruefungen.find(x => x.id === PRO.pruefung[1]); if (!p || L !== PRO.pruefung[0]) return '';
  const d = set('pdat', ''), tage = d ? Math.round((Date.parse(d) - Date.parse(K.tag())) / 864e5) : null, i = p.auf.findIndex((_, n) => !doc.g[pKey(p, n)]), b = bereit(p);
  return `<section class="ziel"><div><h2>${esc(p.t)}</h2><p>${tage === null ? 'Trag dein Prüfungsdatum ein, dann läuft der Countdown.' : tage > 1 ? `<strong class="gross">${tage > 27 ? Math.floor(tage / 7) + ' Wochen' : tage + ' Tage'}</strong> bis zur Prüfung` : tage === 1 ? 'Morgen ist es so weit. Heute nur noch locker üben.' : tage === 0 ? 'Heute ist Prüfung. Viel Erfolg!' : 'Die Prüfung ist vorbei. Trag ein neues Datum ein, wenn du magst.'}</p><p style="margin-top:12px">${b} % vorbereitet<span class="balken"><i style="width:${b}%"></i></span></p></div>
  <div><div class="reihe" style="margin-top:0"><a class="btn klein" href="#themen/p-${p.id}${i >= 0 ? '/' + i : ''}">${i >= 0 ? 'Nächste Übung: ' + esc(p.auf[i].t.split(':')[0]) : 'Übungen wiederholen'}</a><a class="btn klein hell" href="#themen/p-${p.id}">Alles zur Prüfung</a></div><label class="feld" for="pdat">Prüfungsdatum</label><input type="date" id="pdat" value="${esc(d)}"></div></section>`;
}
document.addEventListener('change', e => { if (e.target.id === 'pdat' && (!e.target.value || /^\d{4}-\d\d-\d\d$/.test(e.target.value))) { setze('pdat', e.target.value); neuMalen('#pdat'); } });

// ---------- Prüfungen ----------
const pKey = (p, i) => L + ':p-' + p.id + '-' + i, kKey = (p, i) => L + ':kk-' + p.id + '-' + i;
function bereit(p) { const s = sammlung(L, 'p-' + p.id), a = fortschritt(s), b = p.auf.filter((_, i) => doc.g[pKey(p, i)]).length / p.auf.length, c = p.kann.filter((_, i) => doc.g[kKey(p, i)] && doc.g[kKey(p, i)].r).length / p.kann.length; return Math.round(100 * (.5 * a + .3 * b + .2 * c)); }
function pruefungListe() {
  return kopfThemen('pruefung') + `<p style="margin-top:16px;max-width:38em">${!INH[L].pruefungen.length ? 'Für diese Sprache ist keine Prüfung hinterlegt.' : 'Anerkannte Prüfungen, die du in der Schweiz ablegen kannst. Zu jeder gibt es passende Themen, Übungen im Prüfungsstil und eine Checkliste.'}</p><ul class="liste">${INH[L].pruefungen.map(p => { const b = bereit(p); return `<li class="thema"><a href="#themen/p-${p.id}"><strong>${esc(p.t)}</strong><span class="soft">${mz(p.auf.length, 'Übung', 'Übungen')}, ${p.themen.length} Themen${b ? ', ' + b + ' % vorbereitet' : ''}</span><span class="balken"><i style="width:${b}%"></i></span></a></li>`; }).join('')}</ul></div>`;
}
const eng = s => K.putz(String(s || '').replace(/n[’']t\b/g, ' not').replace(/[’']d\b/g, ' had')), stimmt = (q, w) => Array.isArray(q[1]) ? q[1].some(x => eng(x) === eng(w)) : w === q[1];
const ART = { luecken: 'Use of English', lesen: 'Lesen', hoeren: 'Hören', schreiben: 'Schreiben', sprechen: 'Sprechen' };
function pruefungSeite(id, nr) {
  const p = INH[L].pruefungen.find(x => x.id === id); if (!p) return pruefungListe();
  if (nr !== undefined && p.auf[+nr]) return aufgabe(p, +nr);
  const s = sammlung(L, 'p-' + id), b = bereit(p);
  return seite(`<a class="zurueck" href="#themen/pruefung">Zurück zu den Prüfungen</a><h1>${esc(p.t)}</h1><p style="margin-top:10px;max-width:38em">${esc(p.kurz)}</p><p style="margin-top:16px"><strong>${b} % vorbereitet</strong><span class="balken"><i style="width:${b}%"></i></span></p>
  <div class="reihe"><button class="btn" data-thema="p-${id}">Wörter für die Prüfung lernen</button></div>
  <section class="abschnitt"><h2>Üben wie in der Prüfung</h2><ul class="liste">${p.auf.map((a, i) => { const r = doc.g[pKey(p, i)]; return `<li class="thema"><a href="#themen/p-${id}/${i}"><strong>${esc(a.t)}</strong><span class="soft">${ART[a.art]}${a.min ? ', ' + a.min + ' Min.' : ''}</span></a><span class="fachnr">${r ? a.q ? r.r + ' von ' + a.q.length + ' richtig' : 'Geübt' : ''}</span></li>`; }).join('')}</ul></section>
  <section class="abschnitt"><h2>Was kannst du schon?</h2><p class="soft">Hak ehrlich ab, was sitzt.</p><ul class="hakenl eins">${p.kann.map((k, i) => `<li><label class="haken"><input type="checkbox" data-kann="${i}" data-pr="${id}" ${doc.g[kKey(p, i)] && doc.g[kKey(p, i)].r ? 'checked' : ''}><span>${esc(k)}</span></label></li>`).join('')}</ul></section>
  <section class="abschnitt"><h2>So läuft die Prüfung ab</h2><div class="tabelle satz"><table><thead><tr><th scope="col">Teil</th><th scope="col">Dauer</th><th scope="col">Aufgaben</th></tr></thead><tbody>${p.fakten.map(f => `<tr>${f.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p><strong>Bestehen:</strong> ${esc(p.best)}</p><p style="margin-top:10px"><strong>Wo und wann:</strong> ${esc(p.wo)}</p><p class="soft" style="margin-top:10px">Stand Dezember 2026. Prüf Termine und Preise vor der Anmeldung nochmals.</p><ul style="margin-top:10px">${p.links.map(([t, u]) => `<li style="padding:5px 0"><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join('')}</ul></section>
  <section class="abschnitt"><h2>Passende Themen</h2><ul class="liste">${s.th.map(themaZeile).join('')}</ul></section>
  <section class="abschnitt"><h2>Passende Grammatik</h2><ul class="liste">${p.gram.map(x => INH[L].grammatik.find(g => g.id === x)).map(g => `<li class="thema"><a href="#themen/g-${g.id}"><strong>${esc(g.t)}</strong></a><span class="fachnr">${doc.g[L + ':' + g.id] ? 'Geübt' : ''}</span></li>`).join('')}</ul></section>`);
}
let aSt = {}, aUhr; // Stand einer Aufgabe, nur bis zum Neuladen
const wz = t => (t.trim().match(/\S+/g) || []).length;
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const auch = (q, w) => { const z = [...new Map(q[1].map(x => [eng(x), x])).values()].filter(x => eng(x) !== eng(stimmt(q, w) ? w : q[1][0])).slice(0, 2); return z.length ? `<p class="soft">Auch möglich: ${esc(z.join(' / '))}</p>` : ''; };
const uhrKnopf = (a, s) => a.min && !s.zeig ? `<div class="reihe"><button class="btn klein hell" data-auhr>${s.ende ? 'Uhr stoppen' : a.min + ' Min. starten'}</button><strong id="auhr">${s.ende ? mmss(Math.max(0, Math.ceil((s.ende - Date.now()) / 1000))) : ''}</strong></div>` : '';
function aufgabe(p, nr) {
  const a = p.auf[nr], k = pKey(p, nr), s = aSt[k] = aSt[k] || { w: {}, h: 0, txt: '', zeig: false }, next = p.auf[nr + 1];
  let h = `<a class="zurueck" href="#themen/p-${p.id}">Zurück zu ${esc(p.t)}</a><h1>${esc(a.t)}</h1><p class="soft" style="margin-top:4px">${ART[a.art]}${a.min ? ', ' + a.min + ' Minuten' : ''}${a.w ? ', ' + a.w[0] + ' bis ' + a.w[1] + ' Wörter' : ''}</p>`;
  if (a.q) {
    const tippen = Array.isArray(a.q[0][1]), fertig = tippen || a.q.every((_, i) => s.w[i] !== undefined), hoer = a.art === 'hoeren' || a.hoer;
    if (a.art === 'luecken' && !hoer) h += `<div class="pruefblatt">${esc(a.x)}</div>` + uhrKnopf(a, s); else if (a.art === 'lesen') h += `<div class="pruefblatt" lang="${L}">${esc(a.x)}</div>`;
    else h += `<div class="reihe"><button class="btn" data-ahoer ${s.h >= 2 && !s.zeig || !kannTon ? 'disabled' : ''}>${s.h ? 'Nochmals hören' : 'Abspielen'}</button><span class="soft">${kannTon ? s.zeig ? 'Jetzt beliebig oft' : s.h >= 2 ? 'Zweimal gehört, wie in der Prüfung' : 'Lies zuerst die Fragen. Du hörst alles zweimal.' : 'Dieser Browser kann nicht vorlesen.'}</span></div>`;
    h += tippen ? `<ol class="uebung">${a.q.map((q, i) => `<li><label for="lu${i}" lang="${L}" style="font-size:18px">${esc(q[0]).replace('___', '<strong>____</strong>')}</label><input type="text" id="lu${i}" data-lu="${i}" lang="${L}" value="${esc(s.w[i] || '')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${s.zeig ? 'disabled' : ''}>${s.zeig ? `<p class="urteil ${stimmt(q, s.w[i]) ? 'ja' : 'nein'}" style="margin-top:6px">${stimmt(q, s.w[i]) ? 'Richtig' : 'Lösung: ' + esc(q[1][0])}</p>${auch(q, s.w[i])}` : ''}</li>`).join('')}</ol>` : `<ol class="uebung">${a.q.map((q, i) => `<li><p lang="${L}">${esc(q[0])}</p><div class="opt" lang="${L}">${misch(q.slice(1), k + i).map(o => `<button data-aw="${i}" data-o="${esc(o)}" aria-pressed="${s.w[i] === o}" class="${s.zeig ? (o === q[1] ? 'ja' : s.w[i] === o ? 'nein' : '') : s.w[i] === o ? 'gewaehlt' : ''}" ${s.zeig ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div></li>`).join('')}</ol>`;
    if (s.zeig) { const r = a.q.filter((q, i) => stimmt(q, s.w[i])).length; h += `<p role="status" style="margin-top:18px;font-size:19px"><strong>${r} von ${a.q.length} richtig.</strong></p>${hoer ? `<div class="pruefblatt" lang="${L}">${esc(a.x)}</div>` : ''}`; }
    else h += `<div class="reihe" style="margin-top:20px"><button class="btn" data-aaus ${fertig ? '' : 'disabled'}>Auswerten</button></div>`;
  } else {
    h += `<div class="pruefblatt">${esc(a.p)}</div><div class="reihe"><button class="btn klein hell" data-auhr>${s.ende ? 'Uhr stoppen' : (a.art === 'sprechen' && a.vor ? a.vor + ' Min. vorbereiten' : a.min + ' Min. starten')}</button>${a.art === 'sprechen' && a.vor ? `<button class="btn klein hell" data-auhr="s">${a.min} Min. sprechen</button>` : ''}<strong id="auhr" aria-live="off">${s.ende ? mmss(Math.max(0, Math.ceil((s.ende - Date.now()) / 1000))) : ''}</strong></div>`;
    if (a.art === 'schreiben') h += `<label class="feld" for="atext">Dein Text</label><textarea id="atext" lang="${L}" spellcheck="false" style="min-height:240px">${esc(s.txt)}</textarea><p class="soft" id="awz">${mz(wz(s.txt), 'Wort', 'Wörter')}</p><p class="feld">Kontrolliere selbst</p><ul class="hakenl eins">${a.check.map((c, i) => `<li><label class="haken"><input type="checkbox" data-ac="${i}" ${s['c' + i] ? 'checked' : ''}><span>${esc(c)}</span></label></li>`).join('')}</ul>`;
    else h += aufnahme();
    h += s.zeig ? `<h2 style="margin-top:28px">So könnte es sein</h2><div class="pruefblatt" lang="${L}">${esc(a.m)}</div><div class="reihe">${kannTon ? `<button class="btn klein hell" data-ahoer="m">Muster anhören</button>` : ''}${a.art === 'schreiben' ? '<button class="btn klein hell" data-akop>Meinen Text kopieren</button>' : ''}</div><p class="soft" style="margin-top:10px">Deine Version darf anders sein. Lass sie am besten von deiner Lehrperson korrigieren.</p>` : `<div class="reihe" style="margin-top:22px"><button class="btn" data-aaus>Fertig, Muster zeigen</button></div>`;
  }
  if (s.zeig) h += `<div class="reihe" style="margin-top:24px">${next ? `<a class="btn" href="#themen/p-${p.id}/${nr + 1}">Nächste Übung</a>` : ''}<button class="btn hell" data-aneu>Nochmals üben</button></div>`;
  return seite(h);
}
function aktAufgabe() { const [a, b] = route(), m = a === 'themen' && /^p-([^/]+)\/(\d+)$/.exec(b || ''); if (!m) return null; const p = INH[L].pruefungen.find(x => x.id === m[1]); return p && p.auf[+m[2]] ? { p, a: p.auf[+m[2]], k: pKey(p, +m[2]) } : null; }
function uhrLauf() { clearInterval(aUhr); aUhr = setInterval(() => { const x = aktAufgabe(), s = x && aSt[x.k], e = $('#auhr'); if (!s || !s.ende || !e) return clearInterval(aUhr); const r = Math.ceil((s.ende - Date.now()) / 1000); e.textContent = mmss(Math.max(0, r)); if (r <= 0) { s.ende = 0; clearInterval(aUhr); klick(true); toast('Zeit ist um.'); const b = $('[data-auhr]'); if (b) neuMalen(); } }, 250); }
function planKlick(t, d) {
  if (d.ord) { ordnung = d.ord; merken(PV + 'ordnung', ordnung); neuMalen(`[data-ord="${d.ord}"]`); return true; }
  if (d.gweg) { if (!d.sicher) { d.sicher = 1; t.textContent = 'Wirklich löschen? Nochmals tippen'; return true; } doc.k[d.gweg] = { del: 1, l: L, u: Date.now() }; speichern(); gEntwurf = null; geh('themen'); toast('Gruppe gelöscht. Die Wörter sind noch da.'); return true; }
  const x = aktAufgabe(); if (!x) return false; const s = aSt[x.k];
  if (d.aw !== undefined) { s.w[d.aw] = d.o; neuMalen(`[data-aw="${d.aw}"][aria-pressed=true]`); return true; }
  if (d.ahoer !== undefined) { if (!d.ahoer && !s.zeig) s.h++; neuMalen('[data-ahoer]'); letzterTon = ''; stopp(); vorlesenLang(d.ahoer === 'm' ? x.a.m : x.a.x); return true; }
  if (d.aaus !== undefined) { s.zeig = true; s.ende = 0; const r = x.a.q ? x.a.q.filter((q, i) => stimmt(q, s.w[i])).length : 1; doc.g[x.k] = { r, u: Date.now() }; if (x.a.q) klick(r === x.a.q.length); const post = rundeGezaehlt(L); neuMalen(); if (post) toast('Post von Tinto aus ' + post[0] + '!'); return true; }
  if (d.aneu !== undefined) { stopp(); aSt[x.k] = null; male(); scrollTo(0, 0); return true; }
  if (d.auhr !== undefined) { if (s.ende && !d.auhr) { s.ende = 0; clearInterval(aUhr); } else { s.ende = Date.now() + 6e4 * (x.a.art === 'sprechen' && x.a.vor && !d.auhr ? x.a.vor : x.a.min); uhrLauf(); } neuMalen(); return true; }
  if (d.akop !== undefined) { navigator.clipboard.writeText(s.txt).then(() => toast('Text kopiert.'), () => toast('Kopieren geht in diesem Browser nicht.')); return true; }
  return false;
}
function vorlesenLang(text) { // in Sätzen, lange Texte brechen sonst in manchen Browsern ab
  const lauf = vorlesen, S = text.match(/[^.!?\n]+[.!?]*/g).map(x => x.trim()).filter(x => /\p{L}|\d/u.test(x)); let i = 0;
  (function weiter() { if (lauf !== vorlesen || i >= S.length) return; letzterTon = ''; const u = sprich(S[i++], L); if (u) u.onend = () => setTimeout(weiter, 200); })();
}
document.addEventListener('change', e => {
  const d = e.target.dataset; if (!d) return;
  if (d.gt) { e.target.checked ? gEntwurf.i.add(d.gt) : gEntwurf.i.delete(d.gt); }
  if (d.kann !== undefined) { const p = INH[L].pruefungen.find(x => x.id === d.pr); doc.g[kKey(p, d.kann)] = { r: e.target.checked ? 1 : 0, u: Date.now() }; speichern(); neuMalen(`[data-kann="${d.kann}"]`); }
  if (d.ac !== undefined) aSt[aktAufgabe().k]['c' + d.ac] = e.target.checked;
});
document.addEventListener('input', e => { if (e.target.dataset.lu !== undefined) aSt[aktAufgabe().k].w[e.target.dataset.lu] = e.target.value; if (e.target.id === 'atext') { aSt[aktAufgabe().k].txt = e.target.value; $('#awz').textContent = mz(wz(e.target.value), 'Wort', 'Wörter'); } if (e.target.id === 'gname') gEntwurf.t = e.target.value; });
document.addEventListener('submit', e => {
  const id = e.target.dataset.gruppe; if (id === undefined) return; e.preventDefault();
  if (!gEntwurf.t.trim()) return toast('Gib der Gruppe einen Namen.'); if (!gEntwurf.i.size) return toast('Wähl mindestens ein Thema aus.');
  const nid = id === 'neu' ? Date.now().toString(36) + Math.random().toString(36).slice(2, 5) : id;
  doc.k[nid] = { l: L, t: gEntwurf.t.trim(), i: [...gEntwurf.i], u: Date.now() }; gEntwurf = null; speichern(); ordnung = 'meine'; merken(PV + 'ordnung', ordnung); geh('themen/gr-' + nid); toast('Gruppe gespeichert.');
});
