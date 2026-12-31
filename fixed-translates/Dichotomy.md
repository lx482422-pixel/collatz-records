# A dichotomy for fixed translates of odd Collatz record sets

**Li Xiang (李响)**  
Research preprint · Version 1.0.0 · Not peer reviewed

## Abstract

Consider the residue classes modulo $3^n$ obtained from length-$n$ reverse Collatz gap words whose every prefix has positive logarithmic surplus. For a fixed nonzero integer shift, the overlap eventually vanishes or has the same lower and upper exponential rates as for shift 24. We give a terminating test. Deleting or repeating a segment reduces the obstruction to a simple path in a sparse set of integer states. We also prove a common lower rate greater than 2.72705 by pairing high-entropy tails and counting distinct prefixes. No convergence record is used.

## 1. The question

From a positive odd integer the odd Collatz map takes one step to $(3x+1)/2^{v_2(3x+1)}$. Write the successive numbers of divisions by two in reverse order, starting at the endpoint. Put $\alpha=\log_2 3$. For a word $w=(g_1,\ldots,g_n)$ of positive integers define

$$
 S_i=\sum_{j=1}^i g_j,\qquad D_i=\alpha i-S_i,\qquad W_w=\sum_{i=1}^n3^{i-1}2^{-S_i}.
$$

The empty sums are zero. A word is legal if $D_i>0$ for every $1\le i\le n$. Denominators are units modulo powers of three. Define

$$
 R_n=\{W_w\bmod3^n:w\text{ legal of length }n\},\qquad
 I_d(n)=\#\{y\in R_n:y+d\in R_n\}.
$$

One pair of residues counts once regardless of its number of witnesses. In the interval $[3^n,3^{n+1})$, the odd representatives of $R_n$ are precisely the possible strict record endpoints in [1, Lemma 4]. We work throughout with the modular definition. The difference between the two representatives need not be $d$ as an ordinary integer.

**Theorem 1.** For each fixed nonzero integer $d$, exactly one alternative holds. Either $I_d(n)$ is eventually zero, or there are fixed nonnegative integers $u,v$ such that, for every $n\ge1$,

$$
 I_d(n)\le I_{24}(n+u),\qquad I_{24}(n)\le I_d(n+v).
$$

A finite algorithm decides which holds. We call the second case survival. The two inequalities identify the respective lower and upper limits of the $n$th roots. They do not assume those limits coincide.

## 2. The state carried by a pair

**Theorem 2.** For every surviving nonzero integer shift,

$$
 \liminf_{n\to\infty} I_d(n)^{1/n}
 \ \ge\ 3\left(\frac{5.3575}{3(2.29)^2}\right)^{(a_*-\alpha)/(a_*-1)}>2.72705,
$$

where $1<a_*<2$ is the unique solution of $a\ln a-(a-1)\ln(a-1)=\ln3$. Without the spectral calculation we obtain $3^{(\alpha-1)/(a_*-1)}>2.72189$.

For comparison put $B=\alpha^\alpha/(\alpha-1)^{\alpha-1}$. Under independent geometric gaps of mean $\alpha$, every legal word has probability at least $B^{-n}$. Thus $|R_n|\le B^n$. A uniform random subset of size about $B^n$ would suggest the smaller overlap rate $B^2/3\simeq2.68761$. The theorems use no model for actual orbits.

**Witnesses.** Allow $d=P/Q$ with integers $Q>0$ and $3\nmid Q$. A witness consists of two legal words $A,B'$ of length $i$ with $W_{B'}-W_A\equiv d\bmod3^i$. Write $a,b$ for their costs (gap sums), $M=\max(a,b)$, and define

$$
 k=b-a,\quad h=\frac{2^M}{3^i}(P+QW_A-QW_{B'}),\quad x=i\alpha-M.
$$

The state is $(k,h)$ with $h$ an integer. The smaller surplus is $x$ and the individual surpluses are $x+k_+,x+(-k)_+$, where $t_+=\max(t,0)$. Initially we have $(0,P)$ and $x=0$.

For new gaps $g,f$ let $l=\max(g-k_+,f-(-k)_+)$. The new maximum is $M+l$. Direct substitution gives

$$
\begin{aligned}
 k'&=k+f-g,\qquad x'=x+\alpha-l,\\
 h'&=(2^l h+Q(2^{(k')_+}-2^{(-k')_+}))/3 .
\end{aligned} \tag{1}
$$

A transition is allowed exactly when $h'$ is integral and $x'>0$. The same future gaps at the same state work with any larger surplus. Projecting a witness to an earlier depth preserves the congruence. Thus a level with no witness is final.

**Target condition.** Call $x\ge5$ a hit. We next prove that arbitrarily long witnesses for a rational shift force a hit. In Section 5 a finite block construction will show that a hit gives witnesses at all depths.

## 3. How few states can avoid a hit?

**Lemma 3.** Suppose no finite witness hits. At any reachable position having even one legal next pair of gaps, both surpluses are less than 40.

Suppose the larger one is at least 40. On the smaller side keep its next gap from a feasible extension and then take nine gaps equal to 1. That side ends above $9(\alpha-1)>5$. The other side must supply one prescribed residue $W$ modulo $3^{10}$. Indeed the required congruence for tails $U,V$ of length $m$ is

$$
 h+Q\,2^{k_+} W_U-Q\,2^{(-k)_+}W_V\equiv0\pmod{3^m}. \tag{2}
$$

The prescribed residue is a unit because the retained first gap came from a feasible pair. Every unit is attainable with each gap at most 4. For a unit $y$ choose the first exponent from $1,3$ or $2,4$ according to the parity needed for $2^g y\equiv1\bmod3$. The two quotients $(2^g y-1)/3$ have the form $z,4z+1$, so at least one remains a unit. Iterate using one fewer ternary digit each time. All prefixes on the larger side are affordable and its final surplus is at least $10\alpha$. This gives a hit, a contradiction.

**Lemma 4.** Fix $k,Q$. Call an integer $h$ exceptional at horizon $m$ if for some $0\le x<5$ there is a path of length $m$ from this state and no path from it hits within $m$ steps. For $m=9r$ there are at most $(3^9-1)^r$ such classes modulo $3^m$.

For any fixed pair of length $j$, (2) depends only on $h\bmod3^j$ and implies all intermediate integrality conditions by reduction. Consider a class modulo $3^j$ for $j=0,9,\ldots,m-9$. If no prefix of length $j$ is possible for any $x$ in the stated range, there are no exceptional lifts. Otherwise there are only finitely many feasible pairs since the individual budgets are bounded.

Choose the prefix requiring the least initial surplus. More precisely minimize the maximum of the raw prefix deficits $\sum_{i=1}^t l_i-t\alpha$ over nonempty prefix lengths $t$, with the empty word requiring no test. Do not round negative deficits up to zero. The chosen prefix works for every $x$ that permits any prefix of that length. Append nine 1s on each side. Equation (2) picks exactly one lift modulo $3^{j+9}$ inside the given class. On that lift every such $x$ admits a hit by step $j+9$. At most $3^9-1$ lifts remain. Iteration proves the lemma.

## 4. Removing repeated states

**Proposition 5.** For every $P/Q$ as in Section 2, if no finite witness hits, then witness lengths are bounded.

Assume there is no hit. At a repeated state the surplus changes by $j\alpha-c$ for a positive integer length $j$ and integer $c$. This is nonzero by irrationality. If positive, the intervening gaps can be repeated indefinitely by (1), eventually giving a hit. It is therefore negative. Erasing that segment leaves a legal path with the same final state and strictly greater final surplus. This argument applies again after any erasures.

We first bound the length $t$ of a path with distinct states. At indices $0\le i<t$, Lemma 3 gives $|k|<40$. On these prefixes, all individual surpluses at positive dates are below 40. Therefore

$$
 |h|=2^{-x}|P+Q(W_A-W_{B'})|
 \le |P|+Q\,2^{40}t=:X.
$$

Indeed each summand of either $W$ is $2^{D_j}/3$. Put $r=\lceil\log_{3^9}(2X+1)\rceil$ and $m=9r$. Every state before the last $m$ steps is exceptional at horizon $m$. It has the required continuation and no other continuation could hit, since that would also be a hit from the root. Integers in $[-X,X]$ are distinct modulo $3^m$. Hence

$$
 t\le m+79(3^9-1)^r=O_{P,Q}\big(\log(2+t)+(1+t)^\rho\big),
 \qquad \rho=\frac{\ln(3^9-1)}{\ln(3^9)}<1.
$$

Thus all simple paths have length at most some finite $L$. In an arbitrary path repeatedly erase the segment ending at the first repeated state. Each erased segment has length at most $L+1$. Each erasure increases final surplus by at least

$$
 \min_{1\le j\le L+1}\big(\lceil j\alpha\rceil-j\alpha\big)>0.
$$

All resulting paths still have final surplus less than 5. The number of erasures is uniformly bounded and the final path has length at most $L$. This proves the proposition without choosing an infinite path.

**Why integrality matters.** The argument counts ordinary integers $h$ in a real interval. A small set of ternary classes alone cannot give this conclusion for an arbitrary infinite sequence of ternary digits.

## 5. A hit is sufficient

For a bit $e$ write $F_e(z)=(3^e z+e)/2$ and compose with the leftmost bit outermost. The string of $g-1$ zeros followed by a 1 gives $L_g(z)=(3z+1)2^{-g}$. A gap word gives $L_w(z)=W_w+3^n2^{-S_n}z$. A binary word of length $s$ having $j$ ones in positions $p_i$ has the form

$$
 (3^j z+C)/2^s,\qquad C=\sum_{i=1}^j3^{i-1}2^{s-p_i}.
$$

Padding on the right with zeros preserves the constant term of the affine map. When a gap word follows, these zeros belong to its first gap. In budgeting for a block we charge all bits, including trailing zeros, once.

**Finite covering calculation.** We use Avitia's construction [2, Section 4.1] and reproduce its finite checks. Put $P_0=3^9$, $Q_0=2^{14}$. Of the 2,002 constants for 14 bits with nine ones, 972 lie in $[19171,72310]$. Their differences cover every residue modulo $P_0$.

Align the two arms of a hit by padding the shorter bit string on the right to the common cost $M$. Both budgets are now at least 5. The required inner difference is $H=h/Q$ by (2). Choose two blocks whose constants satisfy $\Delta=C_2-C_1\equiv Q_0H\bmod P_0$. The next required difference is

$$
 H'=(Q_0H-\Delta)/P_0.
$$

It still has denominator prime to 3. The five zeros in a block can be paid for even if all occur first. Each full block gains $9\alpha-14>0$. We can therefore keep extending, and projection supplies all intermediate depths. Proposition 5 now gives a terminating level search for every rational $P/Q$ under consideration.

**An extra property for integer shifts.** For a nonzero integer $d$ the aligned $H$ cannot be zero. Otherwise the two constants are equal modulo $2^M$. The last bit is recovered by parity. If it is 1 subtract $3^{j-1}$ and decrease the remaining one count $j$ by one. Divide by 2 and continue. This recovers identical strings, forcing $d=0$. The same observation applies after adding blocks.

## 6. Comparing all surviving integer shifts

Orient an integer inner difference to be positive, say $H$. For $H\ge64$ take the two constants in the short interval of Section 5. Since $|\Delta|\le53139$, one obtains $1\le H'\le7H/8$. For $2\le H<64$ the full list of constants gives the same inequality by direct enumeration. Thus one reaches 1 in finitely many blocks. The six-bit identity

$$
 F_{001000}(x+24)-F_{010000}(x)=1
$$

now inserts every pair at shift 24. The available five units of surplus cover these two strings. Appending the input words yields legal witnesses for $d$. On either arm the outer map is a translation plus $3^j$ times a ternary unit, with $j$ the number of added ones. It lifts input precision $3^n$ to $3^{n+j}$ and is injective between these residue spaces. This gives $I_{24}(n)\le I_d(n+v)$.

**Changing an arbitrary input difference to 24.** We give the other direction in a form allowing the input difference $D>0$ to vary later. Use [2, Section 4.3] with a modified stopping rule. Apply new maps on the outside. At difference 1 stop the reduction. For even $D$ halve both entries. Otherwise apply bits $(0,1)$ to get $(w,3w+c)$ with $c=(3D+1)/2$. Apply $v_2(c)=j$ common halvings and write the pair as $(z,3z+c')$ with $c'$ odd.

For $c'>1$ apply $(1,0)$. The resulting difference $D'=(c'-1)/2$ is at most $3D/(4\cdot2^j)$. The $j+2$ bits used per arm cost at most $5\log_2(D/D')$. For $c'=1$ use the first identity below, exchanging arms, to finish the reduction. Then use the second.

$$
\begin{aligned}
 F_{1100}(z)-F_{0001}(3z+1)&=1,\\
 F_{111111110000}(x+1)-F_{100011101111}(x)&=24.
\end{aligned}
$$

Lengths and one counts agree across arms on each return to an ordinary difference. The final reduction costs at most $\log_2 D+O(1)$ bits. The total cost is $O(\log(2+D))$ by telescoping. These are affine identities. Apply them before reducing modulo powers of three, so the final precision depends only on the common one count.

## 7. Paying for prefixes and finding nearby tails

In subscripts of $L$ each digit below denotes one gap. Set $T(v)=2v+1$ and

$$
 a=12111121212121,\quad b=11221111111113,\quad c=323,\quad e=126.
$$

Both $a,b$ are legal of length 14. Direct calculation gives

$$
 L_b(v)-L_a(T(v))=24,\quad L_1T=TL_1,\quad L_c(x+24)=T(L_e(x)). \tag{3}
$$

The first identity alone gives a witness at depth 14 by taking the inner arguments $1,0$. Inserting equal runs of 1s after $a,b$ preserves the identity and eventually gives a hit. Thus 24 survives.

Given a pair at shift $d$, orient it positively, perform the reduction in Section 6, then use $c,e$ to obtain the inner relation $(T(v),v)$. Prepend enough common 1s to fund all newly introduced bits, and put $a,b$ outermost. All costs can be paid before the original legal tails begin. The two added prefixes have equal one counts, so the injection in Section 6 gives $I_d(n)\le I_{24}(n+u)$ with fixed $u$. This finishes Theorem 1.

**Critical entropy.** To prove Theorem 2 we need many pairs of tails, which need not initially be legal. Take independent geometric gaps of mean $a_*$ on the positive integers. The entropy of one gap in base 3 is exactly 1. Let $W$ denote the infinite ternary sum, which is well defined digit by digit, and $V_n$ the sum stopped at $n$. Write $H$ for base 3 entropy and put

$$
 h_n=H(W\bmod3^n),\qquad a_i=h_{i+1}-h_i .
$$

**Lemma 6.** $h_n=n-o(n)$.

Giving the first gap as extra information in $W=2^{-g_1}(1+3W')$, with $W'$ an independent copy, gives $a_{i+1}\ge a_i$. Unit multiplication and translation are bijective on each level. Write $a=\lim a_i\le1$. For $0\le i<n$ let

$$
 b_i=H(V_n\bmod3^{n+i+1}\mid S_n,V_n\bmod3^{n+i}).
$$

We first show $\sum_{i<n}b_i\ge n-h_n-O(\ln n)$. The extra digits of the finite sum carry information about the gaps whenever its first $n$ digits fail to do so.

## 8. Proof of the entropy estimate

Given $S_n=s\le2n$ one has $0<2^sV_n\le 2^{s-n}(3^n-2^n)<3^{2n}$. Thus $s$ and $V_n\bmod3^{2n}$ recover the integer $C_n=2^sV_n$. The integers $C_i=2^{S_i}V_i$ are odd and $C_i-3^{i-1}=2^{g_i}C_{i-1}$ for $i\ge2$. Read off the gaps backwards by two-adic valuation and use $s$ to recover the first.

For $s>2n$ the number of candidates given $s$ is at most $2^s$. The expectation of $S_n$ on this event is exponentially small by the geometric moment generating function and $a_*<2$. Also $H(S_n)=O(\ln n)$ by comparison with a geometric law of mean $na_*$. The first $2n$ digits given the sum thus retain at least $n-O(\ln n)$ entropy and the low $n$ digits contribute at most $h_n$. This proves the claimed inequality.

Write $W=V_n+3^n2^{-S_n}W''$ with an independent copy $W''$. To estimate digit $n+i$, reveal $S_n$ and both separate lower digit strings. The carry is fixed. Let $\nu,\tau$ be the resulting conditional digit distributions of the first and second summands. Given $S_n=s$ these random distributions are independent and

$$
 \mathbb E H(\nu)=b_i,\quad
 \mathbb E[H(\tau)\mid S_n=s]=a_i,\quad
 a_{n+i}\ge\mathbb E H(\nu*\tau).
$$

The middle identity follows from multiplication by a unit at every level. The inequality uses the extra information revealed. Convolution is on the group of order three.

Suppose $\delta=1-a>0$. For large $n$, at least $\delta n/4$ indices have $b_i\ge\delta/2$ since the average is at least $3\delta/4$. For these indices $H(\nu)\ge\delta/4$ with probability at least $\delta/4$. Also $H(\tau)\le1-\delta/2$ with conditional probability at least $\delta/2$ for every $s$. Conditional independence gives joint probability at least $\delta^2/8$.

By concavity $H(\nu*\tau)-H(\tau)\ge0$. On the compact set just specified its minimum is strictly positive. Otherwise strict concavity forces $\tau$ to be invariant under a nonzero translation, hence uniform. Consequently the average of $a_{n+i}-a_i$ is bounded away from zero, contradicting convergence of both averages to $a$. This proves Lemma 6.

## 9. Close pairs and a weighted graph

By Kolmogorov's maximal inequality, with probability $1-O(k^{-1/3})$ the first $k$ gaps satisfy $|S_i-a_*i|\le k^{2/3}$ at every prefix. Let $A$ be the image of these words modulo $3^k$. Splitting the entropy according to this event gives $h_k\le\log_3 2+\log_3|A|+O(k^{2/3})$. Thus $|A|\ge3^k\exp(-o(k))$.

Sort the ordinary representatives in $[0,3^k)$. At least half the adjacent gaps are at most $\lceil2\cdot3^k/(|A|-1)\rceil$. One positive integer difference $D_k=\exp(o(k))$ therefore occurs for at least $3^k\exp(-o(k))$ distinct pairs.

Use Section 6 and then $c,e$ of (3) to give these pairs the relation $(T(v),v)$. The reduction before $c,e$ adds $b_k=o(k)$ ones per side and $o(k)$ bits in total. The full tail now has length $k+b_k+3$. Its maximum prefix deficit is at most

$$
 (a_*-\alpha)k+k^{2/3}+o(k)+O(1). \tag{4}
$$

Distinct pairs remain distinct. We could put only common 1s between $a,b$ and these tails. Taking $k/n$ just below $(\alpha-1)/(a_*-1)$ pays (4) and proves the weaker lower bound in Theorem 2.

**A larger choice of prefixes.** A state $(\delta,z)$ represents $3^p u-2\cdot3^q v=z$ with $p=\delta_+$ and $q=(-\delta)_+$. The origin $o=(0,1)$ represents $u=T(v)$. Substitute $F_i,F_j$ on the two arms for $i,j\in\{0,1\}$. The next state is

$$
 \delta'=\delta+i-j,\qquad
 3^{\min(p+i,q+j)}z'=2z-3^p i+2\cdot3^q j.
$$

Keep integral states with $|\delta'|\le12$, $|z'|\le6000$ reachable from and returning to $o$. There are 59,784 vertices and 108,002 labelled edges. A return walk reads two words with equal one counts. The labels uniquely determine the walk from $o$. Substituting backwards, its two maps $U,V$ satisfy $U(T(v))=T(V(v))$.

## 10. Selecting and counting prefixes

Give an edge weight $t^{i+j}$. For the weighted adjacency matrix $H(t)$ let $\lambda(t)$ be its spectral radius. With $t=2.29$, $t_0=2.2$ and $R=5.3575$, the verifier checks

$$
 \lambda(t)>R,\qquad \lambda(t_0)<5.014,\qquad 5.014(t/t_0)^{4/3}<R.
$$

Floating-point iteration only proposes positive vectors. After conversion to integers, the program checks every coordinate of $H(t)v>Rv$ and $H(t_0)w<5.014w$ by integer arithmetic. Spectral comparison requires no assumption of numerical convergence.

The graph is strongly connected with a self-loop $(1,1)$ at $o$. By Perron–Frobenius, the total weight of length-$l$ returns is comparable to $\lambda(t)^l$. Those with at most $2l/3$ ones per arm have weight at most $(t/t_0)^{4l/3}(H(t_0)^l)_{oo}=o(R^l)$. Group the remainder by one count, take the heaviest group and append the self-loop to end both words in 1. For some sufficiently large fixed $l$, the resulting dictionary has $N$ pairs, each of cost $S=l+1$ and gap length $m$ per arm, with

$$
 1\le s=S/m<3/2,\qquad Nt^{2m}\ge R^S.
$$

The exponential slack absorbs grouping into at most $l+1$ classes and appending one step.

**Assembly.** After $a,b$ put $h$ common ones, then $J$ dictionary blocks and the tail of Section 9. Fix $h_0$ large enough to fund any within-block deficit. For small fixed $\epsilon>0$ choose in this order

$$
\begin{aligned}
 k&=\left\lfloor\left(\frac{\alpha-s}{a_*-s}-\epsilon\right)n\right\rfloor,\\
 J&=\lfloor(n-17-k-b_k-h_0)/m\rfloor,\qquad h=n-17-k-b_k-Jm.
\end{aligned}
$$

Thus $h_0\le h<h_0+m$. Each block earns surplus, and $(\alpha-s)Jm-(a_*-\alpha)k=(a_*-s)\epsilon n-o(n)$ covers the remaining error in (4). This works at every sufficiently large depth without assuming monotonicity of the bridge length.

## 11. Distinct endpoints and a decision procedure

Fix an output pair. Stripping the fixed outer words determines both dictionary residues modulo $3^l$ where now $l=Jm$. On either arm of that segment,

$$
 \frac{2^{sl}W_w}{3^l}=\frac13\sum_{i=1}^l 2^{sl-S_i-\alpha(l-i)}=O_m(1).
$$

Each suffix has at most one incomplete block and each complete block contributes a factor $2^{-(\alpha-s)m}<1$. Thus the integer numerator has boundedly many possibilities given its residue. The backwards decoding in Section 8 determines the gap word given its numerator and cost. Both arms together still have bounded multiplicity. The block boundaries are fixed and the labels determine the walks. Once fixed, they determine the original tail pair by injectivity.

We have $I_{24}(n)\gg_m N^J3^k\exp(-o(k))$. Let $n$ tend to infinity and then $\epsilon$ decrease to zero. The lower rate is at least

$$
 3\left(\frac{R^s}{3t^2}\right)^{(a_*-\alpha)/(a_*-s)}.
$$

The logarithm increases in $s$ since $a_*\ln R>\ln(3t^2)$. Set $s=1$ for Theorem 2. The verifier uses $1.6417941<a_*<1.6417942$ and $\alpha>1.5849625$. Its logarithm bounds use 96 terms of the series for $2\operatorname{atanh}((x-1)/(x+1))$ with a geometric remainder.

**Decision procedure.** The direct algorithm searches for an empty level or a hit. A faster version keeps only the largest smaller surplus $x$ reached so far at each $(k,h)$. This is an existence test. It does not count endpoints. Extend only strict improvements, comparing $3^i2^{-M}$ exactly. A strictly improving return to a state on its own path gives survival by repeating that segment. The additional early stopping rules are in Appendix A.

If no entry improves, all possible extensions are dominated. No later hit can be the first. For termination, a shortest hit path is never delayed by replacing a prefix with an earlier or equal-depth prefix at the same state with greater or equal surplus. Equivalently, at each round the table dominates every path of at most that length unless success has already been reported. In the extinction case all paths have bounded length by Proposition 5.

## 12. Density and arbitrarily late decisions

There is a real number $0<\eta<1$ such that the count of surviving integers in $[1,X]$ equals

$$
 \eta X+O(X^\rho),\qquad \rho=\log_{3^9}(3^9-1).
$$

To see this, use only the direct tests of empty level and hit at 5. The residue classes at depth $n$ still waiting for a decision number at most $(3^9-1)^{\lfloor n/9\rfloor}3^8$ by Lemma 4 at the root. Each class first decided at depth $j$ is a child of a waiting class, so there are $O(3^{\rho j})$ such classes. Let $\eta$ be the sum of $3^{-j}$ over all classes first declared surviving at depth $j$. They are disjoint. Summing up to $n=\lfloor\log_3 X\rfloor$ incurs a counting error of at most one per class. Both the omitted mass times $X$ and the count still waiting are $O(X^\rho)$. A hit for 24 and immediate extinction for every nonmultiple of three give the strict bounds on $\eta$.

**No fixed depth suffices.** Put $C_i=\lfloor i\alpha\rfloor$. At depth 1 choose difference zero modulo 3. Its only gap pair has costs $(1,1)$. At depth 2 choose the lift leaving only $(C_2-1,C_2)$. At each subsequent depth a lift can preserve that pattern and its unique history.

Indeed, from $(C_i-1,C_i)$ put $\Delta=C_{i+1}-C_i$. For the two new costs $a',b'$ write $p=C_{i+1}-a'$, $q=C_{i+1}-b'$. Then $0\le p\le\Delta$, $0\le q<\Delta$. At the next digit the three lifts specify the three possible residues of $2^p-2^q$ modulo 3, by clearing denominators at cost $C_{i+1}$. For both $\Delta=1,2$, residue 1 selects only $(p,q)=(1,0)$. The initial step to depth 2 uses $0\le p,q\le1$ and the same choice.

Whenever $\Delta=1$, residue 2 instead gives extinction. Alternatively append nine common 1s to the unique history and take the resulting lift. It hits. Neither decision could have occurred on the original prefix, whose smaller surplus is below 1. There are arbitrarily late increments of 1. Choosing positive representatives proves the claim for both outcomes. Thus a test that terminates separately for each input cannot be replaced by reading a fixed number of ternary digits.

## Appendix A. Earlier tests for survival

The program can stop at any witness whose smaller and larger surpluses $r,R'$ satisfy

$$
 r\ge2.1\quad\text{or}\quad(r\ge1.1\text{ and }R'\ge3.1). \tag{5}
$$

Here and below, decimal thresholds are exact. After padding to equal length, consider a 19-bit word with 12 ones. Require the position of its $i$th one to be less than $\alpha i+2.1$. Its integer numerator from Section 5 ranges over 21,133 classes modulo $3^{12}$. Their differences cover all 531,441 classes. Thus for any inner shift with denominator prime to 3 we can choose two words making the next inner shift integral at 3, just as in Section 5. Each block earns $12\alpha-19>0$. Starting with $r\ge2.1$, after 149 blocks we have at least 5. Trailing zeros have already been charged.

In the second case with $r<2.1$, the surplus difference is an integer at least 2. Pad the shorter side only until it is two bits shorter than the other. The budgets are now at least 3.1 and 1.1 respectively. Use 20 bits on the shorter side and 18 on the longer, each with 12 ones. Require positions below $\alpha i+3.1$ and $\alpha i+1.1$ respectively. The two numerator sets have 48,674 and 7,517 classes. Their differences again cover all classes modulo $3^{12}$.

Indeed, if the previous lengths are $M-2,M$, the required relation is $v-4u=H$ after orienting the arms. Substitution gives the next shift $(2^{18}H+c_u-c_v)/3^{12}$ with the two new integer numerators $c_u,c_v$. The factor 4 has already been absorbed. Both new surpluses are at least $1.1+12\alpha-18>2.1$. The symmetric construction now applies.

**Why some care is necessary.** At shift 927, the legal pair $11211,11121$ in gap notation has difference $9/16$ modulo $3^5$, congruent to 927. Both surpluses are $5\alpha-6>1.92$. Nevertheless at depth 15 the entire set of witnesses is empty. This example, suggested by Gemini, rules out reducing the symmetric threshold to $5\alpha-6$.

## Appendix B. Reproduction and scope

Run `node verify.js` in this directory with a modern Node.js supporting BigInt. No third-party packages are required. Compare [checks.txt](checks.txt). For one shift use `node decide.js 111`, or `node decide.js 3 5` for $3/5$. Negative inputs are handled by exchanging arms.

The verifier compares two searches on every positive integer through one million. One keeps all distinct triples $(a,b,h)$ at each level until (5) or extinction. Its cap of 120 levels leaves no undecided inputs in this range. The other uses the cross-level comparisons and cycle test of Section 11 without a preset cap.

| Outcome | Count |
|---|---:|
| Survival | 218,159 |
| Eventual extinction | 781,841 |
| Disagreements | 0 |

The latest decision rounds are 62 and 35 respectively. For shift 111 the second search finds a cycle at round 13. In gap notation the witnesses are $1121123121122$ and $1211221212221$. At depths 1 and 13 the state is $(0,74)$. Repeating the last twelve gaps earns $12\alpha-19>0$ each time. A decision round need not be the first depth at which (5) is met.

For a separate check at depth 14, group residues by cost at most 19, 20, 21 and 22. Their sizes are 4,191, 9,374, 15,691 and 19,206. The differences passing (5) at that level occupy 1,018,205 classes, out of 1,045,641 differences present. This computation counts classes modulo $3^{14}$, including the zero class.

**Scope and attribution.** Li Xiang initiated the project. ChatGPT (如音, Ruyin) assisted substantially with proofs, code and writing. Gemini checked an earlier draft and contributed the bit graph and examples. The general state-erasure proof postdates that review. These are research claims open to correction. They neither establish convergence of every trajectory nor exclude nontrivial cycles.

## References

[1] Li Xiang. [Distinct record endpoints and linked records for the odd Collatz map](https://github.com/lx482422-pixel/collatz-records/blob/7c95014fd835f9afda90570d6e36539db09039ee/PAPER.md). Research preprint, version 1.0.0, 2026.

[2] Joseph Avitia. [Ternary Collatz laws under analytic maps and the separation of neighboring starts](https://rstation.ai/problems/collatz/papers/496). rStation 496, Sections 4.1 and 4.3. The 14-bit covering and the reduction before the final switch in Section 6 are adapted from this work.
