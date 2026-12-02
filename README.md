# 工程切片 · Engineering Notes

一个可部署到 GitHub Pages 的静态 AI 工程知识库。首页是 **Cyberpunk 风格知识地图仪表盘**（力导向关系图 + 多面板指标），配套资料库、全文搜索、主题索引和文档阅读页。

内容以「原始 Markdown + 可追溯来源」的形式保存：每篇文档都带作者、发布日期和原文链接，可回到出处核对。工程精华（可执行的方法、权衡与验证方式）需要人工提炼，目前尚未提取。

## 仓库里有什么

### 资料库 · 15 个资料集，181 篇原始 Markdown

| 资料集 | 来源 | 篇数 |
|--------|------|------|
| CS329A 自我改进智能体 | Stanford CS329A 课程笔记 + 42 份论文卡 | 57 |
| 智能体工程小书 | 《The Little Book of Agent Engineering》中文译本 | 16 |
| 斯坦福 Agent 工程课 | Stanford CS329Z 逐讲中文讲义 | 17 |
| 卡内基梅隆 AI Agents 课程 | CMU 11-768 逐讲中文讲义 | 14 |
| 斯坦福 AI 编程课 | Stanford CS146S 逐讲中文讲义 | 12 |
| 哈佛 Agent 系统课 | Harvard CS2680 中文讲义 | 11 |
| 唐杰清华《高级机器学习》课堂整理 | 清华课堂帖、课件截图与公开演讲整理 | 8 |
| 姚顺雨公开讲话整理 | 公开演讲、对谈、录像与现场材料整理 | 7 |
| 硬核智能体工程 | Agentic Engineering 课程 | 9 |
| 橙研所精选文章 | 微信公众号「橙研所」 | 6 |
| Hugging Face 后训练 Agent | Training Agents 系列 | 7 |
| Vizuara Harness 工程工作坊 | 五天工作坊笔记 | 6 |
| 微信文章：Agent 评测与 Super-agent 设计 | 美团技术团队、DeepSeek Harness 团队 | 4 |
| Agent Memory 视频笔记 | YouTube 视频笔记 | 5 |
| Hermes Agentic RL 工程笔记 | Nous Research / Hermes 社区 | 1 |

`docs/02-themes/` 下另有 19 个 AI 工程主题目录 —— Agent 架构、工具与 Skills、记忆、上下文工程、RAG、知识工程、AI Infra、Runtime & Harness、Evals 与质量、安全、可靠性与观测、性能与成本、模型基础、训练与适配、应用开发、交互与产品、软件工程、Vibe Coding。课程之外的零散资料按主题归档，`docs/00-inbox/` 收纳暂时无法归类的内容。

### 微信公众号离线存档 · `wechat-articles/`

6 个专题、64 篇文章、**2134 张原始分辨率配图**，每个专题另存 gzip 的 HTML 快照。抓取工具链（`wechat-articles/scripts/`）可复现整个过程，逐篇比对 Markdown 与 HTML 快照做字符级校验。

| 专题 | 篇数 | 图片 |
|------|------|------|
| 斯坦福 Agent 工程课（CS329Z） | 17 | 1208 |
| 哈佛 Agent 系统课（CS2680） | 11 | 419 |
| 斯坦福 AI 编程课（CS146S） | 12 | 237 |
| 卡内基梅隆 AI Agents 课程（11-768） | 14 | 142 |
| 美团 Agent 评测 | 4 | 83 |
| 橙研所精选文章 | 6 | 45 |

配图在存档、`docs/` 和 `public/source-assets/` 三处用硬链接共享同一 inode —— git 按内容哈希存储，仓库里仍只有一份。

## 本地运行

需要 Node.js **22.23.4 或更高**（Astro 的硬性要求）。

```sh
npm ci
npm run dev        # 开发服务器
npm run build      # 校验 + 静态构建 + Pagefind 搜索索引
npm run preview    # 预览构建产物
```

抓取微信公众号文章还需要 Python 依赖：

```sh
python3 -m venv .venv && .venv/bin/pip install beautifulsoup4 markdownify
```

## 目录结构

```
docs/                  资料正文（Markdown + 配图），站点直接读取
  01-course-packs/     按课程/工作坊分包，一个课程一个目录
  02-themes/           按 19 个工程主题归档的零散资料
src/
  data/content.js      资料集登记信息（标题、主题、标签、来源、引用）
  data/documents.js    资料集 ID → docs 目录的映射
  pages/               首页、资料库、主题、文档详情等静态页
  components/          卡片、流程图、仪表盘面板
  styles/              霓虹仪表盘设计系统与阅读降辉样式
public/source-assets/  文档页配图
scripts/               构建前校验与产物链接检查
wechat-articles/       微信文章存档 + 抓取流水线
```

## 内容工作流

**加一篇课程资料**：写好 Markdown 放进 `docs/01-course-packs/<课程名>/`，在 `src/data/documents.js` 登记目录、在 `src/data/content.js` 登记资料集，然后 `npm run build`。构建前的 `scripts/validate.mjs` 会检查 ID 唯一性、主题引用和证据链接。

**抓一批微信公众号文章**：

```sh
.venv/bin/python wechat-articles/scripts/fetch.py --plan plan.md --dir wechat-articles/tmp
.venv/bin/python wechat-articles/scripts/split_series.py --src wechat-articles/tmp --groups wechat-articles/groups-batch1.json
.venv/bin/python wechat-articles/scripts/extract.py --dir wechat-articles/<专题>
.venv/bin/python wechat-articles/scripts/verify.py  --dir wechat-articles/<专题>
```

`plan.md` 是本地待抓取清单（已被 git 忽略）。分组文件决定每个专题包含哪些文章及排列顺序。`publish_docs.py` 把专题发布到 `docs/`，`register_site.py` 生成站点登记代码。流程细节见 `wechat-articles/README.md`。

## 部署

推送到 `main` 会触发 `.github/workflows/deploy.yml`：构建静态站点并发布到 GitHub Pages，`SITE_URL` 与 `BASE_PATH` 由 workflow 按仓库名自动推导。首次使用需在仓库 `Settings → Pages` 把 Source 设为 **GitHub Actions**。

手动验证子路径：

```sh
BASE_PATH=/engineering-notes SITE_URL=https://yourname.github.io npm run build
```

## 边界

- 工程精华尚未提取，资料集页面目前只展示原文与来源。
- 收藏、主题偏好和已读记录只存在浏览器本地，可导出导入，不跨设备同步。
- 没有账户登录、在线采集、自动转录或模型调用。
- 大体积音视频、私有原稿与 API 密钥不应提交到公开仓库（`.env` 已在 git 忽略列表内）。

原文版权归原作者与公众号所有，存档仅供检索与引用，请注明出处并链接原文。
