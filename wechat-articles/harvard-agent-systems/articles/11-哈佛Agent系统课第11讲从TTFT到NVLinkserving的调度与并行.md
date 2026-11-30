---
title: "哈佛 Agent 系统课第 11 讲：从 TTFT 到 NVLink，serving 的调度与并行"
author: "橙研所"
account: "微信公众平台"
published: "2026-11-07"
source: "https://mp.weixin.qq.com/s/idiOfYszukVKvLvSG1Zk9g"
---

# 哈佛 Agent 系统课第 11 讲：从 TTFT 到 NVLink，serving 的调度与并行
这是「哈佛 Agent 系统课」系列的第 12 篇。课程是 Harvard CS2680《Modern AI Systems: Agents and System Optimizations》，讲师 Juncheng Yang。前两篇讲 GPU：一篇讲 GPU 是什么样的吞吐机器，一篇讲 kernel 怎么写上去。这一讲离开单张卡，讲 serving 系统本身，标题 LLM Serving Basics III: scheduling, paging and parallelism，课件 59 页。

这一讲回答四件事。第一，serving 怎么算好：TTFT，TPOT，吞吐，goodput，还有评测里四个常见的坑。第二，请求怎么拼批怎么排队：连续批处理，chunked prefill，prefill 和 decode 分离。第三，KV 缓存怎么管：PagedAttention 把它当内存分页管，前缀缓存让重复的前缀只算一次。第四，模型怎么摊到多卡：DP，TP，PP，EP，SP 五种并行各付多少通信。

我按课件逐页讲。本文页码按 PDF 数。课件页脚编号和 PDF 页码有出入，差值逐段拉大（第 4 页后大 1，第 8 页后大 2，第 14 页后大 7，第 30 页后大 9，第 32 页后大 10，第 39 页后大 11，第 45 页后大 13，第 46 页后大 14，第 50 页后大 15，第 51 页后大 16，第 52 页后大 17）；页脚跳过的编号，PDF 里没有对应页。

一、开场：为什么 serving 值得讲好几讲（第 1–6 页）

LLM 请求和 web 请求不一样：一份请求里既有算力瓶颈段，又有带宽瓶颈段，输出长度还事先不知道。

第 1 页是封面，课程名 Modern AI Systems: Agents and System Optimizations，本讲标题 LLM Serving Basics III: scheduling, paging and parallelism，讲师 Juncheng Yang。

![](../images/art11-01.jpg)

CS2680 第 11 讲课件 · 第 1 页

第 2 页是今天的安排，三块：serving 性能评测；调度和资源管理；并行。

![](../images/art11-02.jpg)

CS2680 第 11 讲课件 · 第 2 页

第 3 页是通知。作业 4 下周二午夜截止，内容是读论文调引擎参数，覆盖 speculative decoding 和 agent 与引擎的协同设计；写报告要写清看到了什么，做了什么，什么变了，为什么变，代价是什么，测量用一个以上的计数器和指标。课程项目提案上周三截止。

![](../images/art11-03.jpg)

CS2680 第 11 讲课件 · 第 3 页

第 4 页问为什么花好几讲讲 serving。三个理由：LLM 要 GPU 这类加速器，算力巨大；每个用户的每个请求都按 token 付费，每个 token 都要把模型跑一遍；GPU 贵，serving 效率直接定成本和速度。页面下方一条对比：web 请求一次调用 5 到 50 毫秒跑完就结束；LLM 请求先 prefill，再一个 token 一次前向地 decode。

![](../images/art11-04.jpg)

CS2680 第 11 讲课件 · 第 4 页

第 5 页讲单个请求里 serving 和传统计算的三点不同。第一，两个阶段两个瓶颈：web 请求是一次无状态短调用；LLM 请求的 prefill 算力瓶颈，decode 带宽瓶颈。第二，计算和通信跨 GPU 跨服务器：一次前向要过四张卡，中间有路由。第三，状态软且增长：KV 缓存在 GPU 1 上，换到 GPU 2 就要重建，token 就是重建状态的单位。

![](../images/art11-05.jpg)

CS2680 第 11 讲课件 · 第 5 页

第 6 页讲请求之间的四件事。输出长度未知：prompt 已知，输出要等 stop token。链路按 token 记账：准入限流，定价，SLO，自动扩缩容都以 token 计，成本能差 4 到 6 个数量级。瓶颈会漂移：批大小从小到大，上下文从短到长，prefill 和 decode 的占比在变。agent 和推理把每条缝都拉宽：多轮对话里约 90% 是前缀复用，KV 缓存从计算问题变成存储问题。

![](../images/art11-06.jpg)

CS2680 第 11 讲课件 · 第 6 页

二、评测：serving 怎么算好（第 7–14 页）

先定指标再谈数字：TTFT 管首 token，TBT 逐个测看 P99 抓卡顿，TPOT 是平均，摊不平长卡顿。

第 7 页是节隔页，标题 LLM inference metrics and evaluation。

![](../images/art11-07.jpg)

CS2680 第 11 讲课件 · 第 7 页

第 8 页用一张表对齐两阶段的五个维度。prefill 一次算完全部 prompt token，主运算是矩阵乘矩阵 GEMM，瓶颈在算力，延迟看 TTFT；decode 一步一个 token，主运算是矩阵乘向量 GEMV，瓶颈在内存带宽，延迟看 TPOT 乘输出长度。一句总结：一个请求里混着算力瓶颈段和带宽瓶颈段。

![](../images/art11-08.jpg)

CS2680 第 11 讲课件 · 第 8 页

第 9 页把指标放到一条时间线上。请求先排队，再 prefill，吐出第一个 token，之后每步一个 token。TTFT 从到达到首 token。TBT 是相邻两个 token 的间隔，逐 token 测，它的 P99 能抓卡顿。TPOT 是所有 TBT 的平均，本例是五个间隔的均值，几次长卡顿摊不平。E2E 等于 TTFT 加 TPOT 乘输出长度减一。吞吐是每 GPU 每秒总 token，批越大越高；goodput 只数达到 TTFT 和 TPOT SLO 的请求。

![](../images/art11-09.jpg)

CS2680 第 11 讲课件 · 第 9 页

第 10 页区分两个吞吐。GPU 吞吐：服务器每秒吐的总 token。用户吞吐：1 除 TPOT，一个读者体感的速度。课件图的两个锚点：每卡每秒 6K token 的 GPU 吞吐，每用户 100 token 的交互速度；批从 1 加到 64，GPU 吞吐乘 20，单个用户慢 3 倍。两个数字此消彼长，serving 系统的活就是在中间找位置。

![](../images/art11-10.jpg)

CS2680 第 11 讲课件 · 第 10 页

第 11 页是坑一：短跑测量。500 个请求一次打进服务器，最早的一批在为 kernel 编译，懒加载，GPU 升频，冷前缀缓存付账；最晚的一批跑在不断缩小的批里。整场平均把两头混在一起。该做的：报稳态性能，掐掉 warmup 和 drain，量中间那段。

![](../images/art11-11.jpg)

CS2680 第 11 讲课件 · 第 11 页

第 12 页是坑二：报的指标骗人。两个回复各 100 token，都是 5 秒流完，平均 TPOT 都是 50 毫秒。一个顺滑；另一个中间卡了 4.5 秒不出字，最大 TBT 4,500 毫秒。平均 TPOT 看不出这场冻结。该做的：给全分布，把 TTFT，TPOT，吞吐一起报。

![](../images/art11-12.jpg)

CS2680 第 11 讲课件 · 第 12 页

第 13 页是坑三：负载不真实。四个维度对比基准负载和真实负载。token 内容：基准是乱码，真实是自然语言，draft token 的接受率完全不同。长度分布：基准匀，真实里一条 320K 的长 prompt 拖住整批。到达模式：基准均匀，真实有突发，突发把 P99 TTFT 顶上去。前缀命中：真实里共享 prompt 命中缓存跳过 prefill。该做的：回放真实 trace，用真实长度和真实到达时间。

![](../images/art11-13.jpg)

CS2680 第 11 讲课件 · 第 13 页

第 14 页是坑四：不公平对比。三种。资源不对等：8 卡打 4 卡，两倍卡就能解释两倍赢。基线没调参：默认基线 1.0 倍，调过的基线 1.6 倍，自家方法 1.8 倍，真实增益 1.8 除 1.6 约 1.1 倍。不隔离算法：实现占加速的 70%，算法只占 30%。该做的：同一硬件把每个基线调好，再逐个关掉技术量它的贡献。

![](../images/art11-14.jpg)

CS2680 第 11 讲课件 · 第 14 页

三、批处理：请求怎么拼批（第 15–19 页）

连续批处理让批随 token 迭代重组；选择性批处理只批线性层，注意力各算各的。

第 15 页是节隔页，标题 Batching, scheduling, paging and caching，下面列四件事：批处理，请求调度，内存管理，前缀缓存。

![](../images/art11-15.jpg)

CS2680 第 11 讲课件 · 第 15 页

第 16 页讲批处理的三代。静态批处理：客户端拼好一批，服务器整批跑到完，批里有长有短，短请求陪着长请求空转。动态批处理：请求到了先攒一批再跑，攒批要等，批内还是整批跑完。连续批处理：请求随到随进，以 token 生成的迭代为单位重组批，谁出完 token 谁先走，位置马上给新请求。

![](../images/art11-16.jpg)

CS2680 第 11 讲课件 · 第 16 页

第 17 页讲普通批处理在 LLM 上碎在哪。三个请求：A 在 prefill，这一步要算 128 个 token，KV 长度 0；B 和 C 在 decode，每步 1 个 token，KV 已有 500 和 1,000。要拼进一个运算，就得把输入都补齐到 128：A 的 128 个都有用，B 和 C 各补 127 个假的。出处 Orca，OSDI 2022。

![](../images/art11-17.jpg)

CS2680 第 11 讲课件 · 第 17 页

第 18 页讲注意力为什么没法共享一次矩阵乘。线性层：每个 token 乘同一个 W，三个请求的 token 拼起来一次算完。注意力：每个请求读自己的 KV 缓存，长度还参差（300，40，120），只能各请求各跑。Orca 的观察：不是每种 Transformer 运算都需要同一种批处理策略。

![](../images/art11-18.jpg)

CS2680 第 11 讲课件 · 第 18 页

第 19 页给方案，选择性批处理。流水线分五步：把所有请求的输入 token 摊平成一个 token 主序的大矩阵；QKV 投影一次批掉；注意力按请求各读各的 KV；合并后再一次输出投影；MLP，LayerNorm，残差也都整批判掉。成立的原因：线性层对每个 token 一视同仁，只有注意力需要各自的 KV。

![](../images/art11-19.jpg)

CS2680 第 11 讲课件 · 第 19 页

四、调度：请求怎么排队（第 20–31 页）

TTFT 和 TPOT 是天平两端：chunked prefill 把 prefill 切小拌进 decode，PD 分离干脆分卡跑。

第 20 页是节隔页，标题 Request scheduling，副题 FCFS/SJF，chunked prefill，disaggregation。

![](../images/art11-20.jpg)

CS2680 第 11 讲课件 · 第 20 页

第 21 页讲默认的先来先服务。vLLM 和 SGLang 默认 FCFS，KV 缓存腾出位置就按到达顺序放新请求。简单且不饿死，但队首一个长请求压住后面所有人。真正的问题是新请求的 prefill 和正在跑的 decode 怎么混：prefill 立刻插队，批更大，但所有 decode 请求被卡住；等 decode 跑完再 prefill，TPOT 不受影响，新请求排队时间变长。

![](../images/art11-21.jpg)

CS2680 第 11 讲课件 · 第 21 页

第 22 页把两端摆出来。prefill 优先，SGLang 的倾向：新 prompt 马上开算，TTFT 好，批每步都在补新血，吞吐高；代价是每个新到的 prefill 都把所有 decode 卡一下，TPOT 坏。decode 优先，FasterTransformer 的风格：token 流稳，TPOT 好；新 prompt 要等排空，TTFT 坏，请求结束后批变小，吞吐掉。两条破局路：chunked prefill 和 PD 分离。

![](../images/art11-22.jpg)

CS2680 第 11 讲课件 · 第 22 页

第 23 页讲 chunked prefill 怎么找平衡。不切块：一步算 2,048 个 prompt token 加 4 个 decode，92 毫秒，正在跑的 4 个请求等 92 毫秒才见下一个 token。切成 512 的块：四步，每步 512 个 prompt token 加 4 个 decode，每步约 23 毫秒，decode 请求每 23 毫秒见一个 token。做法就一句：给每步设 token 预算，压住迭代延迟。前提是混合批的 kernel 效率要接近纯批。两家默认：SGLang 偏 prefill 优先，带 decode 保护参数；vLLM 偏 decode 优先，配 chunked prefill。

![](../images/art11-23.jpg)

CS2680 第 11 讲课件 · 第 23 页

第 24 页讲 chunked prefill 的代价：KV 要重读。2,048 的 prompt 切成 512 一块，分四轮。第二轮要把第一轮算好的 512 个 KV 从缓存读回来再算新块；第三轮读 1,024；第四轮读 1,536。第 k 块要读 (k−1) 乘 512 个 token 的 KV。总计算量不变，摊到四步里；块大小在 decode 延迟和 prefill 效率之间做交易。

![](../images/art11-24.jpg)

CS2680 第 11 讲课件 · 第 24 页

第 25 页讲 PD 分离。一个请求的路：prompt 到 prefill 池，池子跑完 prompt 吐第一个 token；这个请求的 KV 缓存跨节点传到 decode 池；decode 池装好 KV，用大批量 decode。prefill 池算力瓶颈，按 TTFT 配；decode 池带宽瓶颈，按 TPOT 配，批开到几百路。出处 DistServe，Splitwise，Mooncake 三篇。

![](../images/art11-25.jpg)

CS2680 第 11 讲课件 · 第 25 页

第 26 页讲两个池各自配各自的。目标：一个 TTFT SLO，一个 TPOT SLO。批量：prefill 一次一两个 prompt，decode 几百条序列。并行：prefill 用更多 TP 压延迟，decode 加副本。挑卡：prefill 挑高 FLOPS，decode 挑高 HBM 带宽。代价：每个请求一次 KV 传输，一个 P:D 比例要调，两套以上实例要管。

![](../images/art11-26.jpg)

CS2680 第 11 讲课件 · 第 26 页

第 27 页算 KV 传输这笔账。Llama-3.1-70B 用 GQA，FP16：2 乘 80 层乘 8 个 KV 头乘 128 维乘 2 字节，每个 token 320 KB；一条 65,536 token 的请求 20 GB。20 GB 走 NVLink H100 是 44 毫秒，A100 是 67 毫秒，InfiniBand 400 Gb/s 是 400 毫秒，PCIe 4.0 x16 是 625 毫秒，100 Gb/s 以太网要 1.6 秒。它的 prefill 本身约 11.5 秒，400 毫秒不到 4%。逐层流式传输再藏掉大半：第 i 层的 KV 在第 i+1 层计算时发。

![](../images/art11-27.jpg)

CS2680 第 11 讲课件 · 第 27 页

第 28 页从 FCFS 走向 SJF。队首阻塞的例子：批满了，R0 要出 1,000 个 token，R1 到 R4 各 20 个；按到达顺序服务，R1 到 R4 要等 R0 全部出完。SJF 最短作业先做，平均等待最短，但要预先知道作业大小。LLM 的作业大小是输出长度，解码结束前不知道。

![](../images/art11-28.jpg)

CS2680 第 11 讲课件 · 第 28 页

第 29 页标了 ADVANCED：不知道长度，就学排序。例子：三个请求同到，GPU 每秒一个 token，FCFS 平均每 token 6.7 秒，SJF 是 1.3 秒。做法：用 OPT-125M 这样的小模型给等待中的 prompt 打分，队列按预测排序，批调度每步取队首。两个要点：排排序不回归，只学相对次序，训练用 ranking loss；配防饿死，等太久的请求强制提升。出处 NeurIPS 2024 的学习排序调度。

![](../images/art11-29.jpg)

CS2680 第 11 讲课件 · 第 29 页

第 30 页也是 ADVANCED：FastServe 的 skip-join 多级队列。四级队列，时间片从 q 到 8q 逐级翻倍。新作业按 prefill 时长跳进罩得住它的队列：短 prompt 进 Q1，长 prompt 落 Q3。用完时间片降一级，等太久升一级。长作业沉底，短作业先出，在不知道作业大小的情况下逼近最短剩余时间优先。

![](../images/art11-30.jpg)

CS2680 第 11 讲课件 · 第 30 页

第 31 页是自查题。Q1：长 prompt 一到 P99 TBT 就翘，用什么修？chunked prefill 压每步 prompt token 数，PD 分离把 prefill 挡在 decode 步之外。Q2：什么时候 PD 分离不值得上？prompt 短或集群小，KV 传输，P:D 调参，多实例的成本超过挡掉的卡顿。Q3：SJF 要作业大小，agent 负载还有什么办法？用未命中缓存的 prefill token 数当作业大小。

![](../images/art11-31.jpg)

CS2680 第 11 讲课件 · 第 31 页

五、内存管理：KV 缓存分页（第 32–35 页）

输出长度未知，连续分配就大片浪费；PagedAttention 加一层映射，KV 像内存页一样散着拼。

第 32 页是节隔页，标题 Memory management，PagedAttention。

![](../images/art11-32.jpg)

CS2680 第 11 讲课件 · 第 32 页

第 33 页讲连续分配浪费在哪。Llama-3.1-70B 跑在两张 H200 上，282 GB 内存：权重 141 GB 占一半，KV 缓存约 130 GB 占 45%。每个 token 320 KB，一条请求顶到 128K 上限要 40 GB，这样的请求只装得下约三条。浪费分三种。预留：slot 留给还没生成的 token，生成前一直闲着。内部碎片：回复提前碰到结束符，真终点后面的 slot 全空。外部碎片：分配器凑不出连续大块。实测：Orca 式连续分配器里只有 20 到 38% 的 KV 内存装着真 token。

![](../images/art11-33.jpg)

CS2680 第 11 讲课件 · 第 33 页

第 34 页讲连续缓存没法共享。并行采样三路：三个样本各存一份完整 prompt KV。beam search：每条 beam 共享 prompt 和不断移动的前缀，分叉一次拷一整块。共享系统 prompt：每个用户请求都重复同一份指令。同一份 KV，存了 n 份拷贝。

![](../images/art11-34.jpg)

CS2680 第 11 讲课件 · 第 34 页

第 35 页给方案：PagedAttention 把 KV 缓存当操作系统内存管。三层结构：逻辑块，每个 token 一个 slot（对应 OS 的字节）；块表，把逻辑块号映射到物理块号；物理块，在显存里散着放。配三个机制：按需分页，最后一个块填满才给新块；共享页写时复制，共享块带引用计数；swap，块可以换到 CPU 内存。一层间接映射，KV 就不再需要连续内存。出处 vLLM，SOSP 2023，实际每块 16 个 token，课件图示用 4 个。

![](../images/art11-35.jpg)

CS2680 第 11 讲课件 · 第 35 页

六、前缀缓存：重复的前缀只算一次（第 36–40 页）

前缀命中跳过 prefill：块哈希查整块，基数树查到 token。

第 36 页是节隔页，标题 Prefix cache。

![](../images/art11-36.jpg)

CS2680 第 11 讲课件 · 第 36 页

第 37 页讲前缀缓存是什么。三个聊天请求共享一条系统 prompt：第一个请求把系统 prompt prefill 完，第二个第三个命中缓存直接跳。一笔账：1,000 token 的 prompt 加 50 token 的问题，没缓存三个请求 3 乘 1,050 等于 3,150 token；有缓存 1,050 加 50 加 50 等于 1,150。前缀从哪来：系统 prompt 每个请求都带；多轮对话每轮重发历史；agent 每步重发工具和轨迹。限制：只能精确匹配，一个 token 的 KV 依赖它前面所有 token。

![](../images/art11-37.jpg)

CS2680 第 11 讲课件 · 第 37 页

第 38 页讲块哈希怎么查。prompt 按 16 token 一块（课件例子用 4），每块的哈希把父块的哈希折进来：h2 里含全部 12 个 token，不只是最后 4 个。新 prompt 逐块查哈希表，查到第一个 miss 停。命中把块的引用计数加一，什么都不拷贝；没人引用的块留在缓存里，要内存时按 LRU 逐出；没填满的最后一块永不共享。一张哈希表架在 PagedAttention 上，共享块就成了缓存。

![](../images/art11-38.jpg)

CS2680 第 11 讲课件 · 第 38 页

第 39 页讲 SGLang 的 RadixAttention：把每个请求的 KV 留在一棵基数树里。系统 prompt 是根下面所有会话共享的枝，每个会话第一轮分叉，第二轮接在自己的枝上。到达时在树上匹配最长前缀，只 prefill 剩下的部分；算完把新 token 插成分枝，KV 留在 GPU 上；逐出时从没人用的叶子按 LRU 砍。枝共享父节点的 KV，公共前缀只存一份。

![](../images/art11-39.jpg)

CS2680 第 11 讲课件 · 第 39 页

第 40 页自查题。Q1：两个 prompt 1,000 个 token 里只差第 3 个，能共享多少 KV？至多两个 token，16 token 块哈希下一个都共享不了。Q2：为什么最大化前缀命中会和公平调度打架？先服务缓存最热的客户端，可能饿死其他人。Q3：缓存的前缀断在块中间，块哈希和基数树谁能用上？基数树，它按 token 匹配；块哈希只复用整块。

![](../images/art11-40.jpg)

CS2680 第 11 讲课件 · 第 40 页

七、并行：一个模型摊到多卡（第 41–56 页）

通信量定层次：DP 零通信，PP 每 token 16 KB，TP 和 EP 每 token 3.9 MB，差 240 倍。

第 41 页是节隔页，标题 Parallelism: one model, many GPUs，列五种：数据并行 DP，张量并行 TP，流水线并行 PP，专家并行 EP，序列并行 SP。

![](../images/art11-41.jpg)

CS2680 第 11 讲课件 · 第 41 页

第 42 页讲为什么单卡不够。70B 模型 bf16 权重就 140 GB，一张 H200 141 GB，装完权重就没地方放 KV；单卡带宽还封住 decode 速度。粗估公式：单 token 时间至少 2N 除以 HBM 带宽，70B 在 H200 上 140 除 4.8 TB/s 约 29 毫秒。办法：把权重切片摊到四张卡，每卡 35 GB，给 KV 留地方。

![](../images/art11-42.jpg)

CS2680 第 11 讲课件 · 第 42 页

第 43 页补通信原语，前三支。send/recv：一张卡把缓冲区发给一张对端，PP 的段间跳和 SP 的环在用。broadcast：一张卡把数据复制给所有卡，TP 各 rank 收同一份输入。all-gather：每张卡贡献一片，所有卡拿回整份，TP 的输出和 SP 的 K/V 在用。

![](../images/art11-43.jpg)

CS2680 第 11 讲课件 · 第 43 页

第 44 页后三支。reduce-scatter：跨卡求和，每卡只留自己那片，TP 配序列并行在用。all-reduce：跨卡求和且每卡拿回全部，等于 reduce-scatter 加 all-gather，TP 行并行列后面用它。all-to-all：卡 i 把第 j 片发给卡 j，EP 的派发和回收用它。课件给的成本，M 是数据总量：send/recv 和 broadcast 每卡 M；all-gather，reduce-scatter，all-to-all 每卡 0.75M；all-reduce 每卡 1.5M。

![](../images/art11-44.jpg)

CS2680 第 11 讲课件 · 第 44 页

第 45 页数据并行 DP：每张卡放整个模型，请求流由路由切开，各副本自带调度器和 KV 缓存。吞吐乘 G，单卡显存不变，还是整个模型加 KV；副本之间零通信。矩阵视角：同一个 W 在每张卡上，批按行拆给四张卡。

![](../images/art11-45.jpg)

CS2680 第 11 讲课件 · 第 45 页

第 46 页张量并行 TP：每层的矩阵切片摊到卡上，每张卡算每层的一部分，每个 block 结束一次 all-reduce 合片。要 NVLink 级带宽，所以圈在一个节点内。粗估：每卡权重 2N 除 G，70B 四卡每卡 35 GB；通信每层每卡 2 乘 1.5 乘 2bh 字节。

![](../images/art11-46.jpg)

CS2680 第 11 讲课件 · 第 46 页

第 47 页列并行：W 按列切，每张卡持一竖条 W 和完整的 X，各算各的输出列，层内零通信。只有下一步需要完整 Y 时才补一次 all-gather。出处 Megatron-LM。

![](../images/art11-47.jpg)

CS2680 第 11 讲课件 · 第 47 页

第 48 页行并行：W 按行切，每张卡持一横条 W 和 X 对应的列，各自乘出来的是全尺寸的部分和，最后 all-reduce 求和。通信：一次 b 乘 h 输出的 all-reduce，bf16 下 2bh 字节，四卡每卡实际发送 3bh。

![](../images/art11-48.jpg)

CS2680 第 11 讲课件 · 第 48 页

第 49 页把两种拼成 Megatron TP 块：先列并行，再行并行，一个 block 只通信一次。MLP 里 up 和 gate 投影列并行，激活本地算，down 投影行并行，结尾一次 all-reduce。注意力里 QKV 投影列并行，头本来就按卡分，注意力各卡本地算，输出投影行并行，结尾一次 all-reduce。列并行的输出碎片正好是行并行要的输入，卡只在最后说一次话。

![](../images/art11-49.jpg)

CS2680 第 11 讲课件 · 第 49 页

第 50 页流水线并行 PP：层切成连续段，80 层切四段每卡 20 层；微批填满流水线，四段配四个微批走七个时间步，28 个格子里 12 个空着。空转率公式 (G−1) 除 (m+G−1)：四段四微批 43%，四段十六微批降到 16%。通信只有段间一次 send，2bh 字节，所以 PP 能跨节点。

![](../images/art11-50.jpg)

CS2680 第 11 讲课件 · 第 50 页

第 51 页专家并行 EP：MoE 层的专家摊到卡上，8 个专家四张卡每卡两个；token 经 all-to-all 送到自己的 k 个专家，本地算，再 all-to-all 送回求和。代价是负载不均，路由偏的卡忙死，别的卡闲着。粗估：每卡负载约 k 乘 b 除 G，top-2 路由，1,024 个 token，四卡每卡 512。

![](../images/art11-51.jpg)

CS2680 第 11 讲课件 · 第 51 页

第 52 页上下文并行 CP：长 prompt 一张卡装不下，token 分块各卡拿一段；环注意力把 K/V 块传给下一张卡，传输和注意力计算重叠，每个 query 仍然看到每个 key。帮的是 prefill，不是 decode。

![](../images/art11-52.jpg)

CS2680 第 11 讲课件 · 第 52 页

第 53 页把通信量摆上桌。70B 形状的模型，h 等于 8,192，80 层，bf16，解码一个 token，每卡每 token 的字节数：DP 零；TP 四卡 all-reduce 每层两次，3.9 MB；PP 四卡段间一次 send，16 KB；EP 四卡 top-2 每 MoE 层两次 all-to-all，约 3.9 MB。TP 和 EP 比 PP 多搬 240 倍。

![](../images/art11-53.jpg)

CS2680 第 11 讲课件 · 第 53 页

第 54 页讲为什么 TP 和 EP 必须圈在 NVLink 里。链路带宽每卡每方向：NVLink 4 是 450 GB/s，PCIe Gen5 x16 是 64 GB/s，InfiniBand NDR 是 50 GB/s。3.9 MB 的张量流量：NVLink 约 9 微秒，InfiniBand 约 78 微秒，另有开销。经验法则：TP 在节点内，PP 跨节点。

![](../images/art11-54.jpg)

CS2680 第 11 讲课件 · 第 54 页

第 55 页自查题。Q1：70B bf16 在四张 H200 的一个节点上，先切哪种？TP 等于 4 走 NVLink，或 DP2 乘 TP2，看上下文多大。Q2：再加一个节点用什么？PP 跨节点，每 token 一次 2h 字节的跳；TP 每层 all-reduce，流量约 240 倍。Q3：为什么 DP 注意力加 EP 在长上下文上能赢 TP，短上下文反而输？长：KV 头数少于 rank 数时 TP 要复制 KV，DP 能开更大批；短：all-to-all 开销占大头。

![](../images/art11-55.jpg)

CS2680 第 11 讲课件 · 第 55 页

第 56 页是本节收束。DP 堆吞吐，代价是每个副本放全模型。TP 降单 token 延迟，代价是每层 all-reduce，圈在 NVLink 节点内。PP 和 SP 加容量：PP 跨节点流量轻但有气泡，SP 切长 prompt。EP 伺候 MoE，代价是 all-to-all 和专家负载不均。

![](../images/art11-56.jpg)

CS2680 第 11 讲课件 · 第 56 页

八、收尾（第 57–59 页）

第 57 页总结并预告。今天五件事：评测，TTFT 和 TBT 分位数加 goodput；批处理，连续加选择性；调度，请求调度，chunked prefill，分离；内存管理，分页加共享 KV；并行，DP，TP，PP，EP，SP。下一讲：speculative decoding。

![](../images/art11-57.jpg)

CS2680 第 11 讲课件 · 第 57 页

第 58 页是节隔页，Optional reading。

![](../images/art11-58.jpg)

CS2680 第 11 讲课件 · 第 58 页

第 59 页给每节对应的论文。评测：Agrawal 等 On Evaluating Performance of LLM Inference Systems。批处理和调度：Orca，Sarathi-Serve，Fairness in Serving LLMs。PD 分离：DistServe。KV 内存：PagedAttention 和 vLLM，SGLang。并行：Megatron-LM，Reducing Activation Recomputation，加一篇 2005 年的集合通信论文。

![](../images/art11-59.jpg)

CS2680 第 11 讲课件 · 第 59 页

最后

这一讲的要点。

评测先定指标再谈数字。TTFT 管首 token，TBT 逐 token 测看 P99 抓卡顿，TPOT 是平均摊不平长卡顿，E2E 等于 TTFT 加 TPOT 乘输出长度减一。GPU 吞吐和用户吞吐是一对矛盾：批从 1 到 64，GPU 吞吐乘 20，单用户慢 3 倍；goodput 只数达标请求。四个坑都记一笔：短跑混进 warmup 和 drain，平均藏住冻结流，假负载出不了真实 P99，基线没调参时 1.8 倍的增益只剩 1.1 倍。

批处理两步走。连续批处理按 token 迭代重组批，谁完谁走；选择性批处理只批线性层，注意力各请求各读各的 KV。

调度在 TTFT 和 TPOT 之间找位置。chunked prefill 把 prompt 切成小块拌进 decode 批，每步设 token 预算，代价是 KV 重读。PD 分离把两阶段拆到两个池，各自配并行和批量，代价是每请求一次 KV 传输：20 GB 走 NVLink 44 毫秒，不到 prefill 的 4%。排队上 SJF 平均等待最短，输出长度不知道，就用小模型学排序，或用 FastServe 的多级队列逼近。

内存管理把 KV 当内存页。连续分配只有 20 到 38% 装真 token；PagedAttention 加逻辑块到物理块的映射，按需分页，写时复制共享，可换出。前缀缓存再省一道：块哈希查整块，RadixAttention 用基数树查到 token；agent 多轮约 90% 的前缀复用，从存储问题变回算力节省。

并行按通信量分层。DP 零通信堆吞吐。TP 每层两次 all-reduce，每卡每 token 3.9 MB，圈在 NVLink 内；Megatron 用列并行接行并行，把通信压到每 block 一次。PP 段间 16 KB，能跨节点，气泡率 (G−1) 除 (m+G−1)。EP 的 all-to-all 和 TP 同量级，伺候 MoE。CP 切长 prompt 救 prefill。经验法则一句：TP 进节点，PP 出节点。

下一讲 speculative decoding，正好接作业 4 的题目。

课程：Harvard CS2680《Modern AI Systems: Agents and System Optimizations》（Fall 2026），本讲课件 LLM Serving Basics III: scheduling, paging and parallelism，讲师 Juncheng Yang。本文是非官方笔记，逐页讲解以课件为准。课程主页 https://cs2680.seas.harvard.edu/ ，本讲课件 https://cs2680.seas.harvard.edu/slides/11_llm_serving_basics_3.pdf
