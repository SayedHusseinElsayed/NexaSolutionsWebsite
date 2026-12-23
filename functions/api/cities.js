// Cities where Nexa has customers — Cloudflare Pages Function: GET /api/cities
// Reads the public list the Nexa panel builds from its customers (E:\Bexa\cloud\src\cities.js):
// known city names and coordinates only, never customer names, addresses or counts.
// The map on the site keeps the cities from data.js if this fails.
const SOURCE = 'https://bexa.nexamasr.com/api/public/cities';

export async function onRequestGet() {
  try {
    const res = await fetch(SOURCE, { cf: { cacheTtl: 3600, cacheEverything: true } });
    if (!res.ok) throw new Error('cities ' + res.status);
    const { cities } = await res.json();
    const ok = (s) => typeof s === 'string' && s.length > 0 && s.length <= 40;
    const list = cities
      .filter((c) => c && ok(c.name) && ok(c.gov) && Number.isFinite(c.lon) && Number.isFinite(c.lat))
      .map(({ name, gov, lon, lat }) => ({ name, gov, lon, lat }));
    return json({ cities: list }, 200, 'public, max-age=3600');
  } catch (e) {
    return json({ cities: [] }, 200, 'no-store');   // not an error page: the map still works
  }
}

function json(body, status, cache) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache }
  });
}
