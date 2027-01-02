---
title: "斯坦福 Agent 工程课第 18 讲：Coding Agent 进化史，评测与脚手架怎样互相推着走"
author: "橙研所"
account: "微信公众平台"
published: "2026-12-02"
source: "https://mp.weixin.qq.com/s/zqvmBVASau9mnR2acA_vKQ"
---

# 斯坦福 Agent 工程课第 18 讲：Coding Agent 进化史，评测与脚手架怎样互相推着走
这是「斯坦福 Agent 工程课」系列的第 16 篇。课程是 Stanford 2026 年秋季的 CS 329Z《Engineering AI Agents》，讲师是 Diyi Yang，Michael Ryan 和 John Yang。课件在课程官网公开，我每讲写一篇，逐页讲，一页不跳。

这一讲是第 18 讲，11 月 30 日，主题 Coding & Software Agents，编程与软件智能体，课件 84 页。上一讲（第 17 讲）讲的是安全与风险，这一讲把视角收束到当下落地最快的一类系统：写代码的 agent。全讲围绕一条主线展开：先在研究语境里给 coding agent 下一个严格定义，再沿着历史一路回看，评测基准与 agent 脚手架怎样互相倒逼，共同把 AI 编程推到今天的形态。

![](../images/art18-01.jpg)

CS329Z 第 18 讲课件 · 第 1 页

第 2 页是路线图，五段带时长：什么是 coding/SWE-agent，5 分钟；会写代码的机器简史，10 分钟；编程模型评测（上），30 分钟；编程模型作为 agent，30 分钟；编程模型评测（下），5 分钟。一句话总括：这一讲把「coding agent」形式化，然后走一遍评测与 agent 设计共同演化的完整路径。

![](../images/art18-02.jpg)

CS329Z 第 18 讲课件 · 第 2 页

一、什么是 Coding Agent（第 3–11 页）

第 3 页是节隔页。

![](../images/art18-03.jpg)

CS329Z 第 18 讲课件 · 第 3 页

第 4 页先看现实：旧金山街头到处是 coding agent 的广告牌。图上拍了 Devin，Claude，Codex，Factory 和 Muse 的户外广告，课件上面一排列了十个名字：OpenHands，Claude Code，Codex，Cursor，Devin，Factory，Muse Code，Antigravity，GitHub Copilot，xAI Grok Code。

![](../images/art18-04.jpg)

CS329Z 第 18 讲课件 · 第 4 页

第 5 到 6 页把定义拉回前面几讲讲过的 ReAct（Yao 等，2023）。ReAct 提出了一种提示范式，让语言模型借由「动作与观察循环」和外部环境持续交互。第 6 页配了 CoALA（Sumers 等，2023）的经典循环图：语言智能体向环境发出动作，再从环境收回观察结果。

![](../images/art18-05.jpg)

CS329Z 第 18 讲课件 · 第 5 页

![](../images/art18-06.jpg)

CS329Z 第 18 讲课件 · 第 6 页

第 7 页给出本讲的正式定义（Yang 等，2024）：coding agent 是 ReAct 框架的一种具体实例，环境是一个终端，动作空间是 bash 代码。图上是 SWE-agent 的结构：语言模型通过一层「智能体计算机接口」（ACI）去操作终端与文件系统，接口把仓库导航和文件搜索，连同文件浏览与按行编辑，都包装成模型好用的命令，再把终端反馈整理后送回模型。

![](../images/art18-07.jpg)

CS329Z 第 18 讲课件 · 第 7 页

第 8 页讲怎么测这类系统（Jimenez 等，2023）：把可以在终端里完成的任务拿来做评测，比如修复一条真实的 GitHub issue，或者从零写出一个完整代码库（vibecoding）。图上是 SWE-bench 的流程：把 issue 文本与代码库快照交给模型，模型输出补丁，最后拿真实单元测试去验。

![](../images/art18-08.jpg)

CS329Z 第 18 讲课件 · 第 8 页

第 9 到 11 页用 ProgramBench（Yang，2026）的一段真实运行轨迹，分三步演示这个循环在终端里长什么样。第 9 页是第 1 步，耗时 0 秒，花费 0.02 美元：agent 说先探索工作区，执行 `ls -la`，看到目录里有 `.git`，`LICENSE`，`README.md`，`assets` 和一个二进制文件 `executable`。

第 10 页是第 2 步，花费 0.01 美元：执行 `cat README.md; ls -la assets; head -30 LICENSE`，读出项目说明，得知这是一个找压缩包密码的工具 `zip-password-finder`，支持 ZipCrypto 与 AES 加密，带字典攻击、暴力破解和多线程功能。

第 11 页是第 3 步，花费 0.02 美元：直接调用 `./executable --help` 和 `-V` 探测程序的参数用法与返回码。写命令，收标准输出，有时改变环境状态，再决定下一步，这就是 coding agent 的基本循环。

![](../images/art18-09.jpg)

CS329Z 第 18 讲课件 · 第 9 页

![](../images/art18-10.jpg)

CS329Z 第 18 讲课件 · 第 10 页

![](../images/art18-11.jpg)

CS329Z 第 18 讲课件 · 第 11 页

Coding agent 的严格定义很朴素：终端作环境，bash 作动作空间，在执行反馈里循环。

二、会写代码的机器简史（第 12–25 页）

第 12 页是节隔页，副标题是「在它叫 AI 编程之前的 AI 编程」。

![](../images/art18-12.jpg)

CS329Z 第 18 讲课件 · 第 12 页

第 13 页用一张 1960 年到 2020 年后的四层演进图概括整段历史：让机器写代码，是从符号合成一路走到神经代码生成的。纵轴分成四层。最底层是代码本身，人写出「怎么做」（Fortran，Backus）。往上一层是形式化规约，人去「证明要什么」（Green，Waldinger 与 Lee，Manna 与 Waldinger，KIDS，Sketch）。再往上是示例与测试，人「展示要什么」（Summers 的 LISP 合成，Koza 遗传编程，GenProg，FlashFill，DeepCoder 与 RobustFill）。最顶层是自然语言，人直接「说出要什么」。图上 2012 年画了一条竖虚线，标着 Hindle 等人的论文「Code is natural」，虚线右边很快冒出 Hearthstone，Spider，CoNaLa，APPS，一直到 2021 年的 HumanEval。

![](../images/art18-13.jpg)

CS329Z 第 18 讲课件 · 第 13 页

第 14 页回到 1950 年代。编译器常被视作第一台会写代码的机器：人给一段高级语言程序，机器替人写出对应的汇编代码，当时管这叫「自动编程」，比如把 Fortran 译成汇编。

![](../images/art18-14.jpg)

CS329Z 第 18 讲课件 · 第 14 页

第 15 页到 1960 年代。编程语言领域里长出一个子方向叫程序合成（Program Synthesis），这是学界第一次尝试直接从规约自动生成程序。

![](../images/art18-15.jpg)

CS329Z 第 18 讲课件 · 第 15 页

第 16 到 18 页讲归纳合成（Inductive Synthesis），也就是「靠例子编程」：给机器一批输入输出对，把程序建模成搜索空间，从中搜出满足例子的程序。

第 16 页放了 Phillip D. Summers 在 IBM 沃森研究中心的工作 THESYS，从输入输出样例构造递归 LISP 程序。第 17 页放了 Weimer 等人的经典论文，用遗传编程自动找代码补丁（GenProg）：不需要形式化规约，只要原程序加上能通过的正常测试与复现 bug 的失败测试，就能演化出修补变体。第 18 页画了遗传编程的交叉示意：目标拟合 `1→2`，`2→5`，`3→10`，父代一 `x*x + x` 和父代二 `x + 1` 各只对 1 个样例，把高亮子树互换后得到子代 `x*x + 1`，三个样例全过。每轮给程序打分，留下最好的，交换片段微调，再重复。

![](../images/art18-16.jpg)

CS329Z 第 18 讲课件 · 第 16 页

![](../images/art18-17.jpg)

CS329Z 第 18 讲课件 · 第 17 页

![](../images/art18-18.jpg)

CS329Z 第 18 讲课件 · 第 18 页

第 19 页到 1980 年代：演绎合成（Deductive Synthesis），放了斯坦福 Zohar Manna 与 SRI 的 Richard Waldinger 的论文。输入换成了形式化规约（约束条件、不变量），系统靠定理证明或保真重写一步步把程序推导出来，构造完成即保证正确。

![](../images/art18-19.jpg)

CS329Z 第 18 讲课件 · 第 19 页

第 20 页跳到 2010 年代。研究者开始把自然语言当成一种规约格式。图上是 Hindle 等人的《On the Naturalness of Software》：论文论证软件代码和自然语言一样是人写出来的，同样高度重复且可预测，甚至比自然语言更有规律，所以统计语言模型同样适合建模代码。

![](../images/art18-20.jpg)

CS329Z 第 18 讲课件 · 第 20 页

第 21 页讲神经网络接管之后的两条路线：一种训练模型「表现得像程序」，叫程序归纳（program induction），图右是 DeepMind 的 Neural Programmer-Interpreters（Reed 与 de Freitas）；另一种训练模型「写出程序」，叫程序合成（program synthesis），图左是剑桥与微软研究院的 DeepCoder（Balog 等），用神经网络预测程序属性去加速搜索。

![](../images/art18-21.jpg)

CS329Z 第 18 讲课件 · 第 21 页

第 22 到 25 页连续列出 2020 年前后四篇把早期语言模型（BERT，ELMo）的训练与评测范式搬进代码领域的代表工作：第 22 页 code2vec（Alon 等，2018），第 23 页 NL2Bash（Lin 等，2018），第 24 页 CodeBERT（Feng 等，2020），第 25 页 CodeBLEU（Ren 等，2020）。到这一步，代码已经彻底并进了 NLP 的工具箱。

![](../images/art18-22.jpg)

CS329Z 第 18 讲课件 · 第 22 页

![](../images/art18-23.jpg)

CS329Z 第 18 讲课件 · 第 23 页

![](../images/art18-24.jpg)

CS329Z 第 18 讲课件 · 第 24 页

![](../images/art18-25.jpg)

CS329Z 第 18 讲课件 · 第 25 页

机器写代码走了七十年，表达需求的方式从写步骤、证公式、给例子，最后走到直接说人话。

三、编程模型评测（上）：从代码相似度到真实仓库（第 26–50 页）

第 26 页是节隔页。

![](../images/art18-26.jpg)

CS329Z 第 18 讲课件 · 第 26 页

第 27 页做了一个承上启下的快照。站在 2020 年这个节点，学界已经有了能建模和生成程序的神经方法：Code2Vec 与 CodeBERT 把代码和查询转成向量表示，CodeXGlue，CodeT5 和 PLBart 做自然语言到代码的生成。当时的主流评测方式是比对生成代码与参考答案的文本相似度，比如为代码语义校准过的 CodeBLEU。接下来，三条接连出现的观察彻底改写了评测标准，把行业从比对简单程序的语义相似度，推向了真实 GitHub 仓库上的执行评测。

![](../images/art18-27.jpg)

CS329Z 第 18 讲课件 · 第 27 页

第 28 页引出观察一：代码长相相不相似，其实没那么重要。

![](../images/art18-28.jpg)

CS329Z 第 18 讲课件 · 第 28 页

第 29 页用阶乘函数 `factorial(n)` 给了一个直观反例。参考答案是循环写法。候选 A 改成递归写法，和参考答案的 BLEU 相似度只有 23，但跑测试 `factorial(5)` 返回 120，直接通过。候选 B 和参考答案几乎一模一样，只是循环边界少了个加 1，写成 `range(2, n)`，BLEU 飙到 86，但一跑返回 24，直接失败。

![](../images/art18-29.jpg)

CS329Z 第 18 讲课件 · 第 29 页

第 30 到 31 页讲 HumanEval 的登场（Chen 等，2021，OpenAI Codex 论文）。HumanEval 把「基于执行的评测」带进了代码语言模型领域：不再靠文本相似度打分，而是让模型根据函数文档字符串生成独立的 Python 函数，再用单元测试自动验证正确性。论文原创了 164 道带单元测试的编程题，考察语言理解、算法与简单数学，难度接近基础技术面试题。

![](../images/art18-30.jpg)

CS329Z 第 18 讲课件 · 第 30 页

![](../images/art18-31.jpg)

CS329Z 第 18 讲课件 · 第 31 页

第 32 页放了一道 HumanEval 样题：给一个非空整数列表，返回所有偶数下标位置上奇数的和，附带三个输入输出示例和一行参考实现。这就是典型的初中级面试题体量。

![](../images/art18-32.jpg)

CS329Z 第 18 讲课件 · 第 32 页

第 33 页补了一个关键统计问题：同一个任务，模型每次写出的解法并不稳定。论文提出无偏估计量 `pass@k`：每题生成 `n` 个样本（论文里取 `n = 200`，`k ≤ 100`），数出通过单元测试的个数 `c`，再算抽样至少命中一次正确解的概率。右边 Table 1 给出 Codex 与 GPT-Neo、TabNine 的对照成绩：Codex-12B 在 `pass@1` 是 28.81%，`pass@10` 升到 46.81%，到 `pass@100` 达到 72.31%。

![](../images/art18-33.jpg)

CS329Z 第 18 讲课件 · 第 33 页

第 34 页引出观察二：写代码本质上是交互式的。人类写代码走的是「写出来，跑一下，按报错改」的循环，评测语言模型也该放进带执行反馈的多轮循环里。

![](../images/art18-34.jpg)

CS329Z 第 18 讲课件 · 第 34 页

第 35 页点出现有基准的局限：HumanEval，APPS（Hendrycks 等，2021，1 万道编程题），MBPP 测的都是单次函数补全。图上展示了一道 APPS 的 H-Index 题目，输入题干，一次生成函数，跑完用例就算结束。

![](../images/art18-35.jpg)

CS329Z 第 18 讲课件 · 第 35 页

第 36 到 39 页介绍 InterCode（Yang，Prabhakar，Narasimhan，Yao，普林斯顿大学）。思路是把 ReAct 搬进编程评测，给语言模型一个终端环境去反复修改答案。第 37 页摘录了论文摘要：静态的「指令到代码」单次转换容易引发错误传播，且生成代码与执行环境脱节；InterCode 把交互式编程做成标准的强化学习环境，代码是动作，执行反馈是观察。

第 38 页和第 39 页对照了两种评测形态。第 38 页是单轮模式：初始提示说明要操作 MySQL 数据库，用户提问，模型输出一个动作，第一步之后直接判分。第 39 页换成 ReAct 多轮模式与 InterCode 环境架构：Dockerfile、数据集和奖励函数共同初始化 InterCode 环境，agent 与环境反复交换 `step(action)` 与观察结果，直到思维链结束或达到上限轮数 `n`。

![](../images/art18-36.jpg)

CS329Z 第 18 讲课件 · 第 36 页

![](../images/art18-37.jpg)

CS329Z 第 18 讲课件 · 第 37 页

![](../images/art18-38.jpg)

CS329Z 第 18 讲课件 · 第 38 页

![](../images/art18-39.jpg)

CS329Z 第 18 讲课件 · 第 39 页

第 40 到 41 页放 InterCode 的实验结果：只要给模型一个终端去边写边调，所有模型在全部任务上的表现都会单边上涨。

第 40 页是 InterCode-Bash 的 Table 3，对比四个文件系统上的单轮与 10 轮重试总成功率：`gpt-4` 从 34.0% 涨到 48.5%，`gpt-3.5-turbo` 从 34.5% 涨到 46.5%，`text-davinci-003` 从 24.6% 涨到 38.7%，开源的 `Vicuna-13B` 也从 16.0% 涨到 24.5%。第 41 页画了成功率随交互轮数变化的曲线：左图 Bash 上，前 2 到 4 轮跳升最明显；右图 InterCode-SQL 上，`gpt-4` 从第 1 轮不到 10% 一路爬到第 10 轮超过 70%，`gpt-3.5` 也爬到接近 50%。

![](../images/art18-40.jpg)

CS329Z 第 18 讲课件 · 第 40 页

![](../images/art18-41.jpg)

CS329Z 第 18 讲课件 · 第 41 页

第 42 页引出观察三：现有基准题目，并不能反映真实世界里复杂的软件工程。

![](../images/art18-42.jpg)

CS329Z 第 18 讲课件 · 第 42 页

第 43 页调侃了一句：硬要说的话，HumanEval 确实反映了真实软件工程的某个阶段，那就是面试刷题阶段。配图是一张 LeetCode 第 3 题「无重复字符的最长子串」的通过截图。

![](../images/art18-43.jpg)

CS329Z 第 18 讲课件 · 第 43 页

第 44 页列出真实代码库和真实工作长什么样。一个生产级代码库有庞大的功能 API，错综复杂的依赖图，大部头文档，很多维护者和更多用户。对应的难点包括超长上下文，定位 bug 和修改位置，理解函数间的调用关系，遵守既有代码结构与风格，以及不同解法带来的不同工程后果。

![](../images/art18-44.jpg)

CS329Z 第 18 讲课件 · 第 44 页

第 45 到 48 页以开源软件开发为例，展示 SWE-bench（Jimenez 等，2023）怎么把真实历史变成考题。第 45 页是一条版本时间线：V1.1 之后有人提了 Issue #14363，报告 `ascii.qdp` 误把命令当成必须大写，随后合并了一个修复 PR，再发到 V1.2。

第 46 页提出核心点子：能不能把这些真实的「issue 与 PR 配对」转成编程评测任务。模型拿到 issue 描述和代码库快照，提交一个补丁，然后跑这批历史 PR 里自带的单元测试：修复前失败的测试现在必须全过，修复前本来就过的测试不能弄坏。

第 47 页给了一个完整样例 `sympy__sympy-17022`（Issue #17006，2019 年 6 月）：左侧是用户写的问题说明，用 `lambdify` 处理单位矩阵时 `I` 被误当成了 Python 虚数单位 `1j`；右上是官方测试补丁，断言 `Identity(3)` 应打印成 `"numpy.eye(3)"`；右下是标准答案补丁，在 `pycode.py` 里新增 `_print_Identity` 方法。

第 48 页给 SWE-bench 的体量账本：覆盖 12 个主流 Python 开源仓库，其中 django 占 850 题，sympy 386 题，scikit-learn 229 题，sphinx 187 题，matplotlib 184 题，pytest 119 题，xarray 110 题，astropy 95 题，pylint 57 题，requests 44 题，seaborn 22 题，flask 11 题。右侧 Table 1 的统计显示：代码库平均有 3,010 个非测试文件、43.8 万行代码（最大到 5,890 个文件、88.6 万行）；标准补丁平均改 32.8 行、1.7 个文件、3 个函数；每题平均跑 120.8 个测试，其中 9.1 个是从失败变通过的关键测试。

![](../images/art18-45.jpg)

CS329Z 第 18 讲课件 · 第 45 页

![](../images/art18-46.jpg)

CS329Z 第 18 讲课件 · 第 46 页

![](../images/art18-47.jpg)

CS329Z 第 18 讲课件 · 第 47 页

![](../images/art18-48.jpg)

CS329Z 第 18 讲课件 · 第 48 页

第 49 页放了 SWE-bench 最初的成绩单，结论只有六个字：模型在这道题上非常吃力。全量测试集上，表现最好的 Claude 3 Opus 解决率只有 3.79%（补丁能打上去的占 46.56%），Claude 2 是 1.97%，GPT-4-turbo 只有 1.31%，专门微调过的 SWE-Llama 7b 和 13b 都是 0.70%，ChatGPT-3.5 只有 0.17%。右图 Figure 5 按输入长度切分了 Claude 2 的表现：总输入一旦超过 5 万 token，能解决的题目几乎归零。

![](../images/art18-49.jpg)

CS329Z 第 18 讲课件 · 第 49 页

第 50 页总结评测演进的上半场。2020 年起点：模型从自然语言提示直接生成程序，靠输出与参考答案的语义相似度打分。2024 年落点：模型在终端环境里边写边调，靠一组隐藏单元测试验真伪。

![](../images/art18-50.jpg)

CS329Z 第 18 讲课件 · 第 50 页

三次认知转向改写了编程评测：不看像不像看跑不跑得过，不考一把过考终端多轮改，不考面试题考几十万行真实仓库。

四、Coding Agent：从 RAG 到百行脚手架（第 51–73 页）

第 51 页是节隔页。

![](../images/art18-51.jpg)

CS329Z 第 18 讲课件 · 第 51 页

第 52 页从上半场的终点引出本节问题：模型的表现极大受限于它怎样接触环境，我们能不能专门设计一层脚手架中间件，把性能拉起来。

![](../images/art18-52.jpg)

CS329Z 第 18 讲课件 · 第 52 页

第 53 页回顾 SWE-bench 最初的基线做法：一套基于 RAG 的流程。收到 issue 后，先用稀疏检索器挑出可能相关的文件，再把选中的文件喂给模型去改。当时还用 37 个仓库的 19,000 条 Issue-PR 配对数据，在 CodeLlama-Python 7b/13b 上做 30K 长度的 LoRA 微调，训出 SWE-Llama 7b 与 13b。正如第 49 页所见，这套做法效果很惨淡。

![](../images/art18-53.jpg)

CS329Z 第 18 讲课件 · 第 53 页

第 54 到 55 页问了一个直白的问题：既然终端多轮有效，为什么不直接把 GPT-4 接进终端，让它发 bash 命令、收标准输出？课件指出，原始终端输出对语言模型来说太难读懂。人类写软件靠 bash，VSCode 和 vim，但语言模型用不转它们。第 55 页列了模型与人类用户的四点差异：模型在环境里走的是离散步骤，对噪声输入极度敏感，不能依赖图形界面或视觉信息，但同时它也能从人类用顺手的许多工程特性里获益。

![](../images/art18-54.jpg)

CS329Z 第 18 讲课件 · 第 54 页

![](../images/art18-55.jpg)

CS329Z 第 18 讲课件 · 第 55 页

第 56 到 57 页正式推出 SWE-agent（Yang 等，2024）：把 InterCode 的 ReAct 终端循环直接搬到 SWE-bench 上，中间垫一层「智能体计算机接口」（ACI）。第 57 页顺手帮大家统一了行业黑话：「Agent Computer Interface」「Harness」「Scaffold」「Agent」，这四个词在研究和工程里说的都是同一件事：一层帮语言模型和终端环境打交道的接口。

![](../images/art18-56.jpg)

CS329Z 第 18 讲课件 · 第 56 页

![](../images/art18-57.jpg)

CS329Z 第 18 讲课件 · 第 57 页

第 58 到 59 页用两条真实案例，拆开解释为什么原版 InterCode（裸 bash 进、标准输出出）跑不通大仓库。

第 58 页看代码编辑（`sympy/sympy` 24102 号 issue）。裸 bash 路线有三个死穴：命令成功时没有标准输出，模型心里发虚；一个 `cat` 把一千多行代码全灌进上下文，直接撑爆窗口；用 `sed` 改代码时模型必须自己死记行号、转义符和改动前后状态，反复改崩。换成专用的按行编辑命令 `edit` 后，如果不带语法检查，模型一旦写错缩进也很难自己修回来；加上实时 linter 拦截，只要触发 `E999 IndentationError` 就拒绝应用改动，并同时展示改前和改后的代码视图，逼着模型修正再试。课件把以模型为中心的编辑归结为两条：展示改前改后，拦住语法错误。

第 59 页看代码搜索（`pvlib/pvlib-python` 1224 号 issue）。裸 bash 下模型会不断重复 `ls` 和 `cd`，跑 `grep` 或 `find` 又经常吐出海量匹配结果。搜索 V1 版加了 `search_all` 配 `next`/`prev` 翻页，结果模型会一条条翻完所有 15 个结果才肯罢休。搜索 V2 版改成 `search_dir`，把所有命中压缩成单次输出的按文件摘要；结果太多时直接提示模型换更窄的词重试。

![](../images/art18-58.jpg)

CS329Z 第 18 讲课件 · 第 58 页

![](../images/art18-59.jpg)

CS329Z 第 18 讲课件 · 第 59 页

第 60 页讲上下文管理。早期实验里，Claude 3 Opus 和 GPT-4-Turbo 都频繁出现级联崩溃：一步写错格式，后面步步跟着错。SWE-agent 在上下文历史里做了三处干预（见右图）：把早期的观察输出折叠起来，把格式错误的动作从历史里删掉，工具没吐出任何输出时显式发一条空响应提醒给模型。把错动作清出历史，确实帮模型提了分。

![](../images/art18-60.jpg)

CS329Z 第 18 讲课件 · 第 60 页

第 61 页放 SWE-agent 的主结果（Table 1），呼应了当年 InterCode 的跃升。在 SWE-bench 全量集上，GPT-4 Turbo 从 RAG 基线的 1.31%（单题均价 0.13 美元）跳到 SWE-agent 的 12.47%（1.59 美元），Claude 3 Opus 从 3.79% 跳到 10.46%（2.59 美元）。在 SWE-bench Lite 上，GPT-4 Turbo 的 RAG 是 2.67%，纯 Shell 版 agent 是 11.00%（不给示例轨迹掉到 7.33%），加上 ACI 之后的 SWE-agent 冲到 18.00%（1.67 美元）。

![](../images/art18-61.jpg)

CS329Z 第 18 讲课件 · 第 61 页

第 62 页是硬核的脚手架消融表（Table 3，以 SWE-bench Lite 的 18.0% 为基准），把每个设计选择值多少分全拆了出来：

- 编辑器：带语法检查 18.0%，去掉语法检查掉到 15.0%（跌 3.0），完全不用专用编辑命令掉到 10.3%（跌 7.7）。
- 搜索：摘要式搜索 18.0%，翻页式搜索掉到 12.0%（跌 6.0），干脆不提供搜索工具反而是 15.7%（跌 2.3），说明坏工具不如没工具。
- 文件查看器：一次看 100 行 18.0%，缩到 30 行掉到 14.3%（跌 3.7），一次吐出整份文件掉到 12.7%（跌 5.3）。
- 上下文：只留最近 5 条完整观察 18.0%，保留全历史反而掉到 15.0%（跌 3.0），去掉成功示例轨迹掉到 16.3%（跌 1.7）。

![](../images/art18-62.jpg)

CS329Z 第 18 讲课件 · 第 62 页

第 63 页分析 SWE-agent 跑出来的轨迹。左图 Figure 7 统计了 GPT-4 解出的 286 条轨迹里每轮调用了什么动作：前几轮集中在搜索、打开和翻阅文件，中间转入编辑和跑 python 与 pytest，最后提交。右图 Figure 8 统计了没解出来的失败原因占比：实现逻辑本身错了占 39.9%，改坏后没能恢复占 23.4%，没找到该改的位置占 12.9%，补丁写得过于特化占 12.1%，过早放弃占 4.8%，没找到相关文件占 2.4%，无法复现占 2.4%，超时占 2.0%。

![](../images/art18-63.jpg)

CS329Z 第 18 讲课件 · 第 63 页

第 64 到 65 页把镜头拉到 2024 年至今：脚手架创新全面爆发，分数更高，成本更省，工具也更丰富。第 64 页配了 LLMStats 上 SWE-Bench Verified 的时间线，前沿分数从 2024 年中的不到 20% 一路阶梯状攀升到 2026 年的九成以上。第 65 页给出一个分水岭判断：2024 年到 2025 年初，学界还在同时探索「智能体路线」与「工作流路线」；到 2025 年中，几乎所有 AI 编程系统都已经转向智能体路线。

![](../images/art18-64.jpg)

CS329Z 第 18 讲课件 · 第 64 页

![](../images/art18-65.jpg)

CS329Z 第 18 讲课件 · 第 65 页

第 66 到 71 页按时间与思路逐个点名六套有代表性的开源脚手架：

第 66 页，AutoCodeRover（Zhang 等，2024）：更偏向 RAG 思路，但大幅收紧了搜索空间。流程分两段：先通过程序结构 API 检索上下文，反复判断是否充分，锁定出 bug 的位置；再进补丁生成阶段，检查补丁能否应用，不行就打回重写。

![](../images/art18-66.jpg)

CS329Z 第 18 讲课件 · 第 66 页

第 67 页，OpenHands（Wang 等，2024）：架构接近 SWE-agent，但配了更全的工具箱和更广的评测面，提出一个大问题：coding agent 会不会就是通用 agent？它由三部分构成：社区可插拔的 Agent 抽象，记录全部动作与观察的事件流，以及 Docker 沙箱运行时（内置交互式 Python，Bash Shell 和 Playwright 浏览器）。Table 2 显示它一口气覆盖了软件、网页（WebArena 等）和通用辅助（GAIA，GPQA，AgentBench 等）三大类基准。

![](../images/art18-67.jpg)

CS329Z 第 18 讲课件 · 第 67 页

第 68 页，Agentless（Xia 等，2024，UIUC）：反其道而行之。SWE-agent 把每一步决策都交给模型，Agentless 干脆取消自主决策，写成固定的三段流水线「定位 → 修复 → 验证」：先从仓库目录缩小到 Top-N 文件，再到类与函数，再到具体行；批量生成候选补丁；再自动写复现测试去过滤排序。结果只花极低成本就打出了很有竞争力的分数。

![](../images/art18-68.jpg)

CS329Z 第 18 讲课件 · 第 68 页

第 69 页，SWE-search（Antoniades 等，2024）：SWE-agent 每次只顺着一条轨迹往前走，SWE-search 引入蒙特卡洛树搜索与反思，同时探索多条分支，遇到死胡同就回溯，用测试时多花算力换更高解决率。Table 1 在 SWE-bench Lite 上五个模型全线提分，平均相对涨幅 +23%（比如 GPT-4o 从 25.7% 升到 31.0%，Qwen-2.5-72b 从 18.0% 升到 24.7%）。

![](../images/art18-69.jpg)

CS329Z 第 18 讲课件 · 第 69 页

第 70 页，mini-SWE-agent（Lieret 等，2025）：一个精彩的反转。当年 SWE-agent 论证模型需要精心定制的 ACI 接口，到了 2025 年，mini-SWE-agent 证明只要底层模型足够强，大约 100 行纯 bash 脚手架就够用，在 SWE-bench Verified 上就能跑到 74% 以上。课件感叹了一句：绕了一圈，又回到了 InterCode。

![](../images/art18-70.jpg)

CS329Z 第 18 讲课件 · 第 70 页

第 71 页，live-SWE-agent（Xia 等，2025）：搭在 mini-SWE-agent 之上，往前再迈一步：模型在跑任务的过程中收到环境反馈后，可以自己反思并现场写一个 `custom_tool.py` 当自定义工具来用。左下图显示它在 SWE-bench Verified 上拿到 77.4%，在 SWE-Bench Pro 上拿到 45.8%。

![](../images/art18-71.jpg)

CS329Z 第 18 讲课件 · 第 71 页

第 72 页补了工业界这一边：SWE-bench 的提分曲线与模型能力进步高度同步，同时涌现出一批专攻强脚手架的公司。图上贴了 Cognition 发布 Devin（称无辅助解决率 13.86%，大幅超过此前 1.96%）、Factory 2.0 喊出「Build Your Software Factory」、Cursor 2.0 推出首个 agent 模型 Composer，以及 Claude 4、OpenAI 与 Gemini 3 Pro 把 SWE-Bench Verified 与 Terminal-Bench 2.0 放进官方发布主榜单的截图。

![](../images/art18-72.jpg)

CS329Z 第 18 讲课件 · 第 72 页

第 73 页总结 agent 演进这一节。2024 年起点：系统整体还是偏工作流的（RAG）。2025 年落点：系统高度转向 ReAct 范式，语言模型坐上了驾驶座；而且模型越强，越不需要人类在提示词和工具上当保姆。背后是脚手架创新与模型训练的共同演化：先做出好用的脚手架，再用脚手架上的轨迹去训练模型，练出的新模型反过来又能驾驭更简洁、更多样的脚手架。

![](../images/art18-73.jpg)

CS329Z 第 18 讲课件 · 第 73 页

从手把手造 ACI 扶着模型走，到百行纯 bash 够用甚至让模型现造工具，脚手架的复杂与极简，跟着模型能力一起摆动。

五、编程模型评测（下）：评测与能力的共生演进（第 74–82 页）

第 74 页是节隔页。

![](../images/art18-74.jpg)

CS329Z 第 18 讲课件 · 第 74 页

第 75 页点出下半场的核心机制：评测与模型能力已经变成共生关系，跑着一个四步循环。第一步，评测找出真实但现有模型吃力的难题；第二步，按这些评测的样子大规模造出同类任务环境；第三步，拿这些任务给语言模型做后训练；第四步，再来一轮更难的评测。所以新评测一直在往「目前还没覆盖到的软件工程任务」扩张。

![](../images/art18-75.jpg)

CS329Z 第 18 讲课件 · 第 75 页

第 76 页放了一张极具冲击力的时间轴图，横轴是 2023 年到 2026 年的 Claude 各代模型发布节点（从 Claude 2 到 Claude 3，再到 3.5 Sonnet，3.7 Sonnet，Claude 4，一路到 4.5 至 4.8 与 Opus 5），纵轴是八个基准的服役周期。HumanEval 在 2024 年底随 3.5 Sonnet 新版基本退役；SWE-bench Verified 扛了近两年；随后 Terminal-Bench 1.0 和 SWE-bench Multilingual，连同 Terminal-Bench 2.0，SWE-bench Multimodal，SWE-bench Pro 与 Terminal-Bench 2.1 接连顶上，每个基准的寿命越来越短。

![](../images/art18-76.jpg)

CS329Z 第 18 讲课件 · 第 76 页

第 77 到 82 页把新一代评测按六条扩张方向逐一摆开：

第 77 页，第一条方向是 SWE-bench 家族横向扩编，往更多语言、更多仓库和更多任务类型铺开。左图是 OpenAI 2024 年 8 月 13 日推出的人工复核子集 SWE-bench Verified；右侧一排包括 Scale AI 的长程基准 SWE-Bench Pro，字节 Seed 的 Multi-SWE-bench，AWS 的 SWE-PolyBench，多语言版 SWE-bench Multilingual（覆盖 9 种语言，42 个仓库，300 题），带视觉前端域的 SWE-bench Multimodal，面向科研代码的 SWE-bench Science，微软的动态实时版 SWE-bench Goes Live，以及 Nebius 做的自动化防污染流水线 SWE-rebench。

![](../images/art18-77.jpg)

CS329Z 第 18 讲课件 · 第 77 页

第 78 页，第二条方向是跳出「改 GitHub 仓库」，做终端大杂烩评测：Terminal-Bench（Merrill，Shaw，Carlini 等）。每套 70 到 100 道人工精选并审核的硬核终端任务，每道题由指令、Dockerfile、测试集和标准解构成（比如图上的把 COBOL 程序用 Python 重写并保证输出一致）。图右列出了已经迭代出的 Terminal-Bench 2.1，Terminal-Bench 4.0，以及面向科研工作流、含 70 题的 Terminal-Bench-Science 0.1。

![](../images/art18-78.jpg)

CS329Z 第 18 讲课件 · 第 78 页

第 79 页，第三条方向是考「模型训练模型」的能力：MLE-bench（Chan 等，2024）把 Kaggle 竞赛做成离线评测环境，考 agent 训练、调优并提交预测；PaperBench（Starace 等，2025）给一篇 AI 论文，让 agent 从零复现出完整代码和实验结果，再由 LLM 判卷人按细则打分；PostTrainBench（Rank 等，2026）更直接，给一个基础模型、目标基准和单张 H100 上 10 小时算力，让 agent 自己去后训练把分数刷高，同时配有防作弊裁判排查替换模型或数据污染。

![](../images/art18-79.jpg)

CS329Z 第 18 讲课件 · 第 79 页

第 80 页，第四条方向是「从零写出整个代码库」：Commit0（Zhao 等，2024）给空函数壳、文档规约和单元测试，看 agent 经过多轮 commit 能过多少测试；NL2Repo-Bench（Ding 等，2025）考端到端仓库生成，图表显示当时最强模型（Claude-Sonnet-4.5）的通过率也刚过 40%（40.2%）；ProgramBench（Yang 等，2026）给一个可执行程序和文档，让 SWE-agent 自己探测它的行为、写出源码和构建脚本，最后按行为等价性验收。

![](../images/art18-80.jpg)

CS329Z 第 18 讲课件 · 第 80 页

第 81 页，第五条方向是网络安全任务：CyBench（Zhang 等，2025）聚焦 40 道夺旗赛（CTF）题，agent 在 Kali Linux 容器里攻打目标服务器并回答子问题；CyberGym（Wang 等，2025）把规模推到 188 个真实开源项目（含 FFmpeg，OpenCV，curl，PHP，Wireshark 等）的 1,507 个真实漏洞实例，要求 agent 写出概念验证代码（PoC）复现漏洞，还能顺带检出未修干净的补丁和零日漏洞。

![](../images/art18-81.jpg)

CS329Z 第 18 讲课件 · 第 81 页

第 82 页，第六条方向是把「发现 bug」的担子也交给模型：SWE-sweep（Lieret，Yang 等）与 SWEeper-bench。过去 SWE-bench 都是等用户先报了 bug 才让模型修；现在不给任何关于 bug 类型和位置的提示，直接丢给模型一个大仓库（比如 pandas），让它自己全库扫雷、诊断并输出修复多个 bug 的补丁，最后用隐藏测试集验分。

![](../images/art18-82.jpg)

CS329Z 第 18 讲课件 · 第 82 页

评测和模型能力已经锁死在一条共生飞轮上：更难的考卷逼出更强的 agent，更强的模型又立刻把考卷刷穿。

六、总结（第 83–84 页）

第 83 页是节隔页。

![](../images/art18-83.jpg)

CS329Z 第 18 讲课件 · 第 83 页

第 84 页用六条收尾全讲：早期自动编程系统是符号式的；早期神经代码方法深受 2010 年代中期语言模型研究启发；HumanEval 把「执行」确立为代码评测的核心原则；InterCode、SWE-bench 系列与 SWE-agent 共同开启了智能体编程时代；评测与智能体共生演化，更难的评测催生更好的智能体和模型，反过来又倒逼出更难的评测；Terminal-Bench 系列、DeepSWE、ProgramBench 和 SWE-sweep 代表着当下继续推高编程能力边界的最新评测。

![](../images/art18-84.jpg)

CS329Z 第 18 讲课件 · 第 84 页

最后

这一讲的要点。

一个严格定义：coding agent 是 ReAct 在终端里的具体落位，环境是终端，动作空间是 bash 代码。写命令，看标准输出，改环境状态，反复循环。

一段七十年简史：人向机器提需求的方式走过四级台阶。1950 年代编译器写「怎么做」，1960 到 1980 年代符号合成靠「例子」或「形式证明」，2010 年代「软件具有自然性」打通自然语言与代码，2020 年前后 BERT 类模型把代码并进 NLP。

三次评测转向：第一，代码相似度不靠谱，HumanEval 改用单元测试和 `pass@k` 验真；第二，写代码是交互式的，InterCode 给模型接上终端后全线提分；第三，面试题不等于真实工程，SWE-bench 把 12 个开源仓库的真实 issue 与 PR 搬进考场，最初的 RAG 基线把 Claude 3 Opus 打到只剩 3.79%。

一条脚手架演进弧线：2024 年模型用不转裸终端，SWE-agent 靠 ACI（带语法拦截的编辑，摘要式搜索，100 行窗口，加上折叠旧历史与清理错动作）把 GPT-4 Turbo 从 1.31% 拉到 12.47%（Lite 18.00%），消融表证出坏工具甚至不如没工具。随后开源与工业界并行爆发，AutoCodeRover，OpenHands，Agentless 和 SWE-search 各走一路。到 2025 年，mini-SWE-agent 用 100 行纯 bash 跑过 74%，live-SWE-agent 让模型自己造工具，脚手架在模型变强后又做回了减法。

一套共生飞轮：造难题，规模化建环境，后训练模型，再造更难的题。2023 到 2026 年的基准服役图把这套加速度画得很直白。新考卷正往六个方向铺开：SWE-bench 多语言与防污染扩编，Terminal-Bench 终端大杂烩，模型训模型（MLE-bench / PaperBench / PostTrainBench），从零建仓（Commit0 / NL2Repo / ProgramBench），网安攻防（CyBench / CyberGym），以及不给提示自己扫 bug（SWE-sweep / SWEeper-bench）。

一个呼应：第 17 讲讲安全时把 SWE-bench 的判卷漏洞当反例，这一讲把 SWE-bench 背后的整套思想史补全了。看懂评测怎么变，就看懂了下一代 coding agent 往哪长。下一讲是第 19 讲，主题 Personal Agents，从被动响应走向主动个人智能体。

课程：Stanford CS 329Z《Engineering AI Agents》（Fall 2026），讲师 Diyi Yang，Michael Ryan，John Yang。本文是非官方笔记，逐页讲解以课件为准。课程主页 https://cs329z.stanford.edu/ ，本讲课件 https://web.stanford.edu/class/cs329z/slides/lecture18.pdf
