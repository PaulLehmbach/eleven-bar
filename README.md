# ELEVEN Singen – eleven-bar.com

- Inhalte (Partys, Flyer, Öffnungszeiten, Laufband, Instagram-Feed) liegen in `content/*.json`
  und werden im Editor unter https://eleven-bar.com/admin gepflegt.
- Bei jedem Speichern im Editor baut Netlify die Seite neu (`node scripts/build.mjs`).
- Design: `assets/css/site.css`, Logik: `assets/js/site.js`.

## Hinweis Netlify (Free-Plan)
Bei privatem Repo baut Netlify nur Commits von PaulLehmbach (verifizierte GitHub-Adresse). Commits anderer Personen, auch aus dem Editor, werden blockiert, solange das Repo privat ist.

## Instagram-Feed
- `netlify/functions/instagram.mjs` holt die neuesten Posts serverseitig bei Behold (behold.so) und liefert sie unter `/api/instagram` aus, 15 Minuten im CDN gecacht.
- `netlify/functions/ig-bild.mjs` liefert die Bilder über `/api/ig-bild` aus (nur von behold.pictures).
- Besucher laden dadurch nichts von Dritten, ein Einwilligungs-Hinweis ist nicht nötig.
- Feed-Link im Editor unter Einstellungen eintragen oder als Netlify-Umgebungsvariable `BEHOLD_FEED_ID` setzen.
