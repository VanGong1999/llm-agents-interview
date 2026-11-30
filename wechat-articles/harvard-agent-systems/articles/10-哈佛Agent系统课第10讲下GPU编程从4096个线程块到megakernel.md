---
title: "哈佛 Agent 系统课第 10 讲（下）：GPU 编程，从 4096 个线程块到 megakernel"
author: "橙研所"
account: "微信公众平台"
published: "2026-11-06"
source: "https://mp.weixin.qq.com/s/c6KSLaQwFTg5z20umGHBIw"
---

# 哈佛 Agent 系统课第 10 讲（下）：GPU 编程，从 4096 个线程块到 megakernel
这是「哈佛 Agent 系统课」系列的第 11 篇。课程是 Harvard CS2680《Modern AI Systems: Agents and System Optimizations》，讲师 Juncheng Yang。官网课表 10 月 21 日这一讲 Efficient LLM serving basics II 的课件分成了两份：上半场（本系列第 10 篇）讲 GPU 是什么，吞吐机器，roofline 和内存层级；这一份是下半场，讲 GPU 编程和近来的 kernel 优化，课件 44 页，标题仍是 LLM Serving Basics II: Intro to GPUs，页脚从上一份接着编号。

上半场回答「GPU 长什么样」，这一份回答「代码怎么写上去」。三块：编程模型和五个抽象层级；怎么量效率（MFU，MBU，计数器）；kernel 优化这几年的进展，从 kernel 融合一路讲到 megakernel 和让 agent 写 kernel。

我按课件逐页讲。本文页码按 PDF 数。课件页脚的编号和 PDF 页码有出入：第 1–14 页两者一致；第 15 页页脚比 PDF 大 1；第 16 页起大 5；第 23 页起大 7；第 26 页起大 8；第 37 页起大 10。页脚跳过的编号（15，17–20，28–29，33，45–46），PDF 里没有对应的页。

一、编程模型（第 1–8 页）

GPU 代码是异步的，kernel 是为单个线程写的。

第 1 页是封面，课程名 Modern AI Systems: Agents and System Optimizations，本讲标题 LLM Serving Basics II: Intro to GPUs，讲师 Juncheng Yang。

![](../images/art10-01.jpg)

CS2680 第 10 讲（下）课件 · 第 1 页

第 2 页是通知，和上半场同页：作业 4 今天放出，两周半截止，排行榜提交不能用迟交天数，报告重要代码量小。课程项目提案 10 月 28 日截止，不要上传 AI 生成的内容。

![](../images/art10-02.jpg)

CS2680 第 10 讲（下）课件 · 第 2 页

第 3 页是安排，还是那三块：GPU 基础，GPU 架构，GPU 编程和近来的 kernel 进展。脚注：不深入细节，目标是建立直觉。上半场讲了前两块，这一份讲第三块。

![](../images/art10-03.jpg)

CS2680 第 10 讲（下）课件 · 第 3 页

第 4 页是节隔页，标题 GPU Programming。

![](../images/art10-04.jpg)

CS2680 第 10 讲（下）课件 · 第 4 页

第 5 页讲 GPU 代码是异步的。左边主机：CPU 加内存，跑主程序；cudaMalloc 分配显存，拷贝引擎经 PCIe Gen5 x16 把数据搬进去，约 64 GB/s，课件注：比 HBM 慢 75 倍。右边设备：GPU 加 HBM 跑 kernel。时间线从上往下：拷入 a 和 b，启动 kernel，此时 CPU 不等 GPU，去干别的活；kernel 跑完，拷回 c。两条告诫：启动是异步的，CPU 不会等 kernel 跑完；错误会晚出现，kernel 里的错要等下一次同步调用才暴露。

![](../images/art10-05.jpg)

CS2680 第 10 讲（下）课件 · 第 5 页

第 6 页讲 kernel 怎么写：为单个线程写。页面上是一段向量加的 CUDA 代码：全局索引 i 由块号乘块大小加线程号算出，每个线程算一个输出元素。启动那行：100 万元素，每块 256 线程，共 4,096 块，GPU 把它们摊到 132 个 SM 上。右下角一张小表：__global__ 修饰的函数跑在设备上、从主机调用；__device__ 跑在设备上、从设备调用；__host__ __device__ 两边都行。两条建议：块大小取 32 的倍数，典型 128 到 256。

![](../images/art10-06.jpg)

CS2680 第 10 讲（下）课件 · 第 6 页

第 7 页是上一页的图解，三步。一次启动：4,096 块 × 256 线程。每个线程算自己的索引：i = blockIdx.x × blockDim.x + threadIdx.x，图里的例子是 2 × 256 + 1 = 513。然后各写各的 out[i]。一百万个元素一百万个线程，各管一个。

![](../images/art10-07.jpg)

CS2680 第 10 讲（下）课件 · 第 7 页

第 8 页是软件概念到硬件的映射表，四行：Grid，一次 kernel 启动的全部块，对应整块 GPU；Block，最多 1,024 线程加共享内存，对应一个 SM，块落在哪里就待到跑完；Warp，32 线程锁步，对应 SM 的一个分区，调度器每周期挑一个发射；Thread，自己的寄存器和索引，对应一个核心（也叫 lane）。

![](../images/art10-08.jpg)

CS2680 第 10 讲（下）课件 · 第 8 页

二、写 kernel 的五个抽象层（第 9–15 页）

从 torch.compile 到 CUDA C++，层次越低控制越多，代价越大。

第 9 页讲图编译器，torch.compile：你写普通 PyTorch 的数学，编译器抓图，融合，生成 kernel。你定的是数学；编译器定哪些算子融合，tile 尺寸，生成 Triton 或 XLA kernel。失效条件：控制流打断计算图，或那个慢算子融不进去。JAX 的 jax.jit 同理降到 XLA。

![](../images/art10-09.jpg)

CS2680 第 10 讲（下）课件 · 第 9 页

第 10 页讲 Tile 语言：描述一整块 tile 的活，不是一个线程的活。左边 CUDA C++：写单线程的工作，自己算索引，自己搬 tile，自己调 __syncthreads()，Tensor Core 要用 warp 级 MMA 指令。右边 Tile 语言：写一块数据的工作，编译器管搬运和同步，一个 dot 乘整块 tile。在用的 Tile 语言一列：Triton（Python，NVIDIA 和 AMD 都行），Pallas（JAX 的 kernel），TileLang（基于 TVM 的 Python DSL），ThunderKittens（C++ tile 模板），cuTile（NVIDIA 在 CUDA 里的 tile 模型）。

![](../images/art10-10.jpg)

CS2680 第 10 讲（下）课件 · 第 10 页

第 11 页是 ADVANCED 页，Triton 代码。每个程序处理一个 BLOCK：program_id 乘 BLOCK 加一个范围得到偏移，mask 掉越界，load，加，store。一个程序对应一个 CUDA 线程块，拥有 BLOCK 个元素。编译器管合并访问，共享内存暂存，Tensor Core 的 tl.dot。autotune 会按形状试不同的 BLOCK 大小和 warp 数。

![](../images/art10-11.jpg)

CS2680 第 10 讲（下）课件 · 第 11 页

第 12 页是 ADVANCED 页，TileLang 代码。你定 tile 形状，共享内存还是寄存器，流水级数（提前几级装 tile）；TileLang 定线程映射，拷贝指令，swizzle 和 MMA 调用。用途：需要显式 staging 的 GEMM 和注意力变体。

![](../images/art10-12.jpg)

CS2680 第 10 讲（下）课件 · 第 12 页

第 13 页是 ADVANCED 页，CuTe，CUTLASS 和 ThunderKittens。左图 CuTe 的 layout：一个坐标映射到一个偏移，同一套代数描述 warp 里线程到数据的映射、共享内存 tile 的 swizzle、TMA 的 box 和 MMA 的片段。你定 layout，TMA 和异步流水线，哪些 warp 装数据哪些算。库给你按 GPU 测好的搬运，MMA 和流水线积木。用途：GEMM 和注意力冲峰值的最后一段。

![](../images/art10-13.jpg)

CS2680 第 10 讲（下）课件 · 第 13 页

第 14 页把五层摆成一张表：图编译器（torch.compile，XLA），整个模型的默认选择，对单个慢算子说话分量小；Tile 语言（Helion，Triton，Pallas），某个算子融不了或缺失时，几小时写出，跨 GPU 可移植；显式 tile（TileLang），需要控制 staging 时，花几天；layout 和 warp 角色（CuTe，CUTLASS，ThunderKittens），GEMM 或注意力必须冲峰时，花几周，绑定 GPU 代次；线程（CUDA C++），不规则工作如排序，稀疏，图计算，全靠自己。

![](../images/art10-14.jpg)

CS2680 第 10 讲（下）课件 · 第 14 页

第 15 页是 ADVANCED 页，讲所有 GPU 程序最终都编译到 SASS。左边 NVCC 链：设备代码到 PTX（虚拟指令集），ptxas 编成 SASS（真机器码），和主机目标码链接成可执行文件，fatbin 里同时装 SASS 和 PTX；驱动加载时选匹配当前 GPU 的 SASS，没有就 JIT 编译 PTX 并缓存。右边 Triton 链：Triton IR 到 TritonGPU IR 到 LLVM IR 到 PTX，再走 ptxas。cuTile 有自己的 tile IR。指令集就是 GPU 世界的汇编边界。

![](../images/art10-15.jpg)

CS2680 第 10 讲（下）课件 · 第 15 页

三、效率与利用率（第 16–23 页）

判 GEMM 用 MFU，判解码用 MBU，先看计数器再决定读哪个。

第 16 页是节隔页，标题 GPU efficiency and utilization。

![](../images/art10-16.jpg)

CS2680 第 10 讲（下）课件 · 第 16 页

第 17 页讲 MFU，模型 FLOP 利用率：实际模型 FLOP/s 除以峰值。例子 Llama 2 70B 跑 8 卡 H100：每个 token 前向约 2N 即 140 GFLOP；实测每卡 3,040 token/s，乘出来约 426 TFLOP/s；除以 1,979 的峰值，MFU 约 22%。经验值：训练 35 到 45%，推理预填充 40 到 60%，解码 10 到 40%。

![](../images/art10-17.jpg)

CS2680 第 10 讲（下）课件 · 第 17 页

第 18 页讲 MFU 低的四个原因。内存受限的 kernel：norm，softmax，优化器步跑在带宽上，不在 Tensor Core 峰值上。通信：张量，流水线，数据并行的搬运没藏进计算。流水线气泡：每批填满和排空流水线时各级闲着。重计算：训练的激活检查点重跑前向，MFU 不计这笔账。

![](../images/art10-18.jpg)

CS2680 第 10 讲（下）课件 · 第 18 页

第 19 页讲 MBU，模型带宽利用率：实际字节每秒除以 HBM 峰值带宽。解码一步要读全部权重加 KV 缓存。例子 Llama 3 8B，BF16，批 1，H200：每 token 读 16 GB；跑到 200 token/s 就是 3.2 TB/s，除以 4.8 TB/s 约 67%。规矩：预填充和训练报 MFU，解码报 MBU。页面还列了 serving 系统的其他指标：每 GPU token/s；给定延迟目标（如每输出 token 的 p50）下的吞吐；每 token 能耗（板功耗除以 token/s）；每百万 token 成本（每 GPU 小时的美元换算）。

![](../images/art10-19.jpg)

CS2680 第 10 讲（下）课件 · 第 19 页

第 20 页讲怎么 profile：先看时间线，再看 kernel。nsys（Nsight Systems）出一条时间线，CPU 线程，CUDA API 调用，拷贝，kernel，流都在上面，找空闲段，串行流和启动开销。ncu（Nsight Compute）把单个 kernel 重放取计数器：speed of light，内存流量，warp 停顿，热点行。方法就六个字：改一件事，再测一遍。

![](../images/art10-20.jpg)

CS2680 第 10 讲（下）课件 · 第 20 页

第 21 页是一张计数器表：nvidia-smi utilization，至少一个 kernel 在跑的时间占比；SM active，有 warp 驻留的 SM 周期占比；SM occupancy，驻留 warp 除以最大 warp；Tensor pipe active，Tensor Core 忙的周期占比；DRAM active，HBM 搬数据的周期占比。采集命令 dcgmi dmon，一列一个计数器。

![](../images/art10-21.jpg)

CS2680 第 10 讲（下）课件 · 第 21 页

第 22 页是读计数器的决策树。第一步，GPU 忙吗：nvidia-smi 到 100% 只说明有 kernel 在跑。不忙：GPU 在 kernel 之间闲着，下一步 nsys 时间线和 CUDA Graphs。忙但 SM 不活跃：线程块太少，活装不满 SM，下一步加大批量或每 kernel 多给块。SM 活跃，看哪个单元忙：DRAM active 高是内存受限，按 MBU 判；Tensor pipe active 高是计算受限，按 MFU 判；两个都低是延迟受限，上 ncu。

![](../images/art10-22.jpg)

CS2680 第 10 讲（下）课件 · 第 22 页

第 23 页是本节要点，四条：MFU 判预填充和训练；低 MFU 的四个去向是通信，流水线气泡，内存受限 kernel 和重计算；MBU 判解码；nvidia-smi 100% 只说明 kernel 在跑，要读 SM，Tensor 和 DRAM 的活跃度。

![](../images/art10-23.jpg)

CS2680 第 10 讲（下）课件 · 第 23 页

四、kernel 优化的进展（第 24–37 页）

时间丢在四处：kernel 内，跨 SM，跨 GPU，还有工程师的时间。每一处都有近两年的答案。

第 24 页是节隔页，标题 Recent Advances in GPU Kernel Optimizations。

![](../images/art10-24.jpg)

CS2680 第 10 讲（下）课件 · 第 24 页

第 25 页是本节总图：kernel 丢 GPU 时间在三个地方，外加丢工程师时间。kernel 内：Tensor Core 等 load，softmax 和 exp——进展是 FlashAttention，warp 专业化，FlashAttention-4。跨 SM：轮次不均和 kernel 启动间隙让 SM 闲——进展是 persistent kernel，splitKV，CUDA Graphs，PDL，megakernel。跨 GPU：互相等数据——进展是 fused collectives，MoE all-to-all 重叠。工程师时间：每代 GPU 要重写手调 kernel——进展是 agent 写 kernel 并测试。

![](../images/art10-25.jpg)

CS2680 第 10 讲（下）课件 · 第 25 页

第 26 页讲 kernel 融合，两个方向。垂直融合：一条链的生产者直接喂消费者，一个 kernel 内算完。例子：1 GB FP32 上跑缩放，加偏置，ReLU 三个 kernel 要 1.25 毫秒，每步都过一遍 HBM；融成一个 kernel 只要 0.42 毫秒，HBM 流量省三倍。水平融合：共享输入的并行算子并成一个。例子：QKV 三个投影合成一个大 GEMM，x 只读一次，只启动一次。torch.compile 自动做垂直链，模型代码里常手工拼 QKV 和 FFN 的 gate 加 up 权重。

![](../images/art10-26.jpg)

CS2680 第 10 讲（下）课件 · 第 26 页

第 27 页讲 FlashAttention 的原理。问题：标准注意力要把 n×n 的得分矩阵 S 和 softmax 结果 P 写进 HBM 再读回来，8K token 时每个头每层 6,700 万个得分全走 HBM。解法：按 tile 算注意力，Q 的一块和 K，V 的各块在共享内存和寄存器里算，跑着的最大值和求和维持在线 softmax；S 和 P 从不出芯片。K，V 只读一遍，O 只写一遍。

![](../images/art10-27.jpg)

CS2680 第 10 讲（下）课件 · 第 27 页

第 28 页是 FlashAttention 一到四的演进表。FA1（2022，A100）：瓶颈是 HBM 流量，解法 tile 加在线 softmax，2 到 4 倍快，显存随长度线性。FA2（2023，A100）：瓶颈是低占用和非矩阵 FLOP 多，解法按序列切分工作、减少重缩放，约 2 倍于 FA1，跑到 A100 峰值的约 70%。FA3（2024，H100）：瓶颈是 Tensor Core 等 warp 做 softmax，解法 TMEM 累加器加把一部分 exp 挪到 FMA 单元，FP16 下约 H100 峰值 75%。FA4（2025，B200）：瓶颈是 Tensor Core 翻倍而 exp 单元没翻，解法 TMA 加 warp 专业化，softmax 和 GEMM 重叠，FP8，在 B200 上快过 cuDNN。

![](../images/art10-28.jpg)

CS2680 第 10 讲（下）课件 · 第 28 页

第 29 页是 ADVANCED 页，persistent kernel。问题：一个矩阵乘切 160 个输出 tile，一个线程块一个 tile，GPU 只有 132 个 SM，第二轮只剩 28 个块，104 个 SM 干等；每块还只为一个 tile 重复一遍初始化。解法：启动 132 个块，每块占住一个 SM，循环领 tile，算完一个写一个，没有空轮，初始化只做一次。Stream-K 进一步把 tile 切小让所有 SM 同时收工。CUTLASS 和 DeepGEMM 在用。

![](../images/art10-29.jpg)

CS2680 第 10 讲（下）课件 · 第 29 页

第 30 页是 ADVANCED 页，split-KV。问题：解码每请求只有一个 query token，只按批乘头切分喂不饱 SM；各请求 KV 长度差 100 倍，页又散在 HBM。解法：KV 按页切给各个 SM（图例每 SM 4 页），每份算出部分的最大值，和，输出，再按请求合并——在线 softmax 的合并逻辑。分页 KV 当块稀疏行处理，固定网格对 CUDA Graph 安全。FlashInfer（MLSys 2025 杰出论文）把这套调度和 JIT 特化 kernel 配在一起，vLLM 和 SGLang 在用。

![](../images/art10-30.jpg)

CS2680 第 10 讲（下）课件 · 第 30 页

第 31 页是 ADVANCED 页，CUDA Graphs。问题：解码一个 token 要跑几十个小 kernel，每次启动花几微秒的 CPU 和驱动时间，GPU 在 kernel 之间干等。解法：把一次解码的全部启动录成一个图，之后每个 token 一次调用整段重放，中间没有空隙。vLLM 和 SGLang 在用。

![](../images/art10-31.jpg)

CS2680 第 10 讲（下）课件 · 第 31 页

第 32 页是 ADVANCED 页，PDL（Programmatic Dependent Launch）。问题：流里 kernel B 要等 kernel A 完全排干并刷完内存才能启动；解码全是微秒级 kernel，启动延迟和每个 kernel 的头尾累积起来。解法：A 里调一个触发函数提前放行，B 先跑自己的前导部分，等到数据依赖点再同步。Hopper（SM 9.0）及以上可用，能嵌在 CUDA Graphs 里。

![](../images/art10-32.jpg)

CS2680 第 10 讲（下）课件 · 第 32 页

第 33 页是 ADVANCED 页，megakernel。问题：批 1 解码 Llama-3.2-1B，每层约 7 个 kernel 乘 16 层，每个边界都把 GPU 排空一次再装下个算子的权重，vLLM 和 SGLang 只用到 H100 带宽约一半。解法：一个启动跑完整个模型。下一算子的权重在当前算子计算时装入；片上有一个解释器按依赖计数调度；每 SM 一条指令队列；权重分页放共享内存。Hazy Research 的 megakernel 在批 1 下打到 H200 带宽 78%，单用户吞吐约 SGLang 的 1.5 倍；Mirage MPK 能自动编译这种任务图。

![](../images/art10-33.jpg)

CS2680 第 10 讲（下）课件 · 第 33 页

第 34 页是 ADVANCED 页，fused collectives。问题：张量并行把每层拆到 8 卡，每个分片 GEMM 前要 AllGather 后要 ReduceScatter，单独跑 kernel 时 GEMM 要等整个集合通信完成。解法：GEMM 每个 tile 的收尾直接经 NVLink 写到持有它的 GPU（NVSHMEM 对端写），不再有单独的通信 kernel；AllGather 加 GEMM 的版本里 tile 边到边开工。Flux 把最多 96% 的通信藏进计算，8 卡上预填充最快 1.66 倍，解码 1.30 倍于 vLLM。

![](../images/art10-34.jpg)

CS2680 第 10 讲（下）课件 · 第 34 页

第 35 页是 ADVANCED 页，MoE 的 all-to-all。问题：每个 MoE 层要把每个 token 发到其他 GPU 上它的 top-8 专家，再把输出收回；串行跑时 dispatch 和 combine 让 Tensor Core 闲着，NCCL 的 kernel 还抢计算的 SM。解法：DeepEP 用两个微批重叠，一个批做注意力时另一个批在专家里算；传输用 hook 直接跑在网卡上，不占 SM；dispatch 用 FP8，combine 用 BF16；节点内 NVLink 转节点间 RDMA。成绩：节点内 dispatch 约 153 GB/s，跨节点约 43 GB/s，贴近链路峰值。

![](../images/art10-35.jpg)

CS2680 第 10 讲（下）课件 · 第 35 页

第 36 页是 ADVANCED 页，agent 成为新的编译器。问题：每代 GPU 的新特性（TMA，TMEM，FP4）和每种注意力变体都要新手调 kernel，会写的工程师很少。解法：agent 写 kernel（CUDA，Triton，CuTe DSL），进一个反馈环：编译（nvcc，ptxas 的报错），对照 PyTorch 参考实现跑多种形状，再 profile（运行时间，Nsight 计数器）。指标 fastp：正确且比 PyTorch 快 p 倍的任务占比；静态检查先拒绝有数据竞争的调度。

![](../images/art10-36.jpg)

CS2680 第 10 讲（下）课件 · 第 36 页

第 37 页是本节要点，四条。kernel 内：喂饱 Tensor Core，融收尾，FP8/FP4 按块缩放，warp 分生产者和消费者，把活从最慢的单元挪走。跨 SM 和跨启动：消灭空闲，persistent CTA 和 split-KV 摆平 SM，PDL 和 megakernel 填 kernel 之间的缝。跨 GPU：把通信藏起来，张量并行的集合通信融进 GEMM tile，MoE all-to-all 和专家计算重叠。写 kernel：把搜索自动化，agent 写和测，多形状的正确性检查决定谁留下。

![](../images/art10-37.jpg)

CS2680 第 10 讲（下）课件 · 第 37 页

五、硬件挑战与选读（第 38–44 页）

第 38 页讲 AI 硬件的四个挑战，每个配一个数。网络：节点外慢 9 倍，例证是 32K token 的 Llama 3 70B KV 缓存交接，NVLink 24 毫秒，400G 网卡 215 毫秒。可靠性：Llama 3 训练里 419 次中断，归因 GPU 故障 8%，HBM 内存 17%，网络 30%。功耗：常规机架 15 kW，HGX B200 60 kW，GB200 NVL72 120 kW，是常规的 8 倍。水和散热：NVL72 机架要液冷；训练 GPT-3 用了 70 万升淡水；预计 2027 年 AI 取水 42 到 66 亿立方米。

![](../images/art10-38.jpg)

CS2680 第 10 讲（下）课件 · 第 38 页

第 39 页是下节预告，只有标题 Next class，正文为空。

![](../images/art10-39.jpg)

CS2680 第 10 讲（下）课件 · 第 39 页

第 40 页是选读页，标题 Optional reading，下面一行 Optimize GPU code。

![](../images/art10-40.jpg)

CS2680 第 10 讲（下）课件 · 第 40 页

第 41 页起是选读展开，先给优化 GPU 代码的四个目标：少搬数据（合并访问，tiling，融合），藏住等待（异步拷贝，warp 专业化），暴露更多并行（split-K，独立累加器），用更快的指令（Tensor Core，低精度）。四者叠加：一个快的 GEMM 同时做合并访问，双缓冲 tile 和 Tensor Core。

![](../images/art10-41.jpg)

CS2680 第 10 讲（下）课件 · 第 41 页

第 42 页是内存流量技术表，六行：合并访问，相邻线程读连续地址；共享内存 tiling，一块数据装一次大家用；寄存器 tiling，每线程从寄存器算多个输出；kernel 融合，中间量不过 HBM；padding 和 swizzle，改共享内存布局避开 bank 冲突，例子里 32×32 的 tile 换成 32×33；cache 感知排序，把读同样输入的块排在一起调。

![](../images/art10-42.jpg)

CS2680 第 10 讲（下）课件 · 第 42 页

第 43 页是藏等待和暴露并行的技术表，五行：异步拷贝加双缓冲，算这块时装下块；指令级并行，几个独立累加器而不是一条依赖链；warp 专业化，生产者 warp 装数据，消费者 warp 做 MMA；split-K，把长归约摊给更多人再合并，代价是加一步合并；warp 级通信，寄存器到寄存器交换（shuffle）求和或求最大。页面注：流水线加缓冲和同步，split-K 加合并，都有代价。

![](../images/art10-43.jpg)

CS2680 第 10 讲（下）课件 · 第 43 页

第 44 页是更便宜计算的技术表，五行：Tensor Core 映射，把矩阵运算整成 MMA 指令要的 tile 和布局；低精度，FP16/BF16 输入 FP32 累加；展开加特化，编译期定死结构，如只为一个 head 维度或 mask 类型编一版；少分支发散，warp 内线程走同一条路；autotune，按形状量了再选 tile 大小，warp 数，流水深度。页面注：Tensor Core 要形状合身，精度降了要守住准确。

![](../images/art10-44.jpg)

CS2680 第 10 讲（下）课件 · 第 44 页

最后

这一讲的要点。

编程模型一句话：kernel 为单个线程写，一百万个元素就启动 4,096 个块乘 256 线程，索引自己算，硬件按 warp 锁步执行。代码是异步的：CPU 不等 GPU，错误晚出现。

写 kernel 是五个抽象层的选择：torch.compile 管整个模型，Triton 这类 tile 语言救单个算子，TileLang 控 staging，CuTe 和 CUTLASS 冲峰值，CUDA C++ 兜不规则工作。越往下自由越大，越贵越绑硬件代次。

效率量两把尺：GEMM 类看 MFU（实际 FLOP/s 除以峰值，训练 35–45%，预填充 40–60%）；解码看 MBU（实际字节每秒除以 HBM 峰值）。入口是计数器：nvidia-smi 的 100% 只说明 kernel 在跑，SM，Tensor，DRAM 三个活跃度才告诉你卡在哪。

近两年的 kernel 进展可以背下来：融合省 HBM 往返，FlashAttention 让得分矩阵不出芯片，persistent kernel 消灭空轮，split-KV 摆平长短请求，CUDA Graphs 和 PDL 填启动缝隙，megakernel 一次启动跑整个模型，fused collectives 把通信藏进 tile，DeepEP 让 MoE 的 all-to-all 和计算重叠。最后一层：每代 GPU 重写 kernel 的工程师成本，正在交给 agent 加反馈环。

延伸阅读，课件给的是 Optimize GPU code 一题，展开就是第 41 到 44 页那四张技术表。

课程：Harvard CS2680《Modern AI Systems: Agents and System Optimizations》（Fall 2026），本讲课件 LLM Serving Basics II（下半场），讲师 Juncheng Yang。本文是非官方笔记，逐页讲解以课件为准。课程主页 https://cs2680.seas.harvard.edu/ ，本讲课件 https://cs2680.seas.harvard.edu/slides/10_llm_serving_basics_2b.pdf
