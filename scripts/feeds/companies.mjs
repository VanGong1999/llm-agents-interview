// Source types:
//   rss      – feed items carry title/date/summary; `paged` follows WordPress `?paged=N`
//   wp       – WordPress REST API (`/wp-json/wp/v2/posts`), optionally limited to category ids
//   sitemap  – article URLs matched by `include`; metadata comes from each article page
//   listing  – HTML index paginated through `{n}`; article URLs matched by `link`
//   anthropic – engineering listing payload + anthropic.com / claude.com sitemaps
// `keepAll` maps source labels whose posts are always kept to the topic used when no rule matches.
// `defaultTopic` (a topic, or a map by source label) applies to unmatched posts that pass the off-topic filters.
// `requireAI` drops posts that never mention AI (for general engineering blogs).
// `badSummary` matches site-wide meta descriptions; those pages use their first paragraph instead.
// `concurrency` lowers parallel page fetches for sites that rate-limit.

const blogSlug = (host, path) => new RegExp(`^https://${host.replace(/\./g, '\\.')}/${path}/[A-Za-z0-9._-]+/?$`);
const datedPath = url => new URL(url).pathname.match(/\/(\d{4}\/\d{2}\/\d{2})\//)?.[1];
const deepseekDate = url => {
  const digits = new URL(url).pathname.match(/\/news(\d{4}|\d{6})\/?$/)?.[1];
  if (!digits) return '';
  const yearAndDate = digits.length === 4 ? `2024${digits}` : `20${digits}`;
  return `${yearAndDate.slice(0, 4)}-${yearAndDate.slice(4, 6)}-${yearAndDate.slice(6)}`;
};

export const GROUPS = {
  model: '模型公司与实验室',
  agent: 'Agent 与编程',
  infra: 'AI Infra',
  researcher: '研究员与工程作者'
};

export const COMPANIES = [
  {
    id: 'anthropic', name: 'Anthropic', country: '美国', group: 'model', homepage: 'https://www.anthropic.com',
    self: 'anthropic|claude', keepAll: { Engineering: 'Agent' },
    sources: [{ type: 'anthropic' }]
  },
  {
    id: 'openai', name: 'OpenAI', country: '美国', group: 'model', homepage: 'https://openai.com/news/',
    self: 'openai|chatgpt|codex|gpt', keepAll: { Engineering: 'Agent', Research: '大模型研究', Publication: '大模型研究' },
    sources: [{
      type: 'rss', url: 'https://openai.com/news/rss.xml', label: 'News', useCategory: true,
      categoryAliases: { 'Safety and Alignment': 'Safety & Alignment', Webinar: 'Webinars' }
    }]
  },
  {
    id: 'deepmind', name: 'Google DeepMind', country: '美国 / 英国', group: 'model', homepage: 'https://deepmind.google/discover/blog/',
    self: 'google|deepmind|gemini', keepAll: { '论文': '大模型研究' }, defaultTopic: { 'DeepMind Blog': '大模型研究' }, requireAI: true,
    sources: [
      { type: 'sitemap', url: 'https://deepmind.google/sitemap.xml', include: blogSlug('deepmind.google', 'blog'), label: 'DeepMind Blog' },
      { type: 'sitemap', url: 'https://deepmind.google/sitemap.xml', include: /^https:\/\/deepmind\.google\/research\/publications\/\d+\/?$/, label: '论文' },
      { type: 'sitemap', url: 'https://research.google/sitemap_main.xml', include: blogSlug('research.google', 'blog'), label: 'Google Research' }
    ]
  },
  {
    id: 'meta', name: 'Meta AI', country: '美国', group: 'model', homepage: 'https://ai.meta.com/blog/',
    self: 'meta|llama|pytorch', defaultTopic: { 'Meta AI Blog': '大模型研究' }, requireAI: true,
    sources: [
      { type: 'listing', url: 'https://ai.meta.com/blog/?page={n}', link: /https:\\?\/\\?\/ai\.meta\.com\\?\/blog\\?\/([a-z0-9-]+)\\?\//g, base: 'https://ai.meta.com/blog/', label: 'Meta AI Blog' },
      // ml-applications, ai-research, core-infra, data-center-engineering, data-infrastructure, production-engineering
      { type: 'wp', api: 'https://engineering.fb.com/wp-json/wp/v2/posts', categories: [72, 73, 64, 69, 65, 67], label: 'Engineering at Meta' }
    ]
  },
  {
    id: 'microsoft', name: 'Microsoft Research', country: '美国', group: 'model', homepage: 'https://www.microsoft.com/en-us/research/blog/',
    self: 'microsoft|phi|azure', requireAI: true,
    sources: [{ type: 'wp', api: 'https://www.microsoft.com/en-us/research/wp-json/wp/v2/posts', label: 'Research Blog' }]
  },
  {
    id: 'xai', name: 'xAI', country: '美国', group: 'model', homepage: 'https://spacexsi.com/news',
    self: 'xai|grok|spacex', note: 'x.ai/news 已整体迁移至 spacexsi.com/news',
    sources: [{ type: 'sitemap', url: 'https://spacexsi.com/sitemap.xml', include: blogSlug('spacexsi.com', 'news'), label: 'News' }]
  },
  {
    id: 'mistral', name: 'Mistral AI', country: '法国', group: 'model', homepage: 'https://mistral.ai/news/',
    self: 'mistral|le chat',
    sources: [{ type: 'sitemap', url: 'https://mistral.ai/sitemap-index.xml', include: blogSlug('mistral.ai', 'news'), label: 'News' }]
  },
  {
    id: 'ai2', name: 'Ai2（Allen Institute for AI）', country: '美国', group: 'model', homepage: 'https://allenai.org/blog',
    self: 'ai2|allen|olmo|tülu|tulu|molmo',
    sources: [{ type: 'sitemap', url: 'https://allenai.org/sitemap.xml', include: blogSlug('allenai.org', 'blog'), label: 'Blog' }]
  },
  {
    id: 'thinkingmachines', name: 'Thinking Machines Lab', country: '美国', group: 'model', homepage: 'https://thinkingmachines.ai/blog/',
    self: 'thinking machines|tinker', keepAll: { Connectionism: '大模型研究' }, defaultTopic: '大模型研究',
    sources: [
      { type: 'sitemap', url: 'https://thinkingmachines.ai/sitemap.xml', include: blogSlug('thinkingmachines.ai', 'blog'), label: 'Connectionism' },
      { type: 'sitemap', url: 'https://thinkingmachines.ai/sitemap.xml', include: blogSlug('thinkingmachines.ai', 'news'), label: 'News' }
    ]
  },
  {
    id: 'cursor', name: 'Cursor', country: '美国', group: 'agent', homepage: 'https://cursor.com/blog',
    self: 'cursor|anysphere', defaultTopic: 'Agent',
    sources: [{ type: 'sitemap', url: 'https://cursor.com/sitemap.xml', include: blogSlug('cursor.com', 'blog'), label: 'Blog' }]
  },
  {
    id: 'cognition', name: 'Cognition（Devin / Windsurf）', country: '美国', group: 'agent', homepage: 'https://cognition.com/blog',
    self: 'cognition|devin|windsurf', defaultTopic: 'Agent',
    sources: [{ type: 'sitemap', url: 'https://cognition.ai/sitemap.xml', include: blogSlug('cognition.com', 'blog'), label: 'Blog' }]
  },
  {
    id: 'github', name: 'GitHub Copilot', country: '美国', group: 'agent', homepage: 'https://github.blog/ai-and-ml/',
    self: 'github|copilot', keepAll: { 'AI & ML': 'Agent' }, requireAI: true,
    sources: [
      { type: 'sitemap', url: 'https://github.blog/sitemap.xml', include: /^https:\/\/(blog\.github\.com|github\.blog)\/ai-and-ml\/([a-z0-9-]+\/)?[a-z0-9-]+\/$/, label: 'AI & ML' },
      { type: 'sitemap', url: 'https://github.blog/sitemap.xml', include: /^https:\/\/(blog\.github\.com|github\.blog)\/engineering\/[a-z0-9-]+\/[a-z0-9-]+\/$/, label: 'Engineering' }
    ]
  },
  {
    id: 'langchain', name: 'LangChain', country: '美国', group: 'agent', homepage: 'https://www.langchain.com/blog',
    self: 'langchain|langgraph|langsmith', defaultTopic: 'Agent',
    sources: [{ type: 'sitemap', url: 'https://www.langchain.com/sitemap.xml', include: blogSlug('www.langchain.com', 'blog'), label: 'Blog' }]
  },
  {
    id: 'factory', name: 'Factory', country: '美国', group: 'agent', homepage: 'https://factory.com/news',
    self: 'factory|droids?', defaultTopic: 'Agent',
    sources: [
      { type: 'sitemap', url: 'https://factory.ai/sitemap.xml', include: blogSlug('factory.com', 'news'), label: 'News' },
      { type: 'sitemap', url: 'https://factory.ai/sitemap.xml', include: blogSlug('factory.com', 'articles'), label: 'Articles' }
    ]
  },
  {
    id: 'replit', name: 'Replit', country: '美国', group: 'agent', homepage: 'https://replit.com/blog',
    self: 'replit', concurrency: 2, requireAI: true,
    sources: [{ type: 'sitemap', url: 'https://replit.com/sitemap.xml', include: blogSlug('replit.com', 'blog'), label: 'Blog' }]
  },
  {
    id: 'sierra', name: 'Sierra', country: '美国', group: 'agent', homepage: 'https://sierra.ai/blog',
    self: 'sierra', defaultTopic: 'Agent',
    sources: [
      { type: 'sitemap', url: 'https://sierra.ai/sitemap.xml', include: blogSlug('sierra.ai', 'blog'), label: 'Blog' },
      { type: 'sitemap', url: 'https://sierra.ai/sitemap.xml', include: blogSlug('sierra.ai', 'resources/research'), label: 'Research' }
    ]
  },
  {
    id: 'perplexity', name: 'Perplexity', country: '美国', group: 'agent', homepage: 'https://www.perplexity.ai/hub',
    self: 'perplexity|comet', defaultTopic: 'Agent',
    sources: [{ type: 'sitemap', url: 'https://www.perplexity.ai/sitemap.xml', include: /^https:\/\/www\.perplexity\.ai\/hub\/(?:blog|technical)\/[a-z0-9-]+\/?$/, label: 'Hub' }]
  },
  {
    id: 'nvidia', name: 'NVIDIA Technical Blog', country: '美国', group: 'infra', homepage: 'https://developer.nvidia.com/blog/',
    self: 'nvidia|cuda|tensorrt|nemotron|nim', requireAI: true,
    sources: [{ type: 'wp', api: 'https://developer.nvidia.com/blog/wp-json/wp/v2/posts', label: 'Technical Blog' }]
  },
  {
    id: 'huggingface', name: 'Hugging Face', country: '美国', group: 'infra', homepage: 'https://huggingface.co/blog',
    self: 'hugging ?face|transformers', concurrency: 2, badSummary: /^We’re on a journey to advance and democratize/,
    sources: [
      { type: 'huggingface', url: 'https://raw.githubusercontent.com/huggingface/blog/main/_blog.yml', label: 'Blog' },
      { type: 'rss', url: 'https://huggingface.co/blog/feed.xml', label: 'Blog', fetchPages: true }
    ]
  },
  {
    id: 'together', name: 'Together AI', country: '美国', group: 'infra', homepage: 'https://www.together.ai/blog',
    self: 'together', defaultTopic: 'AI Infra',
    sources: [{ type: 'sitemap', url: 'https://www.together.ai/sitemap.xml', include: blogSlug('www.together.ai', 'blog'), label: 'Blog' }]
  },
  {
    id: 'fireworks', name: 'Fireworks AI', country: '美国', group: 'infra', homepage: 'https://fireworks.ai/blog',
    self: 'fireworks', defaultTopic: 'AI Infra', keepAll: { Research: 'AI Infra' },
    sources: [
      { type: 'sitemap', url: 'https://fireworks.ai/sitemap.xml', include: blogSlug('fireworks.ai', 'blog'), label: 'Blog' },
      { type: 'sitemap', url: 'https://fireworks.ai/sitemap.xml', include: blogSlug('fireworks.ai', 'research'), label: 'Research' }
    ]
  },
  {
    id: 'modal', name: 'Modal', country: '美国', group: 'infra', homepage: 'https://modal.com/blog',
    self: 'modal', defaultTopic: 'AI Infra',
    sources: [{ type: 'sitemap', url: 'https://modal.com/sitemap.xml', include: blogSlug('modal.com', 'blog'), label: 'Blog' }]
  },
  {
    id: 'baseten', name: 'Baseten', country: '美国', group: 'infra', homepage: 'https://www.baseten.co/blog/',
    self: 'baseten|truss', defaultTopic: 'AI Infra',
    sources: [{ type: 'sitemap', url: 'https://www.baseten.co/sitemap.xml', include: blogSlug('www.baseten.co', 'blog'), label: 'Blog' }]
  },
  {
    id: 'groq', name: 'Groq', country: '美国', group: 'infra', homepage: 'https://groq.com/blog',
    self: 'groq|lpu', defaultTopic: 'AI Infra',
    sources: [
      { type: 'sitemap', url: 'https://groq.com/sitemap.xml', include: blogSlug('groq.com', 'blog'), label: 'Blog' },
      { type: 'sitemap', url: 'https://groq.com/sitemap.xml', include: blogSlug('groq.com', 'newsroom'), label: 'Newsroom' }
    ]
  },
  {
    id: 'cerebras', name: 'Cerebras', country: '美国', group: 'infra', homepage: 'https://www.cerebras.ai/blog',
    self: 'cerebras|wse', defaultTopic: 'AI Infra', badSummary: /^Cerebras powers the world/,
    sources: [{ type: 'sitemap', url: 'https://www.cerebras.ai/sitemap.xml', include: blogSlug('www.cerebras.ai', 'blog'), label: 'Blog' }]
  },
  {
    id: 'vllm', name: 'vLLM', country: '美国（开源）', group: 'infra', homepage: 'https://vllm.ai/blog',
    self: 'vllm', keepAll: { Blog: 'AI Infra' }, defaultTopic: 'AI Infra',
    sources: [{ type: 'sitemap', url: 'https://vllm.ai/sitemap.xml', include: blogSlug('vllm.ai', 'blog'), label: 'Blog' }]
  },
  {
    id: 'lmsys', name: 'LMSYS / SGLang', country: '美国（开源）', group: 'infra', homepage: 'https://www.lmsys.org/blog',
    self: 'lmsys|sglang|chatbot arena|vicuna', keepAll: { Blog: 'AI Infra' }, defaultTopic: 'AI Infra',
    sources: [{ type: 'sitemap', url: 'https://www.lmsys.org/sitemap.xml', include: blogSlug('www.lmsys.org', 'blog'), label: 'Blog' }]
  },
  // Personal blogs: focused writers keep every post; generalists use `requireAI` to drop life / career posts.
  {
    id: 'lilianweng', name: '翁荔 Lilian Weng', country: '美国', group: 'researcher', homepage: 'https://lilianweng.github.io/',
    self: "lil'?log|lilian weng", keepAll: { "Lil'Log": '大模型研究' },
    note: 'Thinking Machines Lab 联合创始人，前 OpenAI 安全系统负责人',
    sources: [{ type: 'rss', url: 'https://lilianweng.github.io/index.xml', label: "Lil'Log" }]
  },
  {
    id: 'karpathy', name: 'Andrej Karpathy', country: '美国', group: 'researcher', homepage: 'https://karpathy.bearblog.dev/',
    // github.io repeats one site-wide description and Bear Blog ones are one-liners, so summaries always come from the first paragraph.
    // His AI essays rarely use AI keywords, so everything is kept and known life / tooling posts are excluded by slug.
    self: 'karpathy', badSummary: /^/,
    keepAll: { 'Bear Blog': '大模型研究', 'karpathy.github.io': '大模型研究' },
    note: 'Eureka Labs 创始人，OpenAI 创始成员，前 Tesla AI 负责人',
    sources: [
      {
        type: 'sitemap', url: 'https://karpathy.bearblog.dev/sitemap.xml', label: 'Bear Blog',
        include: /^https:\/\/karpathy\.bearblog\.dev\/[a-z0-9-]+\/$/,
        exclude: /\/(now|hacker-tube|chemical-hygiene|digital-hygiene|finding-the-best-sleep-tracker|the-append-and-review-note|i-love-calculator)\/$/
      },
      {
        type: 'listing', url: 'https://karpathy.github.io/', base: 'https://karpathy.github.io/', label: 'karpathy.github.io',
        link: /href="\/(\d{4}\/\d{2}\/\d{2}\/(?!blockchain|biohacking-lite|medium|phd|quantifying-productivity|switching-to-jekyll|quantifying-hacker-news|chrome-extension-programming)[^"/]+)\/"/g
      }
    ]
  },
  {
    id: 'chiphuyen', name: 'Chip Huyen', country: '美国', group: 'researcher', homepage: 'https://huyenchip.com/blog/',
    self: 'chip huyen|huyenchip', requireAI: true, defaultTopic: '大模型研究', badSummary: /^\[[^\]]*(thread|discussion)[^\]]*\]/i,
    note: '《AI Engineering》《Designing ML Systems》作者，前 NVIDIA、Snorkel AI',
    sources: [{ type: 'sitemap', url: 'https://huyenchip.com/sitemap.xml', include: /^https:\/\/huyenchip\.com\/\d{4}\/\d{2}\/\d{2}\/[^/]+\.html$/, label: 'Blog' }]
  },
  {
    id: 'simonw', name: 'Simon Willison', country: '英国', group: 'researcher', homepage: 'https://simonwillison.net/',
    self: "simon willison(’s|'s)? weblog", requireAI: true, defaultTopic: '大模型研究',
    note: 'Django 联合作者，Datasette / LLM CLI 作者；只收长文 entries',
    sources: [
      { type: 'rss', url: 'https://simonwillison.net/atom/entries/', label: 'Weblog' },
      { type: 'yearly', url: 'https://simonwillison.net/{year}/', start: 2017, include: /^https:\/\/simonwillison\.net\/\d{4}\/[A-Za-z]{3}\/\d{1,2}\/[\w-]+\/$/, label: 'Weblog' }
    ]
  },
  {
    id: 'raschka', name: 'Sebastian Raschka', country: '美国', group: 'researcher', homepage: 'https://magazine.sebastianraschka.com/',
    self: 'ahead of ai|sebastian raschka', keepAll: { 'Ahead of AI': '大模型研究' }, concurrency: 2,
    note: '《Build a Large Language Model (From Scratch)》作者，前 Lightning AI',
    sources: [
      { type: 'rss', url: 'https://magazine.sebastianraschka.com/feed', label: 'Ahead of AI' },
      { type: 'sitemap', url: 'https://magazine.sebastianraschka.com/sitemap.xml', include: /^https:\/\/magazine\.sebastianraschka\.com\/p\/[a-z0-9-]+$/, label: 'Ahead of AI' }
    ]
  },
  {
    id: 'lambert', name: 'Nathan Lambert', country: '美国', group: 'researcher', homepage: 'https://www.interconnects.ai/',
    self: 'interconnects', keepAll: { Interconnects: '后训练与 RL' }, concurrency: 2,
    note: 'Ai2 后训练负责人（Tülu / OLMo），《RLHF Book》作者',
    sources: [
      { type: 'rss', url: 'https://www.interconnects.ai/feed', label: 'Interconnects' },
      { type: 'sitemap', url: 'https://www.interconnects.ai/sitemap.xml', include: /^https:\/\/www\.interconnects\.ai\/p\/[a-z0-9-]+$/, label: 'Interconnects' }
    ]
  },
  {
    id: 'eugeneyan', name: 'Eugene Yan', country: '美国', group: 'researcher', homepage: 'https://eugeneyan.com/',
    // Only posts matching a topic rule: the AI keyword check misses evals / finetuning, and RecSys or career posts have no fallback.
    self: 'eugene yan',
    note: 'Anthropic 技术团队成员，前 Amazon 应用科学家，长期写 RecSys 与 LLM 工程',
    sources: [{ type: 'rss', url: 'https://eugeneyan.com/rss/', label: 'Blog' }]
  },
  {
    id: 'jasonwei', name: 'Jason Wei', country: '美国', group: 'researcher', homepage: 'https://www.jasonwei.net/blog',
    self: 'jason wei', requireAI: true, defaultTopic: '大模型研究',
    note: 'Chain-of-Thought 论文一作，前 OpenAI、Google Brain',
    sources: [{ type: 'rss', url: 'https://www.jasonwei.net/blog?format=rss', label: 'Blog' }]
  },
  {
    id: 'hamel', name: 'Hamel Husain', country: '美国', group: 'researcher', homepage: 'https://hamel.dev/',
    self: 'hamel', requireAI: true, defaultTopic: '评测',
    note: 'LLM 评测与 AI 工程顾问，前 GitHub ML 工程师',
    sources: [{ type: 'sitemap', url: 'https://hamel.dev/sitemap.xml', include: /^https:\/\/hamel\.dev\/blog\/posts\/[a-z0-9-]+\/index\.html$/, label: 'Blog' }]
  },
  {
    id: 'yaoshunyu', name: '姚顺雨 Shunyu Yao', country: '美国', group: 'researcher', homepage: 'https://ysymyth.github.io/blog/',
    self: 'shunyu yao', requireAI: true, defaultTopic: 'Agent',
    note: 'ReAct / Tree of Thoughts / SWE-agent 作者，前 OpenAI 研究员',
    sources: [{ type: 'rss', url: 'https://ysymyth.github.io/feed.xml', label: 'Blog' }]
  },
  {
    id: 'sujianlin', name: '苏剑林（科学空间）', country: '中国', group: 'researcher', homepage: 'https://kexue.fm/',
    self: '科学空间|scientific spaces', keepAll: { '科学空间': '大模型研究' },
    note: 'RoPE 旋转位置编码作者，月之暗面研究员；RSS 只提供最近文章，历史页面拒绝自动请求',
    sources: [{ type: 'rss', url: 'https://kexue.fm/feed', label: '科学空间' }]
  },
  {
    id: 'colah', name: 'Chris Olah', country: '美国', group: 'researcher', homepage: 'https://colah.github.io/',
    self: "colah'?s blog", keepAll: { Blog: '可解释性' }, badSummary: /^/,
    note: 'Anthropic 联合创始人，机械可解释性研究开创者，Distill 创办人',
    sources: [{ type: 'listing', url: 'https://colah.github.io/', link: /href="(?:\.\/)?((?:posts|notes)\/(?!2020-05-University|2015-02-DataList)[A-Za-z0-9-]+)\/"/g, base: 'https://colah.github.io/', label: 'Blog' }]
  },
  {
    id: 'alammar', name: 'Jay Alammar', country: '美国', group: 'researcher', homepage: 'https://jalammar.github.io/',
    self: 'jay alammar|language models (&|&amp;|and) co', keepAll: { Blog: '大模型研究', 'Language Models & Co.': '大模型研究' },
    note: '《The Illustrated Transformer》作者，Cohere 工程总监',
    sources: [
      { type: 'sitemap', url: 'https://jalammar.github.io/sitemap.xml', include: /^https?:\/\/jalammar\.github\.io\/(?!404\/|about\/|moving_to_substack\/)[A-Za-z0-9_-]+\/$/, label: 'Blog' },
      { type: 'sitemap', url: 'https://newsletter.languagemodels.co/sitemap.xml', include: /^https:\/\/newsletter\.languagemodels\.co\/p\/[a-z0-9-]+$/, label: 'Language Models & Co.' }
    ]
  },
  {
    id: 'philschmid', name: 'Philipp Schmid', country: '德国', group: 'researcher', homepage: 'https://www.philschmid.de/',
    self: 'philschmid|philipp schmid', keepAll: { Blog: '大模型研究' },
    note: 'Google DeepMind 开发者关系，前 Hugging Face 技术负责人',
    sources: [{ type: 'rss', url: 'https://www.philschmid.de/rss', label: 'Blog' }]
  },
  {
    id: 'deepseek', name: 'DeepSeek 深度求索', country: '中国', group: 'model', homepage: 'https://www.deepseek.com/',
    self: 'deepseek', defaultTopic: '大模型研究',
    sources: [{ type: 'sitemap', url: 'https://api-docs.deepseek.com/sitemap.xml', include: /^https:\/\/api-docs\.deepseek\.com\/news\/news\w+\/?$/, dateFromUrl: deepseekDate, revisitIgnored: true, label: '官方技术公告' }]
  },
  {
    id: 'qwen', name: 'Qwen 通义千问', country: '中国', group: 'model', homepage: 'https://qwenlm.github.io/blog/',
    self: 'qwen|通义千问', defaultTopic: '大模型研究',
    sources: [
      { type: 'rss', url: 'https://qwenlm.github.io/blog/index.xml', label: 'Blog' },
      { type: 'sitemap', url: 'https://qwenlm.github.io/en/sitemap.xml', include: blogSlug('qwenlm.github.io', 'blog'), label: 'Blog' }
    ]
  },
  {
    id: 'moonshot', name: 'Kimi（月之暗面）', country: '中国', group: 'model', homepage: 'https://www.kimi.com/en/blog/',
    self: 'kimi|moonshot', defaultTopic: '大模型研究',
    sources: [{ type: 'listing', url: 'https://www.kimi.com/en/blog/', include: blogSlug('www.kimi.com', 'en/blog'), revisitIgnored: true, label: '技术博客' }]
  },
  {
    id: 'minimax', name: 'MiniMax', country: '中国', group: 'model', homepage: 'https://www.minimax.io/blog',
    self: 'minimax', defaultTopic: '大模型研究',
    sources: [{ type: 'listing', url: 'https://www.minimax.io/blog', include: blogSlug('www.minimax.io', 'blog'), label: '技术博客' }]
  },
  {
    id: 'cohere', name: 'Cohere', country: '加拿大', group: 'model', homepage: 'https://cohere.com/blog',
    self: 'cohere|command', requireAI: true, defaultTopic: '大模型研究',
    sources: [{ type: 'sitemap', url: 'https://cohere.com/sitemap.xml', include: blogSlug('cohere.com', 'blog'), label: 'Blog' }]
  },
  {
    id: 'bair', name: 'Berkeley AI Research', country: '美国', group: 'model', homepage: 'https://bair.berkeley.edu/blog/',
    self: 'bair|berkeley', requireAI: true, defaultTopic: '大模型研究',
    sources: [
      { type: 'rss', url: 'https://bair.berkeley.edu/blog/feed.xml', label: 'BAIR Blog' },
      { type: 'listing', firstPage: 'https://bair.berkeley.edu/blog/', url: 'https://bair.berkeley.edu/blog/page{n}/', include: /^https:\/\/bair\.berkeley\.edu\/blog\/\d{4}\/\d{2}\/\d{2}\/[\w-]+\/$/, dateFromUrl: datedPath, label: 'BAIR Blog' }
    ]
  },
  {
    id: 'stanfordcrfm', name: 'Stanford CRFM', country: '美国', group: 'model', homepage: 'https://crfm.stanford.edu/blog.html',
    self: 'stanford|crfm', defaultTopic: '大模型研究',
    sources: [
      { type: 'rss', url: 'https://crfm.stanford.edu/feed.xml', label: 'CRFM Blog' },
      { type: 'listing', url: 'https://crfm.stanford.edu/blog.html', include: /^https:\/\/crfm\.stanford\.edu\/\d{4}\/\d{2}\/\d{2}\/[\w-]+\.html$/, dateFromUrl: datedPath, revisitIgnored: true, label: 'CRFM Blog' }
    ]
  },
  {
    id: 'cmuml', name: 'CMU Machine Learning', country: '美国', group: 'model', homepage: 'https://blog.ml.cmu.edu/',
    self: 'cmu|carnegie mellon', requireAI: true, defaultTopic: '大模型研究',
    sources: [{ type: 'wp', api: 'https://blog.ml.cmu.edu/wp-json/wp/v2/posts', label: 'ML Blog' }]
  },
  {
    id: 'pytorch', name: 'PyTorch', country: '开源项目', group: 'infra', homepage: 'https://pytorch.org/blog/',
    self: 'pytorch', defaultTopic: 'AI Infra',
    sources: [
      { type: 'rss', url: 'https://pytorch.org/blog/feed/', label: 'PyTorch Blog' },
      { type: 'listing', firstPage: 'https://pytorch.org/blog/', url: 'https://pytorch.org/blog/page/{n}/', include: blogSlug('pytorch.org', 'blog'), label: 'PyTorch Blog' }
    ]
  },
  {
    id: 'onnxruntime', name: 'ONNX Runtime', country: '开源项目', group: 'infra', homepage: 'https://onnxruntime.ai/blogs',
    self: 'onnx runtime', defaultTopic: '推理工程',
    sources: [{ type: 'sitemap', url: 'https://onnxruntime.ai/sitemap.xml', include: blogSlug('onnxruntime.ai', 'blogs'), label: 'Engineering' }]
  },
  {
    id: 'ollama', name: 'Ollama', country: '开源项目', group: 'infra', homepage: 'https://ollama.com/blog',
    self: 'ollama', defaultTopic: '推理工程',
    sources: [{ type: 'sitemap', url: 'https://ollama.com/sitemap.xml', include: blogSlug('ollama.com', 'blog'), label: 'Blog' }]
  },
  {
    id: 'awsml', name: 'AWS Machine Learning', country: '美国', group: 'infra', homepage: 'https://aws.amazon.com/blogs/machine-learning/',
    self: 'aws|amazon|sagemaker|bedrock', requireAI: true,
    sources: [{ type: 'rss', url: 'https://aws.amazon.com/blogs/machine-learning/feed/', label: 'ML Blog' }]
  },
  {
    id: 'langfuse', name: 'Langfuse', country: '开源项目', group: 'agent', homepage: 'https://langfuse.com/blog',
    self: 'langfuse', defaultTopic: '评测',
    sources: [{ type: 'sitemap', url: 'https://langfuse.com/sitemap-0.xml', include: blogSlug('langfuse.com', 'blog'), label: 'Blog' }]
  },
  {
    id: 'llamaindex', name: 'LlamaIndex', country: '美国', group: 'agent', homepage: 'https://www.llamaindex.ai/blog',
    self: 'llamaindex', defaultTopic: '上下文与记忆',
    sources: [{ type: 'listing', url: 'https://www.llamaindex.ai/blog?page={n}', include: blogSlug('www.llamaindex.ai', 'blog'), label: 'Blog' }]
  },
  {
    id: 'pinecone', name: 'Pinecone', country: '美国', group: 'infra', homepage: 'https://www.pinecone.io/blog/',
    self: 'pinecone', requireAI: true, defaultTopic: '上下文与记忆',
    sources: [{ type: 'sitemap', url: 'https://www.pinecone.io/sitemap.xml', include: blogSlug('www.pinecone.io', 'blog'), label: 'Blog' }]
  },
  {
    id: 'qdrant', name: 'Qdrant', country: '德国', group: 'infra', homepage: 'https://qdrant.tech/articles/',
    self: 'qdrant', requireAI: true, defaultTopic: '上下文与记忆',
    sources: [{ type: 'sitemap', url: 'https://qdrant.tech/sitemap.xml', include: blogSlug('qdrant.tech', 'articles'), label: '技术文章' }]
  },
  {
    id: 'timdettmers', name: 'Tim Dettmers', country: '美国', group: 'researcher', homepage: 'https://timdettmers.com/',
    self: 'tim dettmers', requireAI: true, defaultTopic: 'AI Infra',
    sources: [{ type: 'wp', api: 'https://timdettmers.com/wp-json/wp/v2/posts', label: 'Blog' }]
  },
  {
    id: 'jeremyjordan', name: 'Jeremy Jordan', country: '美国', group: 'researcher', homepage: 'https://www.jeremyjordan.me/',
    self: 'jeremy jordan', requireAI: true, defaultTopic: 'AI Infra',
    sources: [{ type: 'sitemap', url: 'https://www.jeremyjordan.me/sitemap-posts.xml', include: /^https:\/\/www\.jeremyjordan\.me\/[\w-]+\/$/, label: 'Blog' }]
  },
  {
    id: 'jasonliu', name: 'Jason Liu', country: '美国', group: 'researcher', homepage: 'https://jxnl.co/writing/',
    self: 'jason liu', requireAI: true, defaultTopic: '大模型研究',
    sources: [{ type: 'sitemap', url: 'https://jxnl.co/sitemap.xml', include: /^https:\/\/jxnl\.co\/writing\/\d{4}\/\d{2}\/\d{2}\/[\w-]+\/$/, dateFromUrl: datedPath, label: 'Writing' }]
  },
  {
    id: 'shreyashankar', name: 'Shreya Shankar', country: '美国', group: 'researcher', homepage: 'https://www.sh-reya.com/blog/',
    self: 'shreya shankar', requireAI: true, defaultTopic: '评测',
    sources: [{ type: 'listing', url: 'https://www.sh-reya.com/blog/', include: blogSlug('www.sh-reya.com', 'blog'), label: 'Blog' }]
  },
  {
    id: 'matthewmcateer', name: 'Matthew McAteer', country: '美国', group: 'researcher', homepage: 'https://matthewmcateer.me/blog/',
    self: 'matthew mcateer', requireAI: true, defaultTopic: '大模型研究',
    sources: [{ type: 'sitemap', url: 'https://matthewmcateer.me/sitemap.xml', include: blogSlug('matthewmcateer.me', 'blog'), label: 'Blog' }]
  },
  {
    id: 'answerai', name: 'Answer.AI', country: '美国', group: 'model', homepage: 'https://www.answer.ai/',
    self: 'answer.ai', defaultTopic: '大模型研究',
    sources: [{ type: 'rss', url: 'https://www.answer.ai/index.xml', label: 'Research Blog' }]
  },
  {
    id: 'fastai', name: 'fast.ai', country: '美国', group: 'model', homepage: 'https://www.fast.ai/',
    self: 'fast.ai', requireAI: true, defaultTopic: '大模型研究',
    sources: [{ type: 'sitemap', url: 'https://www.fast.ai/sitemap.xml', include: /^https:\/\/www\.fast\.ai\/posts\/[\w-]+\.html$/, label: 'Blog' }]
  },
  {
    id: 'distill', name: 'Distill', country: '研究出版物', group: 'model', homepage: 'https://distill.pub/',
    self: 'distill', keepAll: { Distill: '可解释性' },
    sources: [{ type: 'rss', url: 'https://distill.pub/rss.xml', label: 'Distill' }]
  },
  {
    id: 'pydantic', name: 'Pydantic AI', country: '开源项目', group: 'agent', homepage: 'https://pydantic.dev/articles',
    self: 'pydantic', requireAI: true, defaultTopic: 'Agent',
    sources: [{ type: 'sitemap', url: 'https://pydantic.dev/sitemap.xml', include: /^https:\/\/pydantic\.dev\/articles\/[\w-]+\/?$/, label: 'Engineering' }]
  },
  {
    id: 'yangsong', name: '宋飏 Yang Song', country: '美国', group: 'researcher', homepage: 'https://yang-song.net/',
    self: 'yang song', defaultTopic: '大模型研究',
    sources: [{ type: 'sitemap', url: 'https://yang-song.net/sitemap.xml', include: /^https:\/\/yang-song\.net\/blog\/\d{4}\/[\w-]+\/$/, revisitIgnored: true, label: 'Blog' }]
  },
  {
    id: 'databricks', name: 'Databricks', country: '美国', group: 'infra', homepage: 'https://www.databricks.com/blog/category/engineering',
    self: 'databricks|mosaicml|mlflow', requireAI: true,
    sources: [
      { type: 'listing', url: 'https://www.databricks.com/blog/category/engineering', include: blogSlug('www.databricks.com', 'blog'), label: 'Engineering' },
      { type: 'sitemap', url: 'https://www.databricks.com/blog-legacy-assets/sitemap/sitemap-0.xml', include: /^https:\/\/www\.databricks\.com\/blog\/[\w-]*(?:mlflow|mosaicml|model-serving|inference|fine-tun|llm|agent|ai-research|generative-ai|tensorrt|reinforcement|post-train)[\w-]*\/?$/i, label: 'AI 工程档案' }
    ]
  },
  {
    id: 'sakana', name: 'Sakana AI', country: '日本', group: 'model', homepage: 'https://sakana.ai/blog/?label=research',
    self: 'sakana ai', requireAI: true, defaultTopic: '大模型研究',
    sources: [{ type: 'listing', url: 'https://sakana.ai/blog/?label=research', include: /^https:\/\/sakana\.ai\/(?!ja\/|blog\/|careers\/|.*-careers\/|company-info\/|security-research-group\/|frontier-intelligence-group\/|applied-research-lab\/|api-platform\/|privacy[^/]*\/|terms[^/]*\/|.*-policy\/|defense\/)[a-z0-9-]+\/$/, label: 'Research Blog' }]
  },
  {
    id: 'metr', name: 'METR', country: '美国', group: 'model', homepage: 'https://metr.org/research/',
    self: 'metr', requireAI: true, defaultTopic: '评测',
    sources: [{ type: 'sitemap', url: 'https://metr.org/sitemap.xml', include: /^https:\/\/metr\.org\/(?:blog\/\d{4}-\d{2}-\d{2}-[\w-]+|evaluations\/[\w-]+)\/$/, label: 'Research & Evaluations' }]
  },
  {
    id: 'bytedanceseed', name: 'ByteDance Seed（字节跳动）', country: '中国', group: 'model', homepage: 'https://seed.bytedance.com/en/blog_list/foundation',
    self: 'seed|bytedance|doubao', defaultTopic: '大模型研究', badSummary: /^ByteDance Seed(?: Team)?[.!]?$/i,
    sources: [
      { type: 'seed', url: 'https://seed.bytedance.com/en/blog_list/foundation', label: 'Foundation Models' },
      { type: 'seed', url: 'https://seed.bytedance.com/en/blog_list/frontier-research', label: 'Frontier Research' }
    ]
  }
];
