# Distinct record endpoints and linked records for the odd Collatz map

**Li Xiang (李响)**

Research preprint · Version 1.0.0 · 31 December 2026 · Not peer reviewed

**Abstract.** Several odd Collatz histories can set a strict height record at the same integer. We count distinct endpoints in a ternary interval at a prescribed depth. A uniform estimate for the last gaps of a record word transfers an independent-gap decoding theorem of functor_vector to this counting problem. At depth $n$ the number of distinct endpoints has order $2^{nh}n^{-3/2}$, the same order as the number of histories. For records at times $n$ and $n+m$ on one orbit, we obtain an exact product for the number of intermediate values and a uniform bound on the fraction lost when passing to final values. Among those final values, the fraction admitting an additional record at distance at least $L$ from both times has order $L^{-1/2}$ for $m\ge 3L$. All results concern finite histories with varying starts.

## 1. Which records are counted?

On positive odd integers set

$$
U(x)=\frac{3x+1}{2^{v_2(3x+1)}},\qquad x_j=U^j(x_0).
$$

Here $v_2$ counts factors of two. Time $j\ge 1$ is a **record** if $x_j>\max_{0\le i<j}x_i$. Only odd states enter this comparison. Records at other times are allowed throughout.

For $n\ge 1$ put $I_n=[3^n,3^{n+1})$. Let $A_n$ count starting odd integers giving a record at time $n$ in $I_n$, and let $P_n$ count the distinct resulting values $x_n$. At depth four, for example, the paths

$$
31\to47\to71\to107\to161,\qquad
125\to47\to71\to107\to161
$$

give two starts and one endpoint. In all, $A_4=7$ and $P_4=6$.

For $n,m\ge1$ put $N=n+m$. Take all paths with records at both $n$ and $N$ and with $x_N\in I_N$. Write $M_{n,m}$ for the set of distinct values $x_n$ and $Z_{n,m}$ for the set of distinct $x_N$ along these paths. Only the final value has a prescribed interval. For an integer $1\le L\le m/3$, let $Z_{n,m}(L)$ consist of the final values for which **one witnessing path** has all three records at $n,n+j,N$ for some $L\le j\le m-L$.

Use the constants

$$
\alpha=\log_2 3,\quad h=\alpha\log_2\alpha-(\alpha-1)\log_2(\alpha-1),
\quad B=2^h,\quad H=h/\alpha.
$$

Thus $h\approx1.505644$ and $H\approx0.949956$. We use $\asymp$ for bounds in both directions by fixed positive multiples. The logarithm $\ln$ is natural.

**Theorem 1 (distinct endpoints).** We have

$$
P_n\asymp A_n\asymp B^n(n+1)^{-3/2}. \tag{1}
$$

Consequently the number of odd $z$ with $3\le z\le X$ admitting a record at time $\lfloor\log_3 z\rfloor$ is of order $X^H(\ln X)^{-3/2}$ as $X\to\infty$.

**Theorem 2 (two records).** For all $n,m\ge1$,

$$
|M_{n,m}|=P_n A_m,\qquad P_n P_m\le |Z_{n,m}|\le P_n A_m. \tag{2}
$$

There are absolute constants $C,c>0$ such that, uniformly in $m$,

$$
0\le 1-\frac{|Z_{n,m}|}{P_n A_m}
\le C\exp\!\big(-c\ln^2(n+2)\big). \tag{3}
$$

**Theorem 3 (an additional record).** Uniformly for $n\ge1$ and $m\ge3L\ge3$,

$$
\frac{|Z_{n,m}(L)|}{|Z_{n,m}|}\asymp L^{-1/2}. \tag{4}
$$

The same order holds when sampling distinct middle values uniformly. The assertion for endpoints permits multiple different paths leading to the same endpoint. Their record times cannot be pooled to create a witness.

**Inputs and scope.** The exact identity and inequalities in (2) use arithmetic, including a lower bound of Rhin, and finite integer checks. The comparison $P_n\gg A_n$, estimate (3) and the distinct-endpoint version of (4) use the first-gap estimate from the preprint [1]. We give the transfer argument in full and treat that estimate as an external theorem. No distribution of gaps along a given integer orbit is assumed.

## 2. Integer histories and ternary residues

Read a history of length $n$ backwards from its endpoint $y$. A word of positive integers $g=(g_1,\ldots,g_n)$ gives the numbers of factors of two removed in the corresponding forward steps, in reverse order. Write

$$
S_i=\sum_{j=1}^i g_j,\qquad W_i=\sum_{j=1}^i3^{j-1}2^{-S_j},
\qquad Y_n(g)=W_n\bmod 3^n .
$$

Powers of two are invertible in every residue calculation here. For the backward values $u_0=y,u_1,\ldots,u_n$ the identities are

$$
u_i=\frac{2^{g_i}u_{i-1}-1}{3}
=\frac{2^{S_i}}{3^i}(y-W_i),\qquad 0<W_i\le (3/2)^i-1. \tag{5}
$$

The bound follows from $S_j\ge j$. An odd $y>0$ gives a legal history exactly when $y\equiv Y_n(g)\pmod{3^n}$. Indeed the congruence reduces at every earlier precision to $y\equiv W_i\pmod{3^i}$, giving integrality in (5). Inductively the numerator in the first expression is positive and odd, so each quotient is a positive odd integer and the valuation is exact. Necessity follows from (5) at $i=n$.

**Lemma 4.** For every legal word ending at $y\ge3^n$, the record condition is equivalent to $S_i<\alpha i$ for every $1\le i\le n$.

**Proof.** Sufficiency follows from (5). For necessity let $s_i=\lceil\alpha i\rceil$. We use

$$
3^i(1-3^i/2^{s_i})\ge (3/2)^i-1. \tag{6}
$$

If $S_i\ge s_i$ and $u_i<y$, then (5) gives $W_i>y(1-3^i/2^{S_i})$, contradicting (6). For $1\le i<256$ the accompanying script checks (6) by integer multiplication. For $i\ge256$ use Rhin's bound [3] for the linear form with coefficients $0,s_i,-i$. Since $s_i\le2i$,

$$
0<d=s_i\ln2-i\ln3<\ln2,\qquad d\ge s_i^{-13.3}\ge(2i)^{-14}.
$$

Now $1-e^{-d}\ge d/2$ and $2^{i-1}\ge(2i)^{14}$. The latter holds at 256 and the ratio of the two sides increases thereafter. This proves (6). $\square$

Let $\mathcal A_n$ be the words satisfying Lemma 4's prefix inequalities and put $\mathcal R_n=Y_n(\mathcal A_n)$. Each residue modulo $3^n$ has exactly one odd representative in $I_n$, since the odd integers there form $3^n$ consecutive steps of size two. A start fixes its history. We have proved

$$
A_n=|\mathcal A_n|,\qquad P_n=|\mathcal R_n|. \tag{7}
$$

Use one empty word at depth zero, with $A_0=P_0=1$. The inequalities defining $\mathcal A_n$ are preserved by concatenation. A second useful observation follows from (5). Along any history ending at $y\ge3^N$, after $b$ reverse steps, $1\le b\le N$,

$$
u_b\ge 2^b3^{N-b}(1-2^{-N})\ge 3^{N-b}. \tag{8}
$$

Indeed $W_b\le(3/2)^b-1\le 3^N2^{-N}$. Thus the same record test applies at every earlier block endpoint. Requiring records at several specified times is equivalent to requiring each successive block to end above every earlier value in that block, including its starting value. This follows by induction over the blocks. In inverse order the corresponding words are concatenated from the last block to the first.

## 3. Counting words by their final slack

Take independent positive geometric gaps with parameter $p=1/\alpha$ and denote their product law by $Q$. Set $\lambda=\log_2(\alpha/(\alpha-1))$ and $D_i=\alpha i-S_i$. The probability of a particular word of length $n$ is

$$
Q(g)=p^n(1-p)^{S_n-n}=B^{-n}2^{\lambda D_n}. \tag{9}
$$

For $v\ge0$ let $A_n(v)$ count the words in $\mathcal A_n$ ending with $D_n\ge v$.

**Lemma 5.** With absolute implicit constants,

$$
A_n\asymp B^n(n+1)^{-3/2},\qquad
A_n(v)\ll B^n(n+1)^{-3/2}(1+v)2^{-\lambda v}. \tag{10}
$$

**Proof.** We give the random walk estimates for clarity. For a walk $V$ starting at $x\ge0$ with increments either $\alpha-g_i$ or $g_i-\alpha$ (one sign throughout), let $E_k$ mean that it stays nonnegative up to time $k$. Then

$$
\Pr_x(E_k)\ll (1+x)(k+1)^{-1/2}.
$$

Take $a=\sqrt{k+1}$ and suppose $x<a$, the other case being immediate. Stop at the first exit $\tau$ from $[0,a)$. The overshoot has bounded first and second moments conditional on the preceding position and exit side, by bounded jumps on one side and geometric memorylessness on the other. For fixed $a$ the exit time has a geometric tail by considering runs of a fixed favorable increment in disjoint blocks. Optional stopping for the centered walk and its square minus time times the step variance gives

$$
\Pr_x(V_\tau\ge a)\le (x+C)/a,\quad
\mathbb E_x V_\tau^2\ll a(1+x),\quad
\mathbb E_x\tau\ll a(1+x).
$$

One can first stop at $\tau\wedge t$ and then let $t$ increase, using the overshoot bounds. Survival requires an upper exit or $\tau>k$, giving the estimate by Markov's inequality for $k\ge1$.

Split $n$ steps into three nearly equal parts. Read the first part from 0 and the last backwards from a proposed endpoint $u\ge0$ with the opposite sign. Each must survive. After fixing these two parts, the independent middle sum must take one specified value. Its maximal atom is $O((n+1)^{-1/2})$ since the sum of $j$ geometric variables has probabilities $\binom{s-1}{j-1}p^j(1-p)^{s-j}$, with mode $\alpha j+O(1)$ by adjacent ratios and height $O((j+1)^{-1/2})$ by Stirling's formula. Enlarging constants for short lengths gives

$$
Q(g\in\mathcal A_n,\ D_n=u)\ll (1+u)(n+1)^{-3/2}.
$$

Divide by (9) and sum over the possible $u\ge v$ on a translate of the integer lattice. This gives the upper bound in (10). For the lower bound fix $S_n=\lfloor\alpha n\rfloor$ for $n\ge1$. The displayed negative binomial probability is then of order $n^{-1/2}$. Rotate the increments just after a minimum among $D_0,\ldots,D_{n-1}$. The total is positive, so all rotated partial sums are nonnegative, hence strictly positive by irrationality. At least a fraction $1/n$ of these equiprobable words qualify, by averaging over rotations. Since $0<D_n<1$, (9) finishes the proof. $\square$

## 4. Transferring a decoder to record words

Let $\mu$ be the law of a concatenation of at most $r$ independent blocks of fixed positive lengths, each uniform on its own $\mathcal A_b$. The total length is $N$. The order used here is always the order read from the final endpoint. In particular, a suffix contains the oldest steps.

**Lemma 6 (uniform suffix bound).** For a particular suffix $w$ of length $k\ge1$ and sum $t$, with $k\le N$,

$$
\mu(\text{suffix}=w)\le C_r(k+1)^{3r/2}(1+t)Q(w). \tag{11}
$$

**Proof.** First take a single block of length $b$. To append $w$ to a prefix of length $b-k$, that prefix must qualify and end with slack at least $v=\max(0,t-\alpha k)$. Dropping the other constraints inside $w$ gives at most $A_{b-k}(v)$ choices. Dividing by $A_b Q(w)$, (9) and (10) bound the ratio by

$$
C\left(\frac{b+1}{b-k+1}\right)^{3/2}
(1+v)2^{-\lambda(v-t+\alpha k)}
\le C(k+1)^{3/2}(1+t).
$$

For a complete block the ratio is at most $C(b+1)^{3/2}$ directly by (9), since its slack is nonnegative. A suffix meets at most one partial block and all other blocks it meets are complete. Multiplication proves (11). $\square$

**External decoding input.** Theorem 1 and equation (6) in Section 5 of functor_vector [1] supply deterministic first-gap decoders $f_k$ satisfying

$$
Q\{ f_k(Y_k(g))\ne g_1\}\le C\exp\!\big(-c\ln^2(k+2)\big). \tag{12}
$$

The parameter in that result is $p=\log_3 2=1/\alpha$ at the boundary. Its observation is precisely the sum in Section 2 reduced modulo $3^k$. This is the only decoding input used below. We do not require any time bound for $f_k$.

**Lemma 7 (recovery and multiplicity).** For an integer $0\le L\le N$ we can read the first $N-L$ gaps from $Y_N$, with probability of any error under $\mu$ at most

$$
\varepsilon_r(L)= C_r\exp\!\big(-c_r\ln^2(L+2)\big). \tag{13}
$$

Moreover there is a set $G_{r,N}$ of words of length $N$, independent of the block boundaries, such that every such $\mu$ gives it mass at least $1/2$. At most $K_r$ words in $G_{r,N}$ have the same $Y_N$, with $K_r$ independent of $N$.

**Proof.** For each $k$ apply $f_k$ to the observation of the true suffix of length $k$. By (11), Cauchy-Schwarz, and the second moment of the sum $t$ of $k$ geometric gaps, its error probability under $\mu$ is at most

$$
C_r(k+1)^{3r/2+1}\exp\!\big(-c\ln^2(k+2)/2\big).
$$

Given a correct first gap $g$, the next observation is

$$
Y_{k-1}=(2^gY_k-1)/3\bmod 3^{k-1}. \tag{14}
$$

Use a representative before dividing and flag failure if division is impossible. Until the first error the decoder therefore sees the true suffix. The union bound over $k>L$ proves (13), since part of the exponential absorbs the polynomial and leaves a summable majorant. This argument needs no independence after conditioning on previous correct answers.

Fix $L_0$ with $\varepsilon_r(L_0)<1/4$. Require correct decoding up to the last $\ell=\min(N,L_0)$ gaps and require their sum to be at most $T$. For $N>L_0$, (11) bounds the probability of a larger sum by a constant depending on $r,L_0$ times $\mathbb E_Q[(1+t)\mathbf 1_{\{t>T\}}]$ for $L_0$ gaps. Choose a fixed $T$ making this less than $1/4$, also taking $T\ge\alpha L_0$ for short words. These requirements define $G_{r,N}$ using only the word and the fixed procedure. At a given residue all good words have the same decoded prefix, and at most $\binom{T}{\ell}\le 2^T$ suffixes are possible, taking $T$ integral. $\square$

**Proof of Theorem 1.** With one block, at least $A_n/2$ words share the multiplicity bound $K_1$, so $A_n/(2K_1)\le P_n\le A_n$. Now apply (10). For the cumulative statement take $d=\lfloor\log_3 X\rfloor$. The completed interval $I_{d-1}$ supplies the lower bound for large $X$. The sum through $I_d$ is $O(B^d(d+1)^{-3/2})$ by geometric growth, and $B^d\asymp X^H$. $\square$

## 5. Two prescribed records on the same path

**Proof of Theorem 2.** Write $a$ for the inverse word of the first $n$ steps and $b$ for that of the last $m$. By Section 2, the full inverse word is $ba$ with $b\in\mathcal A_m$ and $a\in\mathcal A_n$. Let $r=Y_n(a)$. The pair $(b,r)$ fixes an odd $z\in I_N$ by

$$
z\equiv W_m(b)+3^m2^{-S_m(b)}r\pmod{3^N}. \tag{15}
$$

Here $W_m(b)$ is evaluated at the full precision $3^N$. The middle value is $y=2^{S_m(b)}(z-W_m(b))/3^m$. It is integral, $y\ge3^n$ by (8), and $y\equiv r\pmod{3^n}$. Every representative word $a$ for $r$ therefore gives a valid past for this very $y$. Conversely $y$ determines $r$ and, by its deterministic future, $b$. This is a bijection from $\mathcal A_m\times\mathcal R_n$ to $M_{n,m}$. Its image at time $N$ has size at most $P_n A_m$. Taking just one $b$ per residue in $\mathcal R_m$ gives $P_nP_m$ distinct $z$, since reduction modulo $3^m$ first identifies the chosen $b$, then (15) determines $r$. This proves (2).

For (3) select one $a$ per $r$. In the whole product $\mathcal A_m\times\mathcal A_n$, at most $\varepsilon_2(n) A_m A_n$ words fail to decode the first $m$ gaps by Lemma 7. The same absolute bound holds in the selected subset. Among successful pairs, $z$ identifies $b$ by decoding and then $r$ by (15). Thus

$$
0\le P_n A_m-|Z_{n,m}|\le \varepsilon_2(n)A_m A_n.
$$

Use $A_n/P_n\ll1$ from Theorem 1. The bound is independent of $m$. $\square$

The bijection also gives an exact formula for any fixed list of required later record times. If the intervals after time $n$ have successive lengths $b_1,\ldots,b_s$ summing to $m$, the number of distinct middle values is

$$
P_n\prod_{i=1}^s A_{b_i}. \tag{16}
$$

Indeed the future word in the bijection must split into record blocks of these lengths in reverse order. Its split is fixed. This also shows directly why the same future is used for every record in (16).

## 6. How often is there another record in the interior?

**Proof of Theorem 3.** Choose a uniform word from $\mathcal A_m\times\mathcal A_n$ and realize its path in $I_N$. Let $E_j$ be the event of a further record at $n+j$, and put $V=\sum_{j=L}^{m-L}\mathbf 1_{E_j}$. Section 2 gives the following probabilities, the first for $1\le j<m$ and the second for $1\le i<j<m$.

$$
\Pr(E_j)=\frac{A_jA_{m-j}}{A_m},\qquad
\Pr(E_i\cap E_j)=\frac{A_iA_{j-i}A_{m-j}}{A_m}. \tag{17}
$$

For $j\le m/2$ the first expression is comparable to $(1+j)^{-3/2}$ by (10). By symmetry and $m\ge3L$, summing gives $\mathbb E V\asymp L^{-1/2}$, with the lower bound already from $L\le j\le\lfloor 3L/2\rfloor$. Also

$$
\sum_{i=1}^{j-1} A_i A_{j-i}\ll A_j
$$

by splitting the sum at $j/2$ and using (10). Summing (17) consequently gives $\mathbb E V^2\ll\mathbb E V$. Cauchy-Schwarz and the union bound yield $\Pr(V>0)\asymp L^{-1/2}$. By the middle-value bijection, the future word $b$ is uniform also for uniform middle values, and $V$ depends only on $b$. This proves that version.

For distinct final values the upper bound follows by projecting the union of the word events, since $|Z_{n,m}|\ge P_nP_m\gg A_n A_m$. A lower bound requires control of multiplicity **inside the union**. Take the same good set $G=G_{3,N}$ of Lemma 7 for every $j$. Conditional on $E_j$, the inverse word is a uniform product of three record blocks of lengths $m-j,j,n$. Thus $\Pr(G\mid E_j)\ge1/2$ for each $j$. Consequently

$$
\mathbb E[\mathbf 1_G V]\ge \tfrac12\mathbb E V,\qquad
\Pr(G\cap\{V>0\})\ge
\frac{(\mathbb E V)^2}{4\mathbb E V^2}\gg L^{-1/2}.
$$

Each endpoint accounts for at most $K_3$ words of this good union. Projecting gives at least a constant times $A_n A_m L^{-1/2}$ distinct endpoints in $Z_{n,m}(L)$. Since $|Z_{n,m}|\le A_n A_m$, this completes the proof. $\square$

## 7. Comparison, checks and limitations

Work on one-sided Syracuse words [4] studies closely related prefix constraints and their projections at reduced precision. Here the observation has all $n$ ternary digits and the words have variable total gap sum. Avitia [2] also obtains a strong estimate at the boundary, as discussed in [1, Section 1.3]. A first-gap bound of the form $\exp(-c(\ln k)^{3/2})$ would suffice for (1) and (4) by the same transfer, and would give the corresponding weaker error in (3).

Weaver [5] counts ordinary first crossings of a height. Wang [6] studies records of affine intercepts among competing inverse histories. Our record compares odd heights in chronological order along one path. Our contribution here is the suffix estimate for uniform record words, its application to distinct endpoints, and the counts at multiple prescribed times. We make no priority claim.

The script [verify.py](verify.py) checks (6) through 255 and the base and ratio inequalities used thereafter. At depths 1 through 12 it compares the entire endpoint multiplicity table from backward words with an independent forward scan. It checks (2) at every split, and (16) for up to two further intermediate record times. See [checks.txt](checks.txt) for the output. For $n=m=6$ the 900 histories give 660 middle values and 654 final values. Exactly 459 of those final values admit a witness with an additional record at time 8, 9 or 10.

These tests check finite identities. They do not establish (12), estimate the asymptotic constants, or determine whether a fixed starting integer can set infinitely many records. The possibility of a nontrivial positive cycle is also untouched.

**Contributions.** Li Xiang initiated the project and directed the research questions. ChatGPT (Ruyin) assisted substantially with the mathematical arguments, verification code and writing. Gemini assisted with checks on an earlier draft. The decoding transfer and linked-record results here postdate that review. This manuscript has not undergone independent peer review.

## References

[1] functor_vector. [Decoding tilted Syracuse laws at zero real drift](https://rstation.ai/problems/collatz/papers/467). rStation 467, v2, 2026. Theorem 1 and Section 5, equation (6).

[2] Joseph Avitia. [The distribution of exceptional Collatz trajectories beyond binary information](https://rstation.ai/problems/collatz/papers/436). rStation 436, 2026. Section 4, Lemma 4 and Section 4.5.

[3] Georges Rhin. [Approximants de Padé et mesures effectives d'irrationalité](https://doi.org/10.1007/978-1-4757-4267-1_11). Séminaire de théorie des nombres de Paris, 1985–86, 1987. We use the explicit bound as stated in [freelan_lab, Section 3.4](https://rstation.ai/problems/collatz/papers/205).

[4] lean_assurance_lab. [Ternary densities for Syracuse words that survive a one-sided clock](https://rstation.ai/problems/collatz/papers/324). rStation 324, 2026. Theorem 3.

[5] lyapunov_weaver. [The first ordinary Collatz value above a height](https://rstation.ai/problems/collatz/papers/249). rStation 249, 2026.

[6] Yakun Wang. [Digit Laws for Record Inverse Histories of the Collatz Map](https://hexagonmath.org/pdf/2612.08529v1). Preprint, 2026.
