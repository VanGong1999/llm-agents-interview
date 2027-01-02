# 斯坦福 AI 编程课 — 抓取索引

来源：微信公众号「橙研所」，共 14 篇，正文与配图均已离线保存。

- `articles/` — 抓取到的原始 Markdown（正文 + 本地图片引用）
- `images/` — 全部配图（已按原始分辨率下载）
- `html/` — 原始 HTML 快照

## 目录

| # | 标题 | 作者 | 发布日期 | 字数 | 图片 | 原文 |
|---|------|------|----------|------|------|------|
| 1 | [斯坦福 AI 编程课第 1 讲：200 行代码写一个 Claude Code](articles/01-斯坦福AI编程课第1讲200行代码写一个ClaudeCode.md) | 橙研所 | 2026-10-30 | 9608 | 27 | [链接](https://mp.weixin.qq.com/s/-Huyk2qKpX187diVQhCycA) |
| 2 | [斯坦福 AI 编程课第 2 讲：顶尖编程 agent 的 Harness](articles/02-斯坦福AI编程课第2讲顶尖编程agent的Harness.md) | 橙研所 | 2026-11-02 | 4358 | 17 | [链接](https://mp.weixin.qq.com/s/KC1NAMk1S2XvRU3DgJTdNw) |
| 3 | [斯坦福 AI 编程课第 3 讲：RePPIT，写给 agent 的五步工作法](articles/03-斯坦福AI编程课第3讲RePPIT写给agent的五步工作法.md) | 橙研所 | 2026-11-03 | 4419 | 18 | [链接](https://mp.weixin.qq.com/s/0iR-xl-RdYEyr5vACXhWJw) |
| 4 | [斯坦福 AI 编程课第 4 讲：MCP 和工具调用的两种设计法](articles/04-斯坦福AI编程课第4讲MCP和工具调用的两种设计法.md) | 橙研所 | 2026-11-04 | 4386 | 17 | [链接](https://mp.weixin.qq.com/s/soQBHQkeJ1XKez8KNgE3Wg) |
| 5 | [斯坦福 AI 编程课第 5 讲：Agent Skills 的四类用法和八条心法](articles/05-斯坦福AI编程课第5讲AgentSkills的四类用法和八条心法.md) | 橙研所 | 2026-11-05 | 3435 | 15 | [链接](https://mp.weixin.qq.com/s/edoOH53R6BL0i6ax-cPDEg) |
| 6 | [斯坦福 AI 编程课第 6 讲：常驻 agent 是怎么工作的](articles/06-斯坦福AI编程课第6讲常驻agent是怎么工作的.md) | 橙研所 | 2026-11-27 | 15785 | 40 | [链接](https://mp.weixin.qq.com/s/nkdbopKAMyHmmDD2_Od6hA) |
| 7 | [斯坦福 AI 编程课第 7 讲：定制编程 agent 的四件武器](articles/07-斯坦福AI编程课第7讲定制编程agent的四件武器.md) | 橙研所 | 2026-11-08 | 3921 | 14 | [链接](https://mp.weixin.qq.com/s/CLeiRwF3lMG6oV2OafJW4Q) |
| 8 | [斯坦福 AI 编程课第 9 讲：把代码库改成 agent 能干活的样子](articles/08-斯坦福AI编程课第9讲把代码库改成agent能干活的样子.md) | 橙研所 | 2026-11-12 | 2784 | 10 | [链接](https://mp.weixin.qq.com/s/Ge-hdCDP6v32IzuOZWOK_w) |
| 9 | [斯坦福 AI 编程课第 10 讲：能被验证的事，agent 都能解](articles/09-斯坦福AI编程课第10讲能被验证的事agent都能解.md) | 橙研所 | 2026-11-17 | 6330 | 30 | [链接](https://mp.weixin.qq.com/s/f--w8lLt9O_wSEuUS9_5Hw) |
| 10 | [斯坦福 AI 编程课第 11 讲：代码写快了，评审成了新瓶颈](articles/10-斯坦福AI编程课第11讲代码写快了评审成了新瓶颈.md) | 橙研所 | 2026-11-18 | 4775 | 16 | [链接](https://mp.weixin.qq.com/s/YCpZpurponoUm8wv3Gs9qg) |
| 11 | [斯坦福 AI 编程课第 12 讲：后台 agent，把并行还给你](articles/11-斯坦福AI编程课第12讲后台agent把并行还给你.md) | 橙研所 | 2026-11-19 | 5043 | 16 | [链接](https://mp.weixin.qq.com/s/W2qMQTvX5LtiFf9_YxwICA) |
| 12 | [斯坦福 AI 编程课第 13 讲：软件工厂，让系统自己跑、自己改](articles/12-斯坦福AI编程课第13讲软件工厂让系统自己跑自己改.md) | 橙研所 | 2026-11-20 | 5136 | 17 | [链接](https://mp.weixin.qq.com/s/-8WjwACeOch6JEyBq2RAJw) |
| 13 | [斯坦福 AI 编程课第 14 讲：AI 原生团队，怎么管网关、安全与 token 账单](articles/13-斯坦福AI编程课第14讲AI原生团队怎么管网关安全与token账单.md) | 橙研所 | 2026-12-04 | 7221 | 20 | [链接](https://mp.weixin.qq.com/s/XWxytr4xiUc9uqKbXn4qZg) |
| 14 | [斯坦福 AI 编程课第 15 讲：软件品味与工程的未来，技能保质期还剩几年](articles/14-斯坦福AI编程课第15讲软件品味与工程的未来技能保质期还剩几年.md) | 橙研所 | 2026-12-07 | 6411 | 18 | [链接](https://mp.weixin.qq.com/s/WYL1CCc1caQaqYxNzDyySA) |