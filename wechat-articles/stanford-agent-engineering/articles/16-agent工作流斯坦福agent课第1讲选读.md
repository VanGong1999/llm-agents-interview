---
title: "agent 工作流：斯坦福 agent 课第 1 讲选读"
author: "橙研所"
account: "微信公众平台"
published: "2026-09-25"
source: "https://mp.weixin.qq.com/s/NNdjF2eyeGbWxlU6D_IcVA"
---

# agent 工作流：斯坦福 agent 课第 1 讲选读
这是「斯坦福 Agent 工程课」系列的读物篇。据课程官网，第 1 讲「Intro to Agentic Systems」列了两篇选读，这是第一篇：吴恩达（Andrew Ng）2024 年 3 月 20 日发在 The Batch 周刊上的一封信，标题是《Agentic Design Patterns Part 1》，副标题「Four AI agent strategies that improve GPT-4 and GPT-3.5 performance」。

原文很短，网页标注的阅读时间是 2 分钟。它做了三件事：提出一个判断，用一张图给出证据，再给出一个把 agent 设计模式分成四类的框架。原文没有分节，下面按段落顺序讲。

补充The Batch 是吴恩达创办的 DeepLearning.AI 出的 AI 新闻周刊，每期开头是他写的一封信，以「Dear friends」开头。这封信是一个五篇系列的第一篇，后四篇分别展开反思、工具使用、规划和多 agent 协作。

一、判断：agent 工作流今年会推动大量进展

信的第一段就给出结论：agent 工作流带来的进展，今年可能超过下一代基础模型。

原话是：「I think AI agent workflows will drive massive AI progress this year — perhaps even more than the next generation of foundation models.」他说这是一个重要趋势，呼吁所有做 AI 的人关注。

二、零样本和 agent 工作流的区别

他用写文章作比喻：零样本是一口气写完不许回删，agent 工作流是反复修改。

吴恩达说，今天大家主要用零样本（zero-shot）模式使用 LLM：给一个 prompt，模型逐个 token 生成最终结果，中间不修改。这就像让一个人从头到尾写一篇文章，一路打字不许按退格键，还期待写得很好。他说尽管这么难，LLM 做得已经出奇地好。

用 agent 工作流，就可以让 LLM 对一份文档反复迭代。比如按下面的步骤走：

先列提纲；再决定需不需要上网搜索、搜什么；然后写初稿；接着通读初稿，找出站不住的论点和多余的信息；再根据找到的问题修改；如此往复。

他说，对大多数人类作者来说，这种迭代是写出好文章的关键。对 AI 也一样，这种迭代式工作流的效果比一次写完好得多。

补充零样本指 prompt 里不给示例，直接让模型完成任务。这里吴恩达用它指更宽的意思：只调用一次模型、一次生成完就交付。

三、证据：HumanEval 上的一张图

图的结论写在正文里：从 GPT-3.5 换到 GPT-4 的提升，远小于给模型加上 agent 工作流带来的提升。

吴恩达提到，Devin 的演示最近在社交媒体上很火。他的团队一直在跟踪写代码的 AI，分析了多个研究团队的结果，看各种算法在 HumanEval 这个常用编程基准上的表现。结果就是下面这张图。

补充Devin 是 Cognition 公司 2024 年 3 月发布的编程 agent。HumanEval 是 OpenAI 2021 年发布的编程基准，164 道 Python 函数题，按生成的代码能否通过单元测试来计分。

![](../images/art16-01.jpg)

原文插图 · GPT-3.5 和 GPT-4 在零样本与 agent 工作流下的 HumanEval 成绩

图的标题是「GPT-3.5 and GPT-4 performance using zero-shot and agent workflows」。中间的蓝色横条是 HumanEval 分数，从 40 到 100。横条上方是基于 GPT-3.5 的方法，下方是基于 GPT-4 的方法。每个圆圈的颜色代表一类设计模式，右上角的图例是：绿色零样本，红色反思（Reflection），青色工具使用（Tool Use），橙色规划（Planning），深蓝色多 agent（Multi-Agent）。

正文给了三个数：GPT-3.5 零样本 48.1%，GPT-4 零样本 67.0%，套上 agent 循环的 GPT-3.5 最高到 95.1%。

图上 GPT-3.5 这一行，除了零样本，还有四个方法。按图上的位置读，大约在 75 分附近的是 Intervenor（多 agent）和 ANPL（工具使用），大约 83 分是 Language Agent Tree Search（规划），最右边约 95 分的是 LDB + Reflexion（图上标为工具使用），对应正文说的 95.1%。

GPT-4 这一行，零样本在 67 附近。右边的方法都集中在 85 分以上：CodeT、MetaGPT 和 ANPL 大约在 85 到 87 之间；Reflexion 大约 91；Language Agent Tree Search 和 Agent Coder 在 94 到 97 之间。

图下方的说明写着：图上是 GPT-3.5 和 GPT-4 在 HumanEval 上的零样本成绩，另外一些算法在这两个模型之上加了 agent 工作流，图上也标了它们的成绩。感谢 Joaquin Dominguez 和 John Santerre 协助分析。

补充图上除了三个正文给出的数字，其他位置都是按圆圈在刻度上的位置读出来的，只是近似值。各方法的准确分数要看它们各自的论文。

四、框架：agent 的四种设计模式

信的后半段给出一个分类框架，把 agent 的设计模式分成四类。

吴恩达说，开源 agent 工具和学术论文都在快速增多，这让人兴奋，也让人困惑。为了帮大家理清这些工作，他分享一个给 agent 设计模式分类的框架。他说自己的团队 AI Fund 已经在很多应用里成功用了这些模式。四类是：

**反思（Reflection）**：LLM 检查自己的输出，想办法改进。

**工具使用（Tool Use）**：给 LLM 提供网页搜索、代码执行或其他函数，帮它收集信息、采取行动或处理数据。

**规划（Planning）**：LLM 想出一个多步计划并执行，来达成目标。他举的例子还是写文章：先写提纲，再上网调研，再写草稿，依此类推。

**多 agent 协作（Multi-agent collaboration）**：多个 AI agent 一起工作，分工、讨论、辩论，得到比单个 agent 更好的方案。

补充这四类在第 1 讲课件里都出现过。反思对应「规划与推理」部分的 Reflexion，规划对应五个组件里的「规划与推理」，工具使用对应五个组件里的「工具」和复合 AI 系统一节的工具调用，多 agent 协作对应推理增强里的多 agent 辩论和编排者。按课程官网的课表，第 4 讲讲工具使用和 MCP，第 8 讲讲多 agent 系统。

信的最后一句说，下周会逐一展开这四种模式，并给每种推荐阅读材料。落款是「Keep learning! Andrew」。

最后

这封信可以压成三句话：

吴恩达认为，2024 年 agent 工作流带来的 AI 进展可能超过下一代基础模型。

他给的证据是 HumanEval：GPT-3.5 零样本 48.1%，GPT-4 零样本 67.0%，套上 agent 循环的 GPT-3.5 最高 95.1%。换更强模型带来的提升，不如加 agent 工作流带来的提升大。

他把 agent 设计模式分成四类：反思，工具使用，规划，多 agent 协作。

这篇是第 1 讲的选读，第 1 讲的逐页讲解在同一次推送的头条。同一讲的必读（Zaharia 等《The Shift from Models to Compound AI Systems》）和另一篇选读（Si 等《Towards Execution-Grounded Automated AI Research》）也各有一篇讲解。

本文是斯坦福 CS 329Z《Engineering AI Agents》（Fall 2026）第 1 讲选读文章的中文讲解，非官方，内容以原文为准。原文：Andrew Ng，《Agentic Design Patterns Part 1》，The Batch，2024 年 3 月 20 日，https://www.deeplearning.ai/the-batch/how-agents-can-improve-llm-performance/ 。插图来自原文。课程主页 https://cs329z.stanford.edu/ 。
