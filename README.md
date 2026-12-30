# Timos Sprachen

Lateinamerikanisches Spanisch mit Schwerpunkt Kolumbien und Mexiko und Französisch (A1 bis A2) und amerikanisches Englisch (B2) lernen: https://tline09.github.io/sprachen/

- **Karteikarten** in fünf Fächern mit wachsenden Abständen (1, 2, 5, 12, 30 Tage)
- **Lernarten:** Karten, Schnell sprechen (gegen die Uhr), Schreiben, Hören
- **Lernweg** mit rund 100 Themen und gegen 2000 Wörtern und Sätzen
- **Prüfungsvorbereitung** für DELE, DELF, fide, B2 First und TOEFL, dazu eigene Gruppen und Ansicht nach Niveau
- **Zweite Version** mit britischem Englisch C1, Spanisch B2, Französisch B1/B2 und Prüfungsziel: https://tline09.github.io/sprachen/anja/
- **5-Minuten-Runde und Spiele:** Paare, Blitz, Satz bauen, Gutes Ohr. Jede Runde bringt Kater Tinto auf seiner Reise weiter
- **Geschichten** mit Tinto zum Hören und Lesen, **Aussprache** mit Hörtest und eigener Aufnahme (wird nicht gespeichert)
- **Dialoge** für Ferien und Smalltalk, Gesprächsfragen für italki, Grammatik mit Übungen
- **Eigene Wörter:** eine Liste einfügen, fehlende Übersetzungen werden vorgeschlagen (MyMemory)
- **Abgleich:** Datei `sprachen.json` im privaten Repo `tline09/sprachen-daten`, mit eigenem Schlüssel (Contents: Read and write, nur dieses Repo). Der Schlüssel bleibt im Browser und gehört nie in dieses Repo.
- **Offline** nutzbar und als App installierbar

**Anleitung:** [Wiki](wiki/Home.md), zum Beispiel [Wörter und Themen hinzufügen](wiki/Woerter-und-Themen-hinzufuegen.md)

## Aufbau

| Datei | Inhalt |
|---|---|
| `inhalt/*.js` | Wörter, Fragen, Dialoge, Grammatik. Eine Zeile ist `Wort \| Deutsch \| Beispielsatz` |
| `kern.js` | Fächer, Prüfen, Zusammenführen |
| `spass.js` | Spiele, Geschichten, Aussprache, Reise |
| `app.js` | Oberfläche und Abgleich |
| `sw.js` | Offline-Betrieb. Bei Änderungen die Nummer in `CACHE` erhöhen |

Kein Build-Schritt. Änderungen auf `main` sind nach etwa einer Minute online. Schriften: Familjen Grotesk und Figtree (OFL).

## Stimmen

Die Aufnahmen in `ton/` sind künstlich erzeugt: Englisch und Französisch mit [Kokoro](https://github.com/hexgrad/kokoro) (Apache 2.0, französische Stimme auf Basis des SIWIS-Korpus, CC BY 4.0), Spanisch mit der mexikanischen Piper-Stimme «claude» (Apache 2.0).
