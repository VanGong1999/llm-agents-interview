<div align="center">

# 工程切片 · Engineering Notes

**一个可检索、可部署、可追溯原文的中文 AI 工程知识库。**

收录课程讲义、公开演讲、工程实战、研究员博客和微信公众号离线存档。主题涵盖 Agent、MCP、Memory、RAG、Evals、AI Infra、推理工程、后训练、Agentic RL 与 RSI。

[![Build](https://github.com/VanGong1999/llm-agents-interview/actions/workflows/deploy.yml/badge.svg)](https://github.com/VanGong1999/llm-agents-interview/actions/workflows/deploy.yml)
[![Open the knowledge base](https://img.shields.io/badge/online-knowledge%20base-00d9ff)](https://vangong1999.github.io/llm-agents-interview/)
[![Content](https://img.shields.io/badge/content-source--attributed-orange)](#版权与来源)

**[打开在线知识库](https://vangong1999.github.io/llm-agents-interview/) · [浏览资料库](https://vangong1999.github.io/llm-agents-interview/library/) · [官方博客与研究员](https://vangong1999.github.io/llm-agents-interview/feeds/) · [grokbot 操作台](https://vangong1999.github.io/llm-agents-interview/grokbot/) · [提交补充](CONTRIBUTING.md)**

关注 [**X @huahua11022**](https://x.com/huahua11022)，和我一起读 AI Infra & AI Agent 最新实践和解读信息、拆解 Agent 工作流、复现模型实验。

</div>

## 首页预览

[![工程切片首页，展示仓库动态、资料入口、近期一手文章与主题分布](docs/assets/readme/home.png)](https://vangong1999.github.io/llm-agents-interview/)

截图取自 2026-12-10 的站点构建。资料数量和文章列表以站点当前版本为准。

## 功能指南

| 想做什么 | 从哪里开始 |
| --- | --- |
| 快速了解站点最近更新 | [首页](https://vangong1999.github.io/llm-agents-interview/)查看近期一手文章、GitHub 提交和主题分布。 |
| 学习一个工程专题 | 在[主题索引](https://vangong1999.github.io/llm-agents-interview/topics/)选择主题或细分标签，进入对应资料集。 |
| 找某家公司或研究员的旧文章 | 在[官方博客与研究员](#官方博客与研究员)使用来源和年份筛选，或从来源目录进入该作者或机构的档案。 |
| 跟进当天的工程资讯 | 在 [grokbot 操作台](#grokbot-操作台)查看必读、历史批次和每日详解。 |

### 首页与搜索

- **仓库动态**取自 GitHub 提交。首页可见时每 5 分钟刷新一次，GitHub 暂不可用时显示上次可用记录或构建时保存的记录。资料计数、主题分布与近期文章来自站点的构建数据，随部署更新。
- **全站搜索**通过顶部搜索框打开，也可以用 macOS 的 `⌘K` 或 Windows/Linux 的 `Ctrl+K`。Pagefind 为站内标题和正文建立索引。外部博客文章的标题、摘要和完整档案可以在博客栏目中单独检索。

### 资料库、主题与原文

- **[资料库](https://vangong1999.github.io/llm-agents-interview/library/)** 支持搜索标题、摘要和标签，按主题、难度和收藏筛选，并在卡片和列表间切换。主题、子标签、关键词和难度可写入 URL，便于分享筛选后的结果。
- **[主题索引](https://vangong1999.github.io/llm-agents-interview/topics/)** 覆盖 Agent 架构、工具、上下文与记忆、RAG、评测、安全、Harness、推理和训练等领域。点击主题或展开小标签，可以查看关联资料集与实际收录数量。
- **资料集与文档页**提供资料说明、来源引用和文档目录。Markdown 阅读页支持代码块、表格、图片和数学公式，部分资料集有可逐步浏览的交互图解。
- **[工程精华](https://vangong1999.github.io/llm-agents-interview/insights/)** 用于查看已编辑的工程方法、适用条件、权衡和验证路径，并跳回对应证据。可见条目随内容整理进度增加。
- **阅读记录**包括资料收藏和已读标记，存储在当前浏览器。可在资料库导出 JSON 或合并导入已有记录。顶栏的阅读降辉开关适合长时间阅读。

## 资料库里有什么

### 课程与系统资料

| 资料集 | 覆盖内容 |
| --- | --- |
| [CS329A 自我改进智能体](docs/01-course-packs/CS329A自我改进智能体/) | Test-time compute、验证器、反馈工具、多步规划、Agent 评测与自我改进 |
| [智能体工程小书](docs/01-course-packs/智能体工程小书/) | Agent loop、Tools、Context、Memory、Multi-agent、Safety、Evals |
| [斯坦福 Agent 工程课](docs/01-course-packs/斯坦福Agent工程课/) | LLM 原理、RAG、工具调用、编排、记忆、多智能体和 Agent 评测 |
| [卡内基梅隆 AI Agents](docs/01-course-packs/卡内基梅隆AI-Agents课程/) | Computer Use、监督微调、强化学习、Deep Research 与 Agent 安全 |
| [斯坦福 AI 编程课](docs/01-course-packs/斯坦福AI编程课/) | Coding Agent、Harness、MCP、Skills、后台 Agent 和软件工厂 |
| [哈佛 Agent 系统课](docs/01-course-packs/哈佛Agent系统课/) | Claude Code、多智能体、上下文、记忆、GPU、KV Cache 和 Serving |
| [唐杰清华《高级机器学习》](docs/01-course-packs/唐杰智谱高级机器学习/) | Scaling、涌现、数据配方、示范学习、RLVR、推理经济学 |
| [姚顺雨公开讲话](docs/01-course-packs/姚顺雨公开讲话/) | AGI、AI for Science、Agent、Hyra、模型评测、自动实验室 |

此外还有硬核智能体工程、Hugging Face 后训练 Agent、Vizuara Harness 工作坊、Agent Memory 视频笔记、Agentic RL、Agent 产品文章、始终在线 Agent、Agent 产品雄心、浏览器自动化方案和 James Zhu 造 Benchmark 系列等资料集。

### 微信公众号离线存档

`wechat-articles/` 保存了 6 个专题、64 篇文章、2,134 张原始分辨率配图和 gzip HTML 快照，包含抓取、拆分、发布、校验和索引脚本。它既能作为离线阅读备份，也能作为资料发布流水线的示例。

## 官方博客与研究员

在 `/feeds/` 切换「技术精选」和「全部文章」，检索标题、摘要与来源，并按专题、来源类型、作者或机构、发布时间筛选。精选项会显示架构实现、实验指标或复现实践等入选依据。文章标题链接到发布方原文，来源名称链接到该机构或作者的收录档案。

来源目录列出公司、实验室、开源项目和研究作者，以及各自的收录篇数、日期范围和采集状态。采集清单集中维护在 [companies.mjs](scripts/feeds/companies.mjs)。

[采集工作流](.github/workflows/update-feeds.yml) 在默认分支上每天北京时间 09:23 运行，周日遍历可访问的历史档案。工作流也支持手动指定来源 ID 和开启历史回补。公开站点仅提供近期 RSS 时，收录范围取决于其公开档案与已有快照。

```sh
npm run fetch:feeds -- --company=qwen,deepseek --backfill
npm run fetch:feeds -- --offline
npm run validate
```

## grokbot 操作台

[![grokbot 桌面操作台，显示 2026-12-10 的 11 条链接、必读卡片与今日详解入口](docs/assets/readme/grokbot.png)](https://vangong1999.github.io/llm-agents-interview/grokbot/)

截图中的 **2026-12-10** 批次包含 **3 条 X 工程帖、2 条 AI 动态和 6 篇工程文章**。[阅读该期 Markdown 详解](docs/03-daily/2026-12-10-工程切片每日详解.md)

Grok Bot 交付仅含链接的批次，仓库校验、去重并按北京时间的收录日期追加归档。每个日期最多展示三条必读，其余链接可展开，工程实践也可以单独筛选。导入新日期后，旧日期和旧链接仍可展开查看，重复链接以首次收录为准。

页面从官方博客文章索引和 [grokbot 补充元数据](src/data/grokbot-metadata.json) 读取可核实的标题、来源、发布日期、主题和推荐理由。缺少标题或日期时，保留可点击的原文入口。卡片的发布日期和所属批次的收录日期分别显示。

每个日期都能复制当天全部链接。「值得精读」标记保存在当前浏览器。用「复制精读链接」交接给后续整理者，再按主题选择仓库里的 Markdown 资料目录。

**每日详解**放在 [`docs/03-daily/`](docs/03-daily/)。对应日期的 Markdown 登记后，操作台会出现「今日详解」入口，把当天链接与整理后的要点、原文出处和工程启发连起来。也可从[每日详解资料集](https://vangong1999.github.io/llm-agents-interview/articles/engineering-slice-daily/)进入。

### 可直接复制给 Grok Bot 的提示词

```text
你是「工程切片」的 AI 工程情报 Bot。请先试跑一次，为 grokbot 操作台收集公开原文链接。以 Asia/Shanghai 为时区，date 填写本次运行的北京时间日期。

每个栏目最多 6 条，按工程价值排序。少于 4 条也直接交付，零条填空数组。

1. hotPosts。搜索近 24 小时 X 上的 AI 工程原帖。对同一事件先合并候选，只保留互动最高且能核实的官方原帖。独立工程实践优先，例如有设计取舍、实现步骤、复现实验的 Harness 改造或推理项目清单。过滤观点帖、单纯转发和营销帖；同一线程只保留首帖，链接形如 https://x.com/<账号>/status/<帖子ID>。
2. aiNews。检查近 24 小时会改变工程实现或开发者工作流的发布，例如新模型、API、推理引擎、框架大版本或安全修复。使用官方公告、项目发布页或 Release。过滤商务合作、客户案例、企业组织调整和缺少技术变化的资讯。
3. engineeringArticles。回查近 48 小时的一手技术文章、技术报告和工程实践。只纳入能核到具体发布日期的正文，排除只标月份的页面、新闻稿和 GitHub Release。重点查 DeepSeek 官方技术文档、Qwen 新官博 qwen.ai、Kimi 研究博客、SGLang 官方博客和字节 Seed 技术博客，再覆盖 OpenAI、Anthropic、DeepMind、Meta、微软、NVIDIA、Hugging Face、vLLM、Sakana AI 和相关研究员。关注 AI Infra、Serving、GPU/TPU、KV Cache、量化、Agent Harness、评测、后训练、Agentic RL 和 RSI。优先有代码、实现细节、对照实验、指标或复现步骤的内容。

用事件和原文做跨栏目去重。一手技术文章或报告已经入选时，保留原文，删除只做宣发或复述的 X 帖；独立作者提供不同实现或实验时可保留。逐条核实链接和发布日期，去掉跟踪参数。聊天里单独说明重点来源的核查结果，区分「已查但没有符合条件的新文章」和「访问受限，无法核实」。不拿旧文章填补空缺。

返回一个可下载的 grokbot-batch.json 文件。文件内容是一个 JSON 对象，只有以下四个字段。把 YYYY-MM-DD 替换为实际运行日期，把核实过的 URL 填入对应数组。数组元素只能是 HTTPS URL 字符串，无标题、摘要、评分或 Markdown 代码围栏。
{"date":"YYYY-MM-DD","hotPosts":[],"aiNews":[],"engineeringArticles":[]}

首次试跑只交付这个文件，等待我确认后再设置定时和发布。
```

试跑通过后，可在同一个 Bot 的聊天里发下面这段，让它保存采集方法并建立每日 Routine。创建后检查 Routine 的时区和触发时间。 [Grok Bot Skills and Routines](https://docs.grok.com/grok-bot/skills-routines-and-automations)

> 把刚才的采集规则和 JSON 输出格式保存为「AI 工程情报」。创建每日 Routine，在北京时间 09:40 执行，每次把当天的 grokbot-batch.json 交付到此对话。若当天没有新链接，返回三个空数组。

**更新频率说明**：操作台的自动更新依赖维护者的 Grok Bot 周额度。如果当周额度用完，定时采集可能暂停，操作台也可能暂时没有新链接。

### 把结果发布到操作台

仓库发布到 GitHub 的 `main` 后，在 **Actions → Import Grok Bot links → Run workflow** 中选择 `main`，把 JSON 原文填入 `batch`。流程合并新链接并触发 Pages 部署；空批次或重复提交不会触发部署。[导入工作流](.github/workflows/import-grokbot.yml)

要让 Bot 自行入库，在 Grok Bot 的 GitHub 会话中授权它访问此仓库，再对该 Routine 增加下面的发布规则。GitHub 会话可通过已连接的应用或 Bot 的浏览器提供。 [Grok Bot 的应用与浏览器访问](https://docs.grok.com/grok-bot/computer-and-apps)

> 采集结束且本批次有有效链接时，到 GitHub 仓库 VanGong1999/llm-agents-interview 的 Actions，运行 Import Grok Bot links，选择 main 并把 grokbot-batch.json 的原文填入 batch，等待工作流结果。GitHub 权限不足、需要我确认或工作流失败时，把 JSON 文件和状态发到此对话。仓库代码和历史记录交由导入工作流管理。

也可以下载 JSON 后在本地导入，再通过仓库的正常提交或 PR 流程发布。

```sh
npm run import:grokbot -- /path/to/grokbot-batch.json
npm run validate
```

## 更新与部署

| 流程 | 触发方式与产物 |
| --- | --- |
| [官方博客采集](.github/workflows/update-feeds.yml) | 每日检查公开订阅与档案，周日执行历史回补。收录数据更新后触发站点部署。 |
| [Grok Bot 批次导入](.github/workflows/import-grokbot.yml) | 由维护者或已授权的 Bot 提交 URL 批次。工作流校验、合并并保存历史，有新链接时触发部署。 |
| [GitHub Pages 部署](.github/workflows/deploy.yml) | 推送到 `main` 或手动运行工作流时，校验数据、构建 Astro 页面和 Pagefind 搜索索引，并发布静态产物。 |

## 本地运行

需要 Node.js **22.23.4 或更高版本**。

```sh
npm ci
npm run dev        # http://localhost:4321
npm run validate   # 校验资料、主题、图谱、博客索引和 grokbot 存档
npm run check:math # 检查公式标记
npm run build      # 静态构建 + Pagefind 搜索索引
npm run preview    # 预览构建产物
```

构建 GitHub Pages 子路径时：

```sh
BASE_PATH=/llm-agents-interview \
SITE_URL=https://VanGong1999.github.io \
npm run build
```

## 目录结构

```text
docs/                  Markdown 资料正文与课程图片
  01-course-packs/     按课程、工作坊和公开讲话分包
  02-themes/           按 AI 工程主题归档的零散资料
  03-daily/            每日详解，与操作台对应日期关联
  assets/readme/       README 的站点实拍截图
src/data/content.js    资料集标题、主题、标签、来源和引用
src/data/documents.js  资料集 ID 到 docs 目录的映射
src/data/feeds/       官方博客与研究员文章索引和快照
src/data/grokbot.json  Grok Bot 链接及收录日期
src/data/grokbot-metadata.json  已核实的卡片补充信息与必读标记
src/pages/             首页、资料库、主题、精华、来源档案与原文页面
public/source-assets/  文档页使用的静态图片资源
wechat-articles/       微信文章离线存档与抓取流水线
scripts/               博客采集、Bot 导入、公式与内容校验
.github/workflows/     GitHub Pages 部署、博客定时更新与 Bot 批次导入
```

## 新增资料的最短路径

1. 将 Markdown 和图片放进 `docs/01-course-packs/<资料集>/` 或对应主题目录。
2. 在 `src/data/documents.js` 登记资料集目录。
3. 在 `src/data/content.js` 登记标题、摘要、主题、标签、来源和文件清单。
4. 图片同时放入 `public/source-assets/<资料集 ID>/`，并保持 Markdown 中的文件名一致。
5. 运行 `npm run validate` 和 `npm run build`。

详细规范见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 路线图

- [x] 资料集登记、主题索引、全文搜索和 GitHub Pages 部署
- [x] 课程讲义、公开讲话和微信公众号离线资料接入
- [ ] 为重点资料提取可执行的工程结论、权衡和验证方法
- [ ] 为每条结论补充稳定的原文定位和证据链接
- [ ] 增加更清晰的课程时间线、阅读路径和专题导航
- [ ] 收集社区补充的课程、论文卡片和工程案例

## 版权与来源

本仓库主要保存公开资料的 Markdown 整理稿、索引和离线存档。原文、图片和观点的版权归原作者、课程团队、演讲者或原发布平台所有；仓库不主张拥有这些原始内容的版权。

请将本仓库用于学习、检索和引用，并在二次使用时保留作者、出处和原文链接。不要提交私有原稿、受限内容、API 密钥、个人隐私或未经授权的大体积媒体。

## 为什么值得 Star / Fork？

- **Star**：以后查 Agent、RAG、Evals 或 AI Infra 时，可以从一个入口回到资料和来源。
- **Fork**：维护一份自己的阅读进度、主题标签、课程资料或团队知识库。
- **Issue**：报告错链、补充来源、指出事实错误，或建议下一批资料。
- **Pull Request**：新增一套课程、改进索引、补全图片路径，或提炼一条带证据的工程结论。

欢迎把它 Fork 成你的个人 AI Engineering Wiki。
