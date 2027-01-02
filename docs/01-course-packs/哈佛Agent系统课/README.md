# 哈佛 Agent 系统课

微信公众号「橙研所」系列，共 12 篇。正文与配图已离线保存，逐篇对照原文做过字符级校验。

> 正文保留原文措辞，未经改写。

| # | 文章 | 发布日期 | 字数 | 图片 | 原文 |
|---|------|----------|------|------|------|
| 01 | [哈佛 Agent 系统课第 2 讲：Claude Code 怎样工作](./01-第2讲ClaudeCode怎样工作.md) | 2026-10-18 | 10544 | 28 | [链接](https://mp.weixin.qq.com/s/O_NRzIbVw4fJ1J_BF5ivXA) |
| 02 | [哈佛 Agent 系统课第 3 讲：多 agent 与最佳实践](./02-第3讲多agent与最佳实践.md) | 2026-10-19 | 16192 | 37 | [链接](https://mp.weixin.qq.com/s/uAv4PrO36FZapX_Ybe2PAg) |
| 03 | [哈佛 Agent 系统课第 4 讲：上下文管理与工具设计](./03-第4讲上下文管理与工具设计.md) | 2026-10-20 | 13912 | 32 | [链接](https://mp.weixin.qq.com/s/VWf-ZbXKC1XT_CslBaJqsw) |
| 04 | [哈佛 Agent 系统课第 5 讲：多 agent 系统](./04-第5讲多agent系统.md) | 2026-10-23 | 13664 | 38 | [链接](https://mp.weixin.qq.com/s/AXz6JXww_eOZmZque9G98Q) |
| 05 | [哈佛 Agent 系统课第 6 讲：记忆与可靠性](./05-第6讲记忆与可靠性.md) | 2026-10-24 | 10432 | 26 | [链接](https://mp.weixin.qq.com/s/Wp4CCUX6CMkT_Kju6gpy7g) |
| 06 | [哈佛 Agent 系统课第 7 讲：评测与基准](./06-第7讲评测与基准.md) | 2026-10-25 | 15204 | 33 | [链接](https://mp.weixin.qq.com/s/H7lq018x9QmxtyPEDcgK3A) |
| 07 | [哈佛 Agent 系统课第 8 讲：省钱，提速，harness 架构](./07-第8讲省钱提速harness架构.md) | 2026-10-26 | 17370 | 47 | [链接](https://mp.weixin.qq.com/s/90wMcRBugMwXyg3trWC_Aw) |
| 08 | [哈佛 Agent 系统课第 9 讲：LLM 推理入门，权重，算力和 KV 缓存](./08-第9讲LLM推理入门权重算力和KV缓存.md) | 2026-10-28 | 15309 | 33 | [链接](https://mp.weixin.qq.com/s/EYc3QA2PWo1Hz2XEjSku9w) |
| 09 | [哈佛 Agent 系统课第 10 讲：GPU 入门，三个极限和 roofline](./09-第10讲GPU入门三个极限和roofline.md) | 2026-10-31 | 13535 | 42 | [链接](https://mp.weixin.qq.com/s/lVHpps_BEV5D68EYz3iYaA) |
| 10 | [哈佛 Agent 系统课第 10 讲（下）：GPU 编程，从 4096 个线程块到 megakernel](./10-第10讲下GPU编程从4096个线程块到megakernel.md) | 2026-11-06 | 13218 | 44 | [链接](https://mp.weixin.qq.com/s/c6KSLaQwFTg5z20umGHBIw) |
| 11 | [哈佛 Agent 系统课第 11 讲：从 TTFT 到 NVLink，serving 的调度与并行](./11-第11讲从TTFT到NVLinkserving的调度与并行.md) | 2026-11-07 | 15594 | 59 | [链接](https://mp.weixin.qq.com/s/idiOfYszukVKvLvSG1Zk9g) |
| 12 | [哈佛 Agent 系统课第 12 讲：LLM 服务中的推测解码](./12-第12讲LLM服务中的推测解码.md) | 2026-12-14 | 27284 | 78 | [链接](https://mp.weixin.qq.com/s/nGovDIy8sCDTsxnYNCtbkw) |

## 课程官网与推荐阅读

**官方链接**

- [课程主页](https://cs2680.seas.harvard.edu/) —— CS 2680《AI Systems: Agents and System Optimizations》（Fall 2026），讲师 Juncheng Yang
- [课程笔记站](https://cs2680.com/) —— 课程参考资料与笔记

**推荐阅读**（按讲次）

### 第 2 讲 · Claude Code 怎样工作

- [课件：2_agent_use_1.pdf](https://cs2680.seas.harvard.edu/slides/2_agent_use_1.pdf)
- [必读：Claude Code Best Practices](https://code.claude.com/docs/en/best-practices)
- [选读：Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/) —— Simon Willison
- [课程视频](https://www.youtube.com/watch?v=EWvNQjAaOHw)

### 第 3 讲 · 多 agent 与最佳实践

- [课件：3_agent_use_2.pdf](https://cs2680.seas.harvard.edu/slides/3_agent_use_2.pdf)
- [必读：Claude Code Agent Teams](https://code.claude.com/docs/en/agent-teams)
- [选读：A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents) —— OpenAI
- [选读：How to Build an Agent](https://lilianweng.github.io/posts/2023-06-23-agent) —— Lil'Log
- [选读：ReAct](https://arxiv.org/abs/2210.03629)
- [课程视频](https://www.youtube.com/watch?v=LCEmiRjPEtQ)

### 第 4 讲 · 上下文管理与工具设计

- [课件：4_agent_design_1.pdf](https://cs2680.seas.harvard.edu/slides/4_agent_design_1.pdf)

### 第 5 讲 · 多 agent 系统

- [课件：5_agent_design_2.pdf](https://cs2680.seas.harvard.edu/slides/5_agent_design_2.pdf)
- [选读：How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) —— Anthropic
- [选读：Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents)
- [选读：MetaGPT](https://arxiv.org/abs/2308.00352)
- [选读：AutoGen](https://arxiv.org/abs/2308.08155)
- [选读：Towards a Science of Scaling Agent Systems](https://arxiv.org/pdf/2512.08296)

### 第 6 讲 · 记忆与可靠性

- [课件：6_agent_design_3.pdf](https://cs2680.seas.harvard.edu/slides/6_agent_design_3.pdf)
- [选读：MemGPT](https://arxiv.org/abs/2310.08560)
- [选读：Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)
- [选读：The Danger of Overthinking](https://arxiv.org/abs/2502.08235) —— 推理-行动困境
- [选读：Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657)
- [选读：Where LLM Agents Fail and How They can Learn From Failures](https://arxiv.org/abs/2509.25370)
- [选读：Beyond the Leaderboard](https://arxiv.org/abs/2607.05775) —— 工具使用、规划与推理失败的综述
- [课程参考资料：Agent Evaluation](https://cs2680.com/notes/agent-evaluation)

### 第 7 讲 · 评测与基准

- [课件：7_agent_design_4.pdf](https://cs2680.seas.harvard.edu/slides/7_agent_design_4.pdf)

### 第 8 讲 · 省钱，提速，harness 架构

- [课件：8_agent_design_5.pdf](https://cs2680.seas.harvard.edu/slides/8_agent_design_5.pdf)
- [课程参考资料：Cost-effective agents](https://cs2680.com/notes/cost-effective-agents)

### 第 9 讲 · LLM 推理入门，权重，算力和 KV 缓存

- [课件：9_llm_serving_basics_1.pdf](https://cs2680.seas.harvard.edu/slides/9_llm_serving_basics_1.pdf)
- [选读：Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [选读：Mixtral of Experts](https://arxiv.org/abs/2401.04088)
- [选读：The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [课程 more reading 页](https://cs2680.seas.harvard.edu/readings/oct-19.html) —— 按主题分类，从 BPE 分词开始

### 第 10 讲 · GPU 入门，三个极限和 roofline

- [课件：10_llm_serving_basics_2a.pdf](https://cs2680.seas.harvard.edu/slides/10_llm_serving_basics_2a.pdf)
- [参考：CUDA C Programming Guide](https://docs.nvidia.com/cuda/cuda-c-programming-guide/index.html)

### 第 10 讲（下） · GPU 编程，从 4096 个线程块到 megakernel

- [课件：10_llm_serving_basics_2b.pdf](https://cs2680.seas.harvard.edu/slides/10_llm_serving_basics_2b.pdf)

### 第 11 讲 · 从 TTFT 到 NVLink，serving 的调度与并行

- [课件：11_llm_serving_basics_3.pdf](https://cs2680.seas.harvard.edu/slides/11_llm_serving_basics_3.pdf)
- [选读：Research Acceleration: View from inside OpenAI](https://openai.com/index/research-acceleration-view-inside-openai/)

### 第 12 讲 · LLM 服务中的推测解码

- [课件：12_llm_serving_spec_decoding.pdf](https://cs2680.seas.harvard.edu/slides/12_llm_serving_spec_decoding.pdf)
- [选读：Fast Inference from Transformers via Speculative Decoding](https://arxiv.org/abs/2211.17192)
- [选读：EAGLE](https://arxiv.org/abs/2401.15077)
- [选读：Medusa](https://arxiv.org/abs/2401.10774)
- [选读：DSpark](https://arxiv.org/abs/2607.05147)
- [课程 more reading 页](https://cs2680.seas.harvard.edu/readings/nov-11.html)


## 版权与来源

原文作者：「橙研所」。本目录为原文离线存档，版权归原作者与公众号所有；引用请注明出处并链接原文。
