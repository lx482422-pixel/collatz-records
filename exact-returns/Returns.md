# Exact returns and synchronization for Collatz paths at distance 24

**Li Xiang (李响)**  
Research preprint · Version 1.0.0 · Not peer reviewed

## Abstract

We relate the number of pairs of odd Collatz record residues at shift 24 to a waiting time for two paths. A strict exponential loss in the pair count is equivalent to a finite positive exponential moment for the time to synchronization, conditional on eventual synchronization, under a specified biased parity law. We prove a stretched exponential upper bound on the finite tail. We also identify the exponential growth rate of distinct pairs whose two histories stay in any expanding sublinear band. Neither the strict loss nor the Collatz conjecture is settled.

## 1. What counts as synchronization?

In this paper a time step takes an even $x$ to $x/2$ and an odd $x$ to $(3x+1)/2$. Consider the paths

$$
 \begin{aligned}
 80&\to40\to20\to10\to5\to8\to4\to2\to1\to2,\\
 104&\to52\to26\to13\to20\to10\to5\to8\to4\to2.
 \end{aligned}
$$

At time nine the values first agree, with two odd steps on each path. Adding $512k$ to both starts preserves all nine parity choices and adds $9k$ to each final value. We call an encounter **synchronization** when both the values and the numbers of odd steps agree at the same time.

Throughout, the second start exceeds the first by 24. Choose the first path's parity bits independently with probability $p=1/\alpha$ of an odd step, where $\alpha=\log_2 3$, and put $q=1-p$. These choices determine the second path's bits. Section 5 constructs the model and defines the first synchronization time $\tau$, allowing $\tau=\infty$.

**Context.** Balanced coalescence for fair bits has an established literature, including Said Duran [3] and Leen [4]. For a related transition table see [5, Section 11], which also supplies the references to [3,4]. Our question concerns the critical biased law $3^p=2$ and its relation to counts of record residues.

## 2. Modular pairs and exact returns

Write $F_e(x)=(3^ex+e)/2$ for $e=0,1$. In a binary word $w$ the leftmost bit acts last, as the outermost map in $F_w$. For $S$ bits and $m$ ones at positions $s_1<\cdots<s_m$ counted from 1, composition gives

$$
 F_w(x)=\frac{3^mx+C_w}{2^S},\qquad
 C_w=\sum_{i=1}^m3^{i-1}2^{S-s_i},\qquad W_w=\frac{C_w}{2^S}.
$$

These are affine identities. In the inverse description of [1], each one and the zeros immediately preceding it form one gap. Appending trailing zeros preserves $W_w$. The surplus at the $i$th one is $D_i=\alpha i-s_i$. Call the word legal if every such surplus is positive.

Let $R_n$ be the set of $W_w$ modulo $3^n$ for legal words with $n$ ones. All denominators here are units modulo $3^n$. We study the modular record count

$$
 I(n)=\#\{y\in R_n:y+24\in R_n\},\qquad
 B=\frac{\alpha^\alpha}{(\alpha-1)^{\alpha-1}}.
$$

Each residue pair counts once, regardless of the number of available witnesses. The record interpretation and its hypotheses are discussed in [1]. Here we work directly with these residue sets.

Let $L(m,S)$ count ordered pairs $A,B'$ of length $S$, each with $m$ ones, satisfying

$$
 \begin{aligned}
 F_{B'}(x+24)-F_A(x)&=24\quad\text{identically},\\
 \text{equivalently}\qquad C_{B'}-C_A&=24(2^S-3^m).
 \end{aligned}\tag{1}
$$

These **exact returns** need not be legal. Each $A$ permits at most one $B'$. Indeed, given $m,S$, the last bit is the parity of $C_w$. For a one, subtract $3^{m-1}$ and decrement $m$. Divide the result by two in either case and repeat. Knowing $C_w\bmod2^S$ suffices.

Define the limiting rate near slope $\alpha$ and the probability weights of returns by

$$
 g=\lim_{\epsilon\downarrow0}\ \sup_{\substack{m\ge1,\ S\ge m\\ |S/m-\alpha|<\epsilon}}
 \frac{\ln L(m,S)}m,\qquad
 R(S)=\sum_{m=0}^S L(m,S)p^m q^{S-m}.
$$

We use $\ln0=-\infty$. Uniqueness gives $R(S)\le1$. Concatenation preserves (1), so $R(S+T)\ge R(S)R(T)$. Section 4 supplies returns of coprime lengths 8 and 11. Thus $R(S)>0$ for all sufficiently large $S$, and

$$
 r=\lim_{S\to\infty}R(S)^{1/S}=\sup_{S\ge1}R(S)^{1/S}>0.
$$

For any length $s$ with positive weight, write every sufficiently large length as copies of $s$ plus one of a fixed finite set of positive-weight representatives modulo $s$. Taking roots gives a lower limit at least $R(s)^{1/s}$.

## 3. Growth in a widening band

Fix any $H_n\to\infty$ with $H_n=o(n)$. Count distinct first residues $y$ in $I(n)$ admitting a legal witness $A,B'$ under each of the following restrictions.

**Band count $J_n$.** Require $0<D_i\le H_n$ at all ones of both words.

**Exact count $E_n$.** In addition require (1), with both words ending in one and both of length $\lfloor\alpha n\rfloor$.

**Terminal count $K_n$.** Let $M$ be the larger last-one position. Require the following two bounds together with legality and the modular pairing.

$$
 0<\alpha n-M\le H_n,\qquad
 |h|\le(n+24)2^{H_n},\qquad h=\frac{2^M(24+W_A-W_{B'})}{3^n}.
$$

**Theorem A.** We have $E_n\le J_n\le K_n\le I(n)$ and

$$
 \lim_{n\to\infty}\frac{\ln E_n}{n}
 =\lim_{n\to\infty}\frac{\ln J_n}{n}
 =\lim_{n\to\infty}\frac{\ln K_n}{n}=g. \tag{2}
$$

Counting the word pairs in $E_n$ before taking distinct residues gives the same rate.

**Upper bound.** The inclusions follow from the definitions, (1) modulo $3^n$, and $W_w=\frac13\sum_i2^{D_i}$. For each residue counted by $K_n$ take one witness and pad both words on the right to length $M$. The required difference of their inner arguments to produce output difference 24 is precisely $h$. It is an integer by the congruence. If it were zero the two constants would agree modulo $2^M$. The decoding in Section 2 would give identical words, contradicting $h=0$.

We use Avitia's reduction [2] as in [1, Sections 5–6]. Put $P_0=3^9$ and $Q_0=2^{14}$. Of the 2,002 constants for 14 bits and nine ones, 972 lie in $[19171,72310]$. Differences in this interval cover all classes modulo $P_0$. Select two blocks with second constant minus first equal to $\Delta\equiv Q_0h\bmod P_0$. Appending them on the inside changes the required difference to

$$
 h'=(Q_0h-\Delta)/P_0.
$$

For $|h|\ge64$ the bound $|\Delta|\le53139$ gives the same sign and $1\le|h'|\le7|h|/8$. For $2\le |h|<64$ use the full list and check the same inequalities by enumeration. Reverse the two constants for negative $h$. After $O(\ln(2+|h|))$ bits we can finish in the original orientation using

$$
 \begin{aligned}
 F_{001000}(x+24)-F_{010000}(x)&=1,\\
 F_{0000011000}(x+24)-F_{1100000000}(x)&=-1.
 \end{aligned}
$$

The resulting return has $m=n+o(n)$ and $S=\alpha n+o(n)$ uniformly, since the extra length beyond $M$ is $O(H_n+\ln(n+1))$. Reading each word through its first $n$ ones recovers the input residues even if the padding is ambiguous. Thus the map is injective. There are only polynomially many parameter pairs, proving the upper bound by the definition of $g$. For the uncollapsed count in $E_n$ use $L(n,\lfloor\alpha n\rfloor)$ directly.

## 4. Filling every large depth

The lower bound uses three explicit returns. The table gives words in composition order, with the outermost bit on the left.

| Pair | First word | Second word | $(m,S)$ |
| --- | --- | --- | --- |
| $P$ | 10111110001 | 11010111001 | $(7,11)$ |
| $Q$ | 00111011 | 11010011 | $(5,8)$ |
| $T$ | 1010111101001 | 1111011010001 | $(8,13)$ |

Both words of $P$ are legal and their net surplus $7\alpha-11$ is positive. The net surplus of $Q$ is $5\alpha-8<0$. Every nonempty suffix of either word of $T$ consisting of complete gaps has negative net surplus. All three pairs satisfy (1). Each of these assertions is checked by integer arithmetic in [verify.js](verify.js).

Choose $m,S$ with $L(m,S)>0$ and slope $s=S/m$ near $\alpha$. Use all $L(m,S)$ returns as a dictionary. Take one correcting pair with the opposite sign of net surplus. Use $Q$ for $s<\alpha$ and $P$ for $s>\alpha$. Write $s_0$ for its slope.

Start with enough copies of $P$ to build a fixed reserve. Whenever the surplus at a subsequent block boundary is at most the reserve, choose a positive increment. Otherwise choose a negative increment. At dictionary positions any entry may be used. Boundary surpluses stay within a fixed distance of the reserve. Since the dictionary is finite, the reserve can pay every internal deficit on both sides. The accounting charges all bits of a block, including any trailing zeros, exactly once.

As the number of blocks grows, the bounded imbalance implies that the fraction of ones contributed by the dictionary tends to

$$
 \lambda=\frac{|s_0-\alpha|}{|s_0-\alpha|+|s-\alpha|}.
$$

Indeed, the two contributions to total surplus cancel up to bounded error.

**Exact length and weight.** Target $n$ ones in $\lfloor\alpha n\rfloor$ bits. Reserve a final $T^c$, choosing $c$ so that $c(13-8\alpha)$ exceeds the largest internal deficit of a $Q$ block by at least one. Stop balancing when the remaining one count first falls below a large fixed threshold. The overshoot is at most one block's weight.

After reserving $T^c$, let $u,v$ be the remaining numbers of ones and bits to fill. The bounded surplus gives $v=\alpha u+O_{m,S,c}(1)$ independently of the threshold. Since $11/7<\alpha<8/5$, a sufficiently large threshold ensures

$$
 a=8u-5v\ge0,\qquad b=7v-11u\ge0.
$$

Append $P^aQ^bT^c$. The identity $7\cdot8-5\cdot11=1$ gives both target counts exactly. The $Q$ block boundaries descend to surplus $c(13-8\alpha)+\{\alpha n\}$, so their interiors are legal. At each one in the final $T^c$, the remaining complete gaps have nonpositive net surplus. Hence the surplus there is at least the final $\{\alpha n\}>0$, however small it may be.

Both words end in one. The entire construction stays within a constant band depending only on the chosen dictionary, hence within $H_n$ eventually. The block schedule is fixed independently of the entries chosen. Concatenation thus gives at least

$$
 \exp\big((\lambda\ln L(m,S)/m+o(1))n\big)
$$

different exact pairs. For a fixed first residue, $C_A$ is fixed modulo $3^n$ and $C_A/3^n\le W_A=O_{m,S}(n)$. There are at most $O_{m,S}(n)$ choices. Each gives at most one pair by decoding and (1).

Products of $P,Q$ approximate slope $\alpha$ arbitrarily closely. Choose dictionaries approaching $g$ with $s\to\alpha$. Then $\lambda\to1$, so taking distinct residues preserves the claimed lower rate. This proves Theorem A.

## 5. Two readings of the same graph

For current values $X,Y$ use the integer state $(d,z)$ defined by the relation

$$
 3^vY-3^uX=z,\qquad u=\max(d,0),\qquad v=\max(-d,0).
$$

Start at $o=(0,24)$ and distinguish the synchronization state $\dagger=(0,0)$. For bits $a,b$ act by $F_a,F_b$ on the respective values. Putting $c=\min(u+b,v+a)$ gives

$$
 \begin{aligned}
 u'&=u+b-c,\qquad v'=v+a-c,\qquad d'=d+b-a,\\
 z'&=(3^{a+b-c}z+3^{v'}b-3^{u'}a)/2.
 \end{aligned}\tag{3}
$$

Keep integral transitions. This is equivalent to $b\equiv z+a\bmod2$, so either bit determines the other. At every time $d$ is the second path's excess number of odd steps over the first.

**Exact returns.** Read a pair in (1) from right to left. All intermediate second coordinates have denominators dividing powers of two by forward substitution. Since the terminal state is $o$, solving backwards gives denominators dividing powers of three. Hence all coordinates are integral. Conversely a return to $o$ forces equal one counts and gives (1). Thus $L(m,S)$ counts walks back to $o$ with the indicated length and weight.

**Parity sequences.** Each sequence of $S$ first-path bits corresponds to one start modulo $2^S$. Indeed, after $j$ bits with $m$ ones, adding $2^j$ to the start preserves those bits and adds $3^m$ to the current value. This flips the next parity and proves the assertion by induction. Starting the second path 24 higher forces its bits by (3). Every finite sample therefore occurs for positive integers and all lifts of its starting class. The resulting independent choices of first-path bits over time need no single positive integer realizing the infinite sample.

Synchronization occurs at the first visit to $\dagger$, which is absorbing. An encounter at unequal odd counts is excluded. With equal counts the encounter persists for every lift of that starting class.

Put $p_0=q,p_1=p$. Give each edge weight $\sqrt{p_ap_b}$. Before deleting $\dagger$, a row sum is 1 for even $z$ and $\kappa=2\sqrt{pq}<1$ for odd $z$. Remove $\dagger$ and all incident edges, summing weights of parallel edges, to obtain the matrix $\mathsf H$. Write

$$
 Z_S=(\mathsf H^S\mathbf1)_o,\qquad
 R(S)=(\mathsf H^S)_{oo},\qquad A_S=\Pr(S<\tau<\infty).
$$

The middle equality holds since a return cannot visit $\dagger$ and its two words have the same number of ones. Its weight is thus precisely its first-path probability. The same holds for a complete first visit from $o$ to $\dagger$. From any state the total weight of first visits to $\dagger$ is at most one by induction on a finite cutoff and passage to the limit. This gives the upper bound below. Appending the fixed nine steps of Section 1 to each return gives the other inequality.

$$
 p^2q^7 R(S)\le A_S\le Z_S. \tag{4}
$$

**A positive probability of never synchronizing.** Call a step a mismatch when its input $z$ is odd. The first mismatch is at step four, since equal bits preserve $d=0$ and remove exactly one factor of two from the current difference at each step. At mismatches, $d$ increases by one with probability $q$ and decreases by one with probability $p$. Whether the step is a mismatch is known before drawing its bit. Separate independent streams can supply matching and mismatching bits. Even if only finitely many mismatches occur, the unused stream extends the walk in mismatch time.

After the first mismatch, the probability of a return to zero from $-1$ is $q/p$, by solving the two-barrier walk and sending the lower barrier to $-\infty$. From $+1$ it is one. Synchronization requires this return. Together with the nine-step example this gives

$$
 p^2q^7\le\Pr(\tau<\infty)\le p(q/p)+q=2q<1.
$$

These probabilities refer only to the biased parity model. They give no density assertion for ordinary integer starts.

## 6. A short path back

**Lemma.** Every integer state other than $\dagger$ can reach $o$ along integral edges in $O(1+|d|+\ln(2+|z|))$ steps.

*Proof.* First restore equal odd counts. For negative $d$ interchange the arms, sending $(d,z)$ to $(-d,-z)$, and restore their order on reaching equal counts. Suppose $d>0$. For odd $z$ take $(a,b)=(1,0)$ to decrease $d$ by one and reach $z'=(z-3^{d-1})/2$. The only case of immediate absorption is the state $(1,1)$. There, first-arm bits 0011 in chronological order lead instead to $(0,-1)$.

For even $z$, put $k=v_2(3^d-1)$. The pairs 00 and 11 give $z/2$ and $(3z+1-3^d)/2$. Choose 11 if $2^{k+1}$ divides $z$, and 00 otherwise. The new valuation is at most $k-1$, including when the input was zero. Continue with 00 until the second coordinate is odd. This costs at most $k$ steps at the current height.

Factoring differences of squares gives $k=1$ for odd $d$ and $k=2+v_2(d)$ otherwise. Each height requires the operation at most once. Summing these costs gives $O(|d|)$ since $\sum_{i\le D}v_2(i)\le D$.

At the end of this phase $\ln(2+|z_{\rm end}|)=O(1+|d|+\ln(2+|z|))$ in terms of the initial state. Indeed, each ordinary step has $|z'|\le3|z|/2+3^{|d|+1}$ and the exceptional detour takes four steps.

For the remaining nonzero difference orient the arms temporarily to work with $h>0$. If $h>1$ is even, halve both values. If odd and greater than one, take 01 to reach $(1,(3h+1)/2)$, then take $j$ steps 00 to remove all powers of two, leaving $(1,b)$ with $b$ odd. If $b>1$, use 10 to restore equal counts. The new difference is

$$
 (b-1)/2\le 3h/(4\cdot2^j).
$$

The $j+2$ steps cost at most a constant times the logarithmic decrease. If $b=1$, the four-step detour gives difference $-1$ and the whole final stage costs $O(1+\ln h)$. Summing the decreases and restoring the original order gives difference $1$ or $-1$ within the claimed bound.

Finally, first-arm bits 101000 take difference $-1$ to 1, and 111101110001 take 1 to 24, all in chronological order and checked by (3). This fixes the output orientation and finishes the proof. The equal-count reduction uses [1, Section 6] and [2].

## 7. Criteria for a strict exponential loss

**Theorem B.** The following five assertions are equivalent.

**(i)** $I(n)\ll(B-\epsilon)^n$ for some $0<\epsilon<B$.

**(ii)** $g<\ln B$.

**(iii)** $r<1$.

**(iv)** $Z_S\ll e^{-cS}$ for some $c>0$.

**(v)** The conditional law of $\tau$ given $\tau<\infty$ has a finite exponential moment of some positive order.

If the assertions fail, $\lim I(n)^{1/n}=B$. We leave open whether they hold and, in the strict-loss case, whether the full count has a limiting exponential rate.

**Equivalence of (i) and (ii).** Take independent geometric gaps with $\Pr(G=j)=pq^{j-1}$ for $j\ge1$. Each legal history through its $n$th one has mass $p^nq^{s_n-n}\ge B^{-n}$, since $pq^{\alpha-1}=1/B$. Hence $I(n)\le B^n$ and Theorem A gives $g\le\ln B$. Equality for $g$ forces the full limit by the same theorem.

Conversely, if (i) fails, take a subsequence with $\lambda_n=n\ln B-\ln I(n)=o(n)$. Write $\sigma^2=\alpha(\alpha-1)$. For $u\ge0$ the log moment generating function of $\alpha-G$ has value and derivative zero at zero and second derivative

$$
 \frac{qe^{-u}}{(1-qe^{-u})^2}\le\sigma^2.
$$

The exponential martingale maximal inequality, optimized at $u=H/(\sigma^2 n)$, gives

$$
 \Pr\big(\max_{j\le n} D_j>H\big)\le e^{-H^2/(2\sigma^2 n)}.
$$

Take $H_n=\sqrt{2\sigma^2n(\lambda_n+\ln4)}$ on the subsequence and $\sqrt n$ elsewhere. Select one witness per residue pair. On either side distinct pairs have distinct histories. Deleting pairs that exceed the band on either side therefore costs at most $2B^ne^{-\lambda_n-\ln4}=I(n)/2$ on the subsequence. By (2), $g=\ln B$.

**Equivalence of (ii) and (iii).** Dictionaries with $S/m\to\alpha$ and $m^{-1}\ln L(m,S)\to\ln B$ give $r=1$ from the same probability identity. Conversely if $r=1$, then $R(S)=\exp(-o(S))$. For fixed $\delta>0$ the terms with $|m-pS|>\delta S$ have exponentially small total by binomial concentration and uniqueness.

Among the remaining at most $S+1$ terms at least one has weight $\exp(-o(S))$. Taking $\delta$ successively smaller yields a sequence with $m/S\to p$. Removing the probability factors gives $g=\ln B$.

**Equivalence of (iii), (iv) and (v).** Equation (4) gives (iv) implies (v) and (v) implies (iii), by the exponential tail criterion for a positive integer law. Assume $r<1$. Discard paths on which either arm has a prefix one count $N_j$ with $|N_j-pj|>L$ for some $j\le S$.

The discarded weight is at most $C e^{-cL^2/S}$. Indeed, the centered Bernoulli log moment generating function has second derivative at most $1/4$. The same maximal estimate applied to both signs gives deviation probability at most $2e^{-2L^2/S}$ under independent bits on the arm in question. Each arm determines the path. Apply Cauchy–Schwarz to the square roots of the two word probabilities, using total probability at most one on the other arm, and sum over the choice of arm.

The retained paths have $|d_j|\le2L$. With $N_j$ now the first arm's count, the linear multiplier of $z$ from time $i$ to $j$ is

$$
 3^{N_j-N_i+u_j-u_i}2^{-(j-i)}\le3^{4L}
$$

by $a+b-c=a+u'-u$ and $3^p=2$. Each additive term in (3) has absolute value at most $3^{2L}$. Hence $|z_j|\le(24+S)3^{6L}$. Section 6 closes each retained path in $l\le C_1(L+\ln(S+2))$ steps of total weight at least $q^l$. Fix a closing path for each end state. Reading the first $S$ steps recovers the input, so

$$
 Z_S\le Ce^{-cL^2/S}+\sum_{0\le l\le C_1(L+\ln(S+2))}q^{-l}R(S+l).
$$

Use $R(S+l)\le r^{S+l}$ and take $L=\epsilon S$ with $\epsilon>0$ sufficiently small. This gives (iv) and proves Theorem B.

## 8. A stretched exponential bound

**Theorem C.** There are absolute constants $C,c>0$ such that

$$
 \max\{R(S),\Pr(S<\tau<\infty)\}\le Z_S\le C\exp(-cS^{1/3}).
$$

Consequently every fixed positive moment of the conditional waiting time is finite. This estimate still permits $r=1$.

*Proof.* First use the deviation cutoff of Section 7 with $L=\lceil S^{2/3}\rceil$. The discarded weight satisfies the desired bound. On retained paths $\log_2(2+|z_j|)=O(S^{2/3})$. Divide each path into mismatches and maximal runs of matches. During a run with $d=0$, we have $z\ne0$ and each step sends $z$ to $z/2$ or $3z/2$. Each consumes one factor of two. Thus such a run has length $O(S^{2/3})$.

In a run with fixed $d\ne0$, write $h=3^v-3^u$ and $k=v_2(h)\le2+\log_2 S$. The choices are

$$
 z'\in\{z/2,(3z+h)/2\}.
$$

A run of at least $k$ matches requires $2^k\mid z$, since a smaller valuation would decrease by one at each match. If at least $k+1$ matches are required, the two candidates differ by $z+h/2$ of valuation $k-1$. At most one is divisible by $2^k$, which is necessary at the next step. Thus a run of length $l$ forces at least its first $\max(0,l-k)$ first-arm bits.

Before imposing any deviation cutoff, conditional on the history up to a potential start, the independent first-arm probability is at most $p^{\max(0,l-k)}$. Union over at most $S$ starts followed by Cauchy–Schwarz bounds the weight for any such run of at least $L$ matches by

$$
 \big(S p^{L-2-\log_2 S}\big)^{1/2}
$$

for all sufficiently large $S$.

Every remaining run has length at most $C_2 S^{2/3}$. With $j$ mismatches there are at most $j+1$ runs, so

$$
 S\le j+(j+1)C_2S^{2/3},\qquad j\gg S^{1/3}.
$$

Divide every odd-$z$ row of $\mathsf H$ by $\kappa=2\sqrt{pq}$, leaving the others unchanged. Row sums are still at most one. Restoring the original weights multiplies each remaining path's weight by at most $\kappa^{c_3S^{1/3}}$. Combining the three estimates proves Theorem C.

## 9. A direct comparison with modular overlap

Let $\mu_n$ be the law of $W\bmod3^n$ for $n$ independent geometric gaps as in Section 7, now without a legality constraint. Define the overlap

$$
 M_n=\sum_{y\bmod3^n}\min\{\mu_n(y),\mu_n(y+24)\}.
$$

Then $r<1$ if and only if $M_n\ll e^{-cn}$ for some $c>0$. In one direction, each legal history has mass at least $B^{-n}$, giving $I(n)\le B^n M_n$. Apply Theorem B.

For the converse, pair the two conditional history laws at $y,y+24$ by their product multiplied by the smaller residue mass. Skip classes with zero smaller mass. This constructs a measure of mass $M_n$ on pairs, with both marginals bounded by the original history law.

Discard pairs with $|s_i-\alpha i|>\epsilon n$ at any one on either side. The cost is at most $C_\epsilon e^{-c_\epsilon n}$ since geometric variables have two-sided exponential moments near zero. Indeed one can use a small fixed tilt on each side and sum over $i\le n$. Each remaining pair has mass at most $B^{-n}\exp(O(\epsilon n))$, by its first marginal. We will use the completion of Section 3, which only needs the congruence and a bound on the required inner difference.

The last-one positions are within $\epsilon n$ of $\alpha n$. Hence $|h|\le(24+n)2^{2\epsilon n}$ by $W=\frac13\sum_i2^{D_i}$. Align and complete each pair as in Section 3. Writing $b_n=\epsilon n+\ln(n+1)$, these returns have $S=\alpha n+O(b_n)$ and $m=n+O(b_n)$. Each return has weight at least $B^{-n}\exp(-O(b_n))$, with absolute implied constants for small $\epsilon$. Both input histories are recoverable, so

$$
 M_n\le C_\epsilon e^{-c_\epsilon n}
       +\exp(O(b_n))\sum_{|S-\alpha n|\le C b_n}R(S).
$$

For $r<1$ take sufficiently small fixed $\epsilon>0$. This proves the comparison. The weaker bound from Section 8 alone does not suffice in this argument.

## 10. A positive function criterion

Restrict $\mathsf H$ to the countable set of states reachable from $o$ after deleting $\dagger$. Section 6 gives a return from each of them. Strict exponential loss is also equivalent to the existence of a pointwise finite positive function $f$ and $0<\theta<1$ satisfying

$$
 \mathsf Hf\le\theta f.
$$

Indeed, iterate and retain just the return term to deduce $R(S)\le\theta^S$. Conversely, for $r<\theta<1$ define

$$
 f(x)=\sum_{j\ge0}\theta^{-j}(\mathsf H^j)_{xo}.
$$

A fixed positive-weight path from $o$ to $x$ bounds this series by a constant multiple of the convergent series at $o$. The path back ensures positivity. Summing yields $\mathsf H f=\theta(f-\mathbf1_{\{o\}})$.

No uniform positive lower bound on $f$ is required. Spectral radii of finite truncations alone cannot certify an upper bound for the full graph. In particular, $d=0$ and a high power of two dividing $z$ allow a long run without any loss of row mass.

## 11. Reproduction and scope

Run [verify.js](verify.js) with Node.js and compare the output with [checks.txt](checks.txt). No external packages are required. The program checks the three filling pairs, both inner bridges, the 14-bit covering and reduction, the short directed paths and examples of balancing.

Two independent calculations count every return coefficient through length 18. The first enumerates constants and uses (1). The second propagates states by (3) and continues through length 30, also checking the coefficient inequalities from concatenation. Sample results are

$$
 L(5,8)=6,\qquad L(12,19)=800,\qquad L(19,30)=192963.
$$

The last check iterates all $0\le X<2^{17}$ and their partners $X+24$ directly. It compares both values and odd counts against the graph test at each step through first synchronization or time 17. Each first-synchronization prefix counts once. At time nine the only such class is $80\bmod512$, with two odd steps.

The finite computations support the explicit constructions. The exponential-moment question remains open here, as does the problem of controlling repeated long matching runs jointly.

## References and contributions

[1] Li Xiang. [A dichotomy for fixed translates of odd Collatz record sets](https://github.com/lx482422-pixel/collatz-records/blob/0aceac74cfa3fdfdf93dff84c3b758c583f63ee2/fixed-translates/Dichotomy.md). Research preprint, v1.0.0 (2026).

[2] Joseph Avitia. [Ternary Collatz laws under analytic maps and the separation of neighboring starts](https://rstation.ai/problems/collatz/papers/496). rStation 496, Sections 4.1 and 4.3.

[3] O. J. Said Duran. [Consecutive integers coalesce with density one under the Collatz map](https://doi.org/10.5281/zenodo.23003524). Preprint (2026).

[4] D. Leen. [Exact rates in Collatz synchronization](https://doi.org/10.5281/zenodo.23268751). Preprint (2026).

[5] A. Petojević and S. Tamura. [Coalescence of orbits, natural density of invariant sets and primes for Collatz-type maps](https://borowiecki.dev/pdf/2611.39424). Preprint (2026).

For background on parity sequences see [Integers 9 (2009), A13](https://www.emis.de/journals/INTEGERS/papers/j13/j13.pdf). Section 5 proves the finite correspondence directly.

Li Xiang initiated and directed the project. ChatGPT (如音, Ruyin) contributed substantially to the derivations, programming and writing. Gemini checked an earlier draft. These checks do not constitute peer review.
