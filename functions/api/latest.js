// Latest desktop release — Cloudflare Pages Function: GET /api/latest?product=bexa|bexa-win7|foodexa|goldexa
// Reads latest.yml on the updates server (the file the apps' auto-update reads) and returns
// { product, version, file, url, size } so the trial download card always offers the newest
// installer, even before data.js is updated. The card keeps data.js's link if this fails.
const UPDATES = 'https://updates.nexamasr.com';
const PRODUCTS = ['bexa', 'bexa-win7', 'foodexa', 'goldexa'];

export async function onRequestGet({ request }) {
  const product = new URL(request.url).searchParams.get('product');
  if (!PRODUCTS.includes(product)) return json({ error: 'unknown product' }, 400, 'no-store');

  try {
    const res = await fetch(`${UPDATES}/${product}/latest.yml`, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!res.ok) throw new Error('latest.yml ' + res.status);
    const yml = await res.text();
    const version = (yml.match(/^version:\s*['"]?([\w.-]+)/m) || [])[1];
    const file = (yml.match(/^path:\s*['"]?([^\s'"]+)/m) || [])[1];
    const bytes = Number((yml.match(/^\s+size:\s*(\d+)/m) || [])[1]);
    if (!version || !file || !/\.exe$/i.test(file)) throw new Error('latest.yml incomplete');
    return json({
      product, version, file,
      url: `${UPDATES}/${product}/${encodeURIComponent(file)}`,
      size: bytes ? Math.round(bytes / 1048576) + ' MB' : null
    }, 200, 'public, max-age=300');
  } catch (e) {
    return json({ error: 'unavailable' }, 502, 'no-store');
  }
}

function json(body, status, cache) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache }
  });
}
