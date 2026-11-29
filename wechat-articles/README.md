# wechat-articles

微信公众号文章离线存档工具。每个「专题」是一个独立目录，保存正文 Markdown、全部配图、
原始 HTML 快照和一份索引。

## 目录结构

```
wechat-articles/
├── scripts/          # 抓取流水线（fetch → extract → verify → build_index）
└── <topic>/          # 一个专题
    ├── html/         # 原始 HTML 快照（gzip）
    ├── images/       # 全部配图，按原始分辨率下载
    ├── articles/     # 抓取到的 Markdown（正文 + 本地图片引用）
    ├── SUMMARY.md    # 专题索引
    └── _index.json   # 机读索引
```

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
    --target docs/<目录名> --index-title "目录名" --prefix "标题前缀"
```

## 注意

- 版权：存档的是原文，版权归原作者与公众号所有，引用请注明出处并链接原文。
- 配图一律按 `wx_fmt` 原始分辨率下载（`/640` → `/0`）。
