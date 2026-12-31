// Run after adding or editing an article in articles.js:  node tools/build.mjs
// Rebuilds sitemap.xml, the static article list in index.html, and the
// language tags, structured data and related links in every article.
// Safe to run repeatedly.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://yuongching.com';
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const articles = new Function(read('articles.js') + '\nreturn articles;')();

const HREFLANG = { EN: 'en', '中文': 'zh-Hans', BM: 'ms' };
const RELATED = { EN: 'Related analysis', '中文': '延伸阅读', BM: 'Analisis berkaitan' };
const PERSON = { '@type': 'Person', '@id': `${SITE}/about.html#person`, name: 'Yu Ong Ching', url: `${SITE}/about.html` };
const groupOf = a => a.id.replace(/-(en|zh|bm)$/, '');
const byDate = (a, b) => new Date(b.date) - new Date(a.date);
const versions = a => articles.filter(b => groupOf(b) === groupOf(a));

function block(html, name, content, anchor) {
  const start = `<!-- build:${name} -->`, end = `<!-- /build:${name} -->`;
  const i = html.indexOf(start), j = html.indexOf(end);
  const full = `${start}\n${content}\n${end}`;
  if (i >= 0 && j > i) return html.slice(0, i) + full + html.slice(j + end.length);
  const k = html.indexOf(anchor);
  if (k < 0) throw new Error(`No place for "${name}"`);
  return html.slice(0, k) + full + '\n' + html.slice(k);
}

for (const a of articles) {
  let h = read(a.url);
  const url = `${SITE}/${a.url}`;
  const vs = versions(a);
  const alt = vs.map(v => `  <link rel="alternate" hreflang="${HREFLANG[v.lang]}" href="${SITE}/${v.url}">`);
  const en = vs.find(v => v.lang === 'EN');
  if (en) alt.push(`  <link rel="alternate" hreflang="x-default" href="${SITE}/${en.url}">`);
  h = block(h, 'head', [...alt, '  <meta property="og:type" content="article">'].join('\n'), '</head>');

  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const m = h.match(re);
  const ld = m ? JSON.parse(m[1]) : {
    '@context': 'https://schema.org', '@type': 'AnalysisNewsArticle',
    headline: a.title, description: a.summary,
    publisher: { '@type': 'Organization', name: 'yuongching.com', url: SITE },
    datePublished: a.date, inLanguage: HREFLANG[a.lang],
  };
  Object.assign(ld, { author: PERSON, url, mainEntityOfPage: url, articleSection: a.category });
  const tag = `<script type="application/ld+json">\n${JSON.stringify(ld, null, 2).replace(/</g, '\\u003c')}\n  </script>`;
  h = m ? h.replace(re, () => tag) : h.replace('</head>', () => `  ${tag}\n</head>`);

  const related = articles.filter(b => b.lang === a.lang && b !== a)
    .sort((x, y) => (y.category === a.category) - (x.category === a.category) || byDate(x, y)).slice(0, 3);
  h = block(h, 'related', [
    `<nav class="related" aria-label="${RELATED[a.lang]}">`,
    `  <h2 class="related-title">${RELATED[a.lang]}</h2>`, '  <ul>',
    ...related.map(r => `    <li><a href="/${r.url}">${esc(r.title)}</a> <span class="article-date">${r.dateDisplay}</span></li>`),
    '  </ul>', '</nav>'].join('\n'), '</main>');
  write(a.url, h);
}

// Homepage: articles readable without JavaScript.
const card = a => `<article class="article-card${a.featured ? ' featured' : ''}"><a href="${a.url}" hreflang="${HREFLANG[a.lang]}">
  <div class="article-lang">${a.lang} · ${esc(a.category.toUpperCase())}</div>
  <h2 class="article-headline${a.featured ? ' large' : ''}" lang="${HREFLANG[a.lang]}">${esc(a.title)}</h2>
  <p class="article-summary" lang="${HREFLANG[a.lang]}">${esc(a.summary)}</p>
  <div class="article-meta"><span class="article-date">${a.dateDisplay}</span><span class="article-topic">${esc(a.topic)}</span></div>
</a></article>`;
const jsonld = o => `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', ...o }, null, 2)}\n</script>`;
let index = read('index.html').replace('id="articles-grid"></div>', 'id="articles-grid">\n<!-- build:list --><!-- /build:list -->\n</div>');
index = block(index, 'list', [...articles].sort(byDate).map(card).join('\n'));
index = block(index, 'head', jsonld({ '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Yu Ong Ching — Political Data Analysis', url: `${SITE}/`, description: "Reading Malaysia's politics through data.", inLanguage: ['en', 'zh-Hans', 'ms'], author: PERSON }), '</head>');
write('index.html', index);

// About: facts below repeat what the page itself says.
write('about.html', block(read('about.html'), 'head', jsonld({
  '@type': 'ProfilePage', url: `${SITE}/about.html`,
  mainEntity: { ...PERSON, alternateName: '游恩清', email: 'mailto:hi@yuongching.com', alumniOf: { '@type': 'CollegeOrUniversity', name: 'Tsinghua University' } },
}), '</head>'));

const newest = articles.map(a => a.date).sort().at(-1);
const loc = (u, d, alts = '') => `  <url>\n    <loc>${u}</loc>${d ? `\n    <lastmod>${d}</lastmod>` : ''}${alts}\n  </url>`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[loc(`${SITE}/`, newest), loc(`${SITE}/about.html`),
  ...[...articles].sort(byDate).map(a => loc(`${SITE}/${a.url}`, a.date, versions(a).map(v =>
    `\n    <xhtml:link rel="alternate" hreflang="${HREFLANG[v.lang]}" href="${SITE}/${v.url}"/>`).join('')))].join('\n')}
</urlset>
`);
console.log(`Built ${articles.length} articles`);
