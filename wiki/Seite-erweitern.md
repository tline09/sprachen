# Seite erweitern

Für eigene Wörter und Themen reicht die Seite selbst, siehe [Wörter und Themen hinzufügen](Woerter-und-Themen-hinzufuegen.md). Diese Seite ist für fertige Inhalte im Code.

## Aufbau

| Datei | Inhalt |
|---|---|
| `inhalt/es.js`, `fr.js`, `en.js` | Themen mit Wörtern, Grammatik |
| `inhalt/start.js` | Einstieg für Timo: Zahlen und die wichtigsten Verben |
| `inhalt/mehr-es.js`, `mehr-fr.js`, `mehr-en.js` | Ausbau: weitere Themen, Grammatik bis A2, Geschichten, Dialoge und der Lernweg |
| `inhalt/sprechen.js` | Ferien, Smalltalk, Kolumbien, Mexiko, Dialoge |
| `inhalt/spass.js` | Geschichten, Aussprache, Reise, Missionen |
| `inhalt/pruefung.js` | Prüfungen, Übungen und Niveaus der Themen |
| `lernplan.js` | Gruppen, Niveau-Ansicht und Prüfungsseiten |
| `kern.js` | Fächer, Antworten prüfen, Zusammenführen |
| `app.js` | Seiten, Karten, Abgleich |
| `spass.js` | Spiele |
| `style.css` | Aussehen |
| `sw.js` | Offline-Betrieb |

## So änderst du etwas

1. Datei auf GitHub öffnen und auf den Stift klicken.
2. Ändern und mit **Commit changes** speichern.
3. In `sw.js` die Nummer erhöhen, zum Beispiel `sprachen-19` auf `sprachen-20`.
4. Nach 1 bis 2 Minuten ist es online.

## Neues Thema mit Wörtern

In `inhalt/es.js` bei `themen: [` einfügen. Eine Zeile ist `Wort|Deutsch|Beispielsatz`.

```js
{ id: 'backen', t: 'Backen', w: `
el horno|der Ofen|El horno está muy caliente.
la harina|das Mehl|Necesito harina.`,
 q: ['¿Qué te gusta hornear?', '¿Qué pan te gusta más?'] },
```

- `id`: kurz, klein, ohne Leerschlag und pro Sprache einmalig
- `q`: Fragen zum Reden
- Das letzte Wort endet mit einem Backtick und Komma

Änderst du später ein fremdsprachiges Wort, gilt es als neue Karte und startet wieder von vorne. Die deutsche Seite kannst du frei ändern.

## Thema in den Lernweg einordnen

Ein neues Thema erscheint von selbst unter «Weitere». Soll es in eine Stufe, trag seine `id` am Schluss von `inhalt/mehr-es.js` in der passenden Liste `ids` ein. Die Reihenfolge dort ist die Reihenfolge auf der Seite.

## Neuer Dialog

In `inhalt/sprechen.js` bei `I.es.dialoge`. `a` ist die andere Person, `i` bist du.

```js
{ id: 'markt', t: 'Auf dem Markt', z: [
  ['a', '¡A la orden!', 'Was darf es sein?'],
  ['i', '¿Cuánto vale el mango?', 'Wie viel kostet die Mango?']] },
```

## Neue Geschichte

In `inhalt/spass.js` bei `I.es.geschichten`. Die `id` ist `g` plus die nächste freie Nummer. Achtung, weitere Geschichten stehen in den Dateien `mehr-…`. Bei den Fragen steht zuerst die richtige Antwort, die Seite mischt selbst.

```js
{ id: 'g17', t: 'Título', de: 'Titel',
  s: [['Tinto tiene sueño.', 'Tinto ist müde.']],
  q: [['¿Cómo está Tinto?', 'Cansado', 'Feliz', 'Enfermo']] },
```

## Neue Grammatikseite

In `inhalt/es.js` bei `grammatik: [`. `___` ist die Lücke, danach zuerst die richtige Antwort.

```js
{ id: 'neu', t: 'Titel', p: 'Kurze Erklärung.',
  tab: [['', 'Spalte 1'], ['yo', 'soy']],
  ex: [['Yo ___ suizo.', 'soy', 'estoy', 'es']] },
```

## Version für eine zweite Person

Unter `anja/` liegt eine eigene Version: https://tline09.github.io/sprachen/anja/. Sie teilt sich Aussehen, Spiele und Inhalte mit der Hauptseite. Fortschritt und Wörter sind getrennt, der Abgleich schreibt in `anja.json`.

| Datei | Inhalt |
|---|---|
| `anja/profil.js` | Name, Startsprache, erste Themen, Prüfungsziel |
| `anja/persona.js` | passt Namen und weibliche Formen in den Sätzen an |
| `anja/britisch.js` | macht aus dem amerikanischen Englisch britisches: Wendungen, Schreibweise, Stimme |
| `inhalt/b2-es.js`, `inhalt/b2-fr.js` | Spanisch B2 und Französisch B1/B2, nur in dieser Version geladen |
| `inhalt/c1-test1.js`, `c1-test2.js` | zwei vollständige Übungstests C1 Advanced, Tipps pro Prüfungsteil, Umrechnung der Punkte |
| `inhalt/c1-training.js` | Trainingspaket Use of English und Reading, mit Erklärungen |
| `inhalt/c1-training2.js` | Umformen, Wortpartner, Lesen auf Zeit und der Zeitplan (`P.zeit`) |
| `inhalt/c1-en.js` | Englisch C1 und Prüfungsübungen, nur in dieser Version geladen |
| `anja/sw.js` | eigener Offline-Betrieb, Nummer bei Änderungen ebenfalls erhöhen |

Übungen zum Tippen haben `art: 'luecken'`. Hinter der Frage steht eine Liste aller richtigen Antworten, die erste wird als Lösung gezeigt.

## Neue Inhalte vertonen

Zu jedem fertigen Wort und Satz gibt es eine Aufnahme in `ton/`. Neue Texte ohne Aufnahme liest die Stimme des Geräts vor, die Seite funktioniert also auch ohne diesen Schritt.

1. `node werkzeug/texte.js` sammelt alle Texte.
2. `python3 werkzeug/vertonen.py /ordner/mit/stimmen` erzeugt nur, was noch fehlt, und schreibt `ton/liste.js` neu.

Was du dafür installieren musst, steht oben in `werkzeug/vertonen.py`. Am einfachsten bittest du Claude darum. Klingt etwas falsch, lösch die einzelne Datei und ergänz die Regel bei `LAUT`.

`werkzeug/nachts.py` macht dasselbe für die eigenen Wörter von Timo und Anja. Die geplante Aufgabe startet es jede Nacht.

## Häufigster Fehler

Bleibt die Seite leer, fehlt fast immer ein Komma, eine Klammer oder ein Backtick. In JavaScript braucht ein Apostroph innerhalb von `'...'` einen Backslash: `'J\'ai faim'`. In den Wortlisten zwischen Backticks nicht.

## Mit Claude

Am einfachsten: «Füge in Timos Sprachen (Repo tline09/sprachen) ein Spanisch-Thema Backen mit 20 Wörtern hinzu.» Claude ergänzt, testet und veröffentlicht.
