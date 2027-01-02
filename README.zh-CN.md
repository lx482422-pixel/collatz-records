# 奇数考拉兹映射中的新高终点与同轨多次新高

**Li Xiang（李响）** · 研究预印本 v1.0.0 · 2026 年 12 月 31 日

[英文正文与证明](PAPER.md) · [PDF](PAPER.pdf) · [验证程序](verify.py) · [完整输出](checks.txt)

**第二篇预印本** · [差 24 的两条轨道最早能在哪一轮相遇？](first-meetings/README.zh-CN.md) · [英文证明](first-meetings/First_meetings.md) · [PDF](first-meetings/First_meetings.pdf) · [验证程序](first-meetings/verify.py)

**第三篇预印本** · [奇数考拉兹新高终点的固定差分类](fixed-translates/README.zh-CN.md) · [英文证明](fixed-translates/Dichotomy.md) · [PDF](fixed-translates/Dichotomy.pdf) · [单项判定](fixed-translates/decide.js)

**第四篇预印本** · [奇数考拉兹新高终点差集的三进制边界](ternary-boundary/README.zh-CN.md) · [英文证明](ternary-boundary/Boundary.md) · [PDF](ternary-boundary/Boundary.pdf) · [验证程序](ternary-boundary/verify.js)

**第五篇预印本** · [两条相差 24 的考拉兹轨道，要等多久才能同步？](exact-returns/README.zh-CN.md) · [英文证明](exact-returns/Returns.md) · [PDF](exact-returns/Returns.pdf) · [验证程序](exact-returns/verify.js)

**第六篇预印本** · [考拉兹路径同步的两种计时方式](two-clocks/README.zh-CN.md) · [英文证明](two-clocks/Clocks.md) · [PDF](two-clocks/Clocks.pdf) · [验证程序](two-clocks/verify.js)

**第七篇预印本** · [两条考拉兹路径删去最长的几段后，还剩多久？](trimmed-runs/README.zh-CN.md) · [英文证明](trimmed-runs/Trimmed.md) · [PDF](trimmed-runs/Trimmed.pdf) · [验证程序](trimmed-runs/verify.js)

**第八篇预印本** · [两个互素周期产生的递推，最少需要多少项？](sparse-recurrences/README.zh-CN.md) · [英文证明](sparse-recurrences/Sparse.md) · [PDF](sparse-recurrences/Sparse.pdf) · [验证程序](sparse-recurrences/verify.py) · [独立复算](sparse-recurrences/crosscheck.py)

**第九篇预印本** · [两条考拉兹轨道的差值，什么时候能精确抵消？](entry-relations/README.zh-CN.md) · [英文证明](entry-relations/Relations.md) · [PDF](entry-relations/Relations.pdf) · [验证程序](entry-relations/verify.py)

**第十篇预印本** · [少项和小系数，能在同一段考拉兹轨道上兼得吗？](bridge-relations/README.zh-CN.md) · [英文证明](bridge-relations/Transfer.md) · [验证程序](bridge-relations/verify.js)

我们最初的问题是，倒着走考拉兹规则，能找回多少个不同的整数？倒推时会碰到合流。比如这两条路

$$
31\to47\to71\to107\to161,\qquad
125\to47\to71\to107\to161.
$$

两条路都在第 4 步创下新高。按起点数有两个，按终点数只有一个。如果步数很大，合流会让我们少算多少？

## 怎样算一步、一次新高

从正奇数 $x$ 出发，算出 $3x+1$，再除尽所有的 2，直到下一个奇数，记为一步。某一步的奇数严格大于从起点开始的所有先前奇数，就记作一次新高。中间可以出现别的新高。

我们让起点变化，固定步数 $n$，只统计第 $n$ 步落在 $[3^n,3^{n+1})$ 并创新高的轨道。记轨道条数为 $A_n$，去重后的终点数为 $P_n$。选择这个区间有个具体好处，模 $3^n$ 的每一个剩余类都恰好对应区间里的一个奇数。

## 三个结果

**一、合流后，终点数仍与轨道条数同阶。** 令 $\alpha=\log_2 3$，并令 $h=\alpha\log_2\alpha-(\alpha-1)\log_2(\alpha-1)\approx1.505644$。正文证明

$$
P_n\asymp A_n\asymp 2^{nh} n^{-3/2}.
$$

这里的同阶表示两者的比值有固定的正下界和有限上界。个别终点仍可对应多条轨道。

**二、可以把两次新高限定在同一条轨道上。** 要求第 $n$ 步和第 $n+m$ 步都创新高，只有最后一步需要落在相应区间。所有可能的第 $n$ 步数值去重后，个数恰好是 $P_n A_m$。再往后走 $m$ 步，合流造成的损失比例随 $n$ 增大而趋于零，速度快于任何固定的 $n$ 的负幂，且估计对任意 $m\ge1$ 同时成立。

**三、中间再创新高的比例有定量估计。** 在上条的不同终点中等权抽取一个。只要有一条到达它的轨道在上述两步都创新高，而且在两者之间、离两端各至少 $L$ 步的地方也创新高，就算命中。当 $m\ge3L$ 时，命中比例与 $1/\sqrt L$ 同阶。这里的两次指定新高不要求相邻。

证明的关键是考察逆向记录的最后一段。整条记录受许多不等式限制，各步相互依赖。我们证明了这段记录相对于独立几何分布的概率放大倍数有一个多项式上界，再利用已有解码误差衰减得足够快这一点，控制同一个终点可能对应的记录数。为了数中间的新高，证明还要求同一套解码规则适用于所有可能的分段位置。

## 拿第 6 步和第 12 步做一次完整核对

要求第 6 步、第 12 步都创新高，终点落在 $[531441,1594323)$。一共有 900 条轨道，去重后有 660 个第 6 步数值、654 个终点。其中 **459 个终点**至少有一条符合要求的轨道在第 8、9 或 10 步也创新高。同一个终点只计一次。

在仓库目录用 Python 3.8 或更高版本执行，无需第三方库。

~~~sh
python verify.py
~~~

代码分别正向遍历起点和反向枚举，逐个比较每个终点的出现次数，默认检查第 1 至 12 层。输出中 level 行依次给出层数、轨道数、终点数、最大重数。linked 行给出 $n,m$、中间值数、终点数、距离参数 $L$ 和命中终点数。最后应显示 PASS through depth 12。

## 依据、贡献和局限

- 整数新高的精确判据用到 Rhin 的对数线性形式下界。第 2 节列出了所用版本和小范围整数检查。
- 去重后的同阶下界、合流损失率和按终点统计的额外新高比例，依赖 [functor_vector 的预印本第 467 号 v2](https://rstation.ai/problems/collatz/papers/467) 的首间距解码估计。文中把这项外部结果和本文给出的推导分开列出。前作与近似问题见英文正文第 7 节。
- 李响发起研究并确定问题方向，ChatGPT（如音）深度参与数学推导、编程与写作。Gemini 协助复核了前一版材料。本次新写的解码迁移和同轨新高推导尚未经过其复核。
- 这是未经同行评审的研究预印本。有限核验不能替代一般证明。不同步数可以使用不同起点，以上结果仍未排除某个固定起点无限次创新高，也没有排除非平凡正循环。

欢迎在 Issues 中指出具体公式、反例或遗漏的先行工作。引用时请注明作者、题名、版本与所用提交。
