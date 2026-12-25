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
- https://x.com/NFT_Chen/status/2136162963484717109 （12 月 24 日 26:11，约 145 赞；开源团结与「做点事儿」嘱托视频）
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

## 六、和本学期已整理各册的对接

- 第一讲开场就把主线写成：人类每退出一个闭环，信号就更便宜一次。最后一堂课的五列表，是把这句话画完。
- 第八–十讲分别停在数据、示范、可验证奖励；嘉宾课把 Environments / Agentic RL 铺开；本册把「The model itself / RSI」标成当日问题，而不是又一门已经讲完的算法课。
- 公开演讲附录里 CNCC 的「点线面」与 RSI 表述可对照，但场合不同，不并进本册正文。
