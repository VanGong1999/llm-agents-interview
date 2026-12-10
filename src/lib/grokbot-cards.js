import { archivePosts } from './feeds.js';
import { postKey } from './feed-posts.mjs';
import { GROKBOT_CATEGORIES } from './grokbot.mjs';
import metadata from '../data/grokbot-metadata.json';

const postsByUrl = new Map(archivePosts.map(post => [postKey(post.url), post]));
const metadataByUrl = new Map(Object.entries(metadata).map(([url, details]) => [postKey(url), details]));

function feedTags(post) {
  if (!post) return [];
  const tags = new Set(post.topics.map(topic => ({ 'AI Infra': 'Infra', '推理工程': 'Serving' })[topic] ?? topic));
  if (/harness/i.test(`${post.title} ${post.summary}`)) tags.add('Harness');
  return [...tags];
}

function makeCard(url, category) {
  const key = postKey(url);
  const post = postsByUrl.get(key);
  const details = metadataByUrl.get(key);
  const parsed = new URL(url);
  const host = parsed.hostname.replace(/^www\./, '');
  const handle = host === 'x.com' ? parsed.pathname.match(/^\/(\w+)\/status\//)?.[1] : '';
  const title = details?.title || post?.title || (handle ? `查看 @${handle} 的 X 原帖` : '查看原文');
  const reason = details?.reason || post?.summary || '';
  return {
    url,
    category,
    title,
    hasTitle: Boolean(details?.title || post?.title),
    source: details?.source || post?.publisherName || (handle ? `@${handle}` : host),
    date: details?.date || post?.date || '',
    reason,
    tags: details?.tags || feedTags(post),
    practice: details?.practice ?? Boolean(post?.reasons.includes('复现与实践')),
    recommended: details?.featured === true,
    score: (details?.reason ? 2 : 0) + (post?.score || 0),
    label: GROKBOT_CATEGORIES[category]
  };
}

export function grokbotDigest(batch) {
  const cards = Object.keys(GROKBOT_CATEGORIES).flatMap(category => batch[category].map(url => makeCard(url, category)));
  const sources = new Set();
  const featured = [...cards].filter(card => card.hasTitle && card.reason)
    .sort((a, b) => Number(b.recommended) - Number(a.recommended) || b.score - a.score)
    .filter(card => {
      if (sources.has(card.source)) return false;
      sources.add(card.source);
      return true;
    })
    .slice(0, 3);
  const featuredLinks = new Set(featured.map(card => card.url));
  const groups = Object.fromEntries([...Object.keys(GROKBOT_CATEGORIES), 'practice'].map(category => [category, []]));
  for (const card of cards) {
    if (!featuredLinks.has(card.url)) groups[card.practice ? 'practice' : card.category].push(card);
  }
  return { date: batch.date, cards, featured, groups };
}
