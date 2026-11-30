---
title: "斯坦福 AI 编程课第 9 讲：把代码库改成 agent 能干活的样子"
author: "橙研所"
account: "微信公众平台"
published: "2026-11-12"
source: "https://mp.weixin.qq.com/s/Ge-hdCDP6v32IzuOZWOK_w"
---

# 斯坦福 AI 编程课第 9 讲：把代码库改成 agent 能干活的样子
这是「斯坦福 AI 编程课」系列的第 8 篇。课程是 Stanford 2026 年秋季的 CS 146S《The Modern Software Developer》，讲师 Mihail Eric，客座讲师来自一线公司。课件在课程官网公开，我每讲写一篇，逐页讲，一页不跳。

第 8 讲是 Boris Cherny 的客座（Claude Code 创造者），官网没有挂课件，这篇直接讲第 9 讲，10 月 20 日的 Agent readiness in your repos，主题是把代码库改造成 agent 能干活的样子。先说页数：这份课件文件共 15 页，但第 11 页起是 Background Coding Agent Workflows，属于 11 月 10 日那一讲，本篇只讲到第 10 页，后面 5 页到时单独成篇。

一、开场与回收（第 1–3 页）

人能绕过去的坑，agent 绕不过去。

第 1 页是封面，课程名 The Modern Software Developer，CS146S，Stanford，Fall 2026，讲师 Mihail Eric。

![](../images/art08-01.jpg)

CS146S 第 9 讲课件 · 第 1 页

第 2 页是通知，四件。作业 4 周日截止。第一次开源贡献做得怎么样了，课上聊。期中问卷。周四客座 Eno Reyes（Factory 的 CTO），教室换到 STLC 111，此后周四的课都在那里。

![](../images/art08-02.jpg)

CS146S 第 9 讲课件 · 第 2 页

第 3 页是回收页，第 7 讲收尾出现过的那张上下文构成图原样再现：System Prompt，Memory.md，环境信息，MCP tools，Skills，AGENTS.md 全局版，本地版。上一讲讲的是怎么往这七层里塞东西，这一讲讲的是这七层之外的东西：代码库本身。

![](../images/art08-03.jpg)

CS146S 第 9 讲课件 · 第 3 页

二、为什么要 agent-ready（第 4–5 页）

代码库今天不是为 agent 准备的。

第 4 页是节隔页，标题 Creating agent-ready repositories。

![](../images/art08-04.jpg)

CS146S 第 9 讲课件 · 第 4 页

第 5 页讲动机，三句。大多数代码库今天没有为 agent 准备好。语言模型的很多混乱，来自在一个又脏又不完整的开发环境里试着完成任务。该做的优化是：让代码库和环境好到人和 agent 都能看懂发生了什么。

![](../images/art08-05.jpg)

CS146S 第 9 讲课件 · 第 5 页

三、两张对照表（第 6–7 页）

同一个坑，人有八种绕法，agent 一个都绕不过去。

第 6 页列人能绕过去的八种坑。测试覆盖不足，人手动点一遍。文档过期，人去烦同事。没有 linter，人自己盯着分号。构建时好时坏，人重试一次。上手流程复杂，人再烦一次同事。可观测性差，人翻日志。没有安全扫描，人的选择是「现在先不管它」。代码写法不统一，人靠口口相传的部落知识。

![](../images/art08-06.jpg)

CS146S 第 9 讲课件 · 第 6 页

第 7 页列同样这些坑在 agent 身上变成什么。没有测试，agent 无法验证对错。没有文档和规范，agent 无法保证一致性。构建不可靠，agent 无法验证自己的改动。没有可观测性，agent 无法调试。环境搭建复杂，环境就没法复现。没有安全检查，agent 会引入漏洞。人靠软技能兜底的地方，agent 直接断路。

![](../images/art08-07.jpg)

CS146S 第 9 讲课件 · 第 7 页

四、清单与解锁（第 8–9 页）

五项检查做完，解锁的是长任务和并行。

第 8 页给 agent-ready 环境清单，五项。足够的测试覆盖。封闭（hermetic）的构建系统。文档齐全且写法一致的设计模式，不留过期的 README。可验证的检查。一份给 agent 的专属手册，AGENTS.md 这类。

![](../images/art08-08.jpg)

CS146S 第 9 讲课件 · 第 8 页

第 9 页讲做完这些解锁了什么，五件。大任务的完成，比如大规模迁移。团队多个成员同时跑多个 agent 工作负载。自动化的代码审查。长时间运行且结果可验证的 agent 任务。老代码库（brownfield）上的 agent 工作负载。

![](../images/art08-09.jpg)

CS146S 第 9 讲课件 · 第 9 页

五、演示（第 10 页）

第 10 页是节隔页，标题 Agent readiness demo，课堂上现场演示，无幻灯内容。

![](../images/art08-10.jpg)

CS146S 第 9 讲课件 · 第 10 页

最后

这一讲的要点。

一个判断：LLM 用得混乱，常常不赖模型，赖环境。代码库是给会烦同事、会重试、会「先不管它」的人类维护的；agent 没有这些软技能，坑就是断路。

两张对照表是全讲的核心。人的八种绕法：手动测试，烦同事，盯分号，重试，翻日志，先不管，部落知识。agent 的六种断路：没测试验证不了对错，没文档保证不了一致，构建不稳验证不了改动，没观测没法调试，环境复杂不可复现，没安全检查会引入漏洞。

清单五项记一遍：测试覆盖，封闭构建，一致且不过期的文档，可验证的检查，AGENTS.md 这类 agent 手册。做完解锁五件事：大迁移，多 agent 并行，自动代码审查，可验证的长任务，老代码库上的作业。

课件文件尾部还有 5 页 Background Coding Agent Workflows，那是 11 月 10 日那一讲的内容，到时候单独成篇。

课程：Stanford CS 146S《The Modern Software Developer》（Fall 2026），讲师 Mihail Eric。本文是非官方笔记，逐页讲解以课件为准。课程主页 https://themodernsoftware.dev ，本讲课件 https://docs.google.com/presentation/d/1yCxocmUrGIN7IrC42WB6NW08PtYYFLe1ombDj3Ay6_8/export/pdf
