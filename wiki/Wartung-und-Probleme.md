# Wartung und Probleme

Die Seite braucht fast keine Pflege: kein Server, keine Pakete, keine Updates.

## Ab und zu

- **Einmal im Monat:** Mehr → Sicherung speichern.
- **Einmal im Jahr:** Schlüssel erneuern, wenn er abläuft, und Prüfungstermine in `inhalt/pruefung.js` anpassen.

## Wenn etwas nicht geht

| Problem | Lösung |
|---|---|
| Alte Version sichtbar | 10 Minuten warten, dann neu laden. Bei der App: ganz schliessen und neu öffnen |
| «Abgleich prüfen» | Oben rechts antippen, in den Einstellungen steht der genaue Grund |
| «Der Schlüssel sieht das Repo nicht» | Auf GitHub beim Schlüssel `sprachen-daten` auswählen |
| «Der Schlüssel darf nicht schreiben» | Beim Schlüssel «Contents» auf «Read and write» stellen |
| Kein Ton auf dem iPhone | Stummschalter und Lautstärke prüfen |
| Stimme klingt schlecht | iPhone: Einstellungen → Bedienungshilfen, dort bei den gesprochenen Inhalten eine bessere Stimme laden |
| Keine Übersetzung gefunden | Selbst eintragen. Der Gratis-Dienst hat ein Tageslimit |
| Etwas aus Versehen gelöscht | Siehe unten |

## Alten Stand zurückholen

Jeder Abgleich ist eine Version auf GitHub:

1. Repo `sprachen-daten` öffnen, Datei `sprachen.json`, dann **History**.
2. Einen älteren Stand öffnen und die Datei herunterladen.
3. Auf der Seite **Mehr → Sicherung laden.**

Beim Laden gewinnt pro Karte der neuere Eintrag. Eine gelöschte Karte kommt so nicht automatisch zurück. Trag sie neu ein, den Text findest du in der alten Datei.

## Fehler nach einer Code-Änderung

Repo `sprachen` → **Commits** → letzten funktionierenden Stand suchen → die fehlerhafte Änderung mit **Revert** zurücknehmen. Oder schick Claude die Fehlermeldung.
