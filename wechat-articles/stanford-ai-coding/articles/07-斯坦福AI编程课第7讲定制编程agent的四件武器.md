---
title: "斯坦福 AI 编程课第 7 讲：定制编程 agent 的四件武器"
author: "橙研所"
account: "微信公众平台"
published: "2026-11-08"
source: "https://mp.weixin.qq.com/s/CLeiRwF3lMG6oV2OafJW4Q"
---

# 斯坦福 AI 编程课第 7 讲：定制编程 agent 的四件武器
这是「斯坦福 AI 编程课」系列的第 7 篇。课程是 Stanford 2026 年秋季的 CS 146S《The Modern Software Developer》，讲师 Mihail Eric，客座讲师来自一线公司。课件在课程官网公开，我每讲写一篇，逐页讲，一页不跳。

这一讲回到讲师本人，主题是把 agent 设置调成自己的。前几讲攒下了零件：第 4 讲讲 MCP 和工具调用的两种设计，第 5 讲讲 Agent Skills 的四类用法，第 6 讲看 Lee Robinson 的常驻 agent 跑起来什么样。这一讲做两件事：先把 API，MCP，Skills 三层关系摆正，再给出定制 agent 的四件武器：AGENTS.md，hooks，skills，subagents。课件 14 页，比前几讲薄，机制密度不低。

一、通知与三层对比（第 1–4 页）

API 给人调，MCP 给模型调，Skills 是教 agent 干活的方法包。

第 1 页是封面，课程名 The Modern Software Developer，CS146S，Stanford，Fall 2026，讲师 Mihail Eric。

![](../images/art07-01.jpg)

CS146S 第 7 讲课件 · 第 1 页

第 2 页是通知，三件。项目技术规格周四交。第一个开源贡献周日交。客座讲座换到 STLC 111 教室，此后所有周四的课都移过去，下周四是 Boris Cherny。

![](../images/art07-02.jpg)

CS146S 第 7 讲课件 · 第 2 页

第 3 页把三层放回同一张桌子。API：应用暴露的 HTTP/REST/GraphQL 服务接口；谁来调：你自己，或者 SDK；怎么用：认证，重试，分页，输入校验，全都自己决定。MCP：服务器暴露的工具定义，让 LLM agent 按标准方式调用；谁来调：模型和 agent 运行时，当作 tool calls，不是人手写一次性集成；怎么用：跟外部资源，数据，服务交互的主通道。Skills：可复用的任务包和流程，教 agent 干一件事，通常编排多个工具和端点；谁来用：agent 或 agent 框架，当作够得着的高层能力；怎么用：工作流抽象，意思是这是完成某件事的可重复做法。

![](../images/art07-03.jpg)

CS146S 第 7 讲课件 · 第 3 页

第 4 页补 MCP 的四个附加好处：无缝认证；版本管理和更新容易；跨客户端可移植；远程 MCP 自带能力沙箱。

![](../images/art07-04.jpg)

CS146S 第 7 讲课件 · 第 4 页

二、为什么要自定义（第 5–7 页）

想从编码 agent 拿到最大产出，先把技术栈的控制权拿回来。

第 5 页是节隔页，标题 Customizing Your Agent Setup。

![](../images/art07-05.jpg)

CS146S 第 7 讲课件 · 第 5 页

第 6 页讲动机。从编码 agent 拿到最大生产力，前提是把你的技术栈控制权拿在手里；可用的自定义机制很多，接下来挨个讲。

![](../images/art07-06.jpg)

CS146S 第 7 讲课件 · 第 6 页

第 7 页列四件武器：agent 行为文件（Claude.md 和 AGENTS.md），hooks，skills，subagents。后面四页一件一页。

![](../images/art07-07.jpg)

CS146S 第 7 讲课件 · 第 7 页

三、四件武器逐件讲（第 8–11 页）

行为文件管长期规矩，hooks 管确定性动作，skills 管高频流程，subagents 管上下文隔离。

第 8 页讲 AGENTS.md 怎么设计。定位一句：给 agent 看的 README。结构五块：项目概览，当作代码库的地图；构建和测试命令，写清用哪个不用哪个，例子是用 maven 不用 gradle；代码风格指南；测试说明；安全考量。再加语言和技术栈的坑，例子是 React 18 配 TypeScript，构建工具是 Vite 不是 React。四条写法纪律：指令尽量写得普适；不要贴代码片段，很快过期；留意长度，控制在 300 行以内；大仓库用嵌套配置，根目录 AGENTS.md 当路由器，例如这句：API 网关设计的更多细节，见 docs/API-GATEWAY.md。

![](../images/art07-08.jpg)

CS146S 第 7 讲课件 · 第 8 页

第 9 页讲 hooks：在预定义事件上跑的确定性脚本。事件类型列了五种：PreToolUse，PostToolUse，UserPromptSubmit，PreCompact，还有更多。用例四个：清洗用户的 prompt；拦截敏感动作；对生成的代码跑 linter 和 formatter；任务完成后跑测试。

![](../images/art07-09.jpg)

CS146S 第 7 讲课件 · 第 9 页

第 10 页讲 skills：把高频使用的 prompt 存成文件，agent 可以执行。用例五个：跑测试，做计划，做调研，review 代码，验证输出。这一讲只占了复习位，展开见第 5 讲那 15 页。

![](../images/art07-10.jpg)

CS146S 第 7 讲课件 · 第 10 页

第 11 页讲 subagents：运行时委派。三个要点：为不同的工作流干净地隔开上下文，子 agent 只把最终消息带回来，它的名字，描述，工具表在会话开始时加载；可以隐式触发，也可以显式点名；用来自动化最常见的工作流。用例四个：探索和理解代码库；改动之后简化代码；端到端测试应用；特别适合当边角任务的去处。

![](../images/art07-11.jpg)

CS146S 第 7 讲课件 · 第 11 页

四、MCP 服务器选型（第 12 页）

六类场景各配一个现成服务器，别自己造。

第 12 页给 MCP 服务器的选型清单，六类场景。产品管理：Jira 和 Linear，创建更新 issue，拉 issue 信息发起任务。文档：Notion 和 Confluence，从 feature 规格直接建 issue。可观测：Datadog 和 Sentry，实时的生产调试。数据库：Redshift，调试数据问题，看数据怎么组织。技术文档：Context7，别用过期的库定义，降低幻觉概率。实验追踪：Arize，拿一次测试运行的输出，建议下一轮实验。

![](../images/art07-12.jpg)

CS146S 第 7 讲课件 · 第 12 页

五、收束：上下文的构成（第 13–14 页）

第 13 页是一张收束图，标题 The context story，从上到下摞了七层：System Prompt，Memory.md，环境信息，MCP tools，Skills，AGENTS.md 全局版，AGENTS.md 项目本地版。这一讲的所有机制，最后都落到这张图上：它们各自占据上下文的一段，共同决定 agent 开工时看到什么。

![](../images/art07-13.jpg)

CS146S 第 7 讲课件 · 第 13 页

第 14 页是问答页，无内容。

![](../images/art07-14.jpg)

CS146S 第 7 讲课件 · 第 14 页

最后

这一讲的要点。

三层先分清。API 是给人调的接口，认证重试分页全自己管；MCP 是给模型调的工具定义，标准化，跨客户端，远程自带沙箱；Skills 是教 agent 干活的方法包，编排多个工具，把可重复的做法沉淀下来。

四件武器各管一段。AGENTS.md 管长期规矩：给 agent 的 README，五块结构，少代码片段，300 行以内，大仓库根文件当路由器。Hooks 管确定性动作：事件触发的脚本，清洗，拦截，lint，测试。Skills 管高频流程：prompt 文件化。Subagents 管上下文隔离：只回最终消息，适合边角任务。

选型用现成的。六类场景六个服务器，Jira/Linear，Notion/Confluence，Datadog/Sentry，Redshift，Context7，Arize。

收束那张图值得记住：System Prompt，Memory，环境信息，MCP tools，Skills，全局 AGENTS.md，本地 AGENTS.md，七层摞起来就是 agent 开工时的全部世界。

课程：Stanford CS 146S《The Modern Software Developer》（Fall 2026），讲师 Mihail Eric。本文是非官方笔记，逐页讲解以课件为准。课程主页 https://themodernsoftware.dev ，本讲课件 https://docs.google.com/presentation/d/152VaUifBKH4T6hxd6fCKKM9kJTSAuBmkF8zSYwuTYAo/export/pdf
