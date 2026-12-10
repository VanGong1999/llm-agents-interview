export const GROKBOT_CATEGORIES = {
  hotPosts: 'X 热门工程帖',
  aiNews: 'AI 最新消息',
  engineeringArticles: '公司与研究员新文章'
};

const categoryKeys = Object.keys(GROKBOT_CATEGORIES);
const xHosts = new Set(['x.com', 'www.x.com', 'mobile.x.com', 'twitter.com', 'www.twitter.com', 'mobile.twitter.com']);
const xPostPath = /^(\/(?:\w+|i\/web)\/status\/(\d+))(?:\/(?:photo|video)\/\d+)?\/?$/i;

function normalizedLink(value, category) {
  const url = typeof value === 'string' && /^https:\/\//i.test(value.trim()) ? URL.parse(value.trim()) : null;
  if (!url || url.protocol !== 'https:' || url.username || url.password || url.port ||
      !/\.[a-z\d-]+$/i.test(url.hostname) || /(?:^|\.)(?:localhost|local|internal)$|^\d+(?:\.\d+){3}$/i.test(url.hostname)) {
    throw new Error(`${category} 仅接受公开的 HTTPS 链接`);
  }

  const onX = xHosts.has(url.hostname);
  if (onX) {
    const match = url.pathname.match(xPostPath);
    if (!match) throw new Error(`${category} 的 X 链接必须指向具体帖子`);
    return { key: `x.com/status/${match[2]}`, href: `https://x.com${match[1]}` };
  }
  if (category === 'hotPosts') throw new Error('hotPosts 仅接受 X 帖子链接');
  if (category === 'engineeringArticles' && url.pathname === '/' && !url.search) {
    throw new Error('engineeringArticles 需要文章原文链接');
  }

  url.hash = '';
  for (const name of [...url.searchParams.keys()]) {
    if (/^utm_|^(?:gclid|fbclid|igshid|mc_cid|mc_eid)$/i.test(name)) url.searchParams.delete(name);
  }
  url.searchParams.sort();
  const host = url.hostname.replace(/^www\./, '');
  return { key: host + url.pathname.replace(/\/+$/, '') + url.search, href: url.href };
}

function assertBatch(batch) {
  const keys = ['date', ...categoryKeys];
  if (!batch || typeof batch !== 'object' || Array.isArray(batch) ||
      Object.keys(batch).length !== keys.length || !keys.every(key => Object.hasOwn(batch, key))) {
    throw new Error('每批数据必须包含 date、hotPosts、aiNews 和 engineeringArticles');
  }
  const date = new Date(batch.date);
  if (typeof batch.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(batch.date) ||
      Number.isNaN(date.getTime()) || !date.toISOString().startsWith(batch.date)) {
    throw new Error('date 必须是有效的 YYYY-MM-DD 日期');
  }
  for (const category of categoryKeys) {
    if (!Array.isArray(batch[category])) throw new Error(`${category} 必须是链接数组`);
  }
}

export function mergeGrokbotBatches(batches) {
  if (!Array.isArray(batches)) throw new Error('grokbot 存档必须是批次数组');
  const byDate = new Map();
  const seen = new Set();
  for (const batch of batches) {
    assertBatch(batch);
    const day = byDate.get(batch.date) || { date: batch.date, hotPosts: [], aiNews: [], engineeringArticles: [] };
    // Articles take precedence over announcements and posts within the same incoming batch.
    for (const category of [...categoryKeys].reverse()) {
      for (const value of batch[category]) {
        const { key, href } = normalizedLink(value, category);
        if (seen.has(key)) continue;
        seen.add(key);
        day[category].push(href);
      }
    }
    if (categoryKeys.some(category => day[category].length)) byDate.set(batch.date, day);
  }
  return [...byDate.values()].sort((a, b) => b.date.localeCompare(a.date));
}
