// Baut die Inhalte aus content/*.json in index.html ein (läuft bei jedem Netlify-Deploy).
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = f => JSON.parse(readFileSync(new URL('../content/' + f, import.meta.url), 'utf8'));
const data = { partys: read('partys.json').partys || [], formate: read('formate.json').formate || [], plakate: read('plakate.json').plakate || [], einstellungen: read('einstellungen.json') };
const idx = new URL('../index.html', import.meta.url);
let html = readFileSync(idx, 'utf8');
const json = JSON.stringify(data).replace(/</g, '\\u003c');
html = html.replace(/<script id="eleven-data" type="application\/json">[\s\S]*?<\/script>/, `<script id="eleven-data" type="application/json">${json}</script>`);
// Öffnungszeiten auch für Google (schema.org)
const EN = { Mo: 'Monday', Di: 'Tuesday', Mi: 'Wednesday', Do: 'Thursday', Fr: 'Friday', Sa: 'Saturday', So: 'Sunday' };
const t = s => { const m = /^(\d{1,2})(?::(\d{2}))?/.exec(String(s || '').trim()); return m ? m[1].padStart(2, '0') + ':' + (m[2] || '00') : null; };
const groups = [];
for (const o of data.einstellungen.oeffnungszeiten || []) {
  const von = t(o.von), bis = t(o.bis); if (!von || !bis || !EN[o.tag]) continue;
  const g = groups.find(g => g.opens === von && g.closes === bis);
  if (g) g.dayOfWeek.push(EN[o.tag]); else groups.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: [EN[o.tag]], opens: von, closes: bis });
}
html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, j) => { const ld = JSON.parse(j); ld.openingHoursSpecification = groups; return `<script type="application/ld+json">${JSON.stringify(ld)}</script>`; });
// Cache-Busting für CSS/JS
const bust = s => { for (const f of ['assets/css/site.css', 'assets/js/site.js', 'assets/js/consent.js']) {
  const h = createHash('sha1').update(readFileSync(new URL('../' + f, import.meta.url))).digest('hex').slice(0, 8);
  s = s.replace(new RegExp('/' + f.replace(/[.]/g, '\\.') + '(\\?v=[0-9a-f]+)?', 'g'), `/${f}?v=${h}`);
} return s; };
writeFileSync(idx, bust(html));
for (const p of ['impressum.html', 'datenschutz.html', 'danke.html', '404.html']) { const u = new URL('../' + p, import.meta.url); writeFileSync(u, bust(readFileSync(u, 'utf8'))); }
const today = new Date().toISOString().slice(0, 10);
const sm = new URL('../sitemap.xml', import.meta.url);
writeFileSync(sm, readFileSync(sm, 'utf8').replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${today}</lastmod>`));
console.log(`ELEVEN: ${data.partys.length} Partys, ${data.formate.length} Formate, ${data.plakate.length} Plakate eingebaut.`);
