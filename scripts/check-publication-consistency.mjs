// Run after astro build. Historical exceptions are observations, not approved publication dates.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read = path => fs.readFileSync(path, 'utf8');
const pending = JSON.parse(read('src/utils/pendingPublicationDates.json'));
const legacy = new Set(JSON.parse(read('scripts/legacy-noindex-markers.json')));
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());
const origin = 'https://kuoo.uk';
const errors = [];
const check = (ok, why) => { if (!ok) errors.push(why); };
const page = path => read('dist' + path + 'index.html');
const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const decodePath = url => new URL(url).pathname.split('/').map(s => decodeURIComponent(s).replaceAll('/', '%2F')).join('/');
const sitemap = new Set();
for (const child of locs(read('dist/sitemap-index.xml'))) {
  assert.match(child, /^https:\/\/kuoo\.uk\/sitemap-\d+\.xml$/);
  for (const url of locs(read('dist' + new URL(child).pathname))) {
    check(url.startsWith(origin + '/'), 'wrong sitemap origin: ' + url);
    sitemap.add(decodePath(url));
  }
}
const articles = new Map();
const flags = new Set();
const future = [];
const links = new Set();
const notices = new Set();
const rss = new Set();
for (const lang of ['en', 'zh']) {
  const dir = `src/content/blog/${lang}`;
  for (const name of fs.readdirSync(dir).filter(n => n.endsWith('.md'))) {
    const path = `/${lang}/blog/${name.slice(0,-3)}/`;
    const meta = read(`${dir}/${name}`).split(/^---\s*$/m)[1];
    const date = meta.match(/^pubDate:\s*["']?(\d{4}-\d\d-\d\d)/m)?.[1];
    assert(date, `missing pubDate: ${path}`);
    articles.set(path, date);
    if (/^noindex:\s*true\s*$/m.test(meta)) flags.add(path);
  }
  for (const match of read(`dist/${lang}/daily/rss.xml`).matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const path = decodePath(match[1].match(/<link>([^<]+)<\/link>/)[1]);
    const date = new Date(match[1].match(/<pubDate>([^<]+)<\/pubDate>/)[1]).toISOString().slice(0,10);
    check(articles.get(path) === date, `RSS date or route mismatch: ${path}`);
    rss.add(path);
  }
  for (const route of [`/${lang}/`, `/${lang}/blog/`, `/${lang}/daily/`]) {
    for (const a of page(route).matchAll(/<a\b[^>]*href="(\/[^"#?]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
      links.add(a[1]);
      if (/首发时间待核实|first publication unverified/.test(a[2])) notices.add(a[1]);
      const date = a[2].match(/<time datetime="(\d{4}-\d\d-\d\d)/)?.[1];
      if (date && articles.has(a[1])) check(articles.get(a[1]) === date, `listing date mismatch: ${a[1]}`);
    }
  }
}
for (const [path,date] of articles) {
  const hasPage = fs.existsSync('dist'+path+'index.html');
  const exposure = [hasPage && 'direct', links.has(path) && 'entry', rss.has(path) && 'RSS', sitemap.has(path) && 'sitemap'].filter(Boolean);
  if (date > today && exposure.length) {
    future.push(path);
    check(pending[path] === date, `scheduled article exposed: ${path} ${date} via ${exposure.join(',')}`);
  }
  if (flags.has(path)!==legacy.has(path)) errors.push(`source noindex changed; review policy for ${path}`);
  if (!hasPage && date > today) continue;
  const html = page(path);
  const issue = html.match(/<time datetime="([^"]+)"/i)?.[1];
  const article = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1])).find(d => d['@type']==='Article');
  check(issue?.slice(0,10)===date && issue===article?.datePublished, `article/schema date mismatch: ${path}`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  check(canonical?.startsWith(origin+'/') && decodePath(canonical)===path, `canonical mismatch: ${path}`);
  const hiddenByPolicy = flags.has(path);
  check(hiddenByPolicy
    ? (!sitemap.has(path) && /<meta name="robots" content="noindex, follow"/.test(html))
    : (sitemap.has(path) && /<meta name="robots" content="index, follow"/.test(html)),
    `index policy drift: ${path}`);
  const alternate = path.replace(/^\/(zh|en)\//, path.startsWith('/zh/') ? '/en/' : '/zh/');
  if (articles.has(alternate)) {
    const target = html.match(new RegExp(`<link rel="alternate" hreflang="${alternate.slice(1,3)}" href="([^"]+)"`))?.[1];
    check(target?.startsWith(origin+'/') && decodePath(target)===alternate, `missing alternate: ${path}`);
  }
  if (Object.hasOwn(pending,path)) check(notices.has(path) && /首发时间待核实|first publication unverified/.test(html), `missing date notice: ${path}`);
  const footer = [...html.matchAll(/<(?:div|section|aside) class="(?:related-posts card|daily-nav card|next-task)"[^>]*>([\s\S]*?)<\/(?:div|section|aside)>/g)].flatMap(m=>[...m[1].matchAll(/href="([^"]+)"/g)].map(a=>a[1]));
  check(new Set(footer).size===footer.length && !footer.includes(path), `duplicate/self recommendation: ${path}`);
}
for (const [path,date] of Object.entries(pending)) check(articles.get(path)===date, `reconcile historical date exception: ${path}`);
for (const path of legacy) check(flags.has(path), `reconcile historical noindex: ${path}`);
const oneSided = [...flags].filter(p=>!flags.has(p.replace(/^\/(en|zh)\//,p.startsWith('/zh/')?'/en/':'/zh/')));
console.warn(`Unresolved (not verified): ${Object.keys(pending).length} original dates, ${future.length} still future on ${today}; ${flags.size} legacy noindex markers (${oneSided.length} one-sided), not applied to HTML.`);
if (errors.length) { console.error(errors.slice(0,20).join('\n')); process.exitCode=1; }
else console.log(`Publication drift check: ${articles.size} articles, ${rss.size} feed URLs, ${sitemap.size} sitemap URLs; no new exposure.`);
