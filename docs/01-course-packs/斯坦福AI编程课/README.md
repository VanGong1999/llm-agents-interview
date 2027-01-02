# 斯坦福 AI 编程课

微信公众号「橙研所」系列，共 14 篇。正文与配图已离线保存，逐篇对照原文做过字符级校验。

> 正文保留原文措辞，未经改写。

| # | 文章 | 发布日期 | 字数 | 图片 | 原文 |
|---|------|----------|------|------|------|
| 01 | [斯坦福 AI 编程课第 1 讲：200 行代码写一个 Claude Code](./01-第1讲200行代码写一个ClaudeCode.md) | 2026-10-30 | 9608 | 27 | [链接](https://mp.weixin.qq.com/s/-Huyk2qKpX187diVQhCycA) |
| 02 | [斯坦福 AI 编程课第 2 讲：顶尖编程 agent 的 Harness](./02-第2讲顶尖编程agent的Harness.md) | 2026-11-02 | 4358 | 17 | [链接](https://mp.weixin.qq.com/s/KC1NAMk1S2XvRU3DgJTdNw) |
| 03 | [斯坦福 AI 编程课第 3 讲：RePPIT，写给 agent 的五步工作法](./03-第3讲RePPIT写给agent的五步工作法.md) | 2026-11-03 | 4419 | 18 | [链接](https://mp.weixin.qq.com/s/0iR-xl-RdYEyr5vACXhWJw) |
| 04 | [斯坦福 AI 编程课第 4 讲：MCP 和工具调用的两种设计法](./04-第4讲MCP和工具调用的两种设计法.md) | 2026-11-04 | 4386 | 17 | [链接](https://mp.weixin.qq.com/s/soQBHQkeJ1XKez8KNgE3Wg) |
| 05 | [斯坦福 AI 编程课第 5 讲：Agent Skills 的四类用法和八条心法](./05-第5讲AgentSkills的四类用法和八条心法.md) | 2026-11-05 | 3435 | 15 | [链接](https://mp.weixin.qq.com/s/edoOH53R6BL0i6ax-cPDEg) |
| 06 | [斯坦福 AI 编程课第 6 讲：常驻 agent 是怎么工作的](./06-第6讲常驻agent是怎么工作的.md) | 2026-11-27 | 15785 | 40 | [链接](https://mp.weixin.qq.com/s/nkdbopKAMyHmmDD2_Od6hA) |
| 07 | [斯坦福 AI 编程课第 7 讲：定制编程 agent 的四件武器](./07-第7讲定制编程agent的四件武器.md) | 2026-11-08 | 3921 | 14 | [链接](https://mp.weixin.qq.com/s/CLeiRwF3lMG6oV2OafJW4Q) |
| 08 | [斯坦福 AI 编程课第 9 讲：把代码库改成 agent 能干活的样子](./08-第9讲把代码库改成agent能干活的样子.md) | 2026-11-12 | 2784 | 10 | [链接](https://mp.weixin.qq.com/s/Ge-hdCDP6v32IzuOZWOK_w) |
| 09 | [斯坦福 AI 编程课第 10 讲：能被验证的事，agent 都能解](./09-第10讲能被验证的事agent都能解.md) | 2026-11-17 | 6330 | 30 | [链接](https://mp.weixin.qq.com/s/f--w8lLt9O_wSEuUS9_5Hw) |
| 10 | [斯坦福 AI 编程课第 11 讲：代码写快了，评审成了新瓶颈](./10-第11讲代码写快了评审成了新瓶颈.md) | 2026-11-18 | 4775 | 16 | [链接](https://mp.weixin.qq.com/s/YCpZpurponoUm8wv3Gs9qg) |
| 11 | [斯坦福 AI 编程课第 12 讲：后台 agent，把并行还给你](./11-第12讲后台agent把并行还给你.md) | 2026-11-19 | 5043 | 16 | [链接](https://mp.weixin.qq.com/s/W2qMQTvX5LtiFf9_YxwICA) |
| 12 | [斯坦福 AI 编程课第 13 讲：软件工厂，让系统自己跑、自己改](./12-第13讲软件工厂让系统自己跑自己改.md) | 2026-11-20 | 5136 | 17 | [链接](https://mp.weixin.qq.com/s/-8WjwACeOch6JEyBq2RAJw) |
| 13 | [斯坦福 AI 编程课第 14 讲：AI 原生团队，怎么管网关、安全与 token 账单](./13-第14讲AI原生团队怎么管网关安全与token账单.md) | 2026-12-04 | 7221 | 20 | [链接](https://mp.weixin.qq.com/s/XWxytr4xiUc9uqKbXn4qZg) |
| 14 | [斯坦福 AI 编程课第 15 讲：软件品味与工程的未来，技能保质期还剩几年](./14-第15讲软件品味与工程的未来技能保质期还剩几年.md) | 2026-12-07 | 6411 | 18 | [链接](https://mp.weixin.qq.com/s/WYL1CCc1caQaqYxNzDyySA) |

## 课程官网与推荐阅读

**官方链接**

- [课程主页](https://themodernsoftware.dev) —— CS 146S《The Modern Software Developer》（Fall 2026），讲师 Mihail Eric

**推荐阅读**（按讲次）

### 第 1 讲 · 200 行代码写一个 Claude Code

- [课件](https://docs.google.com/presentation/d/1uztIhjHAG6O_9QOD1N_3wdhwhABml1fANXEN2dGwdbg)
- [配套代码：coding_agent_from_scratch.py](https://drive.google.com/file/d/1DxKa_autBOu9s8DvItodgUAwH_pBg7aR/view)
- [必读：Building a Coding Agent（视频）](https://youtube.com/watch?v=s7ZzkdvCMDY)
- [选读：Lessons from Building Claude Code（X 帖子）](https://x.com/trq212/status/2027463795355095314)
- [选读：Dive into Claude Code](https://arxiv.org/pdf/2604.14228)

### 第 2 讲 · 顶尖编程 agent 的 Harness

- [课件](https://docs.google.com/presentation/d/1RZu-p18Qybbgm8WVP2RH04ESc4Bn377B-T9j5-TBFdQ/edit)
- [Prompts 文件夹](https://drive.google.com/drive/folders/1c6_atVW0RrqEBWsNIscG2KNwCiuPxWQG)

### 第 3 讲 · RePPIT，写给 agent 的五步工作法

- [课件](https://docs.google.com/presentation/d/17brqoQQZHF3K82WgYaV6urAV3Q7iIwyGUBYRvSuY8QY/edit)

### 第 4 讲 · MCP 和工具调用的两种设计法

- [课件](https://docs.google.com/presentation/d/1q2cB1a7P4XsR0UJqE0RmtZFeggNOLdPaSnOpbBVewHA/edit)

### 第 5 讲 · Agent Skills 的四类用法和八条心法

- [课件](https://docs.google.com/presentation/d/15bPu5c-i8D8McTh6l7SpUPk2n9M_Y-CdDQLfyzL8RD8/edit)
- [参考：browse.sh](https://browse.sh/)

### 第 6 讲 · 常驻 agent 是怎么工作的

- [课件](https://drive.google.com/file/d/1b8WiBk_lcB3ue-jZMLijSUMLj6SDiF6Z/view)
- [讲座录像来源（X 帖子）](https://x.com/Saboo_Shubham_/status/2114020815587156068) —— 客座讲者 Lee Robinson

### 第 7 讲 · 定制编程 agent 的四件武器

- [课件](https://docs.google.com/presentation/d/152VaUifBKH4T6hxd6fCKKM9kJTSAuBmkF8zSYwuTYAo/export/pdf)

### 第 9 讲 · 把代码库改成 agent 能干活的样子

- [课件](https://docs.google.com/presentation/d/1yCxocmUrGIN7IrC42WB6NW08PtYYFLe1ombDj3Ay6_8/export/pdf)

### 第 10 讲 · 能被验证的事，agent 都能解

- [课件](https://drive.google.com/file/d/1Nbi1QEdiLXFBFAu1lRKkTkd85QRGpWOx/view)

### 第 11 讲 · 代码写快了，评审成了新瓶颈

- [课件](https://drive.google.com/presentation/d/1u8WYtFj0O9yc4H4JX9D4URYKhDzvrAGKLzn38DXSrak) —— 课程主页仍引用该讲义，但此链接当前返回 404

### 第 12 讲 · 后台 agent，把并行还给你

- [课件](https://drive.google.com/presentation/d/1R8Pr3RNAFQiw8mHKbXopOhxi_h9zuEeUKrJkxCZ5Fio/export/pdf) —— 课程主页仍引用该讲义，但此链接当前返回 404

### 第 13 讲 · 软件工厂，让系统自己跑、自己改

- [课件](https://docs.google.com/presentation/d/1hxlLspHQ2WOs2tZmCN3gdDi7dfbbRorxzPr65HyyE6Y/export/pdf)

### 第 14 讲 · AI 原生团队，怎么管网关、安全与 token 账单

- [课件](https://docs.google.com/presentation/d/1_IFHgkackR6CIrV-emKKN65FD-1GJxvT0fmifVgSf-8/export/pdf)

### 第 15 讲 · 软件品味与工程的未来，技能保质期还剩几年

- [课件](https://docs.google.com/presentation/d/1aNInh2nx8cvw5hy3qW6Nt3RfKoiw2oIMXml9min_H5I/export/pdf)


## 版权与来源

原文作者：「橙研所」。本目录为原文离线存档，版权归原作者与公众号所有；引用请注明出处并链接原文。
