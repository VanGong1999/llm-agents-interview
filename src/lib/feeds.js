import index from '../data/feeds/index.json';
import { compareByDate, engineeringSignals, postKey } from './feed-posts.mjs';

const files = import.meta.glob('../data/feeds/*.json', { eager: true, import: 'default' });

export const feedGroups = index.groups;
export const feedCompanies = index.companies;
export const STATUS_LABELS = { ok: '已收录', partial: '部分可用', unavailable: '待收录' };

const postsByPublisher = new Map(feedCompanies.map(company => [
  company.id,
  (files[`../data/feeds/${company.id}.json`]?.posts || []).map(post => ({
    ...post, ...engineeringSignals(post), publisher: company.id, publisherName: company.name, group: company.group
  }))
]));

export const postsOf = id => postsByPublisher.get(id) || [];

const uniquePosts = new Map();
for (const post of [...postsByPublisher.values()].flat()) {
  const key = postKey(post.url);
  const existing = uniquePosts.get(key);
  if (!existing || post.score > existing.score || (post.score === existing.score && post.summary.length > existing.summary.length)) {
    uniquePosts.set(key, post);
  }
}
export const archivePosts = [...uniquePosts.values()].sort(compareByDate);
