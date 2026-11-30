---
title: "主动型 Agent 大部分时间在睡觉：Anthropic 给出的五个原语"
author: "橙研所"
account: "微信公众平台"
published: "2026-11-15"
source: "https://mp.weixin.qq.com/s/Eb7hHRKYgjc0e5KvYB-hsw"
---

# 主动型 Agent 大部分时间在睡觉：Anthropic 给出的五个原语
Anthropic 在 11 月 13 日发了一篇工程文章，讲怎么搭 always-on agent，也就是那种不等你开口、自己会找上门的 agent。读完我最大的收获是一句话：主动型 agent 的 loop 和普通 agent 是同一个，区别全在 loop 外面。外面那层由五个部件组成：inbox、timers、memory、permissions、outbox。每个部件都要一份独立于进程的持久存储。

这篇按工程笔记的方式拆这五个部件。每节给一个判断，再给一段可以照抄的表结构或目录示意。示意代码是我按文章描述画的，原文没有贴代码。

五个部件的关系一张图能看完：所有叫醒都汇到 inbox，记忆和交付各有自己的存储。

![](../images/art03-01.png)

一、一直在线是假象

agent 大部分时间在睡，被事件叫醒后跑一段，存完档再睡。睡着的时候不花 token。

文章先拆了两个词。*run* 是一次干活：收到事件，完成任务，存档。*session* 是消息和工具调用的记录，run 在 session 里跑。用户回复这类续接旧工作的事件，会恢复原来的 session；其他事件开新的。

所以「一直在线」只是用户的体验。工程上它是一串短 run，中间隔着睡眠。

文章给的时机判断也值得记一下。一是新模型更会判断什么时候该找人。二是长任务越来越便宜：文中举的例子是，在一个长程编码 benchmark 上，Opus 5.5 每解出一题的成本比 Opus 5 低 **78%**，常规负载上低 **40%**。主动型 agent 正是吃长程成本的那类负载。

两种 agent 的差别在于谁来叫醒它，loop 本身没变。

![](../images/art03-02.png)

二、Inbox：所有触发先进一张表

别让每个触发源直接调 agent，全部先写进一张持久事件表。

触发源有四类：用户消息，webhook，定时任务，后台任务。直接调用有两个问题。几个事件同时到，会起几个 run 互相抢；进程崩了，事件就丢了。

解法是三件套。一张持久事件表（通常是数据库表），一个 *handler*（通常是 HTTP 端点，负责写表），一个 *worker*（后台服务，负责读表干活）。

![](../images/art03-03.png)

文章列的四条实践，前两条管可靠性，后两条管并发和体验。

1. 1

 handler 要快速 ack。webhook 提供方会把慢响应当成失败。prompt injection 这类深度检查放进 run 里做。
2. 2

 inbox 是唯一真相源。worker 醒来先拉 pending 事件，崩了换一个新 worker 也能接着干。
3. 3

 每个 inbox 同时只有一个活跃 worker。run 进行中来了新事件，有三种处理：排到下一次，并进当前 run，或者打断重来。
4. 4

 合并待处理事件。用户连发三条消息，合成一个 run，只回一次。

第 4 条是体验细节，但很多自建 bot 都栽在这里：用户每发一句，bot 回一句。

三、Timers：主动出手靠调度

agent 主动找你，靠的是它给自己定的闹钟，跟模型能力关系不大。

timer 分两种。*follow-up* 是 agent 给自己定的一次性截止时间，比如「两天后看看对方回没回」。*schedule* 是周期任务，比如每天早上的简报，多一个重复规则。

timer 单独存，不进 inbox。inbox 只放「现在就能干」的事件。timer 自己不会启动 run，由一个 *scheduler* 定时轮询，每一轮做三件事：

1. 1

 找出到期的 timer。
2. 2

 更新它：follow-up 标记完成，schedule 推到下一次。
3. 3

 往 inbox 投一个事件，叫醒 worker。

![](../images/art03-04.png)

这样设计的好处是入口统一。不管是人叫醒的，还是闹钟叫醒的，worker 看到的都是 inbox 里的一行。

四、Memory：只存查不回来的

memory 的第一条规矩是只存 agent 查不回来的东西。外部系统里有的，只存一个指针。

比如任务在 issue tracker 里，memory 只记 issue 链接，不抄内容。

文章把 memory 分成四类，区别在于每次 run 是全量加载还是按需读取。

1. 1

 用户指令：用户不在场时没法实时纠偏，所以单独一个文件，每次 run 都加载。
2. 2

 用户笔记：agent 对用户的了解，比如角色和偏好，以及被纠正过的地方。先一个文件，长大了拆成小文件。
3. 3

 已发消息：agent 已经告诉过用户什么，防止重复说。
4. 4

 任务进度：每个进行中的任务一个进度文件，写清做完了什么、还剩什么。下一次 run 读它接着干。

![](../images/art03-05.png)

Claude Code 的 auto memory 和 Messages API 的 memory tool 都是这个形态：一个文件目录，每次只加载索引，细节按需读。

第 3 类最容易漏。周期任务没有 `reported.md`，就会第二天再推一遍昨天推过的东西。

文章还提了一个可选机制叫 *dreaming*：离线回看过往 session，替换过时的记忆，找出只有跨很多次 run 才看得出的规律。

关于上下文，有两条要记。第一，system prompt 加工具定义加记忆文件，每个 run 都要重新付一次钱，固定加载的部分要尽量瘦，配合 prompt caching。第二，session 太长时压缩或开新 session 都会丢细节，所以必须留下的东西，要在 run 进行中就写进 memory，别等到结束。

五、Permissions：等人拍板不能卡住 agent

五个部件里风险最高的是权限。run 拿着用户的权限，而且没人看着。

每一次工具调用，agent 都要选：执行，拦下，还是等人批准。文章给了三层做法。

第一层是凭证。推荐在 agent 环境外面放一个 proxy，由它往出站请求里注入真实凭证。agent 发请求时手上没有凭证，也就泄露不了。

第二层是分类器。Claude Code 的 auto mode 用分类器审查高风险动作，拦下危险的，让 Claude 换一条更安全的路。文章也说了，最重要的决定仍然要人看。

第三层是 *deferred tool call*，我觉得这是全文最值得抄的设计。

审批从同步等待改成了事件回流，agent 在等人的时候还能干别的。

![](../images/art03-06.png)

在 Claude Code 里，hook 可以把一次工具调用挂起，等用户输入。放到 always-on 场景，做法是：run 直接结束，session 停在这次调用的中途存起来。审批请求推给用户，比如用 MCP Apps 做一张可交互的卡片。用户的答复作为一条新事件进 inbox，起一个新 run，恢复那个 session。

等待期间 worker 照样处理别的事件。agent 没有被一个审批卡住。

这个模式能迁移：凡是要等外部回应的步骤，都可以拆成「挂起 session，答复回流成事件」。等的是人、慢接口还是另一个 agent，都一样。

六、Outbox：先安静

消息发多了是噪音，发少了会漏事。默认往少调。

每个 run 有三种结局：发一条消息；判断这次没什么要说的；发起一个 deferred 请求。

简单做法是给 agent 一个 send 工具，直接发给用户。文章说大多数 agent 这样就够了。

需要控制发送节奏或者出错重试时，再建一张 outbox 表，配一个 *dispatcher*。它和 inbox 加 worker 是镜像关系：一个管进，一个管出。

消息量怎么定，文章的建议是建 eval 来调，从安静开始，慢慢挣用户的注意力。

我的理解是，这条背后是一个非对称代价。主动型 agent 漏报一次，用户多半不知道；打扰一次，用户会记住。拿不准的时候不发，代价更小。

七、拿自己的定时任务对一遍

检查一个 agent 算不算 always-on，就问一个问题：worker 进程现在崩掉，换一个新的上来，能不能从存储里接着干？

五个部件各对应一个检查问题。

1. 1

 触发：事件有没有先落一张表？有没有按来源 ID 去重？
2. 2

 闹钟：定时任务是写在 crontab 或 launchd 里，还是 agent 能自己给自己加 follow-up？
3. 3

 记忆：有没有一份「已经告诉过用户什么」的记录？
4. 4

 权限：凭证是在 agent 手上，还是在外面的 proxy 里？审批会不会卡住整个进程？
5. 5

 交付：发消息的阈值是拍脑袋定的，还是有 eval 在调？

第 2 条最容易被忽略。crontab 和 launchd 只能按写死的时间叫醒，agent 没法在运行中给自己加一个「两天后再看」的闹钟。要有 follow-up，timer 就得是一张 agent 能写的表。

最后

这篇文章没有新模型、没有新 API，讲的是一套朴素的后端结构：两张表进出，一张表放闹钟，一个目录放记忆，一层 proxy 管凭证。

它给我的可复用判断是：想让 agent 变主动，先查它有没有 inbox 和 timers，再去想换模型或者改 prompt。没有持久的叫醒机制，模型判断再好，也只能等人开口。

你手上的 agent 过得了第七节那五个问题吗？卡在哪一条，欢迎留言。

原文：Building always-on agents，William Hu，Anthropic，2026-11-13。https://claude.com/resources/articles/building-always-on-agents 。本文为精编解读，示意代码为作者按原文描述整理，观点归原作者。
