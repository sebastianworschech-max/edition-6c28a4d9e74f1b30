# Familien-Adventssingen

Stand 30. November 2026. Das statische Weihnachtsliederbuch liegt lokal auf dem Arbeitsbranch `codex/liederbuch`. Die Anwendung startet beim ersten Lied und enthält eine Liedauswahl, feste Navigationsschaltflächen und eine lokal gespeicherte Leseschriftgröße.

- `site/songs.json` enthält die ersten drei Strophen der verbreiteten Singfassung von „Schneeflöckchen, Weißröckchen“. „Kling, Glöckchen, klingelingeling“ dient mit Platzhaltern als zweites Testlied. [Liedblatt der Bayerischen Landeskoordinierungsstelle Musik](https://www.blkm.de/Materialien/Lieder/Schneefloeckchen)
- `README.md` beschreibt den lokalen Start, die Liedpflege, GitHub Pages und den QR-Export.
- `.github/workflows/pages.yml` verwaltet das freigegebene Deployment. Der endgültige Zufallspfad kommt aus dem Repository-Secret `BOOK_PATH`.
- Die Veröffentlichung, der Online-Test der endgültigen Adresse und der QR-Export stehen aus. Es gibt kein externes Repository für diesen Arbeitsstand.
- Geprüft in Chromium bei 320, 390 und 412 Pixeln, im Querformat und am Desktop. Tastatur, Reload, 200 Prozent Schriftgröße, lange Titel und Strophen sowie die relative Navigation im Pages-Paket waren Teil der Prüfung. Der Kurztest in macOS-WebKit war erfolgreich. Tests auf echten Mobilgeräten und im veröffentlichten Pages-Projekt stehen aus.
- Die lokalen, von Git ausgeschlossenen Screenshots liegen in `vorschau/`.
