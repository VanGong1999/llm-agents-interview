<div align="center">

# 工程切片 · Engineering Notes

**一个可检索、可部署、带来源追踪的中文 AI Agent 工程知识库。**

从 Agent loop、Tools、Memory、RAG、Evals 到 AI Infra、后训练和 Vibe Coding，收录课程讲义、公开演讲、视频笔记与微信公众号离线存档，帮助你从“知道概念”走到“能查资料、能做工程判断”。

[![Build](https://github.com/VanGong1999/llm-agents-interview/actions/workflows/deploy.yml/badge.svg)](https://github.com/VanGong1999/llm-agents-interview/actions/workflows/deploy.yml)
[![Open the knowledge base](https://img.shields.io/badge/online-knowledge%20base-00d9ff)](https://vangong1999.github.io/llm-agents-interview/)
[![Content](https://img.shields.io/badge/content-source--attributed-orange)](#版权与来源)

**[打开在线知识库](https://vangong1999.github.io/llm-agents-interview/) · [浏览资料目录](https://vangong1999.github.io/llm-agents-interview/library/) · [提交补充](CONTRIBUTING.md)**

</div>

## 30 秒了解这个仓库

- **18 个资料集，189 篇原始 Markdown**：课程、公开演讲、工程文章和视频笔记集中归档。
- **19 个工程主题**：Agent 架构、Tools & Skills、Memory、Context、RAG、Evals、Safety、AI Infra 等。
- **可回到来源**：资料以 Markdown 保存，尽量保留作者、时间、原文链接和整理边界。
- **可直接运行**：Astro 静态站点，带全文搜索、主题索引、知识地图和 GitHub Pages 部署。
- **适合 Fork**：你可以把它当作个人 AI 工程 Wiki、团队阅读清单或课程资料底座继续扩展。

如果这个仓库帮你少走了一些资料检索的弯路，欢迎点一个 **Star**；如果你想维护自己的版本、增加课程或整理新的主题，欢迎 **Fork** 后提交补充。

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

## 站点能力

- **Knowledge map**：用主题和资料集构成可视化知识地图。
- **全文搜索**：Pagefind 建立静态搜索索引，适合在大量 Markdown 中定位关键词。
- **原文阅读页**：Markdown 直接进入文档页，图片、表格、代码块和来源链接一并保留。
- **主题索引**：按 Agent、Tools、Memory、RAG、Evals、Training、Infra 等工程主题浏览。
- **静态部署**：无需数据库或后端，可部署到 GitHub Pages，也可以导出到其他静态托管平台。

## 本地运行

需要 Node.js **22.23.4 或更高版本**。

```sh
npm ci
npm run dev        # http://localhost:4321
npm run validate   # 校验资料集、主题关系和知识图谱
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
src/data/content.js    资料集标题、主题、标签、来源和引用
src/data/documents.js  资料集 ID 到 docs 目录的映射
src/pages/             首页、资料库、主题、文档详情页
public/source-assets/  文档页使用的静态图片资源
wechat-articles/       微信文章离线存档与抓取流水线
scripts/               校验与构建辅助脚本
.github/workflows/     GitHub Pages 自动部署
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
