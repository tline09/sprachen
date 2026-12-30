# Abgleich einrichten

Deine Wörter und Fortschritte liegen als Datei `sprachen.json` im privaten Repo `tline09/sprachen-daten`. Jedes Gerät mit dem Schlüssel liest und schreibt dieselbe Datei.

## Einmal: Schlüssel erstellen

1. Auf der Seite **Mehr → Schlüssel auf GitHub erstellen** antippen.
2. **Expiration:** Ablaufdatum wählen, zum Beispiel 1 Jahr.
3. **Repository access:** «Only select repositories», dann `sprachen-daten`.
4. **Permissions → Contents:** «Read and write».
5. **Generate token** und den Schlüssel sofort kopieren. GitHub zeigt ihn nur einmal.

## Auf jedem Gerät

**Mehr →** Schlüssel einfügen **→ Verbinden.** Oben rechts steht danach «Abgeglichen».

Hast du die Seite als App auf dem iPhone, musst du den Schlüssel in der App eintragen, nicht nur in Safari.

## Sicherheit

- Der Schlüssel darf nur dieses eine Repo ändern. Gib ihm nie Zugriff auf alle Repos.
- Er wird im Browser gespeichert. Trag ihn nur auf eigenen Geräten ein.
- Alle Seiten unter `tline09.github.io` teilen sich den Browserspeicher. Veröffentliche dort nur Seiten, denen du vertraust.
- Gerät verloren: Schlüssel auf GitHub unter **Settings → Developer settings → Fine-grained tokens** löschen und einen neuen erstellen.
- Der Schlüssel gehört nie in ein Repo, in einen Chat oder in eine Mail.
