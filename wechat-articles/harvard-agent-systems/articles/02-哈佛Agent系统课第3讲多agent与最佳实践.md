---
title: "哈佛 Agent 系统课第 3 讲：多 agent 与最佳实践"
author: "橙研所"
account: "微信公众平台"
published: "2026-10-19"
source: "https://mp.weixin.qq.com/s/uAv4PrO36FZapX_Ybe2PAg"
---

# 哈佛 Agent 系统课第 3 讲：多 agent 与最佳实践
![](../images/art02-01.jpg)

这是「哈佛 Agent 系统课」系列的第 3 篇。第 3 讲在官网课表上是 9 月 14 日，课件标题是 Agent From a User's Perspective II: Multi-agent and Best Practice，官网课表写作 Agents use II: 100x Engineer with Multi-agents，课件 72 页。上一讲拆了 Claude Code 的循环，记忆和四种扩展；这一讲接着讲两个插件案例，多个 agent 的用法，Programming 3.0，以及两份 Codex 使用报告的数据。

我按课件逐页讲，封面，过渡页和重复页只用一句带过。本文页码按 PDF 数，课件页脚的编号从第 21 页起比 PDF 大，到最后一页大 10。

一、回顾和今天的安排（第 1–4 页）

第 4 页列出今天的四块内容：两个插件案例，多 agent，Programming 3.0，Codex 使用报告。

第 2 页是通知：作业 1 即将截止；作业 1 分享开始报名；把讲师和助教加进自己的仓库；新助教 Charles Wang。第 3 页回顾上一讲：agent 循环；状态管理，其中上下文是工作记忆，每次用户输入，LLM 回复和工具结果都追加进去，agent 记忆跨会话保留，包括 CLAUDE.md（AGENTS.md）和 auto memory；工具，包括内置工具，以及扩展 Claude Code 的 skill，MCP，hook，plugin。

第 4 页是今天的安排：Superpowers 和 Caveman 两个案例；用多个 agent 成为 100 倍的研究者和工程师；Programming / Software 3.0，编程是怎样演变的；人们怎样使用 OpenAI Codex，依据是 2026 年 6 月和 9 月的两份报告。

二、案例：Superpowers（第 5–14 页）

第 6 页：两个 agent 用的是同一个模型和同一套工具，只是指令不同。

![](../images/art02-02.jpg)

CS2680 第 3 讲课件 · 第 6 页

第 5 页介绍 Superpowers，一个软件开发插件，安装命令是 /plugin install superpowers@claude-plugins-official，仓库是 github.com/obra/superpowers。第 6 页对比两种流程。默认流程是：提出功能需求，直接开始写代码，靠反复修改来修。Superpowers 的流程是：0，人输入 prompt；1，澄清问题；2，批准一个设计；3，写详细计划；4，测试驱动地构建；5，审查和验证；6，完成或合并分支。课件写，两个 agent 用的是同一个模型和同一套工具，只是指令不同。

第 7 页标了「可选」，列出 Superpowers 的九个 skill：using-superpowers 规定怎样发现和调用 skill；brainstorming 把需求变成一个获批的设计；writing-plans 把设计拆成具体任务；using-git-worktrees 建一个隔离的工作区；test-driven-development 强制走红，绿，重构；systematic-debugging 先找根因再提修复；requesting-code-review 对照计划审查实现；verification-before-completion 要求先有证据再报告成功；finishing-a-development-branch 负责合并，提 pull request，保留或清理。

第 8 页是结构：仓库里有 .claude-plugin/plugin.json，hooks/ 下的 hooks.json 和 session-start，skills/ 下的各个 skill，以及 tests/。课件写，plugin 是分发的容器，行为由 skill 和 hook 提供。

第 9 页拆开一个 skill。brainstorming 目录里有 SKILL.md，visual-companion.md 和 scripts。SKILL.md 的头部是元数据，name 是 brainstorming，description 是「在创造性工作之前使用」；正文是 agent 要走的流程：检查项目，判断范围，澄清需求，比较方案，给出设计，等用户批准，然后调用 writing-plans。

第 10 页说一个 SKILL.md 有六个部分：name 是稳定的标识；description 说明什么时候适用；指令是要走的流程；检查点是继续之前的批准；参考资料只在需要时读；脚本做确定性的操作。一个流程类 skill 可以规定进入条件，必须做的动作，禁止的动作，人工批准的关口，验证要求，以及下一个该调用的 skill。

![](../images/art02-03.jpg)

CS2680 第 3 讲课件 · 第 11 页

第 11 页讲为什么光有 skill 不够：装上 skill 只是让它可用，不保证 agent 会去查它。Superpowers 在 hooks.json 里挂了一个 SessionStart hook，匹配 startup，clear 和 compact 三种情况。这样做的保证是：每个会话都在固定时机运行，在 agent 行动之前运行，清空和压缩之后会重新运行。

第 12 页标了「可选」，是 session-start 脚本的五步：找到已安装的插件；读引导用的 SKILL.md；把 Markdown 转义成 JSON；作为 additionalContext 返回；Claude Code 把它加进上下文。

![](../images/art02-04.jpg)

CS2680 第 3 讲课件 · 第 13 页

第 13 页走一遍完整流程，以「加上认证功能」为例：Claude Code 启动会话；hook 读取引导 skill；agent 拿到选择 skill 的规则；用户说「加上认证功能」；agent 加载 brainstorming，澄清需求；用户批准设计；agent 加载 writing-plans。之后的阶段是实施计划，隔离的 worktree，测试驱动构建，代码审查，验证，合并分支。

第 14 页标了「可选」，总结 Superpowers 的设计。复杂行为怎样表达：用小的，可组合的 skill。agent 怎样记得用它们：会话 hook 加载一个引导 skill。上下文怎样保持可控：只在相关时加载任务 skill。各阶段怎样衔接：每个 skill 写明自己的关口和下一个 skill。用户怎样安装：全部打包成 plugin。每个 plugin 都需要命令或 MCP 吗：不需要，用到才加。

三、案例：Caveman（第 15–25 页）

第 17 页：skill 改变模型怎样写，代理改变模型读到什么。

第 15 页介绍 Caveman，副标题是「五种扩展机制，外加一个本地代理」，安装命令是 claude plugin marketplace add JuliusBrussee/caveman 和 claude plugin install caveman@caveman。

![](../images/art02-05.jpg)

CS2680 第 3 讲课件 · 第 16 页

第 16 页讲为什么要压缩 agent 的 token。上下文会被填满，日志，diff 和工具输出挤掉了真正的工作；每一轮都有成本，token 两个方向都要付钱，也都要等；压缩会丢细节，晚了再裁剪上下文，会把重要的东西裁掉。右边是例子：压缩前是 786 行测试输出，压缩后模型读到的只有一行，3 个测试失败，ETIMEDOUT 发生在 client.ts:88。课件的结论是两个方向都压缩，同时保留原文以便取回。

![](../images/art02-06.jpg)

CS2680 第 3 讲课件 · 第 17 页

第 17 页讲两个方向。输入方向，日志，工具结果，diff 和文件经过本地代理和压缩引擎，再交给模型；输出方向，模型的回答受之前注入上下文的回复 skill 约束，变成你读到的内容。课件写：skill 改变模型怎样写，代理改变模型读到什么。报告的数据是输出 token 减少 65%；skill 本身会增加输入 token，所以整个会话的节省要低一些。

第 18 页标了「可选」，按顺序走一遍「/caveman ultra，然后：跑测试并解释失败原因」：hook 记下 ultra 模式；hook 注入简洁回复的提醒；agent 执行命令；代理压缩嘈杂的测试输出；模型拿到缩减后的上下文；模型返回简洁的诊断；需要时由 MCP 取回原文。

第 19 页是插件结构：仓库里有 .claude-plugin/plugin.json，skills/（caveman，-commit，-review，-compress，-stats），commands/，src/hooks/，mcp/，proxy/，engine/ 和 agents/。插件清单里注册了两个 hook：SessionStart 调 caveman-activate.js，UserPromptSubmit 调 caveman-mode-tracker.js。

第 20 页是回复 skill，它让输出不那么啰嗦：保留技术术语，命令，路径，代码，错误，数字，单位和否定；去掉填充语，重复，客套和含糊其辞；短句，主动语态。课件写，它改变的是 agent 怎样交流。

![](../images/art02-07.jpg)

CS2680 第 3 讲课件 · 第 22 页

第 21 页是命令，给用户显式的控制：/caveman 开启默认的 full 模式，/caveman ultra 最大压缩，/caveman off 关闭，另有 /caveman-commit，/caveman-review，/caveman-compress，/caveman-stats 和 /caveman-help。第 22 页讲 hook 怎样让一次输入时的选择持续生效。SessionStart 的 caveman-activate.js 决定本次会话的模式，安全地保存模式状态，把规则作为隐藏上下文注入，压缩后恢复规则，清理旧状态。UserPromptSubmit 的 caveman-mode-tracker.js 检查每一条用户输入，识别 /caveman ultra 和「normal mode」这类说法，更新会话的模式。课件写，SessionStart 负责初始化行为，UserPromptSubmit 负责在对话中途发现变化。

第 23 页是 MCP，把压缩做成可调用的工具，一共五个：caveman_compress 压缩并返回恢复句柄，caveman_retrieve 取回逐字节一致的原文，caveman_stats 给压缩统计，caveman_toon_encode 和 caveman_toon_decode 在 JSON 和 TOON 之间转换。示例结果里，压缩后的文字是「3 个测试失败，根因：超时」，压缩比 0.72，恢复句柄是 ccr_abc123。

![](../images/art02-08.jpg)

CS2680 第 3 讲课件 · 第 24 页

第 24 页是代理，它压缩模型读到的内容，位于编码 agent 和模型服务商之间。它按类型压缩：日志保留错误，栈和首尾；代码保留 import，签名，类型和函数体；diff 保留文件和 hunk 头以及改动的行；JSON 保留键，结构和错误子树；搜索结果保留高价值匹配和诊断；HTML 和文本保留标题和相关段落。代理和 MCP 的区别是：代理拦截每一个请求，MCP 只在被调用时运行；代理位于 agent 和服务商之间，MCP 在旁边；代理能改变上下文，MCP 不能。课件写，hook 可以拦截请求，但不能透明地改写发给 LLM 的请求，所以需要代理；如果你自己写 harness，就可以。

![](../images/art02-09.jpg)

CS2680 第 3 讲课件 · 第 25 页

第 25 页把 Caveman 用到的能力排成四层。打包层是 Caveman 插件，一个安装和更新单元。机制层是 skill，命令，hook 和 MCP 服务器。状态和引擎层是会话模式状态和压缩引擎。拦截层是本地代理，位于 agent 和模型服务商之间。

四、用多个 agent 成为 100 倍工程师（第 26–50 页）

第 26 页：Agents fan out in parallel. So does the invoice. agent 并行展开，账单也一样。

第 26 页是这一块的标题页，上方一句玩笑：两小时做完作业的办法，是来上课，在这里保持清醒，午饭前做完。下面列出四种方式：手动并行 agent，子 agent，agent 团队，动态工作流。底部写着：Agents fan out in parallel. So does the invoice.

![](../images/art02-10.jpg)

CS2680 第 3 讲课件 · 第 27 页

第 27 页是三个扩展方向。并行 agent 扩宽度：同时跑多个互相独立的任务，每个在一个隔离的工作树里，换来的是墙钟时间，不是答案质量。子 agent 扩宽度和深度：任务的边界要清楚，交给一个全新的上下文，拿回一份摘要，换来的是吞吐和专注，父 agent 看不到中间的混乱。长时间运行的 agent 扩时长：把一个更大的任务跨很多步做完，换来的是范围，更少干预做更多工作。agent 团队和动态工作流把这几种组合起来。

![](../images/art02-11.jpg)

CS2680 第 3 讲课件 · 第 29 页

第 28 页讲手动并行：一个会话做一个任务，每个会话在自己的 git worktree 里，也就是一个共享仓库历史的独立工作目录和分支。例子是终端 1 运行 claude -w feature-payments 开发功能，终端 2 运行 claude -w bugfix-auth 修 bug，一个会话的编辑碰不到另一个会话的文件。不用 stash，也不用再克隆一份；桌面版里每个新会话会自动得到一个 worktree。第 29 页画了 worktree 的结构：一个仓库，一份 .git 历史，三个检出目录，分别给做审查，构建和调试的三个 agent，不用切分支，不用 stash。

![](../images/art02-12.jpg)

CS2680 第 3 讲课件 · 第 30 页

第 30 页讲手动并行的极限：开几个会话能提高效率，开二十个就需要一个你的分身。原因有四个：计划在你脑子里，每次交接和下一步都要你记着；会话之间互相看不见，发现只能由你带过去；分支要你来合，合并顺序和冲突都归你；这次的运行没有记录，无法重跑。

![](../images/art02-13.jpg)

CS2680 第 3 讲课件 · 第 31 页

第 31 页讲为什么用子 agent：子 agent 是一个专门的助手，有自己的上下文窗口，工具和权限。五个理由：保护上下文，日志，搜索结果和文件内容不进主对话；施加约束，限制它能用哪些工具，由哪个模型来跑；到处复用，一个领域的专用 prompt 可以跨项目，跨团队共享；并行，互相独立的子任务同时跑，总时间由最慢的那个决定；控制成本，把任务交给 Haiku 这样更快更便宜的模型，在子 agent 的头部写 model: haiku。

第 32 页是内置的子 agent，Claude 会自动委派给它们。Explore 只读地搜索代码库，禁止写和改，每次调用可以设彻底程度；Plan 在计划模式下做调研，让探索留在主窗口之外；General-purpose 处理既要探索又要动手的复杂多步任务。Explore 和 Plan 会跳过 CLAUDE.md 和 git status，以保持快和便宜。

![](../images/art02-14.jpg)

CS2680 第 3 讲课件 · 第 33 页

第 33 页讲怎样定义子 agent：一个带 YAML 头部的 Markdown 文件，正文就是它的系统提示。例子是 .claude/agents/code-reviewer.md，name 是 code-reviewer，tools 是 Read，Glob，Grep，model 是 sonnet，正文是「你是一个代码审查者，分析代码并给出可执行的反馈」。放在项目的 .claude/agents/ 下，可以纳入版本控制和团队共享；放在 ~/.claude/agents/ 下，对你所有的项目都可用。

![](../images/art02-15.jpg)

CS2680 第 3 讲课件 · 第 34 页

第 34 页讲嵌套子 agent：子 agent 的 tools 里要有 Agent，才能再派出下一级。最多允许 5 层嵌套，2 到 3 层最合适。第 35 页是一个常见的多层结构：第 0 层是主 agent，负责计划；第 1 层是实现，调试和代码审查三个子 agent；第 2 层是写测试和验证两个子 agent。每一层都从全新的上下文开始，只返回一份摘要。

第 36 页讲怎样调用子 agent，三种方式，控制力依次增强。用自然语言在 prompt 里提到它，由 Claude 决定是否委派，作用于一次；用 @ 提及，比如 @agent-code-reviewer，保证它会运行，作用于一个任务；用 --agent 参数，比如 claude --agent code-reviewer，整个会话采用它的 prompt，工具和模型。

![](../images/art02-16.jpg)

CS2680 第 3 讲课件 · 第 37 页

第 37 页讲什么时候用子 agent，什么时候留在主对话。子 agent 从零开始，看不到历史，还要花时间收集上下文。留在主对话的情况：来回反复的迭代，共享上下文的多个阶段，快速的小改动，对延迟敏感。交给子 agent 的情况：不会再用的冗长输出，需要限制工具或权限，返回摘要的独立工作，可以并行的独立任务，简单的工作可以交给小模型。如果想在主上下文里复用一套流程，用 skill。

![](../images/art02-17.jpg)

CS2680 第 3 讲课件 · 第 38 页

第 38 页是 agent 团队：几个 Claude Code 会话一起工作，一个负责人，几个队友。适用的场景有四种：审查，队友从不同角度检查，再互相质疑；独立模块，每个队友负责一块，互不干扰；调试，并行测试几种相互竞争的假设，更快收敛；跨层工作，前端，后端和测试各由一个队友负责。它不是免费的，协调开销和 token 成本随团队规模增长。顺序任务，同一文件的编辑，或者依赖很重的工作，应该用单个会话或子 agent。这个功能还是实验性的，默认关闭。

第 39 页讲团队怎样连接，有四个部分：团队负责人是主会话，负责派出队友，协调工作，汇总结果；队友是独立的 Claude Code 实例，各有自己的上下文窗口；任务列表是共享的工作项，队友认领并标记完成；邮箱是每个 agent 一个 JSON 收件箱。队友不继承你的对话，会自动加载 CLAUDE.md 和 skill，任务细节要写进 prompt。

![](../images/art02-18.jpg)

CS2680 第 3 讲课件 · 第 42 页

第 40 页用图对比两者：子 agent 的结果汇报给主 agent；团队成员共享一个任务列表，彼此直接发消息。第 41 页是同一张对比表的动画起始帧，第 42 页是完整的表。上下文：子 agent 有自己的窗口，结果交回调用者；团队成员有自己的窗口，彼此独立。沟通：子 agent 只回给调用者；团队成员之间直接沟通。协调：子 agent 由负责人管理工作；团队靠共享任务列表。适合：子 agent 适合只要结果的任务；团队适合需要讨论的工作。token 成本：子 agent 较低，团队较高。课件写，团队更贵，只有工作需要讨论时才用。

![](../images/art02-19.jpg)

CS2680 第 3 讲课件 · 第 43 页

第 43 页是动态工作流：一个在后台编排很多子 agent 的 JavaScript 脚本，用于一个任务需要的 agent 多到一次对话协调不过来的时候。例子有全代码库的 bug 排查，500 个文件的迁移，交叉核对的研究，从多个角度出的计划。启动方式有两种：在 prompt 里写 ultracode；或者用 /effort ultracode，让 Claude 自己决定。两种方式都会派出很多子 agent，做计划，设计，实现和审查。

![](../images/art02-20.jpg)

CS2680 第 3 讲课件 · 第 44 页

第 44 页是长时间运行的 agent：/goal。交出一个可以验证的终止状态，Claude 一直工作到它成立，例子是 /goal "npm run lint exits with zero errors"。先定义完成，是一个 Claude 能测试的条件，比如测试通过，零 lint 错误；它自己检查，每次尝试后由一个评估器重新检查条件，不成立就让 Claude 继续；它自己停下，目标达成或者 --max-tries 用完就结束。课件的例子是，「所有集成测试通过」可以，「重构代码」不行。

第 45 页是 /loop：按固定间隔重跑一个 prompt，直到你停下，例子是 /loop 5m "check CI, fix whatever broke"。它是一个触发器，不是一个测试，每次跑同一个 prompt；在两次运行之间按 Esc 结束；可以在 .claude/loop.md 里放默认的 prompt。课件写，/goal 在条件成立时停，/loop 在你叫停时停。

![](../images/art02-21.jpg)

CS2680 第 3 讲课件 · 第 46 页

第 46 页是这一块的总结：多个 agent 同时干活有四种方式，手动并行，由你自己合并；子 agent，由 Claude 委派，结果交回给它；agent 团队，由负责人通过共享列表监督同伴；工作流，由脚本而不是对话来掌握计划。让一个 agent 干得更久有两种方式，/goal 运行到可验证的终止状态成立，/loop 按间隔重跑直到你叫停。

![](../images/art02-22.jpg)

CS2680 第 3 讲课件 · 第 47 页

第 47–50 页标了「可选」，是一个 agent 团队的例子：16 个 agent 写了一个 C 编译器，来源是 Anthropic 工程博客。这是一个用 Rust 写的 C 编译器，能编译 Linux 内核。规模是 16 个 agent 并行，两周内约 2,000 个会话，20 亿输入 token 和 1.4 亿输出 token，API 成本不到 2 万美元。结果是约 10 万行代码，能在 x86，ARM 和 RISC-V 上编译 Linux 6.9，能跑 QEMU，FFmpeg，Postgres，Redis 和 Doom，在主要测试集上通过率约 99%。

第 48 页讲 16 个 agent 怎样协调：靠的是容器，Git 和文本文件这样朴素的基础设施。每个 agent 在隔离的容器和 Git 检出里；Git 是协调和集成层；任务通过简单的锁文件认领；新会话通过读进度文档恢复上下文；有负责文档，性能，质量和去重的专门 agent；自动化测试给 agent 提供进度信号。第 49 页画了这个循环：读仓库，在 current_tasks/ 里放锁文件认领任务，在自己的容器里实现和测试，先拉取别人的改动再合并，推送，解锁。同一个任务被认领两次时，一个 agent 会让开；README，进度文档和 CI 失败信息给新会话交代背景。

第 50 页讲没完全成功的地方：合并冲突很频繁；当每个 agent 都卡在同一个内核故障上时，并行就不再有帮助；16 位 x86 的部分仍依赖 GCC；生成的代码不如 GCC 的输出高效。

五、Programming / Software 3.0（第 51–59 页）

第 54 页：不确定性成了核心主题，要学会和它共处。

![](../images/art02-23.jpg)

CS2680 第 3 讲课件 · 第 52 页

第 51 页是这一块的标题页。第 52 页是 Programming 3.0，课件注明这是讲师 Juncheng Yang 自己提的说法，和 Andrej Karpathy 的定义不同。Programming 1.0 是给硬件编程，人直接写机器指令或汇编；Programming 2.0 是用编程语言，人写代码，编译器翻译成机器指令；Programming 3.0 是表达目标，人用自然语言，agent 写出编程语言，再编译成机器指令。从 1.0 到 3.0，生产力更高，不确定性也更多。

![](../images/art02-24.jpg)

CS2680 第 3 讲课件 · 第 53 页

第 53 页是 Karpathy 的 Software 3.0。1.0 的程序是源代码，写 Python 或 C++ 来创建；2.0 的程序是神经网络权重，靠收集数据和优化来创建；3.0 的程序是 LLM 的 prompt，写自然语言来创建。课件写，知道在 1.0，2.0 和 3.0 之间怎样划界，是一项重要的工程能力。出处是 Karpathy 的演讲 Software Is Changing (Again)。

第 54 页一句话：不确定性成了核心主题，要学会和它共处。

![](../images/art02-25.jpg)

CS2680 第 3 讲课件 · 第 55 页

第 55 页问：不确定性是新东西吗？同样的源代码产生不同的输出，很早就有。硬件上，2.0 时代有 32 位和 64 位，字节序的差别，靠定宽类型，交叉编译和虚拟化解决；3.0 新增了 GPU 计算的非确定性 kernel 和浮点差异。环境上，2.0 时代有并发和不可靠的网络，靠内存一致性模型和幂等 API 解决；3.0 新增的是写代码过程中的交互，agent 一边写一边接触环境。软件上，2.0 时代有编译器版本和依赖漂移，靠升级前的全面测试解决；3.0 新增的是编译器和模型，不同的 kernel，以及采样。

第 56 页讲从意图到结果的不确定性。在 1.0 和 2.0，人（产品经理）提出需求，程序员结合环境和记忆写程序，程序产生结果。三个箭头上各有标注：需求到程序员这一步的不确定性存在，但被忽略了；程序员到程序这一步有形式化验证；程序到结果这一步在上一页讨论过。在 3.0，人提出需求，LLM agent 结合环境和记忆写程序，单个 prompt 让输入变得模糊，课件写这里需要更多研究。

第 57 页列出 3.0 里不确定性的来源：自然语言带来语义不确定；检索和上下文带来检索漂移，包括索引更新，分块和上下文截断；模型生成带来概率上的变化，来自采样，以及软硬件的非确定性；agent 和工具的循环带来轨迹和环境的非确定性，比如工具失败和环境变化；程序一旦生成，通常就是确定的，除非它在运行时调用模型或工具。

![](../images/art02-26.jpg)

CS2680 第 3 讲课件 · 第 58 页

第 58 页是 Programming / Software 3.0 的最佳实践，分三组。定义：先把假设说清楚，让模型在执行前确认任何模糊的地方；描述结果而不是 prompt，给出需求，不变量，约束和验收测试。控制：把提议和执行分开，agent 提出计划，提交前先验证；显式管理上下文，掌握记忆，来源和检索，让过时的信息失效。验证和治理：收紧生成和验证的循环，频繁而便宜的检查好过最后一次昂贵的审查；往下多测一层，写测试，量多个指标，用你能推理的合成负载。

![](../images/art02-27.jpg)

CS2680 第 3 讲课件 · 第 59 页

第 59 页一句话：不要指望 agent 是确定的，要让它周围的系统可靠。自主程度要和风险匹配，自主越多，不确定性和风险越高。

六、来自一线的证据（第 60–68 页）

第 63 页：人的角色变成计划者，委派者，监控者，审查者和集成者。

![](../images/art02-28.jpg)

CS2680 第 3 讲课件 · 第 61 页

第 60 页是这一块的标题页，列出两份证据：Evidence from Codex（2026 年 6 月）和 OpenAI 员工的使用情况（2026 年 9 月）。第 61 页讲从对话到委派。对话式 AI 是人提问，模型回答，人留在循环里，人执行工作，人是执行者；agent 式 AI 是人委派任务，agent 做计划，调工具，改文件，跑命令，交付产物或动作，人负责审查和集成。过去 28 天用过 Codex 的比例：个人不到 1%，组织 17.3%，OpenAI 员工几乎全部。2026 年上半年活跃用户增长超过 5 倍。出处是 The Shift to Agentic AI: Evidence from Codex。

![](../images/art02-29.jpg)

CS2680 第 3 讲课件 · 第 62 页

第 62 页说委派的任务越来越大。人类需要 1 小时以上的任务，占比从 2025 年 12 月的 35.4% 升到 2026 年 5 月的 70.2%；人类需要 8 小时以上的任务，占比从 2.1% 升到 25.6%。处理一整天任务的用户增加了 12 倍。

![](../images/art02-30.jpg)

CS2680 第 3 讲课件 · 第 63 页

第 63 页是一个人，很多 agent，数据来自 2026 年 6 月。一个人同时让 agent A 开发功能，agent B 跑分析，agent C 调试和测试，自己负责审查，集成和再委派。28.6% 的 OpenAI 用户在一周内同时跑过 5 个以上的 agent；OpenAI 员工的中位数是每天约 2.5 个 agent 小时；第 99 百分位是每天约 71 个 agent 小时，比 4 月增长 88%。人的角色变成计划者，委派者，监控者，审查者和集成者。

![](../images/art02-31.jpg)

CS2680 第 3 讲课件 · 第 64 页

第 64 页数据来自 2026 年 9 月：agent 的工作日已经远超人类研究员。纵轴是 agent 工作日与研究员工作日之比，从 2026 年 5 月的约 0.5 倍，一路升到 8 月中旬的 3.14 倍。课件写，2026 年 6 月以前，agent 的运行时间少于人的劳动，现在 agent 做的工作是人的 3.14 倍；多数研究员同时有 4 个以上的工作流，图中没有画出。

![](../images/art02-32.jpg)

CS2680 第 3 讲课件 · 第 65 页

第 65 页：工程师交付代码的速度快了将近 8 倍。图的纵轴是每个活跃贡献者改动的代码行数，以 2025 年以前的平均为 1 倍。2022 年在 1 倍以下，2023 到 2025 年在 1 到 2 倍之间，2026 年 1 月以后跳到约 3.5 倍，5 倍，最后一根约 7 倍。最后一根柱子用斜线填充，课件没有说明它的含义。

![](../images/art02-33.jpg)

CS2680 第 3 讲课件 · 第 66 页

第 66 页：agent 解决的任务越来越复杂，但仍然需要人介入。横轴是人类完成任务的估计时间，从 15 分钟以内到 64–128 小时；纵轴是「非不确定任务」中各种结果的占比，结果分五类：无干预成功，至少一次干预后成功，失败，工具错误，目标不明。15 分钟以内的任务，86% 无需干预就成功，8% 需要至少一次干预后成功；4–8 小时的任务，43% 无需干预，45% 需要干预；16–32 小时的任务，23% 无需干预，59% 需要干预；64–128 小时的任务，16% 无需干预，51% 需要干预，失败占 26%。

![](../images/art02-34.jpg)

CS2680 第 3 讲课件 · 第 67 页

第 67 页：编码 agent 正在改变 OpenAI 研究员的日常工作，数据来自 2026 年 9 月的 Research acceleration: The view inside OpenAI。左图是研究员中位数每天在内部编码 agent 上的花费，从 2 月接近 0 美元，涨到 8 月约 600 美元；右图是第 90 百分位的研究员，涨到约 7,000 美元。

![](../images/art02-35.jpg)

CS2680 第 3 讲课件 · 第 68 页

第 68 页是委派阶梯，五级：1，聊天机器人，AI 回答，人做工作；2，助手，人和 AI 一起做任务；3，agent，人委派一整块工作；4，多 agent 工作者，人协调几个 agent；5，系统化的工作流，skill 和 agent 运行流程。课件写：OpenAI's workforce sits near the bottom，OpenAI 的员工位于靠下的位置。

七、选读（第 69–72 页）

第 69 页预告下一讲是 Agent design I，并提醒找助教登记课堂参与分。第 70 页是选读的分隔页。

![](../images/art02-36.jpg)

CS2680 第 3 讲课件 · 第 71 页

第 71 页标题是 Beyond Claude Code，按四类列出命令行编码 agent，来源是 State of CLI Coding Agents, Mid-2026（2026 年 7 月）。模型厂商把模型和 harness 做在一起：Claude Code，Codex CLI，Antigravity CLI，Grok Build，Mistral Vibe，Kimi Code，Qwen Code。平台 CLI 嵌在开发工具链里：Copilot CLI，Cursor CLI，Amp，Auggie，Droid，Junie CLI，Qoder，CodeBuddy。开源的可以用自己的 key：OpenCode，Crush，Goose，Aider，Cline，Kilo，Continue，OpenHands，Reasonix，Codebuff。最小内核小而可审计：Deepseek Harness，Pi，oh-my-pi，mini-SWE-agent，gptme，Open Interpreter。

![](../images/art02-37.jpg)

CS2680 第 3 讲课件 · 第 72 页

第 72 页是它们在五个维度上的差别。开源与闭源：开源的有 Codex CLI，OpenCode，Goose，Cline，Pi；闭源的有 Claude Code，Copilot CLI，Cursor，Droid，Junie。绑定与自带 key：只用一家的有 Claude Code，Antigravity CLI，Grok Build；任意接口的有 OpenCode（75 个以上服务商）和 Kilo（500 个以上模型）。沙箱与权限提示：用操作系统沙箱的有 Codex CLI，Copilot CLI 和 OpenHands 的容器；用权限提示的是 Claude Code 和其他大多数。本地与云端：本地优先，无遥测的有 Goose，Nanocoder，gptme；能交接到云端的有 Copilot CLI，Codex 和 Mistral Vibe 的远程 agent。大而全与极简：功能最全的是 Omp 和 Claude Code；只有四个工具的是 Pi 和 mini-SWE-agent（约 100 行 Python）。

最后

第 46 页是课件自己的总结：多个 agent 同时干活有四种方式，手动并行，子 agent，agent 团队，工作流；让一个 agent 干得更久有两种方式，/goal 和 /loop。

第 59 页：Do not expect the agent to be deterministic; make the surrounding system dependable. 不要指望 agent 是确定的，要让它周围的系统可靠。自主程度要和风险匹配。

官网为这一讲列的阅读：

https://code.claude.com/docs/en/agent-teams

https://www.youtube.com/watch?v=LCEmiRjPEtQ

https://openai.com/index/research-acceleration-view-inside-openai/

补充官网写作业 1 的截止时间是 9 月 20 日晚 11:59。三条阅读在官网上的标题依次是 Claude Code agent teams，Software is changing (again)，Research acceleration: The view inside OpenAI；官网另有一个「more reading」页。官网课表上的下一讲是 9 月 16 日的「Agents design I: context management and tool design」。

本文是哈佛 CS2680《Modern AI Systems: Agents and System Optimizations》（Fall 2026）第 3 讲课件的逐页讲解，非官方笔记，内容以课件为准。课件版权归讲师 Juncheng Yang。课程主页 https://cs2680.seas.harvard.edu/ ，本讲课件 PDF https://cs2680.seas.harvard.edu/slides/3_agent_use_2.pdf 。
