// Tells Bing and the other IndexNow search engines which pages changed (Google does not use IndexNow).
//   npm run indexnow          pages whose sitemap lastmod is the newest date
//   npm run indexnow -- all   every page
// Run it AFTER the push is live on Cloudflare: it reads the live sitemap.
import { pathToFileURL } from 'node:url';

export const INDEXNOW_KEY = '6de79e218044446e27c25a366b8c1323'; // public by design, served at /<key>.txt
const SITE = 'https://nexamasr.com';

async function submit() {
  const keyRes = await fetch(`${SITE}/${INDEXNOW_KEY}.txt`);
  if (!keyRes.ok || (await keyRes.text()).trim() !== INDEXNOW_KEY) throw new Error('The key file is not live yet: wait for the deploy and try again.');
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  const pages = [...xml.matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map(([, url, date]) => ({ url, date }));
  const newest = pages.map((p) => p.date).sort().pop();
  const urlList = pages.filter((p) => process.argv[2] === 'all' || p.date === newest).map((p) => p.url);
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'nexamasr.com', key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList })
  });
  console.log(`IndexNow: HTTP ${r.status} for ${urlList.length} pages`, await r.text());
  if (!r.ok) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await submit();
