# Timos Sprachen

Lateinamerikanisches Spanisch mit Schwerpunkt Kolumbien und Französisch (A1) und Englisch (B2) lernen: https://tline09.github.io/sprachen/

- **Karteikarten** in fünf Fächern mit wachsenden Abständen (1, 2, 5, 12, 30 Tage)
- **Lernarten:** Karten, Schnell sprechen (gegen die Uhr), Schreiben, Hören
- **Dialoge** für Ferien und Smalltalk, Gesprächsfragen für italki, Grammatik mit Übungen
- **Eigene Wörter:** eine Liste einfügen, fehlende Übersetzungen werden vorgeschlagen (MyMemory)
- **Abgleich:** Datei `sprachen.json` im privaten Repo `tline09/sprachen-daten`, mit eigenem Schlüssel (Contents: Read and write, nur dieses Repo). Der Schlüssel bleibt im Browser und gehört nie in dieses Repo.
- **Offline** nutzbar und als App installierbar

## Aufbau

| Datei | Inhalt |
|---|---|
| `inhalt/*.js` | Wörter, Fragen, Dialoge, Grammatik. Eine Zeile ist `Wort \| Deutsch \| Beispielsatz` |
| `kern.js` | Fächer, Prüfen, Zusammenführen |
| `app.js` | Oberfläche und Abgleich |
| `sw.js` | Offline-Betrieb. Bei Änderungen die Nummer in `CACHE` erhöhen |

Kein Build-Schritt. Änderungen auf `main` sind nach etwa einer Minute online. Schriften: Familjen Grotesk und Figtree (OFL).
