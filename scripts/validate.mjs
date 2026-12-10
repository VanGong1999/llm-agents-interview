import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { articles, topics, paths } from '../src/data/content.js';
import { buildGraph } from '../src/lib/graph-data.js';
import { COMPANIES } from './feeds/companies.mjs';
import { TOPICS } from './feeds/classify.mjs';
import { postKey } from '../src/lib/feed-posts.mjs';
import { mergeGrokbotBatches } from '../src/lib/grokbot.mjs';
const unique=(values,label)=>assert.equal(new Set(values).size,values.length,`${label}: duplicate ID`);
unique(articles.map(a=>a.id),'articles');unique(topics.map(t=>t.id),'topics');unique(articles.filter(a=>a.insight).map(a=>a.insight.id),'insights');
for(const a of articles){assert(a.title&&a.summary&&a.sections.length);assert(topics.some(t=>t.id===a.topic),`${a.id}: unknown topic`);unique(a.sections.map(s=>s.id),a.id);if(a.isCollection){assert(a.sourceCount>0&&a.sourcePath&&a.sourceFiles.length,`${a.id}: incomplete collection`);assert(a.insight===null,`${a.id}: collection must not have insight`);}else{assert(a.sections.some(s=>s.id===a.insight.sectionId),`${a.id}: broken evidence`);assert(a.demo===true,'Non-demo content needs a real source model and editorial review');}}
for(const path of paths)for(const id of path.ids)assert(articles.some(a=>a.id===id),`${path.id}: missing article`);
const graph=buildGraph(articles,topics);
const nodeIds=new Set(graph.nodes.map(n=>n.id));
assert.equal(graph.stats.collections,articles.length,'graph: collection node count');
assert.ok(graph.stats.topics>0,'graph: expected linked topics');
for(const link of graph.links){
  assert.ok(nodeIds.has(link.source),`graph: dangling source ${link.source}`);
  assert.ok(nodeIds.has(link.target),`graph: dangling target ${link.target}`);
}
const feedIndex=JSON.parse(readFileSync(new URL('../src/data/feeds/index.json',import.meta.url),'utf8'));
unique(feedIndex.companies.map(c=>c.id),'feeds');
assert.deepEqual(feedIndex.companies.map(c=>c.id),COMPANIES.map(c=>c.id),'feeds: regenerate the source index');
const feedTopics=new Set(TOPICS.map(([name])=>name));
let feedPosts=0;
for(const c of feedIndex.companies){
  assert(feedIndex.groups[c.group]&&c.name&&c.homepage,`${c.id}: incomplete feed company`);
  const file=new URL(`../src/data/feeds/${c.id}.json`,import.meta.url);
  const posts=existsSync(file)?JSON.parse(readFileSync(file,'utf8')).posts:[];
  assert.equal(c.count,posts.length,`${c.id}: index count must match posts`);
  unique(posts.map(p=>postKey(p.url)),`${c.id} posts`);
  for(const p of posts){
    assert(p.title&&/^\d{4}-\d{2}-\d{2}$/.test(p.date)&&postKey(p.url)&&typeof p.summary==='string'&&p.source&&p.topics?.length,`${c.id}: incomplete post ${p.url}`);
    assert(p.topics.every(topic=>feedTopics.has(topic)),`${c.id}: unknown topic on ${p.url}`);
  }
  feedPosts+=posts.length;
}
const grokbotArchive = JSON.parse(readFileSync(new URL('../src/data/grokbot.json', import.meta.url), 'utf8'));
assert.deepEqual(grokbotArchive, mergeGrokbotBatches(grokbotArchive), 'grokbot: import batches to normalize and deduplicate links');
console.log(`Validated ${articles.length} articles, ${articles.length} evidence links, ${topics.length} topics, ${paths.length} learning paths, graph ${graph.nodes.length} nodes / ${graph.links.length} links, ${feedIndex.companies.length} feeds / ${feedPosts} posts, ${grokbotArchive.length} grokbot archive dates.`);
