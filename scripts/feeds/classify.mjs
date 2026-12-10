const MODEL_NAMES = 'gpt|claude|gemini|gemma|llama|grok|olmo|molmo|t[üu]lu|phi|nemotron|mistral|mixtral|codestral|devstral|magistral|pixtral|voxtral|ministral|leanstral|composer|sora|o[1-9]|qwen|deepseek|kimi|swe|devin|muse';

// General engineering blogs (GitHub, Meta, NVIDIA…) must mention AI for a post to count.
const AI_CONTEXT = /\b(ai|llms?|language models?|machine learning|ml|deep learning|neural|agentic|ai agents?|copilot|gpus?|model serving|inference|generative|genai|transformers?|gpt|claude|gemini|llama|rag|embeddings?|reinforcement|chatbots?|nlp|computer vision|pytorch|cuda|sglang|vllm|deepseek|qwen|fine[ -]?tuning|evals?|rlhf|rlvr)\b|大模型|人工智能|智能体|后训练|强化学习|模型推理|推理加速|预训练/;

export const TOPICS = [
  ['Agent', /\bagent(s|ic)?\b|claude code|\bcodex\b|copilot|\bdevin\b|computer use|browser use|\bmcp\b|model context protocol|tool (use|calling)|function calling|\bskills\b|harness|sub-?agents?|autonomous (agent|coding|ai|software)|\bcoding\b|sandbox|langgraph|deep agents?|swe-bench/],
  ['后训练与 RL', /reinforcement learning|\brl\b|rlhf|rlaif|rlvr|\bdpo\b|\bgspo\b|\bgrpo\b|\bppo\b|\bsft\b|post[ -]?train|fine[ -]?tun|\blora\b|instruction[- ]tun|reward (model|hack|signal|function)|constitutional ai|preference (model|optimization|data)|distillation|后训练|微调|蒸馏|强化学习|奖励模型/],
  ['Agentic RL', /agentic (rl|reinforcement learning)|reinforcement learning (for|with|of) (\w+ )?agents|agent (rl|training environments?)|rl (environments?|rollouts?|training) for (\w+ )?agents|tool[ -]use reinforcement learning|智能体强化学习|智能体后训练/],
  ['RSI 与自改进', /recursiv(e|ely) self[ -]improv|self[ -]evolving (agents?|models?)|self[ -]improving (agents?|models?|ai|llms?)|automated (ai|ml) (research|r&d)|ai (research (automation|acceleration)|self[ -]improvement)|research acceleration|darwin g[oö]del machine|递归自我改进|递归自改进|自动化 ai 研究|自进化智能体/],
  ['推理工程', /inference|model serving|\bdecoding\b|kv[ -]?cache|prefill|continuous batching|speculative decoding|\bttft\b|\btpot\b|tensorrt|\bvllm\b|\bsglang\b|推理工程|推理加速|推理优化|推理服务|推理部署|量化部署/],
  ['预训练与数据', /pre[ -]?train|training (data|corpus|dataset|recipe)|synthetic data|data (curation|mixture)|scaling laws?|预训练|合成数据|训练数据|数据配比/],
  ['模型发布', new RegExp(`model card|system card|new model|deprecat|\\b(${MODEL_NAMES})[- ]?(\\d|mini\\b|nano\\b|pro\\b|flash\\b|large\\b|small\\b|medium\\b|opus\\b|sonnet\\b|haiku\\b|turbo\\b|oss\\b)|\\b(${MODEL_NAMES})(?: (?!to\\b|for\\b|in\\b|on\\b|at\\b|and\\b|is\\b|with\\b|by\\b)[a-z]+)? \\d{1,2}(?:\\.\\d+)?(?![\\d,])|^(introducing|announcing|meet|releasing|launching)\\b.*\\bmodels?\\b`)],
  ['对齐与安全', /alignment|misalign|\bsafety\b|safeguard|jailbreak|red[- ]team|sabotage|decepti|scheming|responsible scaling|\brsp\b|poison|sycophan|model welfare|persona|honesty|prompt injection|\bcyber|vulnerabilit|exploit|catastrophic|misuse|self-replicat|watermark|responsible ai|preparedness/],
  ['可解释性', /interpretab|circuit|monosemantic|superposition|autoencoder|introspect|attribution graph|neurons?\b|tracing the thoughts|steering|residual stream|transformer circuits|dictionary learning|distributed representations|golden gate|mechanistic/],
  ['评测', /\bevals?\b|evaluation|evaluating|benchmark|swe-bench|browsecomp|terminal-bench|third-party testing|leaderboard|\barena\b|基准测试|评测/],
  ['上下文与记忆', /context window|context engineering|\bcontext\b|retrieval|\brag\b|\bmemory\b|prompt engineering|prompt caching|long context|embeddings?\b|vector (database|search|store)/],
  ['AI Infra', /inference|infrastructure|\btpus?\b|\bgpus?\b|trainium|accelerators?\b|accelerated computing|\bchips?\b|data ?cent(er|re)s?|\bcompute\b|gigawatts?|\benergy\b|electricity|latency|throughput|postmortem|outage|\bserving\b|kernels?\b|distributed training|clusters?\b|batch(es)? api|prompt caching|rate limits?|usage limits|\brust\b|messages api|source control|version control|confidential (inference|computing)|trusted vms?|model weights|\bcuda\b|triton|quantiz|speculative decoding|kv[- ]?cache|mixture[- ]of[- ]experts|\bmoe\b|tensorrt|\bnccl\b|vllm|sglang|disaggregat|flash ?attention|\bfp(4|8)\b|nvfp4|blackwell|hopper|\b[hb]\d00\b|gb[23]00|\blpu\b|wafer|\bwse\b|nvlink|infiniband|tokens? per second|scal(e|ing) (training|inference)|autoscal|cold start|deploy(ing|ment)? (models?|llms?)/],
  ['大模型研究', /language models?|\bllms?\b|scaling laws?|model behavior|frontier models?|foundation models?|pretrain|\bai models?\b|neural network|multimodal|reasoning models?|diffusion models?|world models?|vision[- ]language|open[- ]weights?|tokeniz|transformers?\b|attention mechanism|deep learning|machine learning research/]
];

const OFF_TOPIC_TITLE = /\b(partners?|partnerships?|alliance|customers?|joins|named|educators?|healthcare|life sciences|department of|action plan|diffusion rule|legal protections|appoint(s|ed)?|hires?|hiring|careers?|offices?|expands?|expansion|expanding|funding|raises|series [a-h]|valuation|government|policy|elections?|econom(y|ic|ics)|education|universit(y|ies)|nonprofits?|philanthropy|acquires|acquisition|deal|chooses|board|ceo|cfo|cto|ciso|managing director|general manager|ipo|s-1|pledge|mou|grants?|donat(e|ion)|statement|summit|regulation|national security|defense|fedramp|gsa|usage policy|consumer terms|webinar|meetup|hackathon|newsletter|podcast|award(s|ed)?|recap|highlights|year in review|spotlight|welcom(e|es|ing))\b/i;

// Topic hints that are only reliable in titles (summaries mention "tools" everywhere).
const TITLE_HINTS = {
  Agent: /\btools?\b|cowork|plugins?\b|connectors?\b|structured outputs/,
  '模型发布': new RegExp(`^introducing (${MODEL_NAMES})$`)
};

// Corporate news that stays excluded even when the title mentions a topic ("raises $650M to scale inference").
const CORPORATE_NEWS = /\b(raises|raised|series [a-h]|valuation|funding round|acquires|acquired|acquisition|appoints|appointed|joins (the )?board|hires)\b|\bis now (a )?part of\b|\bjoins (spacex|openai|anthropic|google|meta|nvidia|microsoft)\b/i;

const customerStory = self => new RegExp(`^how (?!we\\b|to\\b|ai\\b|our\\b|i\\b|you\\b|llms?\\b|agents?\\b|models?\\b|(${self})\\b)\\S.*\\b(use|uses|used|using|turned|turns|build|builds|built|scale|scales|scaled|deploy|deploys|deployed|put|puts|cut|cuts|ship|ships|shipped|power|powers|powered|accelerat\\w*|transform\\w*|achiev\\w*|reduc\\w*|boost\\w*|sav\\w*)\\b|\\b(customer stor(y|ies)|case study)\\b`, 'i');

export function makeClassifier(company) {
  const isCustomerStory = customerStory(company.self || '(?!)');
  const keepAll = company.keepAll || {};
  return ({ title, summary, url, source }) => {
    const lowerTitle = title.toLowerCase();
    const lowerSummary = (summary || '').toLowerCase();
    const path = new URL(url).pathname.replace(/\/$/, '').split('/').pop();
    let slug = path;
    try { slug = decodeURIComponent(path); } catch { /* Keep malformed escapes as text. */ }
    slug = slug.toLowerCase().replace(/[-_]/g, ' ');
    const text = `${lowerTitle} ${lowerSummary} ${slug}`;
    if (CORPORATE_NEWS.test(title)) return [];
    const topics = TOPICS
      .filter(([name, re]) => re.test(name === '模型发布' ? `${lowerTitle} ${lowerSummary.slice(0, 200)}` : text) || TITLE_HINTS[name]?.test(lowerTitle))
      .map(([name]) => name);
    if (/智能体|工具调用|代理工程/.test(text) && !topics.includes('Agent')) topics.push('Agent');
    if (topics.includes('Agent') && /\bagent(s|ic)?\b.{0,120}\b(reinforcement learning|\brl\b|grpo|rlvr)\b|\b(reinforcement learning|\brl\b|grpo|rlvr)\b.{0,120}\bagent(s|ic)?\b/.test(text) && !topics.includes('Agentic RL')) {
      topics.push('Agentic RL');
    }
    if (topics.includes('Agentic RL') && !topics.includes('后训练与 RL')) topics.push('后训练与 RL');
    if (topics.includes('推理工程') && !topics.includes('AI Infra')) topics.push('AI Infra');
    if (keepAll[source]) return topics.length ? topics : [keepAll[source]];
    if (isCustomerStory.test(title)) return [];
    if (company.requireAI && !AI_CONTEXT.test(text) && !topics.some(t => ['Agentic RL', 'RSI 与自改进', '后训练与 RL', '预训练与数据'].includes(t))) return [];
    if (OFF_TOPIC_TITLE.test(title) && !TOPICS.some(([, re]) => re.test(lowerTitle))) return [];
    const fallback = typeof company.defaultTopic === 'object' ? company.defaultTopic[source] : company.defaultTopic;
    if (!topics.length && fallback) return [fallback];
    return topics;
  };
}
