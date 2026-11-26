/** Topic → neon semantic color (fixed mapping). */
export const TOPIC_COLORS = {
  agent: '#00f0ff',
  tools: '#f0ff00',
  memory: '#bd00ff',
  'multi-agent': '#00d4ff',
  context: '#00ff9d',
  retrieval: '#39ff14',
  knowledge: '#c77dff',
  infra: '#ffe66d',
  harness: '#ff2d95',
  evals: '#00ff9d',
  safety: '#ff2d95',
  reliability: '#00f0ff',
  performance: '#f0ff00',
  models: '#bd00ff',
  training: '#00ff9d',
  applications: '#00f0ff',
  ux: '#ff6bcb',
  engineering: '#f0ff00',
  'vibe-coding': '#bd00ff'
};

export function topicColor(topicId) {
  return TOPIC_COLORS[topicId] || '#00f0ff';
}

/**
 * Build force-graph nodes/links from collections + topics.
 * Nodes: topics that have ≥1 collection link, plus every collection.
 * Links: collection → each topicId (and primary topic if missing from topicIds).
 */
export function buildGraph(articles, topics) {
  const topicById = new Map(topics.map((t) => [t.id, t]));
  const linkedTopicIds = new Set();
  const links = [];

  for (const article of articles) {
    const ids = [...new Set([...(article.topicIds || []), article.topic].filter(Boolean))];
    for (const topicId of ids) {
      if (!topicById.has(topicId)) continue;
      linkedTopicIds.add(topicId);
      links.push({
        source: `collection:${article.id}`,
        target: `topic:${topicId}`,
        type: 'belongs'
      });
    }
  }

  const topicNodes = [...linkedTopicIds].map((id) => {
    const topic = topicById.get(id);
    const degree = links.filter((l) => l.target === `topic:${id}`).length;
    return {
      id: `topic:${id}`,
      kind: 'topic',
      refId: id,
      name: topic.name,
      icon: topic.icon,
      val: Math.max(4, degree * 2.2),
      color: topicColor(id),
      degree,
      href: `library/?topic=${id}`
    };
  });

  const collectionNodes = articles.map((article) => {
    const color = topicColor(article.topic);
    const size = Math.max(3, Math.sqrt(article.sourceCount || 1) * 2.4);
    return {
      id: `collection:${article.id}`,
      kind: 'collection',
      refId: article.id,
      name: article.title,
      summary: article.summary,
      type: article.type,
      level: article.level,
      sourceCount: article.sourceCount || 0,
      topic: article.topic,
      topicIds: article.topicIds || [article.topic],
      tags: article.tags || [],
      val: size,
      color,
      href: `articles/${article.id}/`
    };
  });

  const nodeIds = new Set([...topicNodes, ...collectionNodes].map((n) => n.id));
  const safeLinks = links.filter((l) => nodeIds.has(l.source) && nodeIds.has(l.target));

  return {
    nodes: [...topicNodes, ...collectionNodes],
    links: safeLinks,
    stats: {
      topics: topicNodes.length,
      collections: collectionNodes.length,
      links: safeLinks.length,
      documents: articles.reduce((sum, a) => sum + (a.sourceCount || 0), 0)
    }
  };
}
