# Liederbuch fürs Familien-Adventssingen

Die Website öffnet direkt das erste Lied. Das Inhaltsverzeichnis listet alle Lieder in Singreihenfolge. A− und A+ ändern die Schriftgröße der Strophen und speichern die Wahl im Browser. Ein neu geladener Liedlink öffnet wieder das ausgewählte Lied.

## Lokal öffnen

Im Projektordner starten. Python 3 genügt.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Dann [http://127.0.0.1:8000/](http://127.0.0.1:8000/) öffnen. Mit Strg+C beendest du den Server.

## Lieder bearbeiten

Öffne [site/songs.json](site/songs.json). Kopiere für ein neues Lied einen bestehenden Eintrag und ändere seine Angaben.

| Feld | Bedeutung |
| --- | --- |
| `id` | Eindeutige Kennung aus Kleinbuchstaben, Zahlen und Bindestrichen. Beibehalten, damit vorhandene Liedlinks funktionieren. |
| `position` | Eindeutige positive Ganzzahl. Die Website sortiert die Lieder aufsteigend. |
| `title` | Angezeigter Liedtitel. |
| `subtitle` | Optionaler Untertitel. Das Feld kann fehlen. |
| `stanzas` | Geordnete Liste der ausgewählten Strophen. Jede Strophe ist eine Liste ihrer Zeilen. Eine leere Liste markiert einen noch ausstehenden Liedtext. |
| `textSource` | Optionaler Link zur vorläufigen Singfassung mit `label` und `url`. Er erscheint, solange die Strophenliste leer ist. |
| `textSources` | Optionale Liste solcher Links für ein Medley oder mehrere Fassungen. Sie ersetzt dann `textSource`. |

Trage die ausgewählten Liedzeilen unter `stanzas` ein. Verschiebe oder entferne für die Aufführung die jeweilige ganze Strophe. Speichere die Datei und lade die Seite neu.

## Nach Freigabe auf GitHub Pages veröffentlichen

1. Lege ein eigenes öffentliches GitHub-Repository für dieses Projekt an. Bei GitHub Free ist diese Sichtbarkeit für Pages erforderlich.
2. Erzeuge lokal mit `openssl rand -hex 24` den 48-stelligen Zufallspfad. Bewahre den Wert auf, zum Beispiel im Passwortmanager. Lege unter **Settings → Secrets and variables → Actions** das Repository-Secret `BOOK_PATH` an. Verwende für spätere Veröffentlichungen denselben Wert, damit gedruckte QR-Codes gültig bleiben.
3. Wähle unter **Settings → Pages → Build and deployment** als Quelle **GitHub Actions**. Übernimm den geprüften Quellcode nach `main` und pushe ihn. Der Workflow veröffentlicht bei Pushes auf `main`. Wenn der erste Lauf vor dem Einrichten von Pages gestartet wurde, starte den Workflow für `main` unter **Actions → GitHub Pages → Run workflow** erneut. [GitHub-Anleitung](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
4. Hänge den Zufallswert und einen abschließenden Schrägstrich an die im Deployment gezeigte Basis-URL. Die Struktur lautet `https://KONTO.github.io/REPOSITORY/ZUFALLSWERT/`. Öffne die Adresse auf einem Handy ohne GitHub-Anmeldung und prüfe, dass das erste Lied erscheint.

Der Zufallspfad wird erst beim Deployment eingesetzt. Die öffentliche Projekt-URL enthält keinen Hinweis auf das Liederbuch. Während eines Deployment-Laufs können bei einem öffentlichen Repository angemeldete GitHub-Nutzer das temporäre Paket herunterladen und darin den Pfad sehen. Der Workflow löscht das Paket anschließend, die maximale konfigurierte Aufbewahrung beträgt einen Tag. Website und Quellcode bleiben öffentlich abrufbar. [GitHub-Dokumentation zu Workflow-Artefakten](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts)

Die HTML-Seiten verwenden `noindex, nofollow`. Die neutrale `robots.txt` lässt Crawler diese Angaben lesen. Bei einer Projektseite unter `/REPOSITORY/` gilt für Suchmaschinen die `robots.txt` im Wurzelverzeichnis der Domain. Die Projektdatei enthält den Zufallspfad nicht. [Google-Dokumentation zu noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## Druckbaren QR-Code erstellen

Erst nach der Handyprüfung mit der endgültigen Adresse aus Schritt 4, inklusive Schrägstrich und ohne Liedfragment. Das Skript prüft vor dem Export, ob die Online-Adresse und ihre Lieddatei erreichbar sind.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install 'qrcode==8.2'
.venv/bin/python scripts/create-qr.py
```

Füge die URL in die verdeckte Eingabe ein. Das Skript erstellt lokal `qr/adventssingen.svg`. Scanne den gedruckten Code vor dem Verteilen und prüfe, dass er direkt zum ersten Lied führt.
