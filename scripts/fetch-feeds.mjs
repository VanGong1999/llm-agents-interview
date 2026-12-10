import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { COMPANIES, GROUPS } from './feeds/companies.mjs';
import { makeClassifier } from './feeds/classify.mjs';
import { postKey } from '../src/lib/feed-posts.mjs';

const ROOT = process.cwd();
const DATA_DIR = join(ROOT, 'src/data/feeds');
const CACHE_DIR = join(ROOT, 'scripts/data/feeds');
const PAGE_CONCURRENCY = 4;
const COMPANY_CONCURRENCY = 6;
const MAX_PAGES = 400;
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
  'sec-fetch-mode': 'navigate',
  'sec-fetch-dest': 'document',
  'sec-fetch-site': 'none'
};

// --backfill traverses full pagination; --offline only reclassifies cached entries.
const args = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v = true] = a.replace(/^--/, '').split('='); return [k, v]; }));
const only = args.company ? new Set(args.company.split(',')) : null;
if (only && [...only].some(id => !COMPANIES.some(c => c.id === id && c.sources.length))) {
  throw new Error(`Unknown or unconfigured source in --company=${args.company}`);
}

const readJson = (file, fallback) => existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : fallback;
function writeJson(file, data) {
  mkdirSync(dirname(file), { recursive: true });
  const temporary = `${file}.tmp`;
  writeFileSync(temporary, JSON.stringify(data, null, 2) + '\n');
  renameSync(temporary, file);
}
const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());

async function get(url, { json = false } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(30000) });
      if (res.status === 404 || res.status === 410) return { url: res.url, body: json ? null : '', gone: true };
      if (json && res.status === 400) return { url: res.url, body: null, gone: true };
      if (res.status === 401 || res.status === 403) throw new Error(`HTTP ${res.status}`);
      if (res.status === 429 && attempt < 5) {
        const wait = Math.min(+(res.headers.get('retry-after') || 0) * 1000 || 15000 * attempt, 120000);
        await new Promise(r => setTimeout(r, wait));
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return { url: res.url, body: json ? await res.json() : await res.text(), headers: res.headers };
    } catch (err) {
      if (attempt >= 3 || /^HTTP 40[13]$/.test(err.message)) throw new Error(`${url}: ${err.cause?.code || err.message}`);
      await new Promise(r => setTimeout(r, 2000 * attempt));
    }
  }
}

// ---------- HTML / XML helpers ----------

const ENTITIES = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', para: '¶' };
const codePoint = (match, n) => n <= 0x10ffff ? String.fromCodePoint(n) : match;
const decode = s => (s || '')
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&#(\d+);/g, (match, n) => codePoint(match, +n))
  .replace(/&#x([0-9a-f]+);/gi, (match, n) => codePoint(match, parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
  .replace(/\s+/g, ' ')
  .trim();
const stripTags = s => decode(decode(s).replace(/<[^>]+>/g, ' '));
// Google Research descriptions start with the byline glued to the body: "Posted by A, Research TeamAt Google…".
const cleanSummary = s => (s || '').replace(/^Posted by .{0,200}?[a-z.)](?=[A-Z][a-z])/, '').trim();
const isTemplateSummary = text => /Published .{3,20} Update on GitHub|Upvote \d+ .{0,100} Follow|:last-child\]:mb-0/i.test(text);
const clip = (s, n = 320) => s.length > n ? s.slice(0, s.lastIndexOf(' ', n) > n * 0.6 ? s.lastIndexOf(' ', n) : n) + '…' : s;

function metaTags(html) {
  const map = new Map();
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = {};
    for (const m of tag.matchAll(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+))/g)) attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4];
    const key = (attrs.property || attrs.name || attrs.itemprop || '').toLowerCase();
    if (key && attrs.content !== undefined && !map.has(key)) map.set(key, decode(attrs.content));
  }
  return map;
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const pad = n => String(n).padStart(2, '0');
function normalizeDate(raw) {
  if (!raw) return '';
  const s = String(raw).trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return valid(`${m[1]}-${m[2]}-${m[3]}`);
  m = s.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})/);
  if (m) return valid(`${m[1]}-${pad(m[2])}-${pad(m[3])}`);
  m = s.match(/\b([A-Za-z]{3,9})\.? (\d{1,2})(?:st|nd|rd|th)?,? (\d{4})\b/);
  if (m && MONTHS.includes(m[1].slice(0, 3).toLowerCase())) return valid(`${m[3]}-${pad(MONTHS.indexOf(m[1].slice(0, 3).toLowerCase()) + 1)}-${pad(m[2])}`);
  m = s.match(/\b(\d{1,2}) ([A-Za-z]{3,9})\.?,? (\d{4})\b/);
  if (m && MONTHS.includes(m[2].slice(0, 3).toLowerCase())) return valid(`${m[3]}-${pad(MONTHS.indexOf(m[2].slice(0, 3).toLowerCase()) + 1)}-${pad(m[1])}`);
  const d = new Date(s);
  return isNaN(d) ? '' : valid(d.toISOString().slice(0, 10));
}
function valid(date) {
  const max = new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10);
  const parsed = new Date(date);
  return date >= '1995-01-01' && date <= max && !isNaN(parsed) && parsed.toISOString().startsWith(date) ? date : '';
}

const TEXT_DATE = /\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.? \d{1,2}(?:st|nd|rd|th)?,? \d{4}\b|\b\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}\b/;

function pageDate(html, metas) {
  const fromMeta = ['article:published_time', 'og:published_time', 'article:published', 'datepublished', 'publish-date', 'publish_date', 'publication_date', 'pubdate', 'date', 'dc.date', 'dcterms.created', 'citation_publication_date', 'citation_date', 'sailthru.date', 'parsely-pub-date']
    .map(k => metas.get(k)).find(Boolean);
  const candidates = [
    fromMeta,
    html.match(/\\?"datePublished\\?"\s*:\s*\\?"([^"\\]+)/)?.[1],
    html.match(/\\?"(?:published|publishedAt|publishDate|published_at|publishedOn|publicationDate|date_published)\\?"\s*:\s*\\?"([^"\\]+)/)?.[1],
    html.match(/(?:Date|日期)\s*<\/(?:p|span|div)>\s*<(?:p|span|div)\b[^>]*>\s*(\d{4}-\d{2}-\d{2})/i)?.[1],
    html.match(/<time[^>]+date[Tt]ime=["']([^"']+)/)?.[1]
  ];
  for (const c of candidates) { const d = normalizeDate(c); if (d) return d; }
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ');
  const h1 = body.search(/<h1[\s>]/i);
  const text = stripTags(h1 > 0 ? body.slice(Math.max(0, h1 - 3000), h1 + 20000) : body);
  return normalizeDate(text.match(TEXT_DATE)?.[0]) || normalizeDate(stripTags(body).match(TEXT_DATE)?.[0]);
}

function leadParagraph(html) {
  const h1 = html.search(/<h1[\s>]/i);
  for (const [, p] of html.slice(Math.max(0, h1)).matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = stripTags(p);
    if (text.length >= 80) return text;
  }
  return '';
}

function cleanTitle(raw, company) {
  let title = decode(raw).replace(/\s*¶$/, '').trim();
  const brand = new RegExp(`^(the )?(${company.self}|blog|news|research|engineering)\\b`, 'i');
  for (const sep of [' | ', ' — ', ' – ', ' -- ', ' - ', ' · ', ' \\ ']) {
    const i = title.lastIndexOf(sep);
    const tail = title.slice(i + sep.length).trim();
    if (i > 0 && tail.length <= 40 && brand.test(tail)) title = title.slice(0, i).trim();
  }
  return title;
}

async function fetchArticle(candidate, company) {
  if (candidate.markdown) {
    const { body, gone } = await get(candidate.markdown);
    if (gone) return null;
    const article = body.replace(/^---\s*\n[\s\S]*?\n---[^\S\n]*\n/, '');
    const title = article.match(/^#\s+(.+)$/m)?.[1] || '';
    const summary = article.slice(article.indexOf(title) + title.length).split(/\n\s*\n/)
      .map(part => stripTags(part.replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')))
      .find(part => part.length > 80 && !/^[!#>|{]|^Published /i.test(part));
    return { ...candidate.listed, title: stripTags(title), url: candidate.url, summary: clip(summary || ''), source: candidate.source };
  }
  const { url, body: html, gone } = await get(candidate.url);
  if (gone || !html) return null;
  const metas = metaTags(html);
  const host = new URL(url).hostname;
  const offSite = candidate.homeHosts && !candidate.homeHosts.test(host);
  const heading = cleanTitle(stripTags(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || ''), company);
  const metaTitle = cleanTitle(metas.get('og:title') || metas.get('twitter:title') || html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] || '', company);
  // Some sites truncate og:title or reduce it to the brand name; the visible heading is then more complete.
  const truncated = heading.length > metaTitle.length && heading.startsWith(metaTitle.replace(/…$/, '').trim());
  const brandOnly = new RegExp(`^(${company.self})$`, 'i').test(metaTitle);
  const pageTitle = (heading && (!metaTitle || truncated || brandOnly) ? heading : metaTitle);
  const metaDescription = metas.get('description') || metas.get('og:description') || metas.get('twitter:description') || '';
  const listed = candidate.listed || {};
  const generic = candidate.badSummary || company.badSummary;
  const description = !metaDescription || generic?.test(metaDescription) ? decode(listed.summary || '') || leadParagraph(html) : metaDescription;
  if (candidate.listedFirst) {
    return { ...listed, url, summary: clip(isTemplateSummary(description) ? '' : description) || listed.summary || '', source: candidate.source };
  }
  return {
    title: (!offSite && pageTitle) || decode(listed.title || '') || pageTitle,
    date: normalizeDate(listed.date) || pageDate(html, metas) || normalizeDate(new URL(url).pathname.match(/\/(\d{4}[/-]\d{1,2}[/-]\d{1,2})(?=\/|[-.])/)?.[1]),
    url,
    summary: clip((isTemplateSummary(description) ? '' : cleanSummary(description)) || decode(listed.summary || '')),
    source: candidate.source
  };
}

// ---------- source adapters ----------
// Each adapter returns { items, candidates }: items already carry full metadata,
// candidates still need their article page fetched.

async function sitemapLocs(url, warnings, depth = 0) {
  const { body, gone } = await get(url);
  if (gone || !/<(?:urlset|sitemapindex)\b/i.test(body)) throw new Error(`Invalid sitemap at ${url}`);
  const locs = [...body.matchAll(/<loc>\s*(?:<!\[CDATA\[)?([^<\]]+)/g)].map(m => decode(m[1]));
  if (/<sitemapindex/i.test(body) && depth < 3) {
    const nested = [];
    for (const loc of locs) {
      try { nested.push(...await sitemapLocs(loc, warnings, depth + 1)); }
      catch (error) { warnings.push(error.message); }
    }
    return nested;
  }
  return locs;
}

const sitemapCache = new Map();
function discoverSitemap(url) {
  if (!sitemapCache.has(url)) {
    const warnings = [];
    sitemapCache.set(url, sitemapLocs(url, warnings).then(locs => ({ locs, warnings })));
  }
  return sitemapCache.get(url);
}

async function sitemapSource(source) {
  const { locs, warnings } = await discoverSitemap(source.url);
  const urls = [...new Set(locs.filter(u => source.include.test(u) && !(source.exclude && source.exclude.test(u))))];
  if (!urls.length) throw new Error(warnings[0] || `No matching articles in ${source.url}`);
  return { items: [], warnings, candidates: urls.map(url => ({ url, source: source.label, listed: { date: source.dateFromUrl?.(url) }, revisitIgnored: source.revisitIgnored })) };
}

function parseFeed(xml, source) {
  return xml.split(/<item[\s>]|<entry[\s>]/).slice(1).map(raw => {
    const tag = name => raw.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1] || '';
    const link = decode(tag('link') || raw.match(/<link\b(?![^>]*\brel\s*=\s*["'](?:self|enclosure|replies)["'])[^>]*\bhref\s*=\s*["']([^"']+)["']/i)?.[1] || tag('guid'));
    const category = decode(tag('category'));
    const label = source.useCategory && category ? (source.categoryAliases?.[category] || category) : source.label;
    return {
      title: stripTags(tag('title')),
      date: normalizeDate(decode(tag('pubDate') || tag('published') || tag('dc:date') || tag('updated'))),
      url: link.trim(),
      summary: clip(stripTags(tag('description') || tag('summary') || tag('content:encoded') || tag('content'))),
      source: label
    };
  }).filter(i => i.title && postKey(i.url) && i.date);
}

async function rssSource(source, ctx) {
  const items = [];
  const found = new Set();
  for (let page = 1; page <= (source.paged ? MAX_PAGES : 1); page++) {
    const url = page === 1 ? source.url : `${source.url}${source.url.includes('?') ? '&' : '?'}paged=${page}`;
    const { body, gone } = await get(url);
    if (gone && page > 1) break;
    if (gone || !/<(?:rss|feed|rdf:RDF)\b/i.test(body)) throw new Error(`Invalid RSS/Atom at ${url}`);
    const batch = parseFeed(body, source).filter(item => {
      const key = postKey(item.url);
      if (found.has(key)) return false;
      found.add(key);
      return true;
    });
    items.push(...batch);
    if (!batch.length || (ctx.incremental && batch.every(i => ctx.seen.has(postKey(i.url))))) break;
  }
  if (!source.fetchPages) return { items, candidates: [] };
  // Feed metadata is kept even when the page fetch fails; posts still missing a summary are retried on later runs.
  const missingSummary = items.filter(i => ctx.entries.has(postKey(i.url)) && !ctx.entries.get(postKey(i.url)).summary).slice(0, 300);
  return {
    items: [],
    candidates: [
      ...items.filter(i => !ctx.seen.has(postKey(i.url))).map(item => ({ url: item.url, source: item.source, listed: item, listedFirst: true })),
      ...missingSummary.map(item => ({ url: item.url, source: item.source, listed: item, listedFirst: true, refresh: true }))
    ]
  };
}

async function wpSource(source, ctx) {
  const items = [];
  const cats = source.categories ? `&categories=${source.categories.join(',')}` : '';
  for (let page = 1; page <= MAX_PAGES; page++) {
    const { body, gone, headers } = await get(`${source.api}?per_page=100&page=${page}${cats}&_fields=date,link,title,excerpt`, { json: true });
    if (page === 1 && (gone || !Array.isArray(body))) throw new Error(`Invalid WordPress archive at ${source.api}`);
    if (gone || !Array.isArray(body) || !body.length) break;
    const batch = body.map(p => ({
      title: stripTags(p.title?.rendered),
      date: normalizeDate(p.date),
      url: p.link,
      summary: clip(stripTags(p.excerpt?.rendered).replace(/\s*(Continued|Read more|Continue reading)\s*$/i, '').replace(/\s*\[…\]$/, '…')),
      source: source.label
    })).filter(i => i.title && postKey(i.url) && i.date);
    items.push(...batch);
    if (page === 1) console.log(`  [${ctx.company.id}] ${source.label}: ${headers?.get('x-wp-total') || '?'} posts via WordPress API`);
    if (page >= +(headers?.get('x-wp-totalpages') || MAX_PAGES)) break;
    if (ctx.incremental && page >= 2 && batch.every(i => ctx.seen.has(postKey(i.url)))) break;
  }
  return { items, candidates: [] };
}

async function listingSource(source, ctx) {
  const posts = new Map();
  for (let page = 1; page <= (source.paged || source.url.includes('{n}') ? MAX_PAGES : 1); page++) {
    const { body, gone } = await get(page === 1 && source.firstPage || source.url.replace('{n}', page));
    if (gone && page > 1) break;
    if (gone) throw new Error(`Missing archive at ${source.url}`);
    const found = source.include ? articleLinks(body, source.base || source.url, source.include) :
      [...body.matchAll(source.link)].map(m => ({ url: `${source.base}${m[1]}/` }));
    const fresh = found.filter(post => !posts.has(post.url));
    fresh.forEach(post => posts.set(post.url, post));
    if (!fresh.length || (ctx.incremental && page >= 2 && fresh.every(post => ctx.seen.has(postKey(post.url))))) break;
  }
  if (!posts.size && !source.allowEmpty) throw new Error(`No matching articles in ${source.url}`);
  return { items: [], candidates: [...posts.values()].map(post => ({
    ...post, source: source.label, revisitIgnored: source.revisitIgnored,
    listed: { date: source.dateFromUrl?.(post.url) || post.listed?.date }
  })) };
}

function articleLinks(html, base, include) {
  const links = new Map();
  for (const [, href, content] of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const resolved = URL.parse(decode(href), base);
    if (!resolved) continue;
    resolved.hash = '';
    resolved.search = '';
    if (!include.test(resolved.href)) continue;
    const date = stripTags(content).match(/\b\d{4}-\d{2}-\d{2}\b|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2}, \d{4}\b/)?.[0];
    if (date || !links.has(resolved.href)) links.set(resolved.href, { url: resolved.href, listed: { date: normalizeDate(date) } });
  }
  return [...links.values()];
}

async function yearlySource(source, ctx) {
  const year = Number(today().slice(0, 4));
  const start = ctx.incremental ? year - 1 : source.start;
  const candidates = [];
  for (let y = year; y >= start; y--) {
    const { candidates: posts } = await listingSource({ ...source, url: source.url.replace('{year}', y), allowEmpty: true }, ctx);
    for (const post of posts) {
      const [, yr, month, day] = new URL(post.url).pathname.split('/');
      candidates.push({ ...post, listed: { date: normalizeDate(`${yr}/${month}/${day}`) } });
    }
  }
  return { items: [], candidates };
}

async function huggingFaceSource(source, ctx) {
  const { body } = await get(source.url);
  const candidates = [...body.matchAll(/^- local: ([\w./-]+)\s*\n  date: (.+)$/gm)].map(([, slug, date]) => {
    const url = `https://huggingface.co/blog/${slug}`;
    return {
      url, source: source.label, listed: { date: normalizeDate(date) },
      markdown: new URL(`${slug}.md`, source.url).href,
      refresh: ctx.entries.has(postKey(url)) && !ctx.entries.get(postKey(url)).summary
    };
  }).filter(post => post.listed.date && !post.url.includes('/../'));
  if (!candidates.length) throw new Error('The official Hugging Face archive returned no entries');
  return { items: [], candidates };
}

async function seedSource(source) {
  const { body } = await get(source.url);
  const slugs = [...new Set([...body.matchAll(/"TitleKey"\s*:\s*"([a-z0-9]+(?:-[a-z0-9]+)*)"/gi)].map(match => match[1]))];
  if (!slugs.length) throw new Error(`No Seed articles in ${source.url}`);
  return { items: [], candidates: slugs.map(slug => ({ url: `https://seed.bytedance.com/en/blog/${slug}`, source: source.label })) };
}

// Anthropic: engineering posts are only identifiable through the listing payload,
// and some redirect to /research or off-site docs pages.
const ANTHROPIC_EXTRA_ENGINEERING = ['contextual-retrieval', 'claude-think-tool'];
function anthropicEngineeringListing(html) {
  const text = html.replace(/\\"/g, '"');
  const entries = new Map();
  const slugRe = /"slug":\{(?:"_type":"slug",)?"current":"([a-z0-9-]+)"\}/g;
  let m;
  while ((m = slugRe.exec(text))) {
    const start = text.lastIndexOf('{"_id"', m.index);
    const end = text.indexOf('{"_id"', m.index);
    const entry = text.slice(start, end === -1 ? m.index + 2000 : end);
    if (!/"category":"Engineering"/.test(entry) && !/"cardTeams":\[[^\]]*"slug":"engineering"/.test(entry)) continue;
    const field = key => [...entry.matchAll(new RegExp(`"${key}":"((?:[^"\\\\]|\\\\.)*)"`, 'g'))]
      .map(hit => { try { return JSON.parse(`"${hit[1]}"`); } catch { return hit[1]; } })
      .find(value => value && value !== 'Engineering') || '';
    const prev = entries.get(m[1]) || {};
    entries.set(m[1], { date: prev.date || field('publishedOn'), title: prev.title || field('title'), summary: prev.summary || field('summary') });
  }
  return entries;
}

async function anthropicSource(source, ctx) {
  const { body } = await get('https://www.anthropic.com/engineering');
  const listed = anthropicEngineeringListing(body);
  const engineering = new Set([...listed.keys(), ...ANTHROPIC_EXTRA_ENGINEERING]);
  const [anthropic, claude] = await Promise.all([
    discoverSitemap('https://www.anthropic.com/sitemap.xml'),
    discoverSitemap('https://claude.com/sitemap.xml')
  ]);
  const shared = { homeHosts: /(^|\.)anthropic\.com$|^claude\.com$/, badSummary: /^Anthropic is an AI safety and research company/ };
  const candidates = [
    ...[...engineering].map(slug => ({ url: `https://www.anthropic.com/engineering/${slug}`, source: 'Engineering', listed: listed.get(slug), upgrade: true })),
    ...anthropic.locs.filter(u => /^https:\/\/www\.anthropic\.com\/(research|news)\/[a-z0-9-]+$/.test(u))
      .map(url => ({ url, source: url.includes('/research/') ? 'Research' : 'News' })),
    ...claude.locs.filter(u => /^https:\/\/claude\.com\/resources\/articles\/[a-z0-9-]+$/.test(u))
      .map(url => ({ url, source: 'Claude 博客' }))
  ].map(c => ({ ...c, ...shared }))
    .filter(c => !(c.upgrade && ctx.seen.has(postKey(`https://www.anthropic.com/research/${c.url.split('/').pop()}`))));
  return { items: [], candidates, warnings: [...anthropic.warnings, ...claude.warnings] };
}

const ADAPTERS = { sitemap: sitemapSource, rss: rssSource, wp: wpSource, listing: listingSource, yearly: yearlySource, huggingface: huggingFaceSource, seed: seedSource, anthropic: anthropicSource };

// ---------- per-company crawl ----------

const byDate = (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title);

async function crawlCompany(company) {
  const outFile = join(DATA_DIR, `${company.id}.json`);
  const cacheFile = join(CACHE_DIR, `${company.id}-cache.json`);
  const previous = readJson(outFile, { posts: [] });
  const cache = readJson(cacheFile, { excluded: [], ignored: [], aliases: {} });
  cache.aliases ||= {};
  const entries = new Map();
  for (const { topics, ...entry } of [...previous.posts, ...cache.excluded]) {
    const key = postKey(entry.url);
    if (!key) continue;
    const existing = entries.get(key);
    if (!existing || (entry.summary?.length || 0) > existing.summary.length) {
      entries.set(key, { ...entry, title: cleanTitle(entry.title, company), summary: isTemplateSummary(entry.summary) ? '' : cleanSummary(entry.summary) });
    }
  }
  const ignored = new Set(cache.ignored);
  const aliases = { ...cache.aliases };
  const seen = new Set([...entries.keys(), ...[...ignored, ...Object.keys(aliases)].map(postKey)]);
  const archives = new Set(cache.archives || []);
  const ctx = { company, seen, entries, incremental: false };
  const classify = makeClassifier(company);
  const stats = { added: 0, failed: 0, checkedSources: 0, sourceErrors: [] };

  function save() {
    const posts = [];
    const excluded = [];
    const summaryCount = new Map();
    for (const e of entries.values()) if (e.summary) summaryCount.set(e.summary, (summaryCount.get(e.summary) || 0) + 1);
    for (const e of entries.values()) {
      const entry = summaryCount.get(e.summary) > 3 ? { ...e, summary: '' } : e;
      const topics = classify(entry);
      (topics.length ? posts : excluded).push(topics.length ? { ...entry, topics } : entry);
    }
    posts.sort(byDate);
    excluded.sort(byDate);
    let changed = false;
    if (JSON.stringify(posts) !== JSON.stringify(previous.posts) || !existsSync(outFile)) {
      writeJson(outFile, { id: company.id, fetchedAt: today(), posts });
      previous.posts = posts;
      changed = true;
    }
    const nextCache = {
      excluded,
      ignored: [...ignored].sort(),
      aliases: Object.fromEntries(Object.entries(aliases).sort()),
      ...(archives.size ? { archives: [...archives].sort() } : {}),
      ...(retry.size ? { retry: [...retry.values()].sort((a, b) => a.url.localeCompare(b.url)) } : {})
    };
    if (JSON.stringify(nextCache) !== JSON.stringify(cache)) {
      writeJson(cacheFile, nextCache);
      Object.assign(cache, nextCache);
      changed = true;
    }
    return { changed, posts: posts.length, excluded: excluded.length };
  }

  // Listing and API sources stop paginating at known posts, so failed pages are queued explicitly.
  const retry = new Map((cache.retry || []).filter(c => !entries.has(postKey(c.url)) || c.refresh).map(c => [c.url, c]));
  const queue = args.offline ? [] : [...retry.values()];
  queue.forEach(c => seen.add(postKey(c.url)));
  for (const source of args.offline ? [] : company.sources) {
    try {
      const archive = source.url || source.api || source.type;
      ctx.incremental = !args.backfill && archives.has(archive);
      const { items, candidates, warnings = [] } = await ADAPTERS[source.type](source, ctx);
      if (warnings.length) {
        stats.sourceErrors.push(`${source.label || source.type}: ${warnings[0]}`);
        for (const warning of warnings) console.warn(`  ! [${company.id}] ${warning}`);
      }
      archives.add(archive);
      stats.checkedSources++;
      for (const item of items) {
        const key = postKey(item.url);
        if (entries.has(key)) continue;
        entries.set(key, item);
        seen.add(key);
        stats.added++;
      }
      const fresh = candidates.filter(c => {
        const key = postKey(c.url);
        const revisit = args.backfill && c.revisitIgnored && ignored.has(c.url);
        if (!key || (!c.refresh && !revisit && seen.has(key))) return false;
        seen.add(key);
        return true;
      });
      queue.push(...fresh);
      console.log(`  [${company.id}] ${source.label || source.type}: ${items.length + candidates.length} listed, ${fresh.length} pages to fetch`);
    } catch (err) {
      stats.sourceErrors.push(`${source.label || source.type}: ${err.message}`);
      console.warn(`  ! [${company.id}] ${source.label || source.type}: ${err.message}`);
    }
  }

  let done = 0;
  const failuresByHost = new Map();
  async function worker() {
    while (queue.length) {
      const candidate = queue.shift();
      const host = new URL(candidate.markdown || candidate.url).hostname;
      try {
        // A site that keeps failing is skipped for the rest of this run; its pages are retried next time.
        if ((failuresByHost.get(host) || 0) >= 20) throw new Error(`${candidate.url}: skipped after repeated failures`);
        const page = await fetchArticle(candidate, company);
        failuresByHost.delete(host);
        retry.delete(candidate.url);
        const key = page && postKey(page.url);
        if (!key || !page.title || !page.date) { ignored.add(candidate.url); continue; }
        ignored.delete(candidate.url);
        if (candidate.url !== page.url) aliases[candidate.url] = page.url;
        const known = entries.get(key);
        if (known) {
          if (candidate.upgrade) known.source = candidate.source;
          if (candidate.refresh && page.summary) known.summary = page.summary;
        } else {
          entries.set(key, page);
          stats.added++;
        }
      } catch (err) {
        if (!candidate.refresh && !candidate.listedFirst) {
          const { homeHosts, badSummary, ...rest } = candidate;
          retry.set(candidate.url, rest);
        }
        if (candidate.listedFirst && !entries.has(postKey(candidate.url))) {
          entries.set(postKey(candidate.url), { ...candidate.listed, summary: '' });
          stats.added++;
        }
        stats.failed++;
        const failures = (failuresByHost.get(host) || 0) + 1;
        failuresByHost.set(host, failures);
        if (failures <= 20) console.warn(`  ! [${company.id}] ${err.message}`);
      } finally {
        if (++done % 100 === 0) { save(); console.log(`  [${company.id}] … ${done} pages processed`); }
      }
    }
  }
  await Promise.all(Array.from({ length: company.concurrency || PAGE_CONCURRENCY }, worker));
  const result = save();
  console.log(`✓ ${company.id}: ${result.posts} posts, ${result.excluded} excluded, ${ignored.size} ignored, +${stats.added} new, ${stats.failed} failed${result.changed ? '' : ' (no changes)'}`);
  return { ...result, ...stats };
}

function writeIndex(results) {
  const indexFile = join(DATA_DIR, 'index.json');
  const previous = readJson(indexFile, { companies: [] });
  const prevById = new Map(previous.companies.map(c => [c.id, c]));
  const companies = COMPANIES.map(company => {
    const data = readJson(join(DATA_DIR, `${company.id}.json`), null);
    const posts = data?.posts || [];
    const count = (list, key) => Object.fromEntries(Object.entries(list.flatMap(p => [].concat(p[key])).reduce((acc, k) => (acc[k] = (acc[k] || 0) + 1, acc), {})).sort((a, b) => b[1] - a[1]));
    const run = !args.offline && results[company.id];
    const previousCompany = prevById.get(company.id);
    const errors = run?.sourceErrors;
    const failedSources = errors ? errors.length : prevById.get(company.id)?.failedSources || 0;
    const failedPages = run ? run.failed || 0 : previousCompany?.failedPages || 0;
    const status = company.status || (!posts.length ? 'unavailable' : failedSources || failedPages ? 'partial' : 'ok');
    return {
      id: company.id,
      name: company.name,
      country: company.country,
      group: company.group,
      homepage: company.homepage,
      note: company.note || '',
      status,
      failedSources,
      failedPages,
      checkedAt: run ? today() : previousCompany?.checkedAt || '',
      archive: company.sources.some(s => s.type !== 'rss' || s.paged),
      fetchedAt: data?.fetchedAt || '',
      count: posts.length,
      from: posts.at(-1)?.date || '',
      to: posts[0]?.date || '',
      sources: count(posts, 'source'),
      topics: count(posts, 'topics'),
      latest: posts.slice(0, 3).map(({ title, url, date }) => ({ title, url, date }))
    };
  });
  const next = { groups: GROUPS, companies };
  if (JSON.stringify(next) !== JSON.stringify(previous)) writeJson(indexFile, next);
}

const targets = COMPANIES.filter(c => (!only || only.has(c.id)) && c.sources.length);
const results = {};
const pending = [...targets];
await Promise.all(Array.from({ length: COMPANY_CONCURRENCY }, async () => {
  while (pending.length) {
    const company = pending.shift();
    console.log(`→ ${company.name}`);
    try {
      results[company.id] = await crawlCompany(company);
    } catch (err) {
      results[company.id] = { sourceErrors: [err.message] };
      console.error(`✗ ${company.id}: ${err.message}`);
    }
  }
}));
writeIndex(results);
const failures = Object.entries(results).filter(([, r]) => r.sourceErrors?.length || r.failed);
console.log(`Done: ${Object.keys(results).length} sources processed${failures.length ? `, gaps in ${failures.map(([id]) => id).join(', ')}` : ''}`);
if (!args.offline && targets.length && !Object.values(results).some(r => r.checkedSources)) process.exitCode = 1;
