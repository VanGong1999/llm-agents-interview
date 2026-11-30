---
title: "哈佛 Agent 系统课第 2 讲：Claude Code 怎样工作"
author: "橙研所"
account: "微信公众平台"
published: "2026-10-18"
source: "https://mp.weixin.qq.com/s/O_NRzIbVw4fJ1J_BF5ivXA"
---

# 哈佛 Agent 系统课第 2 讲：Claude Code 怎样工作
![](../images/art01-01.jpg)

这是「哈佛 Agent 系统课」系列的第 2 篇。第 2 讲在官网课表上是 9 月 9 日，课件标题是 Agent From a User's Perspective I: How Claude Code Works，官网课表写作 Agents use I，课件 53 页。这一讲回答三件事：一句 prompt 怎样变成多轮推理和工具调用；无状态的模型靠什么记住东西；skill，MCP，hook，plugin 各管哪一层。

我按课件逐页讲，封面，过渡页和重复页只用一句带过。本文页码按 PDF 数，课件页脚的编号从第 13 页起比 PDF 大，最多大 7。上一篇是第 1 讲：课程总览与安排。

一、安排调整（第 1–4 页）

课表改了：LLM 原理往后挪，agent 设计多加两讲，GPU 少讲。

![](../images/art01-02.jpg)

CS2680 第 2 讲课件 · 第 2 页

第 2 页是课表调整。LLM 的背景知识往后挪，现在先把 LLM 当成一个会推理的黑盒，学 agent 不需要了解它的内部。多数学生对 agent 更感兴趣，所以 agent 设计加了两讲，GPU 少讲几讲，也减少和其他课的重叠。评分也跟着改：论文展示不再强制，这部分分数移到课堂参与和项目；作业 1 的分享改成加分；另外会有几次加分的论文讨论，时间待定。

第 3 页讲两条后勤。课堂参与分来自课上提问和回答，每节课最多 1 分，课后找助教登记。新来了一位助教 Advaith Ravishankar。课外阅读是可选的，课件用黄色标签标「可选」，红色标签标「进阶」。第 4 页是今天的大纲：Claude Code 怎样工作；从无状态的 LLM 到 agent，分记忆和工具两块。

二、Claude Code 怎样工作（第 5–13 页）

一句 prompt 不是一次请求：模型提议，harness 执行，结果回到上下文，循环到任务完成。

![](../images/art01-03.jpg)

CS2680 第 2 讲课件 · 第 6 页

第 5 页是一道课堂提问：在 Claude Code 里敲下一句 prompt，之后发生了什么。第 6 页给出答案，叫 agentic loop。一句 prompt 等于多次模型调用和多次工具执行。第一步由 harness 收集上下文，包括 prompt，文件和工具结果；第二步由模型生成动作，选一个工具，比如 bash，read 或 edit；第三步在你的机器上运行工具，产出测试结果，输出，或者重新读到的状态。然后重复，每一步都以上一步的返回为条件。

![](../images/art01-04.jpg)

CS2680 第 2 讲课件 · 第 7 页

第 7 页说，敲第一个字之前，上下文已经有 1 万多 token。里面有系统指令（Claude Code 的说明），项目环境，记忆（项目和用户笔记，CLAUDE.md），工具（Read，Edit，Bash，Glob，Grep，Web，Agent），skill 和 MCP 的名字与描述，最后才是用户的话。skill 和 MCP 一开始只放名字，用到时才加载全文。

右侧截图是一个已经有对话的会话，不是敲字前的起步状态，因为消息一项已经有 7.9k。已用的部分是系统工具 24.5k（2.4%），系统提示词 10.4k（1.0%），消息 7.9k（0.8%），skill 4.4k（0.4%），合计 47.1k，占 1M 窗口的 5%。另外预留了 33k（3.3%）的自动压缩缓冲，空闲 919.8k（92.0%）。前四项相加约等于 47.1k，缓冲不在已用合计里。截图里还有一行 System tools (deferred) 18.1k，占比一栏是「—」。

第 8 页说仓库不会整个发给模型。代码留在磁盘上，Claude 先想「我需要什么」，再用 Grep("authentication") 这类搜索取回几行，只有这几行进入上下文。

![](../images/art01-05.jpg)

CS2680 第 2 讲课件 · 第 9 页

第 9 页讲分工：模型提议，harness 执行。Claude 模型发出一个请求，比如 Bash("pytest")；Claude Code harness 解析请求，检查权限，然后执行；pytest 在你的机器上真正运行，产生 stdout 和 stderr。执行结果作为 tool_result 回到模型的上下文。

![](../images/art01-06.jpg)

CS2680 第 2 讲课件 · 第 10 页

第 10 页说，一次用户输入会展开成推理和工具执行交替的一条链，从 prompt 开始，推理，工具，推理，工具，一直到回答。课件给了一个实际例子：跑 pytest，读 session.py，grep create_session，改 session.py，再跑 pytest，全部通过。每次请求都以上一次推理和上一次工具结果为条件。

![](../images/art01-07.jpg)

CS2680 第 2 讲课件 · 第 11 页

第 11 页讲权限层，它位于意图和执行之间。工具请求只是一个提议，要经过你或另一个模型的批准，课件的例子是 Claude 请求 Bash("rm -rf build/")。权限模式有四种：Manual，Accept Edits，Bypass permission，以及 Auto，也就是由一个小模型来检查。结果有三种：allowed，命令执行；ask，先由你确认；denied，什么都不发生。课件没有写每种模式对应哪种结果。

![](../images/art01-08.jpg)

CS2680 第 2 讲课件 · 第 12 页

第 12 页讲上下文的增长和压缩。现在典型的上下文长度是 1M token（Sonnet / Opus / Fable，GPT 5.6），今年早些时候常见的是 256K。上下文不是免费的，prefix-cache 的读取占成本的大头。每一步都在加 token，来自模型回复，文件内容和命令输出。涨到一定程度就压缩（compaction）：总结旧的轨迹，再重新注入 CLAUDE.md 和记忆。课件说上下文管理是 harness 设计的重要部分，下周讲。

补充prefix cache 是把请求开头不变的部分（系统提示，历史）缓存起来，下一轮直接复用。缓存读取的单价通常低于重新计算，它占成本大头，是因为 agent 每一轮都重发大段相同的开头，读取量最大。

第 13 页是这一块的总结图：prompt 加上下文，模型提议，harness 执行，结果折回上下文，循环到任务完成。

三、记忆（第 14–26 页）

agent 在两次运行之间是无状态的，「记忆」就是会话启动时加载的文件。每写一条记忆，都是决定一段以后每次都要重读的内容。

![](../images/art01-09.jpg)

CS2680 第 2 讲课件 · 第 16 页

第 14 页是 agent 的结构图，有记忆，LLM，工具和环境。第 15 页把它写成三块：状态（上下文加记忆），无状态的 LLM，负责行动的工具。第 16 页说上下文是一种记忆。上下文是工作记忆，是模型此刻能看到的东西，会话结束就消失；持久记忆在会话结束后留下来，下次重新加载。

第 17 页列出没有记忆的四个问题：每次会话都要重复同样的设置说明；agent 反复读同样的文件，重新了解项目结构；上下文压缩后，「为什么这样做」丢了；不同的会话做出不一致的选择。课件的结论是 Memory is how instruction becomes convention，记忆让指令变成惯例。

![](../images/art01-10.jpg)

CS2680 第 2 讲课件 · 第 18 页

第 18 页讲两套记忆系统，它们都在会话开始时加载进上下文。第 19 页和这一页内容相同。第一套是 CLAUDE.md，由你来写，内容是指令和规则，范围可以是项目，用户或组织，每个会话都加载，用来放规范，工作流和架构。第二套是 auto memory，由 Claude 来写，内容是它学到的东西和模式，每个仓库一份，多个 worktree 共享，每个会话都加载，其中索引 MEMORY.md 只加载前 200 行或 25KB，用来放你的偏好，你的纠正和项目背景。

![](../images/art01-11.jpg)

CS2680 第 2 讲课件 · 第 20 页

第 20 页讲 CLAUDE.md 放在哪里。范围最大的最先加载，离当前目录最近的最后读。第一层是托管策略，路径是 …/ClaudeCode/CLAUDE.md，组织级，不能排除。第二层是用户，路径是 ~/.claude/CLAUDE.md，放个人偏好，对所有项目生效。第三层是项目，路径是 ./CLAUDE.md 或 ./.claude/CLAUDE.md，通过版本控制和团队共享。第四层是本地，路径是 ./CLAUDE.local.md，个人使用，被 gitignore。

![](../images/art01-12.jpg)

CS2680 第 2 讲课件 · 第 21 页

第 21 页讲 CLAUDE.md 里该写什么。该写的有三类：命令，比如怎样跑测试，构建和 lint；硬约束，比如不直接提交到 main，不改生成的文件；agent 难以低成本推断的事实，比如目录结构，归属和坑。不该写的也有三类：模型本来就知道的语言和框架知识；linter 或格式化工具已经管住的风格；长篇文字，变更日志和任何密钥。另外，每个文件控制在 200 行以内，用 Markdown 标题和列表组织，规则要具体，不能有互相矛盾或过时的规则。课件的结论是 Context is rented, memory is owned，上下文是租的，记忆是自己的，要想清楚自己拥有什么。

![](../images/art01-13.jpg)

CS2680 第 2 讲课件 · 第 22 页

第 22 页说，文件太长就拆进 .claude/rules/，一个主题一个文件，例子是 testing.md，api-style.md 和 db-migrations.md。文件头加一个 paths: 字段，只有 Claude 碰到匹配的文件时才加载；不写 paths，每个会话都加载。这样上下文保持小，只有和当前工作相关的规则被加载，CLAUDE.md 也能保持简短。

![](../images/art01-14.jpg)

CS2680 第 2 讲课件 · 第 23 页

第 23 页讲 auto memory，这是 Claude 自己的笔记，分四类。user 记你的角色，专长和工作偏好；feedback 记你给的纠正和你认可的做法；project 记进行中的工作，以及代码里看不到的决定；reference 记项目之外的信息。这些文件存放在 ~/.claude/projects/<project>/memory/，MEMORY.md 是索引。每个文件有一个 type 字段。MEMORY.md 的前 200 行（25KB）每个会话都加载。记忆只存在本机，同一仓库的 worktree 共享这个目录。功能默认开启，可以用 /memory 关闭。

![](../images/art01-15.jpg)

CS2680 第 2 讲课件 · 第 24 页

第 24 页讲检索靠索引，一共五步：会话开始，加载 MEMORY.md 索引，找出相关主题，按需读主题文件，把记忆用到任务上。索引一直在上下文里，主题文件只在需要时才读，上下文因此保持小。

第 25 页列了四个查看和控制记忆的命令。/memory 用来浏览，编辑，删除或关闭记忆；/context 看加载了哪些指令文件；/init 生成一份初始的 CLAUDE.md；/doctor 找出可能不该放在 CLAUDE.md 里的内容。

![](../images/art01-16.jpg)

CS2680 第 2 讲课件 · 第 26 页

第 26 页讲记忆的代价。上下文有限，而且发给 Anthropic 的每个 token 都要付钱。每个常驻的 token 都像租金，每次会话开始时都要付一次。记忆和任务争用同一个窗口。过时的记忆比没有更糟，因为它会主动误导。课件建议像对待代码一样对待记忆：审查，修剪，放进版本控制。

四、工具和扩展（第 27–42 页）

工具让 agent 能行动。扩展有四种：skill 管怎么做，MCP 接外部，hook 做强制，plugin 负责分发。四者不能互换。

![](../images/art01-17.jpg)

CS2680 第 2 讲课件 · 第 28 页

第 27 页重复了第 14 页的结构图。第 28 页列出核心工具。Read 打开文件，查看状态，是用得最多的工具。Search 是 grep 和 glob，不用全读就能找到东西。Fetch 拉取网页或文档，会把不可信的文本带进来。Edit / Write 改文件，是第一个有后果的工具。Shell 负责构建，测试和 git，不加沙箱就等于整台机器。Delegate 派出子 agent，它是一个返回摘要的工具。用哪个工具由模型决定，作业 2 要求学生自己实现这些工具。

![](../images/art01-18.jpg)

CS2680 第 2 讲课件 · 第 30 页

第 29 页是过渡页。第 30 页说扩展 agent 有四种机制，解决四个不同的问题，而且不能互换。skill 决定 agent 该怎样完成一类任务；MCP 决定 agent 能接触哪些外部数据和动作；hook 决定在某个生命周期事件发生时自动做什么；plugin 决定这些扩展怎样打包和分发。

第 31 页讲它们挂在循环的哪里。skill 提供知识和步骤，画在模型推理一行旁边；MCP 提供外部工具，画在工具选择一行旁边；hook 能在循环的任何阶段检查，拦截或响应；plugin 把 skill，MCP 服务器和 hook 打成一个可安装的单元，课件没有给它画挂点。

第 32 页用发布流程举例：按发布步骤走用 skill，创建 GitHub release 用 MCP，测试失败时阻止发布用 hook，把整套配置分享出去用 plugin。

![](../images/art01-19.jpg)

CS2680 第 2 讲课件 · 第 34 页

第 33 页说 skill 是 agent 在任务需要时加载的知识和步骤，可以由模型调用，也可以由用户调用，课件让学生把它当作上下文工程来理解。第 34 页讲 skill 的结构。它是一个目录，比如 .claude/skills/release/，里面有 SKILL.md，references/ 和 scripts/。文件头写 name: release 和 description: Prepare a release。正文是步骤，例子是读发布说明，确认版本号，跑测试，准备提交，发布前先询问。description 决定这个 skill 能否被发现；正文放步骤；附属文件放参考资料和脚本；用户也能直接用 /release 运行它。

![](../images/art01-20.jpg)

CS2680 第 2 讲课件 · 第 35 页

第 35 页讲两种调用方式和上下文成本。模型调用是指 description 和任务匹配时，Claude 自己加载这个 skill；用户调用是指用户输入 /<skill-name>。会话开始时只加载描述，运行时才加载正文。有副作用的流程通常应该要求显式调用。描述写清楚，彼此区分开，能减少选错 skill。

![](../images/art01-21.jpg)

CS2680 第 2 讲课件 · 第 37 页

第 36 页列了 MCP 的用例：读写 GitHub issue，查数据库，取监控数据，访问 Figma 设计，往 Slack 发消息，控制浏览器。这些能力既不在模型里，也不在本地文件里。第 37 页讲一次 MCP 工具调用的六步：Claude 判断需要一个动作，MCP 客户端调用工具，MCP 服务器处理连接，外部服务执行操作，结构化结果返回 Claude，Claude 评估结果。它和本地工具几乎一样，名字，描述和类型化的 schema 相同，调用和返回的约定也相同，只是跑在另一个进程里。课件的结论是，协议负责传递调用，要不要调用仍由 agent 决定。

![](../images/art01-22.jpg)

CS2680 第 2 讲课件 · 第 38 页

第 38 页讲 hook，它是生命周期自动化。一个会话从左往右走，hook 可以在几个事件上触发。会话开始时，hook 可以加载上下文，记日志；用户输入时，可以校验或补充；模型推理不是事件，没有 hook；工具调用前，可以检查或拦截；工具结果出来后，可以格式化，跑测试，记日志；停止前，可以验证测试。hook 可以运行命令，HTTP 请求，MCP 工具，prompt 或子 agent。

![](../images/art01-23.jpg)

CS2680 第 2 讲课件 · 第 39 页

第 39 页讲 plugin，它是打包层。一个 plugin 目录里有 skills/，hooks/，agents/，.mcp.json，.lsp.json 和 .claude-plugin/plugin.json。打包带来五样东西：一条命令安装，版本固定，命名空间避免重名，团队用同一套配置，以及通过 marketplace 分发。课件的结论是，plugin 让一套能用的配置变成别人能安装的东西。

第 40 页把四者画在一起：skill 提供知识和步骤，MCP 接 GitHub，Slack 和数据库，Claude 负责推理和用工具，hook 在每次工具调用前后触发，plugin 把前三样打包，装到别处去。第 41 页是 .claude/ 目录的结构：记忆（CLAUDE.md，rules/），配置（权限，hook，环境变量），工作流（skills/，commands/），委派和护栏（agents/，hooks/）。~/.claude/ 下有同样的结构，用于用户级别，项目设置优先于用户设置。

![](../images/art01-24.jpg)

CS2680 第 2 讲课件 · 第 42 页

第 42 页是一道课堂练习：给每个需求归类，并说明其他几种为什么不合适。课件给出的答案是：套用公司的 API 规范用 skill；从 Jira 读一个 issue 用 MCP；每次编辑后跑格式化用 hook；指导一次多步部署用 skill；发送完成通知用 hook 加 MCP；阻止写入生产环境用 hook 或策略；在多个仓库间共享全部配置用 plugin。第 43 页预告下一讲：Agent from a user's perspective II。

五、选读：MCP（第 44–53 页）

第 44 页是「Optional slides」分隔页，第 45–53 页整块都是选读：MCP 的结构，三种原语，安全，网关。第 51–52 页另外标了「可选，不要求」。

![](../images/art01-25.jpg)

CS2680 第 2 讲课件 · 第 46 页

第 45 页讲 MCP 是什么，为什么需要它。课件写，没有 MCP 时要做 N×M 套实现，MCP 避免为每个 AI 客户端单独做集成。MCP 是一个开放协议，课件写它是无状态的，让 AI 应用发现并使用外部服务器暴露的能力。第 46 页是架构：host 是 Claude Code，也就是你对话的那个应用；MCP 客户端由 host 运行，每个服务器一个连接；MCP 服务器把一个系统的能力暴露成工具；外部系统可以是 GitHub，Slack，PostgreSQL 或本地服务。

![](../images/art01-26.jpg)

CS2680 第 2 讲课件 · 第 47 页

第 47 页讲三种核心原语。Tools 是 Claude 可以调用的动作，例子是 create_issue(…)。Resources 是可读的数据，例子是 github://issues/123。Prompts 是服务器暴露的 prompt 模板，由用户控制，例子是 triage_issue(…)；在 Claude Code 里，它显示成带命名空间的斜杠命令，课件的例子是 /mcp__github__triage_issue 123 high。

第 48 页举例说明三者怎样配合。用户说「分诊 issue #123，如果是严重的认证 bug 就分配出去」。Prompt triage_issue 提供组织的分诊流程，Resource github://issues/123 提供 issue 的内容，Tool get_related_errors 取当前的诊断信息。

![](../images/art01-27.jpg)

CS2680 第 2 讲课件 · 第 49 页

第 49 页讲 MCP 安全。连上的服务器能看到你发给它的东西，并用你的凭证行动。课件给了四条原则：最小权限，token 只开放到真正需要的仓库，表或频道；读写分离，写操作要审批；不信任工具输出，返回的内容永远不当指令；安装前审查，第三方服务器可能带 prompt injection。连接之前先问两句：这个服务器能读什么，能改什么。

![](../images/art01-28.jpg)

CS2680 第 2 讲课件 · 第 50 页

第 50 页讲 MCP 网关。它是 AI 客户端和一个或多个 MCP 服务器之间的控制层，负责认证，策略，日志，路由和限流。它像 API 网关，但说的是 MCP，包括 tools/list，tools/call，resources，prompts，schemas 和协议版本。对客户端来说，它只是又一个 MCP 服务器。

第 51 页标了「可选」，列出网关的六个功能：把多个服务器聚合成一个带命名空间的目录（github.*，jira.*，postgres.*）；用 Mcp-Method 头路由，不读请求体；执行策略，决定谁能连，哪些工具可见，可调用，或者要人工审批；代管身份，上游凭证留在网关后面；集中审计；扩展，包括负载均衡，重试，熔断，目录缓存和配额。用户，agent，服务器或凭证很多，或者合规要求统一管理时，网关值得用；代价是它成了信任边界，会带来凭证范围过大，丢失终端用户身份，名字冲突，日志里出现密钥，以及单点故障。

第 52 页同样标了「可选」：2026-07-28 版规范是 MCP 发布以来最大的一次修订。核心改为无状态，请求可以落到任意实例；Mcp-Method 头让网关不读请求体就能路由，list 结果可以按 TTL 缓存；长任务（Tasks）和服务端渲染界面（MCP Apps）改为扩展发布。第 53 页是空白页。

最后

一句 prompt 会展开成多轮「模型提议，harness 执行，结果回到上下文」，权限层卡在提议和执行之间。

模型本身是无状态的，记忆就是启动时加载的文件。CLAUDE.md 由你写，auto memory 由 Claude 写，两者都要像代码一样维护。

扩展有四种：skill 管怎么做，MCP 接外部，hook 做强制，plugin 负责分发。

官网为这一讲列的阅读：

https://www.youtube.com/watch?v=EWvNQjAaOHw

https://code.claude.com/docs/en/best-practices

https://simonwillison.net/guides/agentic-engineering-patterns/

补充三条阅读在官网上的标题依次是 How I use LLMs（YouTube 视频），Best practices for Claude Code，Agentic Engineering Patterns（simonwillison.net）；官网另有一个「more reading」页。官网课表上的下一讲是 9 月 14 日的「Agents use II: 100x Engineer with Multi-agents」。

本文是哈佛 CS2680《Modern AI Systems: Agents and System Optimizations》（Fall 2026）第 2 讲课件的逐页讲解，非官方笔记，内容以课件为准。课件版权归讲师 Juncheng Yang。课程主页 https://cs2680.seas.harvard.edu/ ，本讲课件 PDF https://cs2680.seas.harvard.edu/slides/2_agent_use_1.pdf 。
