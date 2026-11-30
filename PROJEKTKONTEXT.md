# Familien-Adventssingen

Stand 30. November 2026. Das statische Weihnachtsliederbuch liegt lokal auf dem Arbeitsbranch `codex/liederbuch`. Die Anwendung startet beim ersten Lied und enthält eine Liedauswahl, feste Navigationsschaltflächen und eine lokal gespeicherte Leseschriftgröße.

- Lokal enthält `site/songs.json` die 15 Liedpositionen für die Probeversion vom 6. Dezember. Position 7 umfasst das Medley. Vorläufige Textquellen sind verlinkt, Liedtexte und Strophenauswahl werden anhand der späteren Sheets ergänzt.
- `README.md` beschreibt den lokalen Start, die Liedpflege, GitHub Pages und den QR-Export.
- `.github/workflows/pages.yml` verwaltet das freigegebene Deployment. Der endgültige Zufallspfad kommt aus dem Repository-Secret `BOOK_PATH`.
- Der Beispielstand `3aebe3e` liegt auf `origin/main` im öffentlichen Repository `edition-6c28a4d9e74f1b30` und ist über GitHub Pages erreichbar. Deployment 46463168615 war erfolgreich. Die Seite öffnete im privaten Browserfenster direkt das erste Lied mit drei Strophen. Die neutrale Projekt-URL und `noindex, nofollow` sind bestätigt. Das temporäre Actions-Paket ist gelöscht. Für kommende Deployments den bestehenden Wert von `BOOK_PATH` beibehalten.
- Geprüft in Chromium bei 320, 390 und 412 Pixeln, im Querformat und am Desktop. Tastatur, Reload, 200 Prozent Schriftgröße, lange Titel und Strophen sowie die relative Navigation im Pages-Paket waren Teil der Prüfung. Der Kurztest in macOS-WebKit war erfolgreich. Ein Test auf echten Mobilgeräten steht aus.
- Die lokalen, von Git ausgeschlossenen Screenshots liegen in `vorschau/`. Für den Programmentwurf sind die 320-Pixel-Ansicht, alle 15 Listeneinträge, das Medley, der Linkwechsel, das Neuladen und die Darstellung späterer Strophen getestet.
- Der geprüfte Online-Link und die QR-Dateien liegen lokal unter `qr/adventssingen.txt`, `qr/adventssingen.svg` und `qr/adventssingen.png`. Der PNG-Code wurde zurückgelesen und mit der Zieladresse abgeglichen. Git ignoriert den Ordner.
