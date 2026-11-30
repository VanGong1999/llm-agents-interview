---
title: "斯坦福 AI 编程课第 3 讲：RePPIT，写给 agent 的五步工作法"
author: "橙研所"
account: "微信公众平台"
published: "2026-11-03"
source: "https://mp.weixin.qq.com/s/0iR-xl-RdYEyr5vACXhWJw"
---

# 斯坦福 AI 编程课第 3 讲：RePPIT，写给 agent 的五步工作法
这是「斯坦福 AI 编程课」系列的第 3 篇。课程是 Stanford 2026 年秋季的 CS146S《The Modern Software Developer》，讲师是 Mihail Eric。课程每周两次：周二讲师上课，周四多半请业界嘉宾。我按课件逐页讲，一页不跳。

这一篇讲的是第 3 次课，第 2 周的周二，9 月 29 日，讲师课。课表标题是 Advanced prompting and agentic dev frameworks（RePPIT, spec-driven development），课件标题是 Advanced Prompting and Context Engineering for Complex Codebases。课件一共 18 页，页面上没有印页码，本文的页码按 PDF 算。

上一讲把 harness 拆成八个组件；这一讲讲怎么用。目标一句话：把想到哪问到哪的 ad-hoc prompting，换成一套可靠的工作流，用 AI 快速上手陌生代码库，系统地做完复杂的编码任务。课件给的答案是一个五步框架 RePPIT，加上两个现成的 spec 驱动框架和一套上下文预算的规矩。

一、通知（第 1–2 页）

Factory 来办 workshop，十四家开源伙伴项目公布。

第 1 页是封面，课程名 The Modern Software Developer，CS146S，Stanford University，Fall 2026，讲师 Mihail Eric。页脚是课程网址 themodernsoftware.dev，之后每一页都有这条红色页脚。

![](../images/art03-01.jpg)

CS146S 第 3 讲课件 · 第 1 页

第 2 页是通知。Factory 周四课后办 workshop，6:20 到 6:45。OSS 伙伴项目公布，列了十四家：Anyscale（Ray），Arize AI（Phoenix），Browserbase，cmux，CopilotKit，CrewAI，HeyGen，Marimo，OpenHands，Pi，Unsloth AI，Vercel，Warp，Zilliz。

![](../images/art03-02.jpg)

CS146S 第 3 讲课件 · 第 2 页

二、从 vibe coding 到生产线代码（第 3–9 页）

vibe coding 混淆了预期。生产环境的 AI 代码，要的是方法性。

第 3 页是节隔页，标题 Advanced Prompting and Context Engineering for Complex Codebases。

![](../images/art03-03.jpg)

CS146S 第 3 讲课件 · 第 3 页

第 4 页定方向。目标两条：走出 ad-hoc prompting，建立一个稳健可靠的同步 AI 开发工作流；用 AI 快速 onboard 陌生代码库，系统地完成复杂编码任务。本讲计划三条：学会快速上手大型陌生代码库；通过 RePPIT 框架学 spec 驱动工程，五步是 Research，Propose，Plan，Implement，Test；了解其他 spec 驱动的 AI 开发框架。

![](../images/art03-04.jpg)

CS146S 第 3 讲课件 · 第 4 页

第 5 页是一页无文字的视觉页，示意开发方式的演进：从直接对话式的提示，到写 spec 交给 agent 照做，再到一个人监督一组 agent 并行干活。

![](../images/art03-05.jpg)

CS146S 第 3 讲课件 · 第 5 页

第 6 页一句话做标题：vibe coding 混淆了预期。

补充vibe coding 指 2025 年流行起来的做法：对 AI 描述感觉，让它直接生成代码，不看懂也不审查。这个词由 Andrej Karpathy 提出，后来泛指一切「凭感觉写」的 AI 编程。

![](../images/art03-06.jpg)

CS146S 第 3 讲课件 · 第 6 页

第 7 页抛了一个问题：你会怎么做一个 Mint 的克隆？页面配了一张 Mint 风格的记账应用界面示意：左边账户列表，主区是支出随时间的折线图和按类目的占比。这一页是课堂提问，引出下面的对照。

![](../images/art03-07.jpg)

CS146S 第 3 讲课件 · 第 7 页

第 8 页给立场：写生产环境的 AI 代码，需要 methodical，讲方法。

![](../images/art03-08.jpg)

CS146S 第 3 讲课件 · 第 8 页

第 9 页把方法落成五条原则：理解一个陌生的代码库；提出几个方案；规划最有希望的方案；实现它；测试它。

![](../images/art03-09.jpg)

CS146S 第 3 讲课件 · 第 9 页

三、RePPIT 五步（第 10–14 页）

五个词：Research，Propose，Plan，Implement，Test。

第 10 页只有两个词：Use RePPIT。

![](../images/art03-10.jpg)

CS146S 第 3 讲课件 · 第 10 页

第 11 页把 RePPIT 五个词展开：Research 研究，Propose 提案，Plan 计划，Implement 实现，Test 测试。对应第 9 页的五条原则。

![](../images/art03-11.jpg)

CS146S 第 3 讲课件 · 第 11 页

第 12 页是现场演示，任务是一个真实功能：加一条趋势线，按类目展示随时间的支出变化。讲师用 RePPIT 流程当场做。

![](../images/art03-12.jpg)

CS146S 第 3 讲课件 · 第 12 页

第 13 页是上下文窗口的分区图，本讲最实用的一页。窗口从上到下分四段：系统提示词；AGENTS.md / CLAUDE.md；任务相关的上下文；底下标着 the dumb zone，笨区。中间两段旁边标注：智能 token 的二分之一到四分之三要留给它们。意思是窗口下部那段是低效区，别让任务上下文把它挤满。

补充这是上一讲「避免 dumb zone」的展开。上一讲在工具清单里提过工具膨胀会把上下文挤进笨区；这一讲给了预算数字：任务上下文控制在智能 token 的一半到四分之三以内。

![](../images/art03-13.jpg)

CS146S 第 3 讲课件 · 第 13 页

第 14 页给三条最佳实践。一，仔细审你的 spec：spec 错了后面全错。二，很大的功能要拆成任务清单：每完成一项，把 agent 的工作写成一份书面产物；这份产物成为下一项任务的上下文。三，非常小心你的上下文窗口，守住智能 token 的二分之一到四分之三。

![](../images/art03-14.jpg)

CS146S 第 3 讲课件 · 第 14 页

四、任务委派的分级（第 15–16 页）

从简单提示到研究加计划循环，四档委派方式各有适用场景。

第 15 页讲任务委派的分级，四种方式由轻到重：简单提示；做个计划；先研究再计划；（先研究再计划）× N，循环多轮。页底提问：什么时候用哪一档？

![](../images/art03-15.jpg)

CS146S 第 3 讲课件 · 第 15 页

第 16 页接着这个主题，主体是一张引用图（右下角标 Source），把委派方式放进一个四象限：横轴任务复杂度，纵轴上下文窗口预算。低复杂度配低预算，简单提示就够；复杂度上去，先做计划；预算富余，先研究再计划；两个都高，研究加计划的循环跑 N 轮。这正是第 15 页四种方式的选择依据。

![](../images/art03-16.jpg)

CS146S 第 3 讲课件 · 第 16 页

五、现成框架和 spec 管理（第 17–18 页）

Superpowers 端到端带 TDD，OpenSpec 轻量管理 spec 变更。

第 17 页介绍两个流行的 spec 驱动框架。Superpowers：一套有主见的端到端引导式工作流，用来解决复杂任务；基于 TDD；一组 agent 技能，覆盖 spec 和计划的创建、实现、测试；内置并行。OpenSpec：一套轻量的流程，管理 spec 和实现计划的开发；有一套干净的方法论，跟踪 source-of-truth spec 的变更，在 diff 做完后把它们合并回去。

![](../images/art03-17.jpg)

CS146S 第 3 讲课件 · 第 17 页

第 18 页讲 spec 管理：spec 放在哪里？两种答案：放进 Linear，或者本地加 Git（OpenSpec 的做法）。代码库各部分的设计取舍和决策点，可以放在 .notes/ 目录里。

![](../images/art03-18.jpg)

CS146S 第 3 讲课件 · 第 18 页

最后

这一讲的要点。

从 vibe coding 到生产线代码，差的是方法性。五条原则收成五个词就是 RePPIT：研究，提案，计划，实现，测试。上一讲拆的是 harness 的组件，这一讲给的是使用 harness 的纪律。

上下文窗口要分区管理。系统提示词和 AGENTS.md 在顶上，任务上下文占中间，智能 token 的二分之一到四分之三画成预算线；超了就拆任务，每项产出书面产物，喂给下一项。

委派方式分四档：简单提示，做计划，先研究再计划，研究加计划的循环。任务越复杂，档位越高。

延伸阅读，课程官网这一讲列了三样：The Context Tax: When to Compact，OpenSpec，Superpowers。

课程：Stanford CS146S《The Modern Software Developer》（Fall 2026），讲师 Mihail Eric，课程主页 themodernsoftware.dev。本文是非官方笔记，逐页讲解以课件为准。本讲课件：https://docs.google.com/presentation/d/17brqoQQZHF3K82WgYaV6urAV3Q7iIwyGUBYRvSuY8QY/edit
