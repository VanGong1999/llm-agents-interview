# 斯坦福 Agent 工程课 — 抓取索引

来源：微信公众号「橙研所」，共 18 篇，正文与配图均已离线保存。

- `articles/` — 抓取到的原始 Markdown（正文 + 本地图片引用）
- `images/` — 全部配图（已按原始分辨率下载）
- `html/` — 原始 HTML 快照

## 目录

| # | 标题 | 作者 | 发布日期 | 字数 | 图片 | 原文 |
|---|------|------|----------|------|------|------|
| 1 | [斯坦福 Agent 工程课第 1 讲：智能体系统入门](articles/01-斯坦福Agent工程课第1讲智能体系统入门.md) | 橙研所 | 2026-09-25 | 21015 | 71 | [链接](https://mp.weixin.qq.com/s/LAyOGkdhdCLEwrINsg1bHw) |
| 2 | [斯坦福 Agent 工程课第 2 讲：给开发者的 LLM 原理](articles/02-斯坦福Agent工程课第2讲给开发者的LLM原理.md) | 橙研所 | 2026-10-03 | 41266 | 163 | [链接](https://mp.weixin.qq.com/s/7zIUNcPZJXbm-o84ge4esQ) |
| 3 | [斯坦福 Agent 工程课第 3 讲：检索增强生成（RAG）](articles/03-斯坦福Agent工程课第3讲检索增强生成RAG.md) | 橙研所 | 2026-10-04 | 24464 | 62 | [链接](https://mp.weixin.qq.com/s?__biz=MzA4MTU0Nzc2MQ==&mid=2453074993&idx=1&sn=b5085c40db9113af04c0cb98e734da1b&chksm=89090b9749de456dc3298191e409effe869e7f8fc87e5552f3c0921d3abbd761fdee0d48b989#rd) |
| 4 | [斯坦福 Agent 工程课第 4 讲：工具调用](articles/04-斯坦福Agent工程课第4讲工具调用.md) | 橙研所 | 2026-10-07 | 25981 | 67 | [链接](https://mp.weixin.qq.com/s/fx7t_qMVktvZQFfVyodZMQ) |
| 5 | [斯坦福 Agent 工程课第 5 讲：框架与编排](articles/05-斯坦福Agent工程课第5讲框架与编排.md) | 橙研所 | 2026-10-09 | 27047 | 118 | [链接](https://mp.weixin.qq.com/s/vWcl2ysbbBc15XWHK2pEAg) |
| 6 | [斯坦福 Agent 工程课第 6 讲：Agent 设计模式与脚手架](articles/06-斯坦福Agent工程课第6讲Agent设计模式与脚手架.md) | 橙研所 | 2026-10-16 | 25017 | 86 | [链接](https://mp.weixin.qq.com/s/dTzURvVy7jiKr644ETTQog) |
| 7 | [斯坦福 Agent 工程课第 7 讲：Agent 记忆架构](articles/07-斯坦福Agent工程课第7讲Agent记忆架构.md) | 橙研所 | 2026-10-17 | 31317 | 103 | [链接](https://mp.weixin.qq.com/s/Q6lXZh-s2cMpiY4g0_I1PA) |
| 8 | [斯坦福 Agent 工程课第 8 讲：多 agent 系统](articles/08-斯坦福Agent工程课第8讲多agent系统.md) | 橙研所 | 2026-10-21 | 24617 | 92 | [链接](https://mp.weixin.qq.com/s/61H3XR_nCTcNQ5niRBt7iQ) |
| 9 | [斯坦福 Agent 工程课第 10 讲：评测 Agent，Terminal-Bench 和 Harbor](articles/09-斯坦福Agent工程课第10讲评测AgentTerminalBench和Harb.md) | 橙研所 | 2026-10-27 | 16271 | 64 | [链接](https://mp.weixin.qq.com/s/MBYca0bAZ9K7aDT9hWUV9Q) |
| 10 | [斯坦福 Agent 工程课第 11 讲：agent 需要什么数据](articles/10-斯坦福Agent工程课第11讲agent需要什么数据.md) | 橙研所 | 2026-10-29 | 29896 | 75 | [链接](https://mp.weixin.qq.com/s/w8LisIQNYV4P4HgXd8HrEg) |
| 11 | [斯坦福 Agent 工程课第 12 讲：数据选择和质量](articles/11-斯坦福Agent工程课第12讲数据选择和质量.md) | 橙研所 | 2026-11-05 | 10920 | 70 | [链接](https://mp.weixin.qq.com/s/Kp-hYXIj51G99iVYruUHCg) |
| 12 | [斯坦福 Agent 工程课第 13 讲：怎么知道 agent 真的变好了](articles/12-斯坦福Agent工程课第13讲怎么知道agent真的变好了.md) | 橙研所 | 2026-11-10 | 10703 | 71 | [链接](https://mp.weixin.qq.com/s/KvkNsBNutL4uAswB8fFVkw) |
| 13 | [斯坦福 Agent 工程课第 15 讲：LLM 当判卷人，怎么当才可信](articles/13-斯坦福Agent工程课第15讲LLM当判卷人怎么当才可信.md) | 橙研所 | 2026-11-13 | 12371 | 88 | [链接](https://mp.weixin.qq.com/s/QUBI1G3R0TQ83uDHJ7rahg) |
| 14 | [斯坦福 Agent 工程课第 17 讲：agent 的安全课，从一次真实事故讲起](articles/14-斯坦福Agent工程课第17讲agent的安全课从一次真实事故讲起.md) | 橙研所 | 2026-11-22 | 9705 | 64 | [链接](https://mp.weixin.qq.com/s/-Odf01ZDrllZbE5wJxENjA) |
| 15 | [斯坦福 agent 课第 1 讲必读：从模型到系统](articles/15-斯坦福agent课第1讲必读从模型到系统.md) | 橙研所 | 2026-09-25 | 6907 | 2 | [链接](https://mp.weixin.qq.com/s/LvxDO-NGuhFvwVlUi4oJyA) |
| 16 | [agent 工作流：斯坦福 agent 课第 1 讲选读](articles/16-agent工作流斯坦福agent课第1讲选读.md) | 橙研所 | 2026-09-25 | 3630 | 1 | [链接](https://mp.weixin.qq.com/s/NNdjF2eyeGbWxlU6D_IcVA) |
| 17 | [斯坦福 Agent 工程课第 1 讲选读：自动化 AI 研究能走多远](articles/17-斯坦福Agent工程课第1讲选读自动化AI研究能走多远.md) | 橙研所 | 2026-09-25 | 12656 | 11 | [链接](https://mp.weixin.qq.com/s?__biz=MzA4MTU0Nzc2MQ==&mid=2453074741&idx=4&sn=acef26751bdec236d1357245c547522b&chksm=8902455a267077848fa42920ba2af505295777a6b990662bbacfde4ec10f4ab24739aa2406ad#rd) |
| 18 | [斯坦福 Agent 工程课第 18 讲：Coding Agent 进化史，评测与脚手架怎样互相推着走](articles/18-斯坦福Agent工程课第18讲CodingAgent进化史评测与脚手架怎样互相推.md) | 橙研所 | 2026-12-02 | 19902 | 84 | [链接](https://mp.weixin.qq.com/s/zqvmBVASau9mnR2acA_vKQ) |