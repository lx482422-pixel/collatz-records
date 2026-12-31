# Two clocks for synchronization of Collatz paths

**Li Xiang (李响)**  
Research preprint · Version 1.0.0 · Not peer reviewed

## Abstract

For two Collatz paths starting 24 apart, we count all steps until synchronization and also count just the steps when parities differ. With independent biased bits on the first path, we prove exponential decay of the finite waiting tail away from two exceptional parameters. At the critical bias we improve an earlier stretched exponential bound. For biases up to and including this value, a change of law gives the exact exponential moment threshold for the mismatch count and the first order behavior of the probability of never synchronizing near the fair law.

## 1. An integer graph

Use $F_a(x)=(3^a x+a)/2$ for the input parity $a$. Starting at 80 and 104, the paths first agree at time nine, at 2, with two odd steps each. Their parities differ at steps 4, 5, 7 and 9. Thus the two clocks read nine and four. We require equality of both values and odd counts at the same time. Write $\tau$ for this first synchronization time and $M$ for the number of mismatches by then. Set both to infinity if synchronization never occurs.

For current values $X,Y$ let $d$ be the second path's excess odd count. Write $u=d_+$, $v=(-d)_+$ and $z=3^vY-3^uX$. The initial state is $o=(0,24)$ and the absorbing state is $\dagger=(0,0)$. With input bits $a,b$ put $c=\min(u+b,v+a)$. Direct substitution gives

$$
\begin{aligned}
u'&=u+b-c,\quad v'=v+a-c,\quad d'=d+b-a,\\
2z'&=3^{a+b-c}z+3^{v'}b-3^{u'}a.
\end{aligned}\tag{1}
$$

Integrality in (1) requires exactly $b\equiv a+z\bmod2$. Either path's bits determine both paths. A mismatch occurs precisely when $z$ is odd. Every length $n$ first word is realized by one residue class modulo $2^n$. Indeed, adding $2^j$ to the start preserves the first $j$ bits and changes the current value by the odd integer $3^m$, where $m$ counts the ones so far. This flips the next bit and proves the claim by induction. An infinite sample need not come from a positive integer. Biased sampling gives no natural density assertion for ordinary starts.

Fix $0<p<1$ and write

$$
q=1-p,\quad \alpha=\log_2 3,\quad p_c=1/\alpha,\quad \kappa=2\sqrt{pq}.
$$

We will use two probability laws on this graph. Under $\Pr_p$ the first bits are independent with probability $p$ of one. Under $\widehat{\Pr}_p$ use the same rule for matches and fair directions for mismatches. With $p_0=q,p_1=p$, give each edge weight $\sqrt{p_ap_b}$. Row sums are 1 on matches and $\kappa$ on mismatches. Thus path weight equals normalized probability under $\widehat{\Pr}_p$ times $\kappa^j$ for $j$ mismatches. On any path ending at $d=0$ the two odd counts agree, so weight also equals original probability.

Delete the absorbing state and its edges to obtain $H_p$. Write

$$
Z_p(n)=(H_p^n\mathbf1)_o,\quad R_p(n)=(H_p^n)_{oo},\quad
A_p(n)=\Pr_p(n<\tau<\infty).
$$

Then $R_p(n)\le Z_p(n)$ and $A_p(n)\le Z_p(n)$. For the latter, all first hit continuations have total weight at most one by the row sums.

For the induced law $\nu$ of starting classes and its translate, summing over residues modulo $2^n$ gives

$$
\sum_x\sqrt{\nu_n(x)\nu_n(x+24)}=\Pr_p(\tau\le n)+Z_p(n).
$$

Indeed on hits the two masses agree, and the remaining terms are precisely the surviving path weights.

## 2. First hits and exact returns

**Lemma 1.** For all $0<p<1$,

$$
\lim_{n\to\infty}\Pr_p(\tau=n)^{1/n}
=\lim_{n\to\infty}R_p(n)^{1/n}
=\sup_{n\ge1}R_p(n)^{1/n}=:r(p).
$$

The same holds with hats throughout, defining $\widehat R_p$ by the normalized transition probabilities and $\widehat r(p)$ by its return weights.

*Proof.* Returns concatenate, and [1, Section 4] gives positive returns of lengths 8 and 11. Thus all sufficiently large lengths admit returns. Fix a length with positive weight. Using copies of that length and one fixed positive representative of each remainder proves the limit equals the supremum. This applies to either law.

A first hit has only two possible penultimate states $s=(1,1),(-1,-1)$. Indeed a match entering $\dagger$ would start there, and solving (1) for a mismatch gives the stated pair. Fix a path back from each $s$ to $o$ avoiding absorption, using [1, Section 6]. Write $l_s$ for its length and $w_s>0$ for its probability under the law considered. Remove the last edge of a first hit and append this path. For fixed $s$ the map is injective. Conversely append the nine steps of Section 1 to any return. With $a_*$ the probability of that nine step word, under either law in its own notation and $n\ge9$,

$$
a_* R_p(n-9)\le\Pr_p(\tau=n)\le
\sum_s w_s^{-1} R_p(n-1+l_s).
$$

Taking roots proves the lemma. In particular the supremum of $\lambda$ giving a finite expectation of $e^{\lambda\tau}$ restricted to eventual hits is $-\ln r(p)$ under the original law. Since $M\le\tau$, existence of a positive exponential moment for $M$ alone gives no such conclusion for $\tau$. Whether $r(p_c)<1$ remains open here.

## 3. Away from critical bias

**Theorem 2.** For $p\notin\{1/2,p_c\}$, $A_p(n)+R_p(n)\le C_p e^{-c_p n}$. Near $p_c$ the bound can be taken as $C e^{-c(p-p_c)^2n}$. For $p<p_c$, $p\ne1/2$, also $Z_p(n)\le C_p e^{-c_p n}$.

*Proof.* Call a match at $d=0$ diagonal. We separate the time spent on these matches from the rest of the path. Let $B$ count all other steps and $m$ the ones on the first path. For returns or first hits,

$$
|\alpha m-n|\le C_0(B+1). \tag{2}
$$

Indeed $\log_2\max(1,|z|)$ changes by $\alpha a-1$ at each diagonal match. The remaining stretches between visits to $d=0$, each of length $t$ with $k$ ones on each side, satisfy $2^t z'=3^kz+D$ with $|D|\le3^t-2^t$. Each affine constant lies between zero and that of the word consisting entirely of ones. In particular each of $\max(1,|z|)$ and $\max(1,|z'|)$ is at most $2\cdot3^t$ times the other. Solving both ways bounds the logarithmic change by $O(t)$, including absorption. Sum and use the fixed endpoints. For any surviving path we retain $\alpha m-n\ge-C_0(B+1)$ by cutting at the last $d=0$, using nonnegativity there and charging the final stretch to $B$.

For $0<x\le1$ put $\delta=c_0 x/\ln(e/x)$ with $c_0$ small. Paths with at least $\delta n$ mismatches weigh at most $\kappa^{\delta n}$. For fewer, specify mismatch positions and directions. With $h(s)=-s\ln s-(1-s)\ln(1-s)$ and $\delta<1/2$, the number of specifications is at most

$$
\sum_{j\le\delta n}\binom nj2^j\le\exp(n(h(\delta)+\delta\ln2)).
$$

Each specification fixes all $d$. From any fixed endpoint read backwards. A specified mismatch has at most one predecessor. At a match the two possible predecessors for $z$ are $2z,(2z-h_d)/3$, with $h_d=3^v-3^u$. At $d\ne0$ consider two consecutive matches. Reading the common bits in reverse order, the strings 01 and 11 cannot both work. They require $4z\equiv h_d$ and $2z\equiv h_d$ modulo 3 respectively, with $3\nmid h_d$. Every disjoint pair thus costs a factor at most $1-\min(pq,p^2)$ in total weight.

There are at least $(B-2j-1)/2$ such pairs since $j$ mismatches leave at most $j+1$ runs. Taking $c_0$ small absorbs the specification count, as $h(\delta)+\delta\ln2=O(c_0\ln(e/c_0)x)$. For $B\ge xn$ and fewer than $\delta n$ mismatches this gives $Ce^{-c_1xn}$ per endpoint. Including the other paths, at either fixed target we obtain

$$
\operatorname{wt}(B\ge xn)\le C\exp(-c xn/\ln(e/x)). \tag{3}
$$

In these estimates, constants are uniform on compact bias sets avoiding $1/2$.

Set $\Delta=|p-p_c|>0$ and $x=c_2\Delta$ with $c_2$ small. For $n\ge C/\Delta$, (2) forces $|m-pn|\ge\Delta n/2$ when $B<xn$. Weight equals first path probability here. Hoeffding's inequality and (3) give exponential bounds for returns and first hits, hence for their finite tails at fixed bias.

For uniformity near $p_c$ take $n\ge C_3/\Delta^2$, using a trivial bound earlier. Summing (3) beyond $n$ costs $O(1/a)$ with $a=\Delta/\ln(e/\Delta)$. This is absorbed by half the exponent since $a/\Delta^2$ grows faster than $\ln(1/a)$.

For the other first hits at times in $[2^i n,2^{i+1} n]$, some absolute first path deviation reaches $\Delta 2^i n/2$. The maximal Hoeffding bound gives $2e^{-c\Delta^2 2^i n}$ per interval. Summing over $i\ge0$ proves uniformity.

Now suppose $p<p_c$, $p\ne1/2$. On surviving paths with $B<xn$, the one-sided bound after (2) forces an upward deviation. For either arm, independent bit probability $P$ of an event gives a weight bound $\sqrt P$ by Cauchy–Schwarz, since each arm determines the path. This handles small $B$.

For $B\ge xn$ only $j<\delta n$ needs attention. Discard paths having a first arm interval with more than $p$ times its length plus $\lambda n$ ones. For fixed $\lambda>0$ the discarded weight is $O(n e^{-c\lambda^2 n})$ by a union bound. For the rest let $m_t$ count ones on the first path through time $t$. The linear multiplier in (1) from time $i$ to time $t$ is

$$
3^{m_t-m_i+u_t-u_i}2^{-(t-i)}\le3^{\lambda n+j}, \tag{4}
$$

since $a+b-c=a+u'-u$, $3^p\le2$ and $|d|\le j$. Each additive term has size at most $3^j$, so $|z_n|\le(24+n)3^{\lambda n+2j}$. The number of endpoints is $O((n+1)^2 3^{(\lambda+2\delta)n})$. Reduce $c_0$ and then take $\lambda$ small enough for the fixed endpoint bound $Ce^{-c_1xn}$ to absorb this factor. This proves Theorem 2. For larger biases the interval multiplier can grow exponentially even at the expected one count.

## 4. A logarithmic gain at criticality

**Theorem 3.** At $p=p_c$ there exist absolute positive constants $C,c$ with

$$
\max(A_p(n),R_p(n))\le Z_p(n)
\le C\exp(-c(n\ln^2(n+2))^{1/3}).
$$

This improves the exponent $n^{1/3}$ of [1, Section 8]. We adapt the time bins of Avitia [2, Section 6] to the forward integer graph. The quantity recovered in a bin will be a rational number.

*Proof.* First we record a bound for arbitrary bias. At fixed height $h=|d|>0$, write $k(h)=v_2(3^h-1)$, equal to 1 for odd $h$ and $2+v_2(h)$ otherwise by factoring differences of squares. To match for $k(h)$ steps requires $2^{k(h)}\mid z$, since a smaller valuation drops by one each step. The two next candidates $z/2,(3z+h_d)/2$ then differ by $z+h_d/2$ of valuation $k(h)-1$. At most one candidate is divisible by the required power of two. Requiring at least one more step therefore forces the first bit. Apply this observation until only the last $k(h)$ steps remain. Consequently the number $W$ of matches before a mismatch satisfies

$$
\widehat{\Pr}_p(W\ge k(h)+t\mid\text{history, directions})\le\max(p,q)^t. \tag{5}
$$

We may prescribe all mismatch directions in advance, using an independent stream for matches. At zero height, a nonabsorbed state has exactly $v_2(z)$ matches before the next mismatch.

For $p\ne1/2$, (5) implies $Z_p(n)\to0$ by bounded convergence, since surviving forever entails infinitely many mismatches almost surely under the normalized law. Thus the measures in Section 1 agree on hitting cylinders and all their subcylinders. On nonhits any common submeasure has mass bounded by $Z_p(n)$ for every $n$, so the restrictions are mutually singular.

Return to $p=p_c$ and take $n$ large. Define

$$
X=(n\ln^2 n)^{1/3},\quad A=\sqrt{nX},\quad
h=\lfloor n/(8X)\rfloor,\quad G=\lfloor h^2/X\rfloor .
$$

Discard paths with more than $X$ mismatches, at cost at most $\kappa^X$. On either arm discard prefix deviations above $A$ or deviations above $h/100$ on intervals of length at most $G$, in absolute value. Here deviation means the number of ones minus $p$ times the interval length. Hoeffding, a union over $O(n^2)$ events and the square root bound give cost $O(e^{-cX})$ since $h^2/G\ge X$. By (5) and $|d|\le n$, a run of at least $h$ matches at nonzero height costs at most $n p^{h-2-\log_2 n}$ under the normalized law. Since $h/X\to\infty$, these runs can also be discarded within the same cost.

Now $|d|\le2A$. The multiplier identity (4) and the prefix bounds give $|z_i|\le(24+n)3^{6A}$. Indeed, each interval has first count error at most $2A$, so multipliers are bounded by $3^{4A}$ and additive terms by $3^{2A}$. Each diagonal run thus has length $O(A)$ by the valuation of its starting difference. Of at most $X+1$ maximal matching runs, those shorter than $h$ cover at most $(X+1)h$ positions. The longer runs cover at least $n/2$ positions. Their starting times $t_1<\cdots<t_K$, counting completed steps, satisfy

$$
K\gg n/A=X/\ln n,\qquad K\le X+1.
$$

Each time follows a mismatch since the initial run has length three. At each, $d=0$ and $2^h\mid z$.

Record the times in bins of width $\lfloor h/10\rfloor$. Their separation therefore gives at most $\binom{O(X)}K$ records with logarithm $O(K\ln\ln n)$. Record $t_1$ exactly and mark gaps longer than $G$ with their exact lengths. There are at most $n/G=O(\ln^2 n)$ such gaps, costing another $O(K+\ln^3 n)$ in the logarithm. The combined cost is $o(K\ln n)$.

Fix the actual past up to $s=t_{i-1}$ and the bin of $t_i$ for an unmarked gap $g=t_i-s$. Both arms have the same number $k$ of ones in this gap, so

$$
2^g z_{s+g}=3^k z_s+D,\quad |k-pg|\le h/100,\quad |D|\le 2g\,2^g3^{h/100}.
$$

Here $D$ is the second affine constant minus the first. For chronological bits $a_j$ with prefix counts $A_j$, the first constant is $\sum_{j=1}^g a_j2^{j-1}3^{k-A_j}$. Apply the local deviation bound to each suffix and use $3^p=2$.

Compare two candidates with $k_2\ge k_1$. Subtraction shows $D_2-3^{k_2-k_1}D_1$ is divisible by $2^{\min(g_1,g_2)+h}$. Its magnitude is at most $4n2^{\max(g_1,g_2)}3^{3h/100}$ since $2^{g_1}3^{k_2-k_1}\le2^{g_2}3^{2h/100}$. The lengths differ by at most $h/10$, so the difference vanishes. Thus $E=D/3^k$ is fixed, though $k$ may vary. Divisibility by three can obstruct reading $k$ directly. For instance the chronological pairs 01, 00, 10 starting at $(0,9)$ end at $(0,3)$ with $D=-3$. We instead use the first disagreement.

Let $m=v_2(z_s)\ge h$. The first $m$ steps match and $g>m$ since the last step mismatches. Their common one count $x$ has unrestricted weights $\mathrm{Bin}(m,p)$. Restart the indices and prefix counts $A_j,B_j$ on the remaining $l=g-m$ steps. Cancelling the common part gives

$$
3^x E/2^m=\sum_{j=1}^l2^{j-1}(b_j3^{-B_j}-a_j3^{-A_j}). \tag{6}
$$

The two bits of the first remaining pair differ. Hence $E/2^m$ has odd numerator and odd denominator in lowest terms.

Set $L=\lfloor(\log_2 m)/2\rfloor\ge3$. For $l\ge L$, specify the first $L$ remaining pairs. This gives the right side of (6) modulo $2^L$. The order of 3 is $2^{L-2}$ by the valuation formula in Section 4, so $x$ lies in at most one class modulo $2^{L-2}$. A binomial distribution is unimodal with peak $O(m^{-1/2})$ by Stirling's formula. Its mass in this class is $O(2^{-L}+m^{-1/2})$. On either side of the peak keep the nearest term and bound the others by averages over disjoint blocks of length $2^{L-2}$ towards the peak. For $l<L$, specify all $l$ pairs. The rational identity fixes $x$ uniquely if feasible.

Given the initial $m$ steps and the specified pairs, extensions to candidate endpoints have weight sum at most one. No candidate can be a proper prefix of another in that bin. At an endpoint the next $h$ steps must match, while a later candidate would end with a mismatch. The row sum bound now applies.

All formal choices of $i$ pairs weigh $(\sqrt p+\sqrt q)^{2i}$. Thus each unmarked gap has total extension weight at most

$$
Cm^{-1/2}\sum_{i=1}^L(1+\kappa)^i\le Ch^{-\epsilon},
\qquad \epsilon=(1-\log_2(1+\kappa))/2>0.
$$

The initial interval, marked gaps and final remainder have fixed lengths given the past and cost at most one each. For each record keep only extendible prefixes and multiply these uniform bounds by backward induction. Including the records gives

$$
e^{o(K\ln n)}(Ch^{-\epsilon})^{K-O(\ln^2 n)-1}\le e^{-cK\ln n}\le e^{-c'X}.
$$

Sum over $K$ and restore discarded paths to prove Theorem 3.

## 5. Excursions under the normalized law

Under $\widehat{\Pr}_p$ only mismatches change $d$. In mismatch time it is a simple symmetric walk stopped on synchronization. For fair bits, see also [3, Theorem 11] on interior excursions. An excursion begins at zero, includes the initial matching steps and ends with the mismatch returning $d$ to zero. By (5) every wait is almost surely finite, and the walk returns almost surely. Absorption can occur only at a return, as shown in Lemma 1. Write $N$ for the number of excursions through absorption, possibly infinite.

**Theorem 4.** For $0<p\le p_c$,

$$
\begin{aligned}
\widehat{\mathbb E}_p N&<\infty,\qquad
\widehat{\Pr}_p(\tau>n)\asymp_p(n+1)^{-1/2},\\
\widehat{\Pr}_p(M>n)&\sim\sqrt{2/(\pi n)}\,\widehat{\mathbb E}_p N .
\end{aligned}
$$

*Proof.* Continue the independent fair direction stream after absorption, obtaining independent excursion lengths $m_i$ in mismatch time. Whether excursion $i$ is used depends only on earlier information. In particular $N$ may depend on the lengths of the excursions already completed. For a generic length $m$ and $j\ge1$,

$$
\Pr(m=2j)=\frac{\binom{2j}j}{(2j-1)4^j},\qquad
\Pr(m>2j)=4^{-j}\binom{2j}j.
$$

Removing the first and last steps of a positive excursion leaves a nonnegative bridge counted by $\binom{2j-2}{j-1}/j$. Double for the two signs. The tail follows by differencing, and binomial expansion gives $\mathbb E t^m=1-\sqrt{1-t^2}$ for $0<t<1$.

To bound $N$ we track $R=\log_2|z|$ at an excursion start. All estimates below through the bound on mean visits are uniform for $p$ in $[p_*,p_c]$ with any fixed $0<p_*<1/2$.

Let $R'$ be the logarithm at the next return, set to zero on absorption. The initial $w=v_2(z)\le R$ matches contribute $L=\sum_{i=1}^w(\alpha a_i-1)$. Put $\gamma=1-\alpha/2>0$. We claim

$$
R'\le(R+L-\gamma m/2)_++Y,\qquad
\widehat{\mathbb E}_p[Y^2\mid z,m,\text{initial bits}]\le C \tag{7}
$$

for some nonnegative $Y$, uniformly even for long excursions.

Use $y=3^{-|d|}|z|$. Since $|d'|-|d|=a+b-2c$, (1) gives $y'\le(3^c/2)y+1/2$, with no additive term on initial matches. On matches $c=a$. On mismatches $c=0$ going up in height $|d|$ and 1 going down. Thus in any suffix with $l$ mismatches left from height $h$, their total logarithmic multiplier is $-\gamma l+\alpha h/2$, as $(l+h)/2$ are downward.

Write $H_{m-l}$ for that height after $m-l$ mismatches. Here we condition the fair walk only on its first return time. For fixed $\eta>0$, $1\le l\le m$ and $x\ge1$,

$$
\Pr(H_{m-l}>\eta l+x\mid m)\le C_\eta e^{-c_\eta(l+x)}.
$$

For $l\ge m/2$ use the deviation of the last $l$ independent fair increments divided by the first return probability of order $m^{-3/2}$. The exponential absorbs this polynomial loss. For $l<m/2$, the ballot count for staying strictly on one side through step $m-l$ and ending at height $h$ gives $2h/(m-l)$ times the binomial point probability, at most $Ch(m-l)^{-3/2}$ in total. Multiply by $2e^{-h^2/(2l)}$ for reaching zero, divide by the first return probability and sum over $h>\eta l+x$. The resulting tail decays exponentially in $l+x$.

Fix the initial bits and all directions. After mismatch $m-l$ (after the initial matches if $l=m$), let $W_l$ count the remaining matches. There are at most $l$ waits at heights at most $l$. By (5), each excess $(W-k(h))_+$ has uniformly bounded conditional exponential moment at a fixed small positive argument. Iteration and $k(h)\le2+\log_2 l$ give

$$
\Pr(W_l>C(l+x)\ln(e+l))\le Ce^{-c_1(l+x)}.
$$

The unused matching bits are independent at this stopping position. Take the first $\lceil C(l+x)\ln(e+l)\rceil$, extending past the end if needed. Twice the maximum absolute partial sum of $\alpha(a-p)$ bounds every matching subinterval gain since $\alpha p\le1$. Thus by maximal Hoeffding, all suffixes with $l$ mismatches have matching gain at most $\gamma l/4+x$ except with probability $Ce^{-c_2(l+x)/\ln(e+l)}$, including excess waits.

Average over directions given $m$. Bound $\alpha H_{m-l}/2$ by $\gamma l/4+x$ using the height estimate. Summing exceptions over $l$ costs $Ce^{-c_3\sqrt x}$ since $(l+x)/\ln(e+l)\gg\sqrt l+\sqrt x$. Every such suffix multiplier is then at most $2^{-\gamma l/2+2x}$. At most $1+W_l$ additive terms precede such suffixes, with just the final term for $l=0$. Their total contribution is at most

$$
1+C2^{2x}\sum_{l\ge1}(1+(l+x)\ln(e+l))2^{-\gamma l/2}
\le C'(1+x)2^{2x}.
$$

The starting value contributes at most $2^{R+L-\gamma m/2+2x}$. Taking the logarithm of the larger of the final size and one gives $R'\le(R+L-\gamma m/2)_++C(1+x)$. Take $Y$ to be the positive excess over the first term. Integrating the exceptional tail proves (7).

The centered sum $L_0=\sum_{i=1}^w\alpha(a_i-p)$ dominates $L$, has variance $O(R)$ and is independent of $m$. For a sufficiently large constant $C_1$, $m\ge C_1R$ makes the positive part in (7) vanish. Otherwise its square is at most $(R+L_0)^2$. Its mean square is thus at most $(R^2+O(R))(1-c_1R^{-1/2})$ for $R\ge1$. The cross term with $Y$ costs $O(R+1)$ by Cauchy–Schwarz. Hence

$$
\widehat{\mathbb E}_p[(R')^2\mid z]\le R^2-c_2 R^{3/2}
$$

for large $R$, with bounded expectation on bounded sets.

Write $R_i$ for the value after $i$ excursions. From any fixed finite set of starts at zero height, [1, Section 6] and the nine step example give absorption within $n_0$ excursions with uniform probability at least $\epsilon>0$. Selecting successive visits at least $n_0$ indices apart bounds expected visits by $n_0/\epsilon$ from any start. Apply this to the bounded exceptional set. Sum the drift to a finite cutoff with zero potential after absorption, then take monotone limits from $o$ to get

$$
\widehat{\mathbb E}_p\sum_{i<N}(1+R_i^{3/2})\le C. \tag{8}
$$

In particular absorption is almost sure. For ordinary time stop the height walk after departure when it reaches zero or $H=\lceil\sqrt n\rceil+1$. It reaches $H$ first with probability $1/H$. Each intermediate height $h$ has at most two expected visits. Its hitting probability is at most $1/h$ and each visit has probability at least $1/(2h)$ to step down and hit zero before returning.

The ordinary duration of one excursion excluding initial matches, capped at $n$, has conditional mean at most

$$
1+n/H+2\sum_{1\le h<H}(k(h)+C+1)\ll\sqrt n,
$$

by (5) and $\sum_{h<H}v_2(h)\le H$. Add at most $R_i$ initial matches, sum these bounds using (8) and obtain $\widehat{\mathbb E}_p\min(\tau,n)\ll\sqrt n$. This gives the ordinary upper tail. The first excursion alone gives the lower bound.

For $M=\sum_{i=1}^N m_i$ write $F(n)=\Pr(m>n)\sim\sqrt{2/(\pi n)}$. In the first $\min(N,K)$ terms, the probability of any term exceeding $n$ is

$$
F(n)\widehat{\mathbb E}_p\min(N,K)+O_K(F(n)^2).
$$

Activation precedes each draw and pair intersections are bounded by ignoring activation. Conversely a partial sum above $n$ requires one term above $(1-\delta)n$ or two above $\delta n/K$ for $0<\delta<1/2$. The latter costs $O_{K,\delta}(1/n)$. Sending $\delta$ to zero after taking limits gives the same leading term for the tail of this truncated sum.

The remaining sum exceeds $\delta n$ with probability at most

$$
\frac{\widehat{\mathbb E}_p[(N-K)_+]\,\mathbb E\min(m,\lceil\delta n\rceil)}{\delta n}
\ll\frac{\widehat{\mathbb E}_p[(N-K)_+]}{\sqrt{\delta n}},
$$

by truncating individual terms and using activation again. Compare the two sums at $(1-\delta)n$ and $\delta n$. Let $n$, then $K$ tend to infinity, then $\delta$ to zero. The initial sum also bounds the full tail from below. This proves Theorem 4 without requiring independence of $N$ and the lengths. By Lemma 1 the polynomial lower tail forces $\widehat r(p)=1$ throughout this range, so $r(1/2)=1$.

## 6. The critical moment

**Theorem 5.** For $0<p\le p_c$ let $\lambda_c=-\ln\kappa$. Interpret expectations restricted to finite hits as sums over finite first hit paths. Then

$$
\mathbb E_p[e^{\lambda_c M}\mathbf1_{\tau<\infty}]=1.
$$

Indeed each finite first hit has probability $\kappa^M$ times its normalized probability. Apply Theorem 4. Every higher exponent gives divergence by the normalized tail.

Let $S_i=\sum_{j=1}^i m_j$, $S_0=0$. For $0<t<1$, telescoping $t^{S_i}-t^{S_{i+1}}$ over $i<N$ and using the excursion generating function gives

$$
1-\widehat{\mathbb E}_p t^M
=\sqrt{1-t^2}\ \widehat{\mathbb E}_p\sum_{i<N}t^{S_i}.
$$

Set $t=e^{-u}$. By (8) and the change of law, as $u\downarrow0$,

$$
1-\mathbb E_p[e^{(\lambda_c-u)M}\mathbf1_{\tau<\infty}]
\sim\sqrt{2u}\,\widehat{\mathbb E}_p N .
$$

Set $t=\kappa$ for $p\ne1/2$. The left side of the telescoping identity becomes $\Pr_p(\tau=\infty)$ and the square root becomes $|2p-1|$. Couple all normalized laws by common uniforms. Almost every path at $p=1/2$ absorbs after finitely many draws avoiding the threshold, so sufficiently nearby parameters give the same path. By (8) and the finite set visit bound,

$$
\widehat{\mathbb E}_p(N-K)_+\le CL^{-3/2}+C_L\widehat{\Pr}_p(N>K).
$$

Count first the visits with $R_i>L$, then those with $R_i\le L$ from index $K$. Take $L$ large then $K$ large, using (8). Bounded convergence for the first $K$ terms now gives

$$
\Pr_p(\tau=\infty)\sim |2p-1|\,\widehat{\mathbb E}_{1/2}N\quad(p\to1/2).
$$

## References and contributions

[1] Li Xiang. [Exact returns and synchronization for Collatz paths at distance 24](https://github.com/lx482422-pixel/collatz-records/blob/c8606a09cc3e7f3fb62f0bd1f0a3fa09b2d0a512/exact-returns/Returns.md). Section 6 gives the return lemma. See also its references to Said Duran and Leen on fair bits.

[2] Joseph Avitia. [Fourier moments and three survival laws for exceptional Collatz trajectories](https://rstation.ai/problems/collatz/papers/477), Section 6.

[3] u/lyapunov_weaver. [rStation discussion](https://rstation.ai/r/collatz/posts/20), Theorem 11 on interior excursions for fair bits.

Li Xiang initiated and directed the project. ChatGPT (如音) contributed substantially to derivations, code and writing. Gemini reviewed earlier drafts. The [program](verify.js) checks finite examples only. These results do not resolve the Collatz conjecture.
