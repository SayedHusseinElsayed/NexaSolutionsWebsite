// Customer reviews from https://review.nexamasr.com (sent from the program itself or through a link we send the customer)
// → the block between <!-- reviews:start --> and <!-- reviews:end --> in bexa.html and customers.html.
// Rules:
//   - only shops already listed as Bexa customers in assets/js/data.js, shown by shop name
//   - a comment is shown whole, criticism included; only a line with a phone number is left out
//   - the average starts from every review the reviews site counts (hidden ones too); only reviews
//     named just «Bexa» are left out, because nobody can tell which customer wrote them
// tools/reviews.json keeps the last good copy, used when the reviews site does not answer.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (f) => path.join(ROOT, f);
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(at('assets/js/data.js'), 'utf8'), sandbox);
const D = sandbox.window.NEXA;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = (s) => String(s).toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
const PHONE = /[+\d٠-٩][\d٠-٩\s-]{7,}/;

let saved;
try {
  const r = await fetch(`${D.reviewsUrl}/api/reviews`, { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const shops = D.customers.filter((c) => [].concat(c.product).includes('bexa'));
  const api = await r.json();
  const dist = { ...api.dist };
  for (const v of api.reviews) if (norm(v.name) === 'bexa') dist[v.stars]--;
  const count = Object.values(dist).reduce((a, b) => a + b, 0);
  const avg = count ? Math.round(Object.entries(dist).reduce((a, [s, n]) => a + s * n, 0) / count * 10) / 10 : 0;
  const reviews = api.reviews.map((v) => {
    const shop = shops.find((c) => norm(c.name) === norm(v.name.split('—').pop()));
    const text = (v.comment || '').split('\n').filter((l) => !PHONE.test(l)).join('\n').trim();
    return shop && text ? { shop: shop.name, type: shop.type || '', stars: v.stars, text, date: v.created_at.slice(0, 10) } : null;
  }).filter(Boolean);
  saved = { count, avg, reviews };
  fs.writeFileSync(at('tools/reviews.json'), JSON.stringify(saved, null, 1) + '\n');
} catch (e) {
  console.warn('reviews: using the saved copy —', e.message);
  saved = JSON.parse(fs.readFileSync(at('tools/reviews.json'), 'utf8'));
}

const { count, avg, reviews: list } = saved;
const card = (v) => `          <figure class="review"><div class="review-stars" role="img" aria-label="${v.stars} من 5">${'★'.repeat(v.stars)}<i>${'★'.repeat(5 - v.stars)}</i></div><blockquote>${esc(v.text).replace(/\s*\n\s*/g, '<br>')}</blockquote><figcaption><b>${esc(v.shop)}</b>${v.type ? ` <span>${esc(v.type)}</span>` : ''}</figcaption></figure>`;
const google = D.googleReviews ? `\n          <a class="btn btn-ghost" href="${esc(D.googleReviews)}" target="_blank" rel="noopener">تقييماتنا على جوجل</a>` : '';
const block = `<!-- reviews:start -->
        <p class="reviews-score"><b>${avg.toFixed(1)}</b> من 5 <span>متوسط ${count} تقييم من عملاء Bexa</span></p>
        <div class="reviews">
${list.map(card).join('\n')}
        </div>
        <p class="reviews-note">الآراء دي كتبها عملاء Bexa بنفسهم على صفحة التقييمات، ومعروضة زي ما هي من غير أرقام التليفونات.</p>
        <div class="reviews-links">
          <a class="btn btn-dark" href="${D.reviewsUrl}/">شوف كل التقييمات</a>${google}
        </div>
        <!-- reviews:end -->`;
for (const f of ['bexa.html', 'customers.html']) {
  const html = fs.readFileSync(at(f), 'utf8');
  if (!/<!-- reviews:start -->[\s\S]*?<!-- reviews:end -->/.test(html)) throw new Error(`${f}: reviews markers not found`);
  fs.writeFileSync(at(f), html.replace(/<!-- reviews:start -->[\s\S]*?<!-- reviews:end -->/, () => block));
}
console.log(`reviews: ${list.length} customer comments, ${avg} from ${count}`);
