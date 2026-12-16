# Jenbi Price Tracker
Prototyp für https://geizhals.eu/wishlists/5276405.

1. Neues GitHub-Repository erstellen und alle Dateien inklusive `.github` hochladen (ZIP vorher entpacken).
2. Actions → Preise erfassen → Run workflow. Bei Erfolg die Ausgabe und docs/history.json mit der echten Wunschliste vergleichen. Der DOM-Parser ist nicht live getestet und kann Produkte übersehen oder falsche Preise zuordnen. Bei Fehlern nicht als verlässlichen Tracker verwenden; Selektoren anpassen. Nur automatisiert abrufen, wenn die Website dies erlaubt; keine Sperren umgehen.
3. Settings → Pages → Deploy from a branch → main → /docs. Bei Bedarf Pages nach dem ersten Commit aktivieren. GitHub Pages kann bei öffentlichen Repositories öffentlich sichtbar sein. Falls automatische Pages-Updates durch Bot-Commits ausbleiben, lokal oder über einen separaten Pages-Deployment-Workflow veröffentlichen.
4. Workflow läuft um 05 und 17 UTC (Winter 06/18, Sommer 07/19), möglicherweise verspätet. GitHub kann inaktive öffentliche Workflows deaktivieren.

Lokal: Node.js installieren, `npm install`, `npx playwright install chromium`, `npm run track`. Dashboard über einen lokalen HTTP-Server öffnen, z.B. `python -m http.server 8000 --directory docs`.

Preise sind sichtbare EUR-Preise, Versand und Länderfilter nicht verifiziert. Keine rückwirkenden Messwerte. Fehlende Produkte werden nicht als 0 gespeichert; Gesamtsumme umfasst nur erfasste Produkte. CSV-Export im Dashboard.
