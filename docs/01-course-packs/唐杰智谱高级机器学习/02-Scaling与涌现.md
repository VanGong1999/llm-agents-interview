# Scaling 与涌现

- **课程**：清华大学《高级机器学习》
- **讲者**：唐杰
- **大致上课时间**：2026 年 9 月 30 日（Asia/Shanghai）。听课同学 @cannan09 在 10 月 1 日晚发帖称「昨天去听了」；@NFT_Chen 的笔记帖发于 10 月 1 日 20:40。
- **课件标题页**：Scaling（Jie Tang, Department of Computer Science & Technology, Tsinghua University）
- **在开课地图中的位置**：W3 Training Dynamics & Scaling Laws；第一讲页脚也预告过 L2 讲 Kaplan、L3 讲 Chinchilla 的裂缝

## 材料来源与局限

本册主要依据 https://x.com/NFT_Chen/status/2105638915298480549 （约 4.2 万次展示）及其课件拼图。那条帖是听课笔记精华，不是逐字稿。课件照片能看清自回归 / 编码器-解码器对照、涌现曲线和第一条 Scaling Law 的复盘；行业判断（GPT-5、Claude 体量、国内数据 runway 等）来自该帖转述，课件原页没有完整出现在这组照片里，已在正文标明。

完整 PPT 原件和录音仍未找到。

## 一、PPT 重点：两种生成范式

![Scaling 课标题页](images/l3-scaling-title.jpg)

*图：当堂标题页。来源：https://x.com/NFT_Chen/status/2105638915298480549 课件拼图右上*

![自回归（Decoder-only）小结](images/l3-autoregressive-summary.jpg)

*图：Summary · Auto-regressive Models (Decoder-only)。来源：同上帖拼图左中*

课件把 Decoder-only 写成：给定 prompt \(x_{1:i}\)，同时给出上下文嵌入，以及下一个 token 的分布，并在整段补全上递归做下去。例子是文本自动补全。优点是训练目标简单（最大似然），也能自然生成补全；代价是位置 \(x_i\) 的上下文嵌入只能单向依赖左边。

![编码器-解码器小结](images/l3-encoder-decoder-summary.jpg)

*图：Summary · Encoder-Decoder Models。来源：同上帖拼图右中*

Encoder-Decoder 可以用双向上下文嵌入来编码输入，再生成输出。例子是 table-to-text。优点是上下文可以同时看左右，也能自然生成；代价是训练目标往往更 ad-hoc。

## 二、PPT 重点：涌现是不是突然出现的

![从训练损失看涌现曲线](images/l3-emergent-from-loss.jpg)

*图：Understanding Emergent Abilities of Language Models from the Loss Perspective?（Du et al., NeurIPS'24）。来源：同上帖拼图左下。底部说明有一句被裁掉，大意是损失降到约 2.2 之前，三种规模的模型都在随机水平。*

四张图分别是 MMLU、C-Eval、GSM8K、GSM8K-Chinese，横轴是 Training Loss（从约 2.75 降到 1.75），纵轴是任务表现。三种规模的点在损失较高时都贴着随机线，损失降到大约 2.2 之后才一起往上爬。课件要说的是：看起来像「参数一过某个规模就突然会了」，如果改用预训练损失当横轴，更像是越过同一道损失阈值。

![涌现争论与第一条 Scaling Law 的复盘](images/l3-emergence-first-scaling-law.jpg)

*图：Recap: Emergence and the First Scaling Law。来源：同上帖拼图右下*

这页提出两个问题：能力是不是突然出现的？损失是否可预测？

**关于涌现（one debate, three papers）：**

- Wei 2022：能力随模型变大而突然出现。
- Schaeffer 2023：所谓不连续，可能是非线性指标造成的错觉。
- Du 2024：涌现是真的，但阈值在预训练损失，不在参数量；小模型多训一会儿也能走到那条线。
- 橙字强调：*Choosing the x-axis is choosing the theory.*（选横轴，就是在选理论。）

**关于 Kaplan 2020（loss is a power law）：**

- 损失对 N、D、C 在很多数量级上服从幂律。
- 模型形状几乎不重要，规模才重要。
- 计算最优分配：\(N \propto C^{0.73}\)—build big, stop early。
- GPT-4 的损失，可以用不到其算力 1/1000 的模型预测出来。

页脚结论是红字：*Loss is predictable from compute; capability is predictable from loss.* 未解问题：为什么会存在一道涌现用的损失阈值？

## 三、课堂上的行业判断（口述整理，据听课帖）

下面各条来自 @NFT_Chen 10 月 1 日笔记，属于听课转述。对应课件原页大多没有出现在已找到的照片里。

**1. 两条淘汰律。** 不能大规模并行的会被淘汰（典型是 sequential 计算）。人工设计加得太重的，最后也挂：很多在小模型上有效的 trick，scale 到万亿、十万亿参数后性质不再成立。越简单的东西，越能在超大规模上站住。

**2. 对 GPT-5 与 Claude 体量的判断。** 笔记写道：GPT-5 的 agentic 效果不错，但也是被喷最多的一代；超大模型训崩后，拼了多个版本做 router，所以时快时慢、天花板不高。业内判断是，那之后 Claude 开始训更大的模型，size 大约是 GPT 的两倍；GPT 更多把功夫花在 post-training 上。这是课堂口径，不是官方参数披露。

**3. 能力阶梯继续往外走。** 人类世界知识（已饱和）→ 工具调用 → Coding → Computer Use → 自治 agent system → physical AI。

**4. Scaling Law 怎么改写。** Kaplan / OpenAI（2020）重参数、轻数据。Chinchilla（Google，2022）修正为参数和数据应同比放大，笔记里写最优大约 1:20，一个参数配 20 个 token。课后作业也硬：在计算量 C 恒定时，分别用 Kaplan 的 0.73 和 Chinchilla 的 0.5，推一遍 N 与 D 该怎么分。

**5. 对 Ilya「pre-training is over」要打折看。** 笔记称，人类数据总量估在 100 万亿到 300 万亿 tokens，增长是亚线性的，模型吃到某个量级会走平，2026 年前后确实差不多用完「已经洗干净」的那一批。但国内还有 runway：Kimi、智谱、DeepSeek、千问当时的训练数据大多还在 30T–50T，离 100T–300T 很远。不是不想一次 scale 到 100T，而是 \(C = 6ND\)，D 一加，算力需求暴涨。真数据用完之后的路：数据复用、合成数据、多维 scaling（pre-training + test-time scaling）。第八讲会把「这句话被放大了」再讲一遍，见第四分册。

**6. DeepSeek V4.1 Flash。** 唐杰认为是架构上比较成功的改动：把 KV cache 大幅砍掉，显存占用明显下降。计算课上会给出具体字节数，见第三分册。

**7. 几条更「冷」的判断。** AI 在全面「去人化」，逐步替换人参与的环节，指向 RSI。国外头部和国内头部彼此都很了解，情报基本透明。真正把万亿参数训明白仍是稀缺能力：国内正经训出来的没几家，榜单好看不等于真训出来了。
