# ELEVEN Singen – eleven-bar.com

- Inhalte (Partys, Flyer, Öffnungszeiten, Laufband, Instagram-Feed) liegen in `content/*.json`
  und werden im Editor unter https://eleven-bar.com/admin gepflegt.
- Bei jedem Speichern im Editor baut Netlify die Seite neu (`node scripts/build.mjs`).
- Design: `assets/css/site.css`, Logik: `assets/js/site.js`.

## Hinweis Netlify (Free-Plan)
Bei privatem Repo baut Netlify nur Commits von PaulLehmbach (verifizierte GitHub-Adresse). Commits anderer Personen, auch aus dem Editor, werden blockiert, solange das Repo privat ist.
