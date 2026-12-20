// ELEVEN · Instagram-Feed über Behold, serverseitig geholt.
// Besucher sprechen nur mit eleven-bar.com: keine IP an Dritte, kein Einwilligungs-Hinweis nötig.
// Netlify speichert die Antwort 15 Minuten im CDN, so zählt Behold nur wenige Abrufe pro Tag.
// Feed-ID: Netlify-Umgebungsvariable BEHOLD_FEED_ID oder Feld im Editor (Einstellungen).
import settings from '../../content/einstellungen.json' with { type: 'json' };

const feedId = () => String(process.env.BEHOLD_FEED_ID || settings.instagram_feed_id || '')
  .trim().replace(/^https?:\/\/feeds\.behold\.so\//, '').replace(/[/?#].*$/, '');

const img = u => (typeof u === 'string' && /^https:\/\/([a-z0-9-]+\.)*behold\.pictures\//i.test(u))
  ? '/api/ig-bild?u=' + encodeURIComponent(u) : null;

const json = (body, status, cache) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'public, max-age=60',
    'Netlify-CDN-Cache-Control': cache,
  },
});

export default async () => {
  const id = feedId();
  if (!/^[A-Za-z0-9_-]{4,64}$/.test(id)) return json({ posts: [] }, 404, 'public, s-maxage=300');
  try {
    const r = await fetch('https://feeds.behold.so/' + id, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error('Behold ' + r.status);
    const j = await r.json();
    const posts = (j.posts || []).slice(0, 9).map(p => {
      const s = p.sizes || {};
      const src = img((s.medium || s.large || s.small || {}).mediaUrl) || img(p.thumbnailUrl) || img(p.mediaUrl);
      const cap = (p.prunedCaption || p.caption || '').split('\n')[0].slice(0, 140);
      const link = /^https:\/\/(www\.)?instagram\.com\//.test(p.permalink || '') ? p.permalink : 'https://www.instagram.com/eleven.singen/';
      return src && { src, link, cap, alt: p.altText || cap, date: p.timestamp, video: p.mediaType === 'VIDEO' };
    }).filter(Boolean);
    return json({ posts }, 200, 'public, durable, s-maxage=900, stale-while-revalidate=86400');
  } catch (e) {
    console.error(e);
    return json({ posts: [] }, 502, 'public, s-maxage=60');
  }
};

export const config = { path: '/api/instagram' };
