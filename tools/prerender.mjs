// Fills the boxes that assets/js/main.js draws (features, customers, updates, videos, trial, footer)
// with plain HTML in dist/. Many AI crawlers do not run JavaScript, so without this they
// would see empty boxes. In the browser main.js replaces it with the full interactive version.
// The text comes from the same data files, so both versions always say the same thing.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export function prerender(OUT) {
  const sandbox = { window: {} };
  for (const f of ['data', 'features']) vm.runInNewContext(fs.readFileSync(path.join(OUT, `assets/js/${f}.js`), 'utf8'), sandbox);
  const D = sandbox.window.NEXA, F = sandbox.window.NEXA_FEATURES, P = D.products;
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TAGS = { new: ' (جديد)', soon: ' (قريباً)' };
  const limited = (list, attrs) => { const n = +(attrs.match(/data-limit="(\d+)"/) || [])[1]; return n ? list.slice(0, n) : list; };
  const ul = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;

  const draw = {
    features: (key) => (F[key] || []).map((g) => `<h3>${esc(g.title)}</h3>` + ul(g.items.map(([n, d, t]) => `<b>${esc(n)}</b>: ${esc(d)}${TAGS[t] || ''}`))).join(''),
    customers: (key, a) => ul(limited(D.customers.filter((c) => !key || [].concat(c.product).includes(key)), a)
      .map((c) => [c.name, c.type, c.city, [].concat(c.product).map((k) => P[k] && P[k].name).filter(Boolean).join(' + ')].filter(Boolean).map(esc).join(' — '))),
    updates: (_, a) => ul(limited([...(D.updates || [])].sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0)), a)
      .map((u) => `<b>${esc(u.title)}</b> <time datetime="${esc(u.date)}">${esc(u.date)}</time>: ${esc(u.body)}`)),
    videos: (key, a) => {
      const type = (a.match(/data-type="(\w+)"/) || [])[1];
      return ul(limited(D.videos.filter((v) => (!key || v.product === key) && (!type || v.type === type)), a).map((v) => `<b>${esc(v.title)}</b>${v.desc ? ': ' + esc(v.desc) : ''}`));
    },
    trial: (key) => { const t = P[key].trial, r = P[key].trialRequest; if (!t) return r ? `<p><a href="https://wa.me/${D.whatsapp}">اطلب نسخة ${esc(P[key].name)} التجريبية على واتساب</a> — ${r.days} أيام مجاناً.</p>` + ul(r.steps.map(esc)) : ''; return `<p><a href="${esc(t.url)}">تحميل النسخة التجريبية من ${esc(P[key].name)}</a> — الإصدار ${esc(t.version)}، ${esc(t.size)}، تجربة ${t.days} أيام مجاناً.</p>`; }
  };

  const link = (href, text) => `<a href="${href}">${esc(text)}</a>`;
  const footer = (en) => `<div class="container"><p>${en
    ? [link('pos-system-egypt.html', 'POS system'), link('supermarket-pos-system.html', 'Supermarket'), link('restaurant-pos-system.html', 'Restaurant'), link('cafe-pos-system.html', 'Cafe'), link('online-store-egypt.html', 'Online store')].join(' · ')
    : [link('index.html', 'الرئيسية'), ...Object.values(P).map((p) => link(p.page, p.name)), link('solutions.html', 'حلول حسب النشاط'), link('customers.html', 'عملاؤنا'), link('updates.html', 'آخر التحديثات'), link(`${D.reviewsUrl}/`, 'تقييمات العملاء'), link('videos.html', 'الفيديوهات')].join(' · ')
  }</p><p>Nexa Solutions — ${en ? 'New Minya, Egypt' : esc(D.address)} — ${link(`tel:${D.phone}`, D.phone)} — ${link(`https://wa.me/${D.whatsapp}`, en ? 'WhatsApp' : 'واتساب')}</p></div>`;

  let blocks = 0;
  for (const page of fs.readdirSync(OUT).filter((f) => f.endsWith('.html'))) {
    const file = path.join(OUT, page);
    const html = fs.readFileSync(file, 'utf8');
    const en = /<body data-page="en"/.test(html);
    const next = html
      .replace(/(<div\b[^>]*?\sdata-(features|customers|updates|videos|trial)(?:="([^"]*)")?(?=[\s>])[^>]*>)(<\/div>)/g, (m, open, kind, key, close) => { blocks++; return open + draw[kind](key || '', open) + close; })
      .replace('<footer id="site-footer"></footer>', () => { blocks++; return `<footer id="site-footer">${footer(en)}</footer>`; });
    if (next !== html) fs.writeFileSync(file, next);
  }
  return blocks;
}
