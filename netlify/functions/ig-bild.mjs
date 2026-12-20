// ELEVEN · Bilder der Instagram-Posts über eleven-bar.com ausliefern (nur von behold.pictures).
export default async req => {
  const u = new URL(req.url).searchParams.get('u') || '';
  let src;
  try { src = new URL(u); } catch { return new Response('Bad request', { status: 400 }); }
  if (src.protocol !== 'https:' || !/(^|\.)behold\.pictures$/i.test(src.hostname)) return new Response('Forbidden', { status: 403 });
  const r = await fetch(src, { headers: { Accept: 'image/avif,image/webp,image/*' } });
  const type = r.headers.get('content-type') || '';
  if (!r.ok || !type.startsWith('image/')) return new Response('Not found', { status: 404 });
  return new Response(r.body, {
    headers: {
      'Content-Type': type,
      'Cache-Control': 'public, max-age=86400',
      'Netlify-CDN-Cache-Control': 'public, durable, max-age=2592000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};

export const config = { path: '/api/ig-bild' };
