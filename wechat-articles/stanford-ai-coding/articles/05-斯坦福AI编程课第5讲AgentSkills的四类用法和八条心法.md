---
title: "斯坦福 AI 编程课第 5 讲：Agent Skills 的四类用法和八条心法"
author: "橙研所"
account: "微信公众平台"
published: "2026-11-05"
source: "https://mp.weixin.qq.com/s/edoOH53R6BL0i6ax-cPDEg"
---

# 斯坦福 AI 编程课第 5 讲：Agent Skills 的四类用法和八条心法
这是「斯坦福 AI 编程课」系列的第 5 篇。课程是 Stanford 2026 年秋季的 CS146S《The Modern Software Developer》，讲师是 Mihail Eric。课程每周两次：周二讲师上课，周四多半请业界嘉宾。我按课件逐页讲，一页不跳。

这一篇讲的是第 5 次课，第 3 周的周二，10 月 6 日，讲师课。课表标题是 All about agent skills（including web skills），课件标题是 Agent Skills Best Practices。课件一共 15 页，页面上没有印页码，本文的页码按 PDF 算。

上一讲结尾用一页带过 Agent Skills；这一讲整个给它。课件先讲为什么 skills 值得单占一讲，再按四类给真实例子，最后给八条最佳实践，一半和你怎么写 skill 有关，一半和你怎么攒自己的技能库有关。

一、通知（第 1–2 页）

作业三周五截止，下一讲嘉宾是 Lee Robinson。

第 1 页是封面，课程名 The Modern Software Developer，CS146S，Stanford University，Fall 2026，讲师 Mihail Eric。页脚是课程网址 themodernsoftware.dev，之后每一页都有这条红色页脚。

![](../images/art05-01.jpg)

CS146S 第 5 讲课件 · 第 1 页

第 2 页是通知。作业三周五截止。Claude Code 和 Cursor 各给了课程额度。Austin 来自 Cmux。下一讲是嘉宾课，讲者 Lee Robinson。

![](../images/art05-02.jpg)

CS146S 第 5 讲课件 · 第 2 页

二、为什么是 skills（第 3–6 页）

MCP 管第三方集成，skills 管长流程。

第 3 页是节隔页，标题 Agent Skills Best Practices。

![](../images/art05-03.jpg)

CS146S 第 5 讲课件 · 第 3 页

第 4 页讲为什么。MCP 适合编码 agent 的第三方集成；而 LLM 惊人地擅长跟随较长的流程，把这类能力暴露出来，是任何 harness 的重要部分。一句话：接外部世界靠 MCP，沉淀做事方法靠 skills。

![](../images/art05-04.jpg)

CS146S 第 5 讲课件 · 第 4 页

第 5 页重申定义：agent skills 是动态加载 agent 能力的标准。三个特征：领域特定；代码和提示词组合；agent 按需加载。用例：文档写作，幻灯片制作，数据分析，等等。这一页和上一讲第 15 页同源，这一讲把它展开。

![](../images/art05-05.jpg)

CS146S 第 5 讲课件 · 第 5 页

第 6 页只有一个词 DEMO，讲师现场演示，课件无内容。

![](../images/art05-06.jpg)

CS146S 第 5 讲课件 · 第 6 页

三、四类 skill（第 7–11 页）

代码理解与规划，验证，代码风格，杂项。

第 7 页给技能分类，四类：代码理解与规划；验证；代码风格；杂项。杂项里点名浏览器解析。后面四页一类一个。

![](../images/art05-07.jpg)

CS146S 第 5 讲课件 · 第 7 页

第 8 页讲第一类，代码理解与规划。例子两个：RePPIT skills，上一讲那个五步工作法做成了技能；grill-me 和 grill-with-docs，来自 Matt Pocock。这类 skill 的作用，课件写的是：为一个任务发展出心理模型。

补充Matt Pocock 是 TypeScript 社区知名教育者，AI Hero 课程作者，后来做了 agent 技能相关的工作。grill 系列技能的用法是让 agent 反复拷问用户的计划，逼出含糊之处。

![](../images/art05-08.jpg)

CS146S 第 5 讲课件 · 第 8 页

第 9 页讲第二类，验证。例子一个：create-verification-skill。让 agent 干完活后按验证 skill 自查。

![](../images/art05-09.jpg)

CS146S 第 5 讲课件 · 第 9 页

第 10 页讲第三类，代码风格。定义代码级的最佳实践；对 code review agent 特别有用。

![](../images/art05-10.jpg)

CS146S 第 5 讲课件 · 第 10 页

第 11 页讲第四类，杂项里的浏览器解析，给了地址 https://browse.sh/ 。

![](../images/art05-11.jpg)

CS146S 第 5 讲课件 · 第 11 页

四、八条最佳实践（第 12–13 页）

上半讲怎么攒：聚焦，移植，挖自己的聊天记录。下半讲怎么写：触发词，渐进披露，模块化，带验证。

第 12 页给前四条。一，范围聚焦：一个 skill 只做一个明确定义的任务。二，维护你自己的技能集，可以轻松跨项目搬运，课件引了 poteto 的话：厨师自带刀具走厨房。三，挖你自己的对话记录：skills 是用 markdown 写的流程，去翻你自己的聊天，看你在哪些地方插手或纠正过 agent，那些就是值得沉淀成 skill 的地方。四，别烧 token 和时间重造轮子：给 agent 配一个 CLI 工具，把样板代码包进 skill。

![](../images/art05-12.jpg)

CS146S 第 5 讲课件 · 第 12 页

第 13 页给后四条。五，写明触发场景：哪些情况、哪些请求语句应该触发这个 skill。六，渐进披露：需要额外上下文时，按需引用特定文件。七，模块化，让 skills 可以组合。八，维护一个验证 skill，让 agent 检查自己的工作，这样才形成改进循环。

![](../images/art05-13.jpg)

CS146S 第 5 讲课件 · 第 13 页

五、收尾（第 14–15 页）

第 14 页是 APIs、MCP、Skills 三件套对照表，和上一讲结尾那张相同：APIs 给开发者调，MCP 给模型调，Skills 是打包的工作流。连讲两遍，说明这是本块的地基。

![](../images/art05-14.jpg)

CS146S 第 5 讲课件 · 第 14 页

第 15 页只有 Questions 一词，本讲结束。

![](../images/art05-15.jpg)

CS146S 第 5 讲课件 · 第 15 页

最后

这一讲的要点。

Skills 和 MCP 分工清楚：MCP 接外部系统，skills 沉淀做事流程。判断一个能力该不该做成 skill，先看它是不是一个可复用、可描述的长流程。

四类用法：规划类帮 agent 建心理模型（RePPIT、grill-me）；验证类让 agent 自查；风格类喂给 code review；杂项如 browse.sh 管浏览器解析。

八条心法里最值钱的是挖自己的聊天记录：你在哪里插手，哪里就有一个没沉淀的流程。以及那句「厨师自带刀具走厨房」：技能库是你自己的，跟着你换项目。

延伸阅读，课程官网这一讲列了 pstack，Matt Pocock's Skills，browse.sh。

课程：Stanford CS146S《The Modern Software Developer》（Fall 2026），讲师 Mihail Eric，课程主页 themodernsoftware.dev。本文是非官方笔记，逐页讲解以课件为准。本讲课件：https://docs.google.com/presentation/d/15bPu5c-i8D8McTh6l7SpUPk2n9M_Y-CdDQLfyzL8RD8/edit
