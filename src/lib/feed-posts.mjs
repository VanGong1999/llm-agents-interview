export function postKey(url) {
  const parsed = URL.parse(url);
  if (!parsed || !['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password) return '';
  const host = parsed.host.replace(/^www\./, '');
  for (const name of [...parsed.searchParams.keys()]) {
    if (/^(utm_|gclid$|fbclid$|trk$|ref$|source$)/i.test(name)) parsed.searchParams.delete(name);
  }
  parsed.searchParams.sort();
  return host + parsed.pathname.replace(/\/+$/, '') + parsed.search;
}

export const FEATURED_TOPICS = [
  'Agent', 'AI Infra', '推理工程', '后训练与 RL', 'Agentic RL', 'RSI 与自改进', '预训练与数据', '评测'
];

const signals = [
  { label: '架构与实现', title: /architectur|implement|engineer|\binternals\b|building|designing|optimizing|inside |架构|实现|设计|工程/i, evidence: /architectur|implement|pipeline|scheduler|runtime|kernel|framework|system design|架构|流水线|调度|实现/i },
  { label: '实验与指标', title: /evalua|benchmark|analys|measuring|evaluating|scaling laws|评测|实验|基准|分析/i, evidence: /benchmark|ablations?|experiments?|latency|throughput|tokens per second|accuracy|\b\d+(?:\.\d+)?%|评测|实验|吞吐|延迟/i },
  { label: '复现与实践', title: /how (we|to)|from scratch|under the hood|deep dive|guide to|lessons|实践|复现|实战/i, evidence: /code|open[ -]source|reproduc|recipe|tutorial|step by step|configuration|复现|代码|实战|配置/i },
  { label: '训练与推理方法', title: /post[ -]?train|agentic (rl|reinforcement)|rlvr|\bgrpo\b|distillation|kv[ -]?cache|prefill|decoding|quantiz|后训练|强化学习|推理优化|缓存|量化/i, evidence: /rollouts?|reward|training|distill|inference|batching|cache|memory|quantiz|训练|推理|缓存|量化/i }
];

const promotion = /\b(sponsors?|funding|partner(?:ship)?s? with|general availability|webinar|case study|customer story|event recap|meetup)\b|合作签约|融资|峰会回顾/i;

export function engineeringSignals(post) {
  const { title, summary } = post;
  if (summary.length < 65 || promotion.test(title)) return { score: 0, reasons: [] };
  const matches = signals.map(signal => ({
    label: signal.label,
    weight: signal.title.test(title) ? (signal.evidence.test(summary) ? 3 : 2) : Number(signal.evidence.test(summary))
  }));
  const score = matches.reduce((sum, match) => sum + match.weight, 0);
  const reasons = matches.filter(match => match.weight >= 2).map(match => match.label);
  return { score: reasons.length ? score : 0, reasons };
}

export const PAGE_SIZE = 15;
export const FEATURED_MINIMUM = 4;

export function compareByDate(a, b) {
  return b.date.localeCompare(a.date) || a.title.localeCompare(b.title) || a.url.localeCompare(b.url);
}

export function rankFeatured(posts) {
  const publisherCounts = new Map();
  const byEvidence = [...posts].sort((a, b) => b.score - a.score || compareByDate(a, b));
  return byEvidence.map(post => {
    const earlier = publisherCounts.get(post.publisher) || 0;
    publisherCounts.set(post.publisher, earlier + 1);
    return { post, rank: post.score - earlier * 0.5 };
  }).sort((a, b) => b.rank - a.rank || compareByDate(a.post, b.post)).map(item => item.post);
}
