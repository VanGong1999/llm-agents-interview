# wechat-articles

微信公众号文章离线存档工具。每个「专题」是一个独立目录，保存正文 Markdown、全部配图、
原始 HTML 快照和一份索引。

## 目录结构

```
wechat-articles/
├── scripts/          # 抓取流水线（fetch → split_series → extract → verify → build_index）
├── groups-batch*.json# plan.md 里的链接按专题分组（专题名 -> 文章序号），每批一个
└── <topic>/          # 一个专题
    ├── html/         # 原始 HTML 快照（gzip）
    ├── images/       # 全部配图，按原始分辨率下载
    ├── articles/     # 抓取到的 Markdown（正文 + 本地图片引用）
    ├── SUMMARY.md    # 专题索引
    └── _index.json   # 机读索引
```

## 现有专题

| 专题 | 篇数 | 图片 | 对应的 docs/ 目录 |
|------|------|------|------------------|
| `agent-evaluation` | 4 | 83 | `docs/02-themes/10-evals-and-quality/meituan-agent-evals/` |
| `stanford-agent-engineering` | 17 | 1208 | `docs/01-course-packs/斯坦福Agent工程课/` |
| `stanford-ai-coding` | 12 | 237 | `docs/01-course-packs/斯坦福AI编程课/` |
| `harvard-agent-systems` | 11 | 419 | `docs/01-course-packs/哈佛Agent系统课/` |
| `orange-lab-essays` | 6 | 45 | `docs/02-themes/16-applications/agent-product-essays/` |
| `cmu-ai-agents` | 14 | 142 | `docs/01-course-packs/卡内基梅隆AI-Agents课程/` |

## 用法

```bash
python3 -m venv .venv && .venv/bin/pip install beautifulsoup4 markdownify

# 1. 抓取 plan.md 里的链接（快照落盘）
.venv/bin/python wechat-articles/scripts/fetch.py --plan plan.md --dir wechat-articles/<topic>

# 2. 抽成 Markdown 并下载配图
.venv/bin/python wechat-articles/scripts/extract.py --dir wechat-articles/<topic>

# 3. 校验：逐篇对比 Markdown 与 HTML 快照的中文字符数和图片数
.venv/bin/python wechat-articles/scripts/verify.py --dir wechat-articles/<topic>

# 4. 生成 SUMMARY.md 索引
.venv/bin/python wechat-articles/scripts/build_index.py --dir wechat-articles/<topic> \
    --title "专题名" --source "微信公众号"
```

`plan.md` 每行一个链接，两种形式都支持：

- 短链 `https://mp.weixin.qq.com/s/AbCdEf123`
- 长链 `https://mp.weixin.qq.com/s?__biz=...&mid=...&sn=...`

一个 plan.md 里可能混着几个不同的专题。抓完之后按 `groups-batch*.json` 拆开：

```bash
.venv/bin/python wechat-articles/scripts/split_series.py \
    --src wechat-articles/tmp-batch --groups wechat-articles/groups-batch1.json
```

`groups-batch*.json` 把每个专题映射到一批文章序号（fetch 时打印的 `artNN`），序号决定专题内的排列顺序：

```json
{
  "stanford-agent-engineering": [43, 42, 41],
  "orange-lab-essays": [7, 37]
}
```

拆分只是把 HTML 快照按专题重新编号并重写 `_urls.json`，后面的 extract / verify / build_index / publish_docs 都对单个专题目录运行，无需改动。

### 可选：DeepSeek 整理

`scripts/deepseek_pass.py` 调 DeepSeek 做排版规范化（中英文空格、坏掉的列表/表格），
并在文末追加「摘要」「要点」两节。产出到 `articles-polished/`。它带字符级校验，
校验不过就保留原始抓取结果，不会写坏正文。

```bash
.venv/bin/python wechat-articles/scripts/deepseek_pass.py --dir wechat-articles/<topic>
```

API key 从 `.env` 读（`DEEPSEEK_API_KEY`），该文件已被 git 忽略。

### 可选：发布到 docs/

`scripts/publish_docs.py` 把专题转成 docsify 页面：去掉 frontmatter、图片引用改成
同目录相对路径、并生成一节 README 索引。

```bash
.venv/bin/python wechat-articles/scripts/publish_docs.py --series wechat-articles/<topic> \
    --target docs/<目录名> --index-title "目录名" --prefix "标题前缀" \
    --public-assets <collection-id>
```

`--public-assets` 会把配图同时放到 `public/source-assets/<collection-id>/`，站点正是从
这里提供文档页里的图片。图片默认用硬链接复制（git 按内容哈希存储，三处仍只有一份
object）。

如果专题有官方课程页和推荐阅读，在专题目录下放一份 `readings.json`，发布时会自动
在目录页生成「课程官网与推荐阅读」一节：

```json
{
  "official": [
    {"label": "课程主页", "url": "https://...", "note": "课程名与讲师"}
  ],
  "groups": [
    {"title": "第 1 讲 · ...", "items": [
      {"label": "必读：...", "url": "https://...", "note": "出处"}
    ]}
  ]
}
```

链接应当全部来自文章正文引用过的地址，标签按文章里的说法写，不要另编。

`scripts/register_site.py` 据此生成站点登记所需的代码片段（`src/data/documents.js`
与 `src/data/content.js` 各一条），避免手工抄文件名：

```bash
.venv/bin/python wechat-articles/scripts/register_site.py --series wechat-articles/<topic> \
    --id <collection-id> --target "docs/<目录名>" --title "标题" --summary "摘要" \
    --topic agent --diagram loop
```

## 注意

- 版权：存档的是原文，版权归原作者与公众号所有，引用请注明出处并链接原文。
- 配图一律按 `wx_fmt` 原始分辨率下载（`/640` → `/0`）。
