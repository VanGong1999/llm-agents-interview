# 最后一堂课：信号闭环、三种 Scaling 与 RSI

- **课程**：清华大学《高级机器学习》
- **讲者**：唐杰
- **上课时间**：2026 年 12 月 23 日（Asia/Shanghai）。当天傍晚已有课堂照片与长帖；次日继续放出「地板熵」「开源团结」两段课堂视频。
- **课件可见标题**：One thread: where the signal comes from；Three ways to scale, one test for each；开场页仍是「让机器像人一样思考」
- **在开课地图中的位置**：收束整学期主线，并明显覆盖地图末段 Self-Evaluation / What Comes After LLMs？一带；**当堂没有在已找到的照片上印「第十六讲」字样**，本册以「本学期最后一堂课」称呼

这是学期收官。X 上没有整套 PPT，但信号来源总表、三种 Scaling、以及听课长帖整理的七条判断，已经够写成一册「他最后想把整条线收成什么」。

## 材料来源与局限

本册依据：

- https://x.com/NFT_Chen/status/2135766717666398623 （12 月 23 日 23:57，493 赞、约 14.4 万次展示；三张课堂照 + 七条判断 + 中美差距口述）
- https://x.com/NFT_Chen/status/2135894483422363702 （12 月 24 日 08:25，约 852 赞；「地板熵」课堂视频转述）
- https://x.com/NFT_Chen/status/2136162963484717109 （12 月 25 日 02:11，约 145 赞；开源团结与「做点事儿」嘱托视频）
- https://x.com/Tanghulu188/status/2136252583744581998 （12 月 25 日 08:08；二次整理，论点与上列长帖一致，不另作独立证据）

完整 PPT、录音仍未见。七条判断是听课长帖的归纳，不是投影上一张「Takeaways」表的逐字抄录；能和照片对上的，会写明。

## 一、现场：还是那句课名，黑板上多了一行 AGI

![最后一堂课开场投影与教室](images/l-final-three-ways-to-scale.jpg)

*图：上半为教室与「让机器像人一样思考」标题页；下半为「Three ways to scale, one test for each」。来源：https://x.com/NFT_Chen/status/2135766717666398623*

标题页署名仍是 Jie Tang / Department of Computer Science & Technology / Tsinghua University。同组照片里，黑板左侧粉笔可见：

\[
\mathrm{AGI}=\sum_{p\in\omega} I(p)
\]

下有小字 “new”（其余板书看不清，不补猜）。这是板书，不是正式课件页。

## 二、PPT 重点：一条线讲完——信号从哪来

![信号来源总表（讲者指向 Environments / The model itself）](images/l-final-signal-sources-table.jpg)

*图：One thread: where the signal comes from。副标题：Each step moved the source of supervision further away from people。来源：同上帖*

![教室机位：同一页，旁有板书 AGI 求和](images/l-final-signal-sources-classroom.jpg)

*图：同页教室机位。来源：同上帖*

三列表格在照片上可读：

| Signal source | Methods | Its ceiling |
|---|---|---|
| Demonstrations | SFT, distillation | The teacher |
| Comparisons | RLHF, DPO | The reward model |
| Verifiers | RLVR, GRPO | The verifier, the base model |
| Environments | Agentic RL | The environments |
| **The model itself**（红字） | Self-refine, self-play, RSI | **Today’s question** |

页脚大意（有遮挡）：方法在变，**变的是信号来源**；策略梯度那套机器并没有换成另一套。这和第十讲、嘉宾课里的「换信号不换数学」是同一句话，最后一堂课把它铺成五格，并把最后一格标成今天的问题。

## 三、PPT 重点：三种 Scaling，各自有一道题

同一拼图下半页标题是 **Three ways to scale, one test for each**：

| 列 | 课件上的子项 |
|---|---|
| Scale the model | Data；Parameters；Reasoning；Loop depth |
| Scale the skills | Domain knowledge；Complex workflows；Hard problems |
| Scale RSI | Automation；Self-evolution；Autonomy |

没有在这张照片上看到具体数字或案例表。听课长帖把「模型规模、技能规模、递归自我改进」收成七条判断里的第 3 条，并写 RSI 是必经之路——与这页三列结构一致。

## 四、听课长帖归纳的七条判断（口述整理）

来源：https://x.com/NFT_Chen/status/2135766717666398623 。这是发帖人的七条收束，不是投影逐字稿：

1. **AI 进化史，本质是人类一步步退出监督的历史。** 与上面信号表同构：示范 → 比较 → 验证器 → 环境 → 模型自己。
2. **谁提供反馈，谁就锁死了智能的天花板。** 表中 “Its ceiling” 一列就是这句话的课件版。
3. **Scaling 不只是堆参数**：模型规模、技能规模、递归自我改进（RSI）；RSI 是必经之路。对应「Three ways to scale」。
4. **生成答案的成本一旦趋近于零，验证答案的能力立刻变成新稀缺资源**；判断力最稀缺。
5. **任何技术突破，都必须追问：Does it still hold at scale?**
6. **AI 可以改自己的工具，但绝不能动给自己打分的裁判。**
7. **AGI 最大的囚徒困境：所有人都看见危险，却没人敢先踩刹车。**

第 6、7 条在已找到的照片里没有对应整页，只作口述保留。

## 五、中美差距与对学生的嘱托（口述，据视频帖）

**差距。** 长帖转述：中美大模型差距「就在 12 个月上下晃」；卡和人才摆在那里，没有理由在同一条路上一下子追上，除非换道超车。长期仍要靠一批批中国顶尖 researcher 自己扎进深水区。

**下一个杨植麟。** 同帖写他看着满教室学生说：一定有下一个杨植麟，此刻正坐在这间教室里。

**地板熵。** https://x.com/NFT_Chen/status/2135894483422363702 视频转述要点：

- 问：人类的终点是什么？答：发现「地板熵」的那天——全世界知识全解开、秘密全没了。
- 若学的东西和别人一模一样，又不用这些知识做事，就成了「与人类发展史相垂直的人」。
- 以前只有牛顿、爱因斯坦这类极少数人摸到地板熵；若有脑机接口，就不会有那么多代人把时间耗在重复学习上。
- 他笑称自己从小学到现在大部分时间都觉得浪费了，同学们坐在这里听课「也可能在浪费时间」；随后说未来社会形态、学习方式、科研范式都会大变。

**开源与责任。** https://x.com/NFT_Chen/status/2136162963484717109 视频转述要点：

- 全世界应负责任地发展 AI，「以谦逊之心扩展规模」，互相帮助。
- 对中国 AI 公司：先团结站在一起；中美已是明显对抗局，中国开源 AI 要团结起来，与美国闭源 AI 有得一拼。
- 对学生：要为中国 AI 负责任，「应该做点事儿了」。

这些是课堂视频的二手转写，不是课件正文。

## 五点五、课堂视频里此前没写入的课件页

12 月 24 日前后放出的一段约 101 秒课堂视频，拍到了信号总表和三种 Scaling 之外的几页。视频在讲到 Self-improvement 的定义时中断，后面的页不在这段里。

来源：

- https://x.com/skynet_tiantian/status/2135803438290362740 （2026-12-24 02:23，约 596 赞；课堂视频）
- https://x.com/origincoderaiai/status/2136058980036198505 （2026-12-24 19:18；同一段约 101 秒视频）
- https://x.com/WangNextDoor2/status/2136191933840314772 （2026-12-25 04:07；对这段口述的二次整理，用来对照，不单独当课件）

### PPT 重点：两个前沿模型，同一种担心

![Two frontier models, one shared worry](images/l-final-frontier-worry.jpg)

*图：Two frontier models, one shared worry。左侧 GPT-Ada / OpenAI system card，右侧 Claude Opus 5.6 / Anthropic safeguards page。来源：https://x.com/skynet_tiantian/status/2135803438290362740*

副标题能辨认出的部分是：两边都把某种自我改进相关的能力当成需要衡量的风险。左侧小字有 AI Self-Improvement: High、Cybersecurity: Critical，以及 best human: 72.38%。右侧能看到 “What to expect with Opus 5.6 and Sonnet 5.6 safeguards”，以及 LLM pretraining research 标成 Opus 5.6 only，switch to an earlier model 标成小于 0.1% of sessions。

页脚能辨认的是一边限制谁可以使用，另一边限制它被用来做什么。中间有遮挡，不补全。

口述字幕是：Opus 发了 5.6，不能直接给大家用，要用还得来申请。语音识别把 Opus 听成了 office，以课件上的 Opus 5.6 为准。

### PPT 重点：RSI 路线图上，交出去的是目标、方法，还是检查

![The RSI roadmap: what gets handed over](images/l-final-rsi-roadmap.jpg)

*图：The RSI roadmap: what gets handed over。来源：同上视频*

| | 1965 | Automation | Self-evolution（标了 Today） | Autonomy |
|---|---|---|---|---|
| 做什么 | I. J. Good, “intelligence explosion” | Runs the steps humans designed；Coding agents | Rewrites its own data, rewards, tasks, tools；DGM, AlphaEvolve | Sets its own goals, runs the research loop；Not here yet |
| Goal set by | | humans | humans | AI |
| Method chosen by | | humans | AI | AI |
| Result checked by | | humans | humans | ？ |

页脚：**Goal and method can be handed over. Can the check?**

口述大意：如果目标不再由人来定，而是由 AI 来定，方法也不再由人选择，结果也可能不再需要人来判断。RSI 的本质是闭环，这个闭环里可能没有人，这是大家担心的。他把这归为第一种 safety。字幕对应的是：这个闭环可能完全没有人参与。

### 口述：第二种 safety 是能力外溢

他接着说第二种 safety。能听清的是：以前 RSA 的密钥只有几十位，最近大家在破解 AES；破解密码本身是数学问题，而数学是很复杂的推理。语音后半有无法可靠转写的片段，不补。

WangNextDoor2 的整理与这段一致：第二种风险是能力外溢；模型破解 AES 的能力变强，而破解本质上是数学问题，推理能力上去以后，攻防能力也会跟着上来。这条只作对照。

### PPT 重点：我们测量什么，以及由谁判定对错

![What we measure in an LLM, and who scores it](images/l-final-who-scores.jpg)

*图：What we measure in an LLM, and who scores it。来源：同上视频*

| Dimension | Typical benchmarks | Who decides it is right |
|---|---|---|
| Knowledge | MMLU, GPQA, Humanity’s Last Exam | an answer key |
| Reasoning | GSM8K, MATH, AIME | the final answer matches |
| Code | HumanEval, LiveCodeBench, SWE-bench | unit tests that run |
| Agent | AgentBench, OSWorld, τ-bench | the environment’s final state |
| Safety | SafetyBench, jailbreak suites | labels, classifiers, people |
| Open-ended | Chatbot Arena, MT-Bench, AlignBench | human votes or a model judge |

页脚：**Every row relies on a scorer that sits outside the model.**

这一页把前面七条判断里「验证变成稀缺资源」落成一张表：每一行的对错，都由模型外面的某个评分者决定。

### PPT 重点：自我评估一开始只是对一个答案的信心

![The first test: do models know what they know?](images/l-final-know-what-they-know.jpg)

*图：The first test: do models know what they know? 来源：同上视频*

作者行能看到 Sam McCandlish、Chris Olah、Jared Kaplan（Anthropic）。

- **P(True)**：先作答，再问 “Is this answer true or false?” 看到自己的其他样本会有帮助。
- **P(IK)**：在写出任何答案之前，先预测 “I know”。
- 图注能辨认：只保留 P(True) > 0.5 的答案（实线），比直接采样（虚线）更好，规模变大时更明显。

页脚：**Self-evaluation began as confidence: a feeling about one answer, not a check.**

引用：Language Models (Mostly) Know What They Know, Anthropic, arXiv:2207.05221, Figure 1。

口述：作者基本上是 Anthropic 的几位创始人，再加上写 Scaling Law 的 Kaplan；这项工作做得简单，没有那么深刻。随后他说，正是在这些工作之上，后来对 Self-improvement 有了一个相对形式化的定义。视频在「Self-improvement 首先在干什么」这里结束。

### PPT 重点：裁判能认出并偏向自己写的文字

![Judges recognize and favor their own text](images/l-final-judges-own-text.jpg)

*图：Judges recognize and favor their own text。Panickssery et al. (2024)，摘要来自 XSum 和 CNN/Daily Mail。来源：同上视频*

右侧把两个问题分开：

- **Recognition**：这两段摘要里，哪一段是我写的？
- **Preference**：这两段摘要里，哪一段更好？

图上有 self-preference 的柱状对比，比较对象包括 Llama-2、GPT-3.5、GPT-4 和 Human。柱上的具体数值看不清，不抄。页脚被挡住一部分，能看到它在谈 self-preference。

### PPT 重点：把自我改进写成重新加权，以及 GV-gap

![Self-improvement as reweighting: the GV-gap](images/l-final-gv-gap.jpg)

*图：Self-improvement as reweighting: the GV-gap。副标题：Generate many answers, let the model grade them, keep what it likes。来源：同上视频*

能辨认的式子：

- Reweight：\( f[w(\hat{u})](y \mid x) \propto f(y \mid x) \cdot w(\hat{u}(x, y)) \)
- Rejection sampling：\( w(s) = 1[s \ge \tau] \)
- GV-gap：\( \mathrm{gap}(f, g) = J(f[w(\hat{u}_g)]) - J(f) \)。\(J\) 是真实期望分数，\(g = f\) 表示自我改进。
- One step of improvement：一步之后的真实分数提升，至少要达到这个 gap 减去 \(\varepsilon\)。\(\varepsilon\) 表示训练离那个重新加权后的模型有多远。右侧公式被讲者和画面边缘挡住，只保留这个可读关系。

图中例子把生成和验证分开。验证一侧能看到 checks out / correct 对应 1，incorrect 对应 0，并写出 Accuracy = 66.7%。黄色框写的是 \(66.7\% - 60\% = 6.7\%\)。页脚能看到自我改进只能兑现一个为正的 gap，前半句被挡住。

## 六、和本学期已整理各册的对接

- 第一讲开场就把主线写成：人类每退出一个闭环，信号就更便宜一次。最后一堂课的五列表，是把这句话画完。
- 第八–十讲分别停在数据、示范、可验证奖励；嘉宾课把 Environments / Agentic RL 铺开；本册把「The model itself / RSI」标成当日问题，而不是又一门已经讲完的算法课。
- 公开演讲附录里 CNCC 的「点线面」与 RSI 表述可对照，但场合不同，不并进本册正文。
