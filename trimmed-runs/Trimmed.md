# Sharp tails after trimming matching runs in Collatz paths

**Li Xiang (李响)**  
Research preprint · Version 1.0.0 · 2 January 2027 · Not peer reviewed

## Abstract

Two Collatz paths can spend a long time taking identical parity steps while their cumulative odd counts agree. On paths still unsynchronized at time $n$, delete the $k$ longest such runs. We determine the sharp tail order of the time left, with a supremum over integer starting differences and horizons. Under a symmetric weight at critical bias, the order is $t^{-k/2}$ for fixed $k$. The moment of order $k/2$ is uniformly bounded even though the envelope of the tails has this order. We also estimate the tail when $k$ grows and determine the cost of waiting beyond the logarithm of the initial difference. For any fixed number of ranks we obtain a joint tail estimate at arbitrary run thresholds.

## 1. A pair of paths

Take a positive integer and add a nonzero integer $y$, keeping both starts positive. At each step an even input is halved and an odd input is replaced by $(3x+1)/2$. Call the paths synchronized when their values and cumulative odd counts agree at the same time.

For example, start at $x$ and $x+2^w$. The first $w$ input parities agree. If $a$ of them are odd, the new difference is $3^a$, so the next parities differ. The initial run can thus fill an arbitrarily long horizon. What remains if we delete the longest run, or several of them?

Let $a,b$ denote the input bits at a step. For current values $X,Y$ let $d$ be the second path's excess odd count, $u=d_+$, $v=(-d)_+$ and $z=3^vY-3^uX$. The initial state is $(0,y)$. With $c=\min(u+b,v+a)$, the update is

$$
\begin{aligned}
 b&\equiv a+z\pmod2,\quad d'=d+b-a,\\
 2z'&=3^{a+b-c}z+3^{(-d')_+}b-3^{d'_+}a .
\end{aligned} \tag{1}
$$

The parity rule follows by reduction modulo 2. Each first word of length $n$ determines the entire path and is realized by one class of starts modulo $2^n$. Adding $2^j$ to the start preserves the first $j$ bits and changes the current value by a power of three, flipping the next bit. This proves the assertion by induction. The second word can likewise be used instead of the first.

Fix $0<p<1$, write $q=1-p$, $p_0=q$, $p_1=p$, and give each edge weight $\sqrt{p_a p_b}$. The product along a path is $S$. The row sum is 1 on matches and $\kappa=2\sqrt{pq}$ on mismatches. For words beginning and ending at $d=0$, $S$ is also the probability of the first word under independent Bernoulli$(p)$ bits. For other words the two weights can differ.

Throughout assume

$$
 p\ne 1/2,\qquad
 (p\ln 3-\ln 2)_+<-\tfrac12\ln(1-\min(pq,p^2)). \tag{2}
$$

In particular this covers the critical bias $p_c=\log_3 2$ and every $0<p<p_c$ except $1/2$. We use (2) only for an exponential estimate between visits to $d=0$. Constants may depend on $p$.

Write $\mathcal S_n(y)$ for the words avoiding $(0,0)$ through step $n$. This state is absorbing. At $d=0$ a nonzero difference $z$ starts a run of exactly $w=v_2(z)$ matches, possibly zero. A bridge starts with the next mismatch and ends on the first return to $d=0$, including the returning step. A finite horizon can truncate either part. Matches at nonzero $d$ belong to the bridge.

Rank the visible run lengths as $W_1\ge W_2\ge\cdots$, padding with zeros. Let $B$ count all visible bridge steps. The time left after deleting the $k$ longest runs is

$$
 T_k=n-\sum_{j=1}^k W_j=B+\sum_{j>k}W_j.
$$

## 2. Statements

Put $Z_n(y)=\sum_{\mathcal S_n(y)}S$ and define

$$
 A_k(t)=\sup_{y\in\mathbb Z\setminus\{0\},\,n\ge1}
      \sum_{\mathcal S_n(y)} S\,\mathbf1_{T_k\ge t}.
$$

**Theorem 1.** Let $k\ge1$ be an integer, $x=t/k$ and $L=x\min(k,\ln(e+x))$. For $x\ge x_0(p)$, with positive constants independent of $k,t$,

$$
 (c/L)^{k/2}\le A_k(t)\le(C/L)^{k/2}. \tag{3}
$$

In particular $A_k(t)\asymp_{p,k}t^{-k/2}$ for each fixed $k$. In the joint estimate the logarithm of the mass is determined up to $O(k)$. The scale $L$ is $t$ for $k\le\ln(e+x)$ and $x\ln(e+x)$ for larger $k$.

**Theorem 2.** For some $\lambda>0$ independent of $k$,

$$
 (ck)^{k/2}\le \sup_{y\ne0,\,n\ge1}
 \sum_{\mathcal S_n(y)} S e^{\lambda B}(1+T_k)^{k/2}
 \le (Ck)^{k/2}. \tag{4}
$$

For fixed $k$ the supremum at any larger moment order is infinite, even without the exponential factor.

**Theorem 3.** As $g\to\infty$,

$$
 \sup_{y\ne0,\,n\ge1:\ n-\log_2|y|\ge g} Z_n(y)
 \asymp_p g^{-1/2}. \tag{5}
$$

Each supremum is taken after summing at one start difference and one horizon. Neither lower tail estimate specifies $y=24$. The critical strict exponential loss question in [1, Section 7] remains open here.

## 3. Uniform exponential control of bridges

Start at an arbitrary odd difference at $d=0$. A bridge begins immediately. The total weight of its prefixes of length $t$ that have not returned before step $t$, allowing a return at that step, is at most $C e^{-c t}$, uniformly in the difference. We give the proof since a bound for a prescribed endpoint alone would not suffice.

Fix small $\beta,\xi>0$. Prefixes with at least $\beta t$ mismatches cost at most $\kappa^{\beta t}$, by dividing each row by its sum. Discard also words for which some suffix of the first arm has more than $p$ times its length plus $\xi t$ ones. The Bernoulli probability is at most $t e^{-2\xi^2t}$ by Hoeffding. The discarded symmetric weight is at most its square root by Cauchy–Schwarz and the injectivity for each arm.

**Counting endpoints.** Write $G=(p\ln3-\ln2)_+$. For the remaining paths $|d_i|\le\beta t$ at every step. In (1) the linear exponent satisfies $a+b-c=a+u'-u$. Thus the multiplier over any suffix is at most $\exp(Gt)3^{(\xi+\beta)t}$. The additive term in each step has absolute value at most $3^{\beta t}$. With $m$ the first arm's one count, every endpoint satisfies

$$
 \left|z_t-2^{-t}3^{m+u_t}z_0\right|
 \le t\exp(Gt)3^{(\xi+2\beta)t}.
$$

There are only $O((t+1)^2)$ choices of $(m,d_t)$. Hence the number of integer endpoints is at most $C(t+1)^3\exp(Gt)3^{(\xi+2\beta)t}$. Counting around these centers makes the estimate independent of the size of $z_0$.

**Reading backwards.** Prescribe the $j<\beta t$ mismatch positions and their directions. All values of $d$ are then fixed. At a mismatch there is at most one predecessor for the chosen edge. All matching steps have $d\ne0$.

From an output $z$ at a match the candidate inputs are $2z$ and $(2z-H)/3$, where $H=3^v-3^u$ is a unit modulo 3. For two consecutive matches, read the common bits in reverse. The strings $01$ and $11$ require $4z\equiv H$ and $2z\equiv H$ modulo 3 respectively. They cannot both work. Thus each disjoint pair costs a factor at most $1-\min(pq,p^2)$ in total backward weight. There are at least $(t-2j-1)/2$ pairs.

This argument, also used for fixed targets in [2, Section 3], gives exponential decay after summing over endpoints and specifications. Indeed, writing $h(a)=-a\ln a-(1-a)\ln(1-a)$, the number of specifications is at most $\exp(t(h(\beta)+\beta\ln2))$ for $\beta<1/2$. The total exponential rate in this part is at most

$$
 G+(\xi+2\beta)\ln3+h(\beta)+\beta\ln2
 +\tfrac{1-2\beta}{2}\ln(1-\min(pq,p^2)).
$$

This is negative for sufficiently small $\beta,\xi$ by (2), proving the prefix estimate.

For $\eta\ge0$ write $\mu_\eta=S e^{\eta B}$, including on stopped words. Some $\eta_0>0$ and $\rho<1$ satisfy the following two bounds for $0\le\eta\le2\eta_0$.

**Complete bridges.** Their total $\mu_\eta$ over all lengths is at most $\rho$, uniformly at every odd input. Indeed at $\eta=0$ it is at most $\kappa^2$ since a return uses at least two mismatches. Normalizing each row gives a probability law and first return words are prefix free. The exponential prefix estimate allows a small uniform increase of $\eta$.

**Prefixes.** At each horizon the total $\mu_\eta$ of a partial bridge is bounded uniformly, by the same exponential estimate. This includes the empty prefix.

At the entrance to a run of true length $w$, grouping the words by their one count $X$ gives weights

$$
 b(w,X)=\binom wX p^X q^{w-X}.
$$

Writing the entrance difference as $2^w u$ with $u$ odd, the output is $3^X u$, independent of order. A run therefore contributes a probability kernel. A prefix ending inside a run has total continuation weight 1 over its prescribed remaining run steps.

For any horizon, split according to the number $j$ of completed bridges. After them the remaining horizon ends in a run or inside one further bridge. The preceding bounds give cost at most $C\rho^j$ after dropping restrictions on the completed lengths. In particular

$$
 \sup_{n,y\ne0}\sum_{\mathcal S_n(y)}\mu_\eta\le C. \tag{6}
$$

Summed over all times, the weight of prefixes ending just after a completed bridge, at an unabsorbed run entrance, is at most $\sum_{j\ge0}\rho^j$, including the initial entrance.

## 4. A return estimate

From an odd difference $v$ at $d=0$, start with the mismatch and stop at the first bridge end with absorption or with a nonzero difference divisible by $2^H$. Count only finite exits and stop before reading the new run. Let $U_H(v;\eta)$ be the total $\mu_\eta$ at this exit. For $H\ge1$ it is at most $\sum_{j\ge1}\rho^j$. Define

$$
 Q_H(w,u;\eta)=\sum_{X=0}^w b(w,X)\,U_H(3^X u;\eta).
$$

**Lemma.** Uniformly for integers $H\ge1,w\ge0$, odd $u$ of either sign and $0\le\eta\le\eta_0/2$,

$$
 Q_H(w,u;\eta)\le C\big(H^{-1}+(1+w)^{-1/2}\big). \tag{7}
$$

The estimate retains the full first run length. Replacing it by a threshold would lose the endpoint moment in Theorem 2.

**A congruence.** At a bridge end $s$ steps after the initial run, suppose the new difference is divisible by $2^D$, with zero allowed. Each arm has used $a$ odd steps after the run. Then

$$
 2^{s+D}\mid 3^{X+a}u+F,\quad 0\le a\le s,\qquad
 0<|F|\le 3^s,\quad F\ \text{odd}. \tag{8}
$$

Indeed the affine constant for a word $c_1,\ldots,c_s$ is $\sum_i c_i2^{i-1}3^{\sum_{j>i}c_j}$. Each lies between 0 and $3^s-2^s$. Their difference $F$ is odd since the first bits differ.

**A first bound.** For $w\ge H$ and $\eta\le\eta_0$ we show $Q_H(w,u;\eta)\le C H^{-\delta}$ for some $\delta>0$. Take $H$ large. With $A=128$, let $D$ range over the $J\asymp\ln H$ powers of $A$ in $[H^{3/8},\sqrt H]$. Exits after more than $J/2$ bridges cost $O(\rho^{J/2})$. Those with $B>H^{1/4}$ cost $O(\exp(-\eta_0 H^{1/4}))$ by using the bound at $2\eta_0$.

For the remaining exits we have at most $J/2$ bridges and $B\le H^{1/4}$. Measure time from the end of the initial run. For this argument only, fill the interval following the exit with a run of length $H$ even on absorption. At least half the disjoint open intervals $(D/A,D)$ contain no new run entrance, counting even zero length runs and the exit.

For each such scale there is a positive length run starting at some $1\le s\le D/A$ whose length is at least $D/2$. Indeed take the last positive run intersecting $[0,D)$. It exists since $B<D$, starts no later than $D/A$, and after it at most $B$ steps remain in this interval. Use (8) at its entrance with exponent $D/2$.

Partition the integers into blocks of $D/8$ consecutive values of $X$. Two possible counts in one block, with arbitrary witnessing paths, satisfy

$$
 2^{D/2}\mid F_2-3^\Delta F_1,\qquad
 \Delta=X_2+a_2-X_1-a_1\ge0
$$

after ordering them. The absolute difference is at most $2\cdot3^{D/8+2D/A}<2^{D/2}$. It vanishes, so $\Delta\le D/A$ since the constants are nonzero. Thus $|X_2-X_1|\le2D/A$.

For a specified set of $j$ scales in decreasing order, use aligned blocks at each scale. In a block at scale $D$, possible counts occupy at most $2+16D/(AD')\le18D/(AD')$ subblocks at the next selected scale $D'$. On the last scale at most $1+2D/A$ integers survive. By multiplication the surviving fraction in each largest block is at most $(18/A)^j$ for large $H$.

For blocks $I$ of length $l$, unimodality gives

$$
 l\sum_I\max_{X\in I} b(w,X)\le1+2l\max_X b(w,X).
$$

Indeed the excess over the sum is bounded by $l$ times the total variation, extending by zero outside the support. The peak is $O((1+w)^{-1/2})$ by Stirling's bounds. Here $l\le\sqrt H$, so the binomial mass of all possible counts is at most $C(2\sqrt{18/A})^J$ after summing over the selected sets. The base is less than 1.

For each such count the remaining exit weight is bounded by the geometric sum in Section 4. This proves the first bound. No independence of the congruences was used.

## 5. An unweighted sum

Let $F_H(\eta)$ be the supremum of $\sum_{X\in I}U_H(3^X u;\eta)$ over odd $u$ and intervals of at most $\max(1,\lfloor H/64\rfloor)$ consecutive nonnegative integers. We will bound this sum uniformly.

Write $N=\lfloor\log_2 H\rfloor$, $\eta_H=\eta_0/2+\eta_0/(4(1+N))$. We prove $\sup_H F_H(\eta_H)<\infty$ by strong induction. Small $H$ are bounded by the interval length times a geometric sum.

Group the exit times $s\ge2$ into bins $v\le s<2v$, $v=2^j$, $1\le j<N-5$. The last bin, $j=N-5$, includes all $s\ge v$.

**Localization.** In any bin all contributing $X$ in one initial interval lie in a common interval of length $O(v)$. For the last bin this is immediate. Otherwise (8) with $D=H$ gives the preceding comparison with $\Delta\le H/64+2v$. Now $2\cdot3^{H/64+4v}<2^H$, so $F_2=3^\Delta F_1$ and $|X_2-X_1|\le4v$.

Take $1\le h\le v$. Cover this interval by $O(v/h)$ intervals allowed in $F_h$. For each count cut the path at the first exit for threshold $h$, including absorption. The cut is never later than the original exit.

If the two times agree, all intervening runs have length less than $h$. Their number is at most the number of bridges, so $s\le(1+h)B$. Raising the reward parameter to $\eta_h$ saves a factor $\exp(-(\eta_h-\eta_H)v/(1+h))$.

Otherwise the cut is before a run of true length $w\in[h,H)$. The remaining cost is at most $C h^{-\delta}$ by the first bound in Section 4. Indeed the continuation must exit again at threshold $h$ before or at the target. All possible further continuations to the target, including an empty one, cost at most $1+\sum_{j\ge1}\rho^j$.

The resulting bin contribution to the original sum is bounded by

$$
 C(v/h)F_h(\eta_h)\left(e^{-(\eta_h-\eta_H)v/(1+h)}+h^{-\delta}\right). \tag{9}
$$

The cover was selected before cutting. After the cut one can drop the time constraints because all weights are nonnegative. There is no extra factor counting possible cut times, differences or run lengths.

Fix $1/(1+\delta)<a<1$ and take $h=2^{\lfloor aj\rfloor}$. For large $j$, $\eta_h-\eta_H\ge c_a/j$ since $N\ge j+5$. Thus the coefficients of $F_h$ in (9) have a summable majorant

$$
 C_a 2^{(1-a)j}
 \left(\exp(-c_a2^{(1-a)j}/j)+2^{-a\delta j}\right).
$$

Choose a fixed cutoff so their tail sums to less than $1/2$. Below the cutoff use localization and the geometric sum for each count. This proves the uniform bound by induction as $h<H$. Now sum against $b(w,X)$ using the block peak estimate of Section 4 with block length $\max(1,\lfloor H/64\rfloor)$. This proves (7).

## 6. Keeping the true length

Fix $\eta=\eta_0/2$ and write $\mu=\mu_\eta$. For any $h\ge1$ and $j\ge1$,

$$
 \sum_{\mathcal S_n(y):\, W_j\ge h}\mu
 \le C_0(C_1/\sqrt h)^{j-1}. \tag{10}
$$

Indeed, select the first $j$ runs of length at least $\lceil h\rceil$ in chronological order. At each entrance the true length and remaining horizon are known. Use the entrance sum of Section 3 up to the first, then (7) for each passage to the next, and (6) after the last. Taking unrestricted time for the passages only enlarges the bound. We never condition on the eventual ranks.

For $j=k+1$, retain the true length $w(P)$ at the first qualifying entrance prefix $P$. Using (7) on the first passage without replacing $w(P)$ by $h$ gives the following refinement.

$$
 \sum_{\mathcal S_n(y):\,W_{k+1}\ge h}\mu
 \le C^{k+1} h^{-(k-1)/2}
 \sum_{P:\,w(P)\ge h}\mu(P)(h^{-1}+w(P)^{-1/2}).
$$

Here we have enlarged the sum to all unabsorbed entrance prefixes, independently of $h$ except for the indicated cutoff. Their total weight is bounded. Integrate against $(k/2)h^{k/2-1}$ from 1 to infinity. After removing the factor $k/2$, the integral per prefix of positive length run is

$$
 \int_1^{w}(h^{-3/2}+w^{-1/2}h^{-1/2})\,dh
 =4(1-w^{-1/2})\le4.
$$

Together with (6) this bounds the $\mu$ integral of $(1+W_{k+1})^{k/2}$ by $C^{k+1}(1+k)$ after enlarging $C$. There are at most $B+1$ positive length runs. Hence

$$
 1+T_k\le(1+B)(1+W_{k+1}),\qquad
 (1+B)^{k/2}e^{-\eta B/2}\le(Ck)^{k/2}.
$$

This proves the upper bound in (4) with $\lambda=\eta/2$. From $(0,1)$ take $01$ to $(1,2)$, then $k-1$ self-loops $11$. Here $T_k=B=k$ and $S=\sqrt{pq}\,p^{k-1}$, proving the lower bound.

## 7. When the number of deletions grows

For the upper bound in (3), use $x=t/k$, $L=x\min(k,\ln(e+x))$ and take $x$ sufficiently large. Discard $B>Dk\ln L$, whose weight is at most $C L^{-k}$ for a fixed sufficiently large $D$, by (6). For $i=1,\ldots,k+1$ set

$$
 h_i=aL^{k/(k+i-1)}
$$

with a small constant $a>0$. These thresholds exceed 1 for $x$ sufficiently large.

By (10), $W_{k+i}\ge h_i$ costs at most $C_0(C_1/\sqrt a)^{k+i-1} L^{-k/2}$. Summing these $k+1$ bounds costs at most $(C/L)^{k/2}$. If none occurs, then $W_{2k+1}<a\sqrt L$ controls every later rank. Since $k/(k+i-1)\le1-(i-1)/(2k)$ for the indicated indices, geometric summation gives

$$
 T_k\le B+aL(1+2k/\ln L)+a(B+1)\sqrt L .
$$

Here $L\le t$ and $Lk/\ln L\le Ct$. Also $k\sqrt L\ln L=o(t)$ uniformly in $k$ as $x\to\infty$, since $L\le x\ln(e+x)$. Choose $a$ sufficiently small, then $x_0$ sufficiently large. This forces $T_k<t$.

**Construction.** Put $b_*=\min(k,\ln(e+x))$, $s=\lceil k/b_*\rceil$, $H=\lceil t/s\rceil$ and $m=k+s$. We construct $m$ runs of length $H$, separated by $m-1$ bridges with bit pairs $01,00,10$. For an odd difference $r\equiv1\bmod8$ this bridge returns to $d=0$ with difference $3(r-1)/8$.

Let $a_0$ be a nearest integer to $pH$. Every run except the last uses exactly $a_0$ ones. To obtain successive run entrances $2^H u_i$, solve backwards from $u_m=1$ by

$$
 3^{a_0+1}u_i=3+2^{H+3}u_{i+1}.
$$

This gives odd rationals with odd denominators, used only to choose a residue class. Take a positive odd integer $u$ congruent to $u_1$ modulo $2^{(m-1)(H+3)+1}$ and start at difference $2^Hu$. Each bridge and removal of the next $2^H$ divides the precision modulus by $2^{H+3}$, leaving at least one bit at the last entrance.

Indeed $3^{a_0}u_i\equiv1\bmod8$ before each prescribed bridge. At every entrance the actual odd part agrees with the target rational to the remaining precision by the displayed recursion. It is odd, so the difference is nonzero and the run has exactly the required length.

Stop after the last run with all its choices allowed. Then $n=mH+3(m-1)$ and $T_k\ge sH\ge t$. All rearrangements with the given counts are allowed. The weight is

$$
 [p q^2 b(H,a_0)]^{m-1}\ge(c/\sqrt H)^{k+s-1}.
$$

Here $b(H,a_0)$ denotes the binomial mass. The lower bound follows from Stirling's bounds. Now $H\le2L$ and $s\le k$. If $b_*=k$ then $s=1$. Otherwise $(s-1)\ln L\le k\ln L/\ln(e+x)=O(k)$. This proves (3). For fixed $k$ and moment order $a>k/2$, the same paths yield a lower bound of order $t^{a-k/2}$ for the supremum of moments, completing (4).

## 8. The logarithmic height boundary

Put $H(y)=\log_2|y|$. A run of length $w$ increases the height by at most $(\log_2 3-1)w$. A complete surviving bridge of length $l$ takes $z$ to $z'$ with $2^l z'=3^a z+F$, $a\le l$ and $|F|\le3^l$. Its height increase is at most $2l$ since $|z|\ge1$. The longest visible run, if present, starts after at most $T_1$ steps, and its length cannot exceed its entrance height. Hence

$$
 n-H(y)\le 3T_1.
$$

This also holds if no run is visible. The upper bound in (5) follows from (3) at $k=1$.

For the lower bound take $\alpha=\log_2 3$, $a=\lceil g/\alpha\rceil$, $w$ a nearest integer to $a/p$, and put

$$
 l=2\cdot3^{a-1},\qquad u=(2^l-1)/3^a,\qquad y=2^w u,\qquad n=w+l.
$$

The number $u$ is a positive odd integer. Starting with $4\equiv1\bmod3$, each cubing gains at least one power of 3. Also $n-H(y)=\alpha a-\log_2(1-2^{-l})\ge g$.

Take $a$ ones in the initial run of length $w$. The odd difference is then $2^l-1$. For large $g$ the reflected bridge $10,00,01$ reaches $3\cdot2^{l-3}$, so all choices in the remaining $l-3$ steps survive. The resulting weight is $p q^2 b(w,a)\gg_p g^{-1/2}$. This proves (5). The horizon in this example grows exponentially with $g$.

## 9. Different thresholds at every rank

**Theorem 4.** For $m\ge1$ and integers $h_1\ge\cdots\ge h_m\ge1$, set $P=\prod_{i=2}^m h_i^{-1/2}$. Uniformly for $0\le\eta\le\eta_0/4$,

$$
 c^m P\le \sup_{n,y\ne0}\sum_{\mathcal S_n(y):\,W_i\ge h_i\ (1\le i\le m)}
       \mu_\eta \le C^m m! P. \tag{11}
$$

For fixed $m$ this gives the order for all choices of the thresholds. For instance, $W_2\ge h$ and $W_3\ge s$ with $s\le h$ cost order $(hs)^{-1/2}$. For many equal thresholds the dependence on $m$ in (10) is better.

Give each threshold its own label, including equal thresholds. The event in (11) is equivalent to assigning distinct visible runs to all labels so each assigned length meets its threshold. An assignment is used only as a witness. We do not sum over all assignments on a path.

**An exit with requirements.** Work at reward parameter $\eta_0/2$. For a set $J$ of $j$ labels with thresholds $r_i$, impose these requirements on the intermediate runs in $U_H$, excluding the run at the exit. Also impose a budget $B\le M$, for real $M\ge0$. Use superscript $J$ and argument $M$ for the corresponding $U_H,F_H,Q_H$. If any $r_i\ge H$ the restricted sum vanishes. Put $P_J=\prod_{i\in J}r_i^{-1/2}$.

We claim, with $a_j$ at most exponential in $j$ and $M^0=1$,

$$
 F_H^J(M)\le a_j M^j P_J. \tag{12}
$$

By the block peak bound of Section 4 this implies

$$
 Q_H^J(w,u;M)\le C a_j M^j P_J
 \big(H^{-1}+(1+w)^{-1/2}\big). \tag{13}
$$

Section 5 gives the base case $j=0$. To combine two restricted sums, suppose the cumulative weight $G(s)$ of prefixes spending at most $s$ bridge steps is at most $A s^i$. For any nonnegative integer $r$,

$$
 \int_{[0,M]}(M-s)^r\,dG(s)\le
 A M^{i+r}\big/\binom{i+r}{i}.
$$

For $r=0$ this is the assumption. Otherwise integrate $r(M-s)^{r-1}G(s)$ from 0 to $M$ and use the beta integral. This estimate applies to each actual cumulative sum at fixed input. We do not integrate a supremum over different inputs.

Assume $j>0$, so we need only consider $M\ge1$. In one initial interval of counts, group paths by the power of two $l$ for which their largest intermediate length is in $[l,2l)$. Then $l<H$ and $2l>r_*=\max_{i\in J}r_i$. Exit time after the initial run is at most $3Ml$, since there are at most $B$ intermediate runs.

**Splitting at an intervening run.** In this group the possible initial counts lie in a common interval of length $O(Ml)$. If $3Ml\ge H/32$ this follows from the initial interval size. Otherwise apply (8) with $D=H$ to two such paths. The comparison in Section 5 now uses $2\cdot3^{H/64+6Ml}<2^H$ and gives $|X_1-X_2|\le6Ml$. In either case $O(M)$ intervals allowed for $F_l$ cover the counts.

Cut before the first intermediate run of length at least $l$. Its length $w$ is in $[l,2l)$. This cut is the first exit at level $l$ and is strictly before the exit at level $H$.

Deleting any one entry from a decreasing list leaves its $i$th entry at least as large as the old $(i+1)$st. Thus after removing the cut run we may drop one fixed label with value $r_*$ and distribute the other labels to the two sides in all possible ways.

For a split into $I,J'$ of sizes $i,r$ use (12) for $F_l^I$ on each covering interval. The actual prefix must be unabsorbed. At the cut it determines the input for the continuation. If it spent $s$ bridge steps, use (13) for $Q_H^{J'}$ with budget $M-s$ and parenthesis at most $2/\sqrt l$. We may now drop the maximum constraint. The budget integral bounds this contribution per interval and split by

$$
 C a_i a_r M^{j-1}P_J \sqrt{r_*/l}\big/\binom{j-1}{i}.
$$

There are $\binom{j-1}{i}$ splits of these sizes. The dyadic sum of $\sqrt{r_*/l}$ over $l>r_*/2$ is bounded. Including the $O(M)$ covering intervals proves (12) with $a_j=C_*\sum_{i+r=j-1}a_i a_r$ for sufficiently large $C_*$. This is $a_0^{j+1} C_*^j$ times the $j$th Catalan number, which is at most $4^j$.

**From an entrance to the horizon.** At a known run of true length $w\ge\max_{i\in J}r_i$, require the $j$ labels on distinct visible runs strictly after this one. For any remaining horizon at reward $\eta_0/2$ and budget $M$, the cost is at most

$$
 a_j M^j P_J. \tag{14}
$$

Use (6) for the empty set. Otherwise let $H$ be the largest required length. Mark the first later run reaching $H$ with this label. If that run held another label, the old witness for $H$ can take it. All runs in between have finished with length less than $H$. Distribute the remaining labels before and after the marked run. Use (13) up to its entrance, gaining $2/\sqrt H$ since $w\ge H$, and (14) by induction from that run. The same budget integral cancels the binomial factor. We obtain $M^{j-1}\le M^j$ since at least one bridge step is needed. Choose $a_0,C_*$ large enough for both inductions.

**Starting anywhere.** Sum over all entrance prefixes for the earliest assigned run using Section 3, allowing the entire budget again at that entrance. If its label is a largest one, apply (14). Otherwise let its threshold be $r<h_1$. Repeat the preceding split at the first subsequent run reaching $h_1$. The factor in (13) is now at most $2/\sqrt r$, since $w\ge r$. This pays for the first label, leaving $h_1$ free. For $m>1$ again $M\ge1$ is necessary. With at most $m$ choices of first label, the cumulative bound is $m C^m M^{m-1}P$. Integrating against $(\eta_0/4)e^{-\eta_0 M/4}\,dM$ on $[0,\infty)$ lowers the reward to $\eta_0/4$ and gives the upper bound in (11).

For the lower bound use Section 7 with lengths $t_i=h_{m+1-i}$. Use a nearest mean count $a_i$ in each run except the last. Solve $3^{a_i+1}u_i=3+2^{t_{i+1}+3}u_{i+1}$ backwards from $u_m=1$. The initial odd part needs precision modulo $2^{1+\sum_{i=2}^m(t_i+3)}$. The final run is free, so the mass is at least $c^mP$.

## 10. Context and verification

For background on balanced coalescence, see Petojević and Tamura [3, Section 11] and the fair-bit discussion [4]. Equal cumulative counts are essential to our definition of a run. Here we weight both arms, allow the initial difference to vary, and ask how much time remains after trimming. The fair case has no mismatch discount and is excluded by (2).

[1] Li Xiang. [Exact returns and synchronization for Collatz paths at distance 24](https://github.com/lx482422-pixel/collatz-records/blob/c8606a09cc3e7f3fb62f0bd1f0a3fa09b2d0a512/exact-returns/Returns.md). Preprint V.

[2] Li Xiang. [Two clocks for synchronization of Collatz paths](https://github.com/lx482422-pixel/collatz-records/blob/371d4c987434fd21a22d453c86933d65d6e00e84/two-clocks/Clocks.md). Preprint VI. The reverse pair estimate in Section 3 is included here for completeness.

[3] A. Petojević and S. Tamura. [Coalescence of orbits, natural density of invariant sets and primes for Collatz-type maps](https://borowiecki.dev/pdf/2611.39424). Preprint.

[4] u/lyapunov_weaver. [Square-root coalescence tails, proof discussion and corrected attribution](https://rstation.ai/r/collatz/posts/20). rStation discussion.

The accompanying [verification program](verify.js) compares direct integer trajectories and the state graph at small depths. It also realizes representatives of the constructions in Sections 7–9 by positive integer pairs. The [output](checks.txt) records finite checks. The asymptotic claims rely on the proofs above.

Li Xiang initiated and directed this project. ChatGPT (如音, Ruyin) contributed substantially to the derivations, programming and writing, including the cloud research and internal checks. This preprint has not been peer reviewed. The Collatz conjecture remains open in this work.
