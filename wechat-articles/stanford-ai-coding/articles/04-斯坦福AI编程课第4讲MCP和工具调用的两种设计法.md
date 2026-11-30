---
title: "斯坦福 AI 编程课第 4 讲：MCP 和工具调用的两种设计法"
author: "橙研所"
account: "微信公众平台"
published: "2026-11-04"
source: "https://mp.weixin.qq.com/s/soQBHQkeJ1XKez8KNgE3Wg"
---

# 斯坦福 AI 编程课第 4 讲：MCP 和工具调用的两种设计法
这是「斯坦福 AI 编程课」系列的第 4 篇。课程是 Stanford 2026 年秋季的 CS146S《The Modern Software Developer》，讲师是 Mihail Eric。课程每周两次：周二讲师上课，周四多半请业界嘉宾。我按课件逐页讲，一页不跳。

这一篇讲的是第 4 次课，第 2 周的周四，10 月 1 日，讲师课。课表标题是 Full introduction to MCP and tool-calling（theory, setup, and advanced tool design），课件标题是 MCP, Tool-calling, and Beyond。课件一共 17 页，页面上没有印页码，本文的页码按 PDF 算。

前两讲讲 harness 的组件和使用纪律；这一讲往下接一层：模型怎么够到外部世界。课件先讲 MCP 解决什么问题，再拆它的术语和调用流程，然后给两种截然不同的 MCP server 设计法，最后把 API、MCP、Skills 三件套摆在一起对照。

一、通知（第 1–2 页）

OSS 伙伴分配今晚公布，AI 垃圾直接零分。

第 1 页是封面，课程名 The Modern Software Developer，CS146S，Stanford University，Fall 2026，讲师 Mihail Eric。页脚是课程网址 themodernsoftware.dev，之后每一页都有这条红色页脚。

![](../images/art04-01.jpg)

CS146S 第 4 讲课件 · 第 1 页

第 2 页是通知。OSS 伙伴项目的分配今晚公布，课件用加粗写明：AI slop 得 0 分。项目提案今晚截止。Ashley Jepson（Factory）来办 workshop。

补充AI slop 指不加分辩地用 AI 生成、不审查就提交的内容。

![](../images/art04-02.jpg)

CS146S 第 4 讲课件 · 第 2 页

二、MCP 是什么（第 3–6 页）

模型的知识是静态的，MCP 是喂动态数据的标准接口。

第 3 页是节隔页，标题 MCP, Tool-calling, and Beyond。

![](../images/art04-03.jpg)

CS146S 第 4 讲课件 · 第 3 页

第 4 页讲为什么需要它。LLM 的世界知识很广但是静态的，只在重训时更新。要建完全自主的系统，需要可靠的方式把动态数据喂进去。

![](../images/art04-04.jpg)

CS146S 第 4 讲课件 · 第 4 页

第 5 页给定义。MCP，Model Context Protocol：一个开放协议，让系统用跨集成通用的方式给 AI 模型提供上下文。课件给了一句大白话：给 LLM 暴露工具的标准格式。

![](../images/art04-05.jpg)

CS146S 第 4 讲课件 · 第 5 页

第 6 页讲基本账。MCP 免去了 M×N 连接器的需要：不用为每对宿主和工具重复实现认证，错误处理，限流；用 JSON-RPC 统一输出格式。集成的数量从 M×N 降到 M+N。

![](../images/art04-06.jpg)

CS146S 第 4 讲课件 · 第 6 页

三、术语和调用流程（第 7–10 页）

四个角色，五步流程。

第 7 页是对照图的上半：Originally。左边三个宿主（Cursor，Claude Desktop，ChatGPT），右边四个工具（GitHub，Slack，Jira，Google Drive），每个宿主连每一个工具，十二根线。

![](../images/art04-07.jpg)

CS146S 第 4 讲课件 · 第 7 页

第 8 页是下半：Now with MCP。同样三个宿主和四个工具，中间出现 MCP 一层。每个宿主接一次 MCP，每个工具接一次 MCP，七根线。这就是 M×N 到 M+N。

![](../images/art04-08.jpg)

CS146S 第 4 讲课件 · 第 8 页

第 9 页把术语和流程钉死。四个角色：Host，宿主，如 Cursor，Claude Desktop；MCP Client，嵌在宿主里的库，每个 server 一个有状态会话；MCP Server，包在工具前面的轻量包装；Tool，可调用的函数，可以是数据源或 API。五步流程：一，客户端调 tools/list 问 server「你能干什么」；二，server 返回 JSON，描述每个工具的名字，摘要，JSON schema；三，宿主把这些 JSON 注入模型的上下文；四，用户提示词触发模型，模型发出一次结构化的工具调用；五，MCP server 执行，会话继续。传输层提供 stdio 和流式 HTTP 两种。

![](../images/art04-09.jpg)

CS146S 第 4 讲课件 · 第 9 页

第 10 页是一张时序图，把五步串成一个例子。用户说「总结 Jack 发我的邮件」：一，问模型；二，客户端向 MCP server 要工具清单；三，模型挑中邮件工具并给参数；四，server 调函数拿结果；五，响应送回，答案出来。

![](../images/art04-10.jpg)

CS146S 第 4 讲课件 · 第 10 页

四、两种 MCP server 设计法（第 11–14 页）

方案一：为结果设计，不包装 REST。方案二：只留 search 和 execute 两个工具。

第 11 页讲方案一，先泼冷水：MCP 不是 REST API 的包装。那样做会得到太多小工具，大而复杂的上下文，agent 花太多时间编排逻辑。四条最佳实践：为结果设计，不为操作设计，课件给的对照是 send_payment(user_email)，而不是取用户，列账户，再发款的三步链；参数要显式，不要嵌套字典；说明就是上下文，docstring 和错误信息都是提示词；为发现而命名，工具名带服务前缀。

![](../images/art04-11.jpg)

CS146S 第 4 讲课件 · 第 11 页

第 12 页讲方案二。MCP server 一多，每个 server 就只暴露两个工具：search 和 execute。agent 调 search 找到相关的工具和定义；execute 生成确定性代码去执行操作。上下文大幅缩减，而且这个做法与接了多少个 MCP server 无关。课件给了数字：token 缩减 90% 以上。

![](../images/art04-12.jpg)

CS146S 第 4 讲课件 · 第 12 页

第 13 页是方案二的示例，任务：找到一张 Jira 工单，用 Google Drive 里的信息更新它。图上示意 search 先找到相关的工具定义，execute 再生成代码完成操作。

![](../images/art04-13.jpg)

CS146S 第 4 讲课件 · 第 13 页

第 14 页是节隔页，标题 Advanced MCP Architecture Design，本讲到这里收束，不展开。

![](../images/art04-14.jpg)

CS146S 第 4 讲课件 · 第 14 页

五、Agent Skills 和三件套对照（第 15–17 页）

Skills 是教 agent 做一类事的程序包；API 给开发者，MCP 给模型，Skills 给工作流。

第 15 页讲 Agent Skills：一个动态加载 agent 能力的标准。三个特征：领域特定；代码和提示词组合；agent 按需加载。用例：文档写作，幻灯片制作，数据分析，等等。

![](../images/art04-15.jpg)

CS146S 第 4 讲课件 · 第 15 页

第 16 页是一页 Agent Skills 的示意图。

![](../images/art04-16.jpg)

CS146S 第 4 讲课件 · 第 16 页

第 17 页把三件套放进一张对照表，每件三问。APIs：是什么，应用暴露给开发者的 HTTP/REST/GraphQL 服务接口；谁来调，你或 SDK；怎么用，认证，重试，分页，输入校验都由你决定。MCP：是什么，server 暴露的工具定义，让 LLM agent 以标准化方式调用；谁来调，模型或 agent 运行时，不是写定制集成的开发者；怎么用，与外部资源、数据、服务交互的主要机制。Skills：是什么，可复用的任务包或流程，教 agent 怎么做成一件事，通常要编排多个工具和端点；谁来调，agent 或 agent 框架，作为更高层的能力；怎么用，工作流抽象，「这是完成 X 的可复用办法」。

![](../images/art04-17.jpg)

CS146S 第 4 讲课件 · 第 17 页

最后

这一讲的要点。

MCP 解决的是接线问题。宿主和工具从两两定制变成各接一次协议层，M×N 变 M+N；JSON-RPC 统一了描述，认证和错误处理不用重写。

调用流程五步：要清单，回描述，注入上下文，模型点名调用，server 执行。记住四个角色：Host，Client，Server，Tool。

server 设计有两派。一派为结果设计：少而粗的工具，显式参数，说明写成提示词。另一派走极端：只有 search 和 execute 两个工具，token 省 90% 以上，代价是每次都要先搜。

三件套各归其位：API 给开发者调，MCP 给模型调，Skills 是打包的工作流。

延伸阅读，课程官网这一讲列了 Enterprise MCP（Cloudflare）。

课程：Stanford CS146S《The Modern Software Developer》（Fall 2026），讲师 Mihail Eric，课程主页 themodernsoftware.dev。本文是非官方笔记，逐页讲解以课件为准。本讲课件：https://docs.google.com/presentation/d/1q2cB1a7P4XsR0UJqE0RmtZFeggNOLdPaSnOpbBVewHA/edit
