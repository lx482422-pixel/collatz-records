# Integer relations between differences of two Collatz paths

**Li Xiang (李响)**  
Research preprint IX · Version 1.0.0 · 2 January 2027 · Not peer reviewed

## Abstract

Follow two shortcut Collatz paths and record their differences whenever their cumulative odd counts first agree again. How large must integer coefficients be to give one exact relation, two independent relations, or a full set? On segments of small total deviation we determine all these thresholds up to subexponential factors, even when the number of records grows. The formula uses the time gaps and a common power of two. Its proof applies the Subspace Theorem only in bounded dimension. It does not decide whether arbitrarily long low-cost segments exist relative to their initial height.

## 1. Entrances and cost

Use the map $T(x)=x/2$ for even $x$ and $T(x)=(3x+1)/2$ for odd $x$. Both arms start at positive integers. Their counts of odd inputs start equal. The signed difference is the second state minus the first. An initial nonzero difference $z_1$ starts the first unit.

At entrance $i$ the counts are equal. The next $w_i=v_2(z_i)$ steps have identical parities, since each matching step reduces the valuation by one. Call them the run and write $x_i$ for the number of odd inputs per arm. The first mismatch starts a bridge, ending at the first subsequent equality of the counts. Write $\ell_i$ for its length, including the mismatch. Its end is the next entrance. We take only complete units and all entrance differences must be nonzero.

For $m\ge2$ entrances we use $m-1$ units. The last run is unread, but $w_m=v_2(z_m)$ is defined. Let $p=\log_3 2$ and

$$
H=\log_2|z_1|,\qquad D=\sum_{i<m}(\ell_i+|x_i-pw_i|).
$$

Consider any sequence of such segments with $H\to\infty$ and $D=o(H)$. In particular $m\le D+1$. No independence or probability law is imposed on the paths.

## 2. A formula for every threshold

Let $t_i$ be entrance times with $t_1=0$, $s=t_m$, $\Delta_i=t_{i+1}-t_i=w_i+\ell_i$. Sort the gaps as $d_1\le\cdots\le d_{m-1}$, retaining repetitions. Set $e=\min_{1\le i\le m} w_i$. All logarithms below are binary. Let $L$ be the unique nonnegative solution of

$$
L+\sum_{j=2}^{m-1}\min(L,d_j)=H-e. \tag{1}
$$

For $1\le j<m$, let $\lambda_j$ be the least $Q$ for which there are $j$ rationally independent vectors $c\in\mathbb Z^m$ with $\|c\|_\infty\le Q$ and $\sum_i c_i z_i=0$. The ranks are over $\mathbb Q$. No assertion of a short integral basis is needed.

**Theorem 1.** Without any bound on $s/H$ or any fixed bound on $m$,

$$
\begin{aligned}
\log\lambda_j&=\min(d_{j+1},L)+o(H) &&(1\le j\le m-2),\\
\log\lambda_{m-1}&=L+o(H).
\end{aligned}
$$

The errors divided by $H$ tend to zero uniformly over the indices in the given sequence. The theorem is ineffective. It gives no finite cutoff for these errors.

**Two consequences.** If $\max_i\Delta_i=o(H)$, the last logarithm is $(H-s)_++o(H)$ and all the others are $o(H)$. Indeed $e,d_1=o(H)$. If $L$ exceeds the largest gap, (1) gives $L=H-e-s+d_1$. Otherwise $L=o(H)$ and $H-s\le e+L$.

If $s/H\to\infty$, the full space of rational relations is spanned by integer vectors of size $2^{o(H)}$, even without the small-gap assumption. This follows from Section 9. A long segment must satisfy these relations simultaneously. Their existence alone does not contradict the dynamics.

## 3. Affine identities at the entrances

Write $\alpha=\log 3$. Let $a_i$ count odd steps of either arm up to $t_i$ and set

$$
A_i=2^{\Delta_i},\qquad B_i=3^{a_{i+1}-a_i},\qquad f_i=B_i z_i-A_i z_{i+1}.
$$

A word of length $\ell$ with bits $b_j$ has additive numerator $\sum_{j<\ell} b_j2^j3^{\sum_{k>j}b_k}$, indexed from zero. It lies between 0 and $3^\ell-2^\ell$. In a bridge the two numerators differ by an odd number because the first bits differ. The matching run contributes no additive difference. Consequently

$$
v_2(f_i)=w_i,\quad |f_i|\le2^{w_i}3^{\ell_i},
\qquad\sum_{i<m}|\log(B_i/A_i)|\le\alpha D .
$$

Each bridge changes log height by at most $2\ell_i$. Indeed if $2^\ell z'=3^b z+F$ with $|F|\le3^\ell-2^\ell$ and nonzero integral endpoints, then $|z'|\le 2(3/2)^\ell |z|$ and $|z|\le3^\ell |z'|$. The run changes it by $\alpha(x_i-pw_i)$. Thus uniformly in $i$,

$$
\log|z_i|=H+O(D),\qquad
z_i=3^{a_i}2^{-t_i}z_1+E_i,\qquad |E_i|\le D\,2^{2\alpha D}.
$$

For the last bound sum the bridge errors $-f_i/A_i$ transported by subsequent slopes. Products of slopes on any interval are between $2^{-\alpha D}$ and $2^{\alpha D}$. In particular $\alpha a_i=t_i+O(D)$ and $\Delta_i\le H+O(D)$.

Put $u_i=2^{s-t_i}3^{a_i}$ and $\Lambda(c)=\sum c_i u_i$. Every exact relation obeys

$$
|\Lambda(c)|\le 2^{s-H+O(D+\log m)}\|c\|_\infty. \tag{2}
$$

## 4. Relations with zero multiplicative part

Let $\mathbf e_i$ denote the coordinate vectors and set

$$
h_i=B_i\mathbf e_i-A_i\mathbf e_{i+1}.
$$

A multiplicative relation means a nonzero integer vector with $\Lambda(c)=0$, whether or not $c\cdot z=0$. The vectors $h_i$ form an integer basis of $\ker_{\mathbb Z}\Lambda$. For a relation whose last nonzero coordinate is $j$, divide by $2^{s-t_j}$. Every earlier term is divisible by $A_{j-1}$, and $3^{a_j}$ is odd. Thus $A_{j-1}\mid c_j$. Eliminate it using $h_{j-1}$ and repeat. Independence follows from the triangular pattern.

Write $c=\sum b_i h_i$ in this kernel. With $A_0 b_0=0$,

$$
A_i b_i=(A_i/B_i)(c_i+A_{i-1}b_{i-1}).
$$

Iterating gives $|A_i b_i|\le m2^{\alpha D}\|c\|_\infty$. In particular only gaps $\Delta_i\le\log\|c\|_\infty+O(D+\log m)$ can occur. On any nonempty set of $k$ allowed edges the true relation $\sum b_i f_i=0$ costs exactly one dimension because every $f_i\ne0$.

Conversely for distinct edges $i,j$ we have true relations

$$
\frac{f_j h_i-f_i h_j}{\gcd(|f_i|,|f_j|)}
$$

of log norm at most $\max(\Delta_i,\Delta_j)+O(D+1)$. Indeed the gcd contains $2^{\min(w_i,w_j)}$ and Section 3 controls each numerator. Among the $j+1$ shortest gaps, pair one fixed gap with the other $j$. By independence of the $h_i$ this proves

$$
\log\lambda_j\le d_{j+1}+O(D+1)\qquad(j\le m-2). \tag{3}
$$

It remains to price relations with $\Lambda\ne0$. This is essential even for the last threshold, since the space of exact relations inside the multiplicative kernel has dimension only $m-2$.

## 5. A lower bound via boundedly many blocks

For now assume $s=O(H)$. We prove that for every fixed $\delta>0$, eventually

$$
c\cdot z=0,\quad \log\|c\|_\infty\le L-\delta H,\quad c\ne0
\quad\Longrightarrow\quad \Lambda(c)=0. \tag{4}
$$

The proof also works for a bounded number of selected entrances, possibly skipping units, **provided their smallest selected gap is $o(H)$**. In that use recompute all gaps, $e$ and $L$ on the selection, keeping the first and last entrances. The Section 3 estimates still hold for cumulative counts and errors. Use aggregated slopes $B_i/A_i$ for selected gaps. Then $f_i\ne0$ since the first run length is strictly smaller than the gap. The kernel and its coefficient bound in Section 4 remain valid. We do not need (3) for a skipped selection.

Suppose (4) fails along a subsequence. Then $L\ge\delta H$. Cut at every gap greater than $L$. There are boundedly many blocks, so fix their number $n$ along a subsequence. Let $S_j$ be the time span inside block $j$. Put $b=\min(L,d_1)$ and

$$
W=\sum_i\min(L,\Delta_i)=\sum_{j=1}^n S_j+(n-1)L,
\qquad H-L=W-b+e.
$$

For block $j$ on indices $l,\ldots,r$ write $V_j=\sum_{i=l}^r c_i u_i$. It is divisible by $2^{s-t_r}3^{a_l}$. With $|p|_p=p^{-1}$, every nonzero block therefore satisfies

$$
|V_j|\le 2^{s+L+o(H)},\qquad |V_j|_2|V_j|_3\le2^{-s+S_j+o(H)} .
$$

There is additional divisibility in the final block. Set $w_*=\min_{i<m}w_i$ on the selected list. Since $c\cdot z=0$, $2^{w_*-e}$ divides $c_m$. Every earlier term of the final block, after removing the common factor, has at least $\Delta_{m-1}>w_{m-1}\ge w_*$ powers of two. Thus if present, that block saves another $w_*-e\ge b-e-o(H)$ bits. Indeed $w_*\ge d_1-D$ for consecutive entrances, while $b=o(H)$ in the skipped case.

## 6. Descent in the Subspace Theorem

We use Schlickewei's Subspace Theorem as stated in [1, Theorem 1.1], with as many forms as coordinates at each of the real, 2-adic and 3-adic places. In dimension at least two, for fixed independent rational forms at each place, a product of local absolute values below a fixed negative power of the max norm puts integer vectors in finitely many proper rational subspaces. Dividing out a common gcd $g$ divides the product by $(g/(2^{v_2(g)}3^{v_3(g)}))^d\ge1$ in dimension $d$, and the norm does not increase. Thus the primitive version suffices.

The nonzero sum $\Lambda$ starts as $\sum V_j$. Remove zero blocks and pass to a subsequence of fixed support. Throughout the argument keep a representation $\Lambda=\sum_{j\in I}\rho_j V_j$ with fixed nonzero rational coefficients using a subset of the original coordinates.

At infinity take this sum and all but one of the coordinate forms. At 2 and 3 take all coordinate forms. By (2) the real sum is bounded by $2^{s-H+L-\delta H+o(H)}$. For $d=|I|$, Section 5 gives a log product at most

$$
-H+L-\delta H+\sum_{j\in I} S_j+(d-1)L
-\mathbf 1_{n\in I}(w_*-e)+o(H).
$$

If the final block remains we save at least $b-e-o(H)$. If it is absent we save at least $L\ge b$ compared to $W$. Thus the bound is at most $-\delta H+o(H)$. All log norms are $O(H)$. When $d=1$ the product of the absolute values of a nonzero integer at these three places is at least one, up to a fixed real factor here. This is impossible.

Otherwise the theorem gives a fixed nontrivial rational dependence on an infinite subsequence. Eliminate one coordinate from the representation of $\Lambda$ and drop terms whose coefficients vanish. The same estimates apply because all remaining coordinates are original blocks. The representation cannot be empty. Descending to dimension one proves (4).

## 7. The lower bounds and a product argument

By (4) any exact relation below budget $L-\delta H$ in logarithmic units is multiplicative. By Section 4, $j$ independent such relations require at least $j+1$ gaps of length at most $\log\lambda_j+O(D+\log m)$ when all norms are at most $\lambda_j$. For $j=m-1$ this is impossible. Taking $\delta$ arbitrarily small gives all the lower bounds in Theorem 1 uniformly, including the skipped selection described in Section 5.

**An elementary product estimate.** For any vector of nonzero integers $z$ put $R=\|z\|_\infty/\gcd_i |z_i|$. Then

$$
\prod_{j=1}^{m-1}\lambda_j\ \le\ (m+1)4^{m-1}R .
$$

Choose an integer $N\ge\lambda_{m-1}$. On $\{0,\ldots,N\}^m$ the primitive dot product has at most $mNR+1$ values. Subtracting one point from a largest fiber puts at least $(N+1)^m/(mNR+1)$ distinct kernel points in $[-N,N]^m$.

Count all these kernel points by refining residue classes modulo $2^k$ from $k=0$ onwards. In a class, subtract a base point and divide differences by $2^k$. These integer kernel vectors have norm at most $2N/2^k$ and rational rank at most

$$
r_k=\#\{j:\lambda_j\le 2N/2^k\}.
$$

Their rank modulo two is no greater, by the minors criterion. Thus each class splits into at most $2^{r_k}$ classes at the next level. Eventually all are singletons. Multiplying the bounds gives at most $\prod_j (4N/\lambda_j)$ points, proving the estimate.

For bounded $m$, the sum of the lower-bound exponents in Theorem 1 is exactly $H-e$ by (1). The log product is at most $H-e+o(H)$ since $2^e$ divides every difference. Each lower bound must therefore be an equality up to $o(H)$. This proves the fixed-size case, also for the skipped selections of Section 5.

## 8. Compression when the number of entrances grows

Continue to assume $s=O(H)$ and now take $m\to\infty$. In this section even an arbitrary selection of entrances works. For its own list use the same notation, counting time and height from its first point. The inherited slopes still have total absolute log variation $O(D)$ on complete gaps. Each $f_i$ has valuation $w_i<\Delta_i$, and by summing affine errors across the gap,

$$
|f_i|\le 2^{\Delta_i+O(D+\log m)} .
$$

Now $d_1\le s/(m-1)=o(H)$ and $e\le d_1$. The proof of (4) therefore works for this selection too. In (3), pair every gap with one shortest gap. Even dropping the gcd, the extra log cost is at most $d_1+O(D+\log m)=o(H)$. We need only the upper bound for the last threshold.

Fix $\eta>0$. Keep both endpoints of a shortest gap, and the first and last entries. Keep every gap longer than $\eta H$ intact. In each intervening stretch group successive shorter gaps greedily into sums at most $\eta H$, restarting at kept points. Retain the group endpoints. The resulting list has bounded size since there are $O(1+s/(\eta H))$ long gaps and groups, since adjacent completed groups in each stretch have total greater than $\eta H$.

Use this list alone, then this list with any single omitted point restored. Its smallest gap is still $d_1$, and its minimum valuation $e'$ is at least $e$. At $x=\max(L,\eta H)$ the sum of $\min(x,\Delta_i)$ is unchanged by each grouping or restoration. Consequently the new solution $L'$ of (1) satisfies $L'\le x$. Section 7 applies to each bounded list. Its true relation space is spanned at log cost at most $x+o(H)$, uniformly: otherwise choose a worst restoration and pass to a subsequence of fixed size.

Extend the base relations by zeros. For each omitted point some spanning relation on its restoration has nonzero coordinate there, since the other entries are nonzero. Taking one per omitted point gives full rank together with the base relations. Letting $\eta$ decrease proves the last upper bound. Together with (3) this finishes the bounded-span theorem.

## 9. Arbitrarily long segments

If $s/H\to\infty$, fix $C>1$. Each gap has length at most $H+O(D)$. From the first entrance greedily take complete gaps until the span reaches $CH$, then restart at the last entrance used. Merge the last remainder, if any, into the preceding window. Each resulting window has span $s'$ between $CH$ and $(2C+2)H$ eventually, and starts at height $H'=H+O(D)$. Adjacent windows share an entrance.

On each such window let $L'$ be the local solution of (1). Since $L'\le H'$ and every gap is at most $H+O(D)$,

$$
H'\ge \sum_i\min(L',\Delta_i)
\ge \frac{L's'}{H+O(D)} .
$$

The sum here is over the window. The first inequality holds because the omitted minimum in (1) is at most $L'$. Taking the worst window in each segment, the bounded-span theorem shows that every local space is spanned at log cost at most $H/C+o(H)$.

The local relations together span the full space. Indeed any vector perpendicular to them is proportional to the difference vector on each window. The shared nonzero coordinate forces neighboring proportionality constants to agree. Thus $\limsup\log\lambda_{m-1}/H\le1/C$ for every fixed $C$. The same inequality used on the full segment yields $L=o(H)$. This proves Theorem 1, since every sequence admits further subsequences with bounded or diverging span ratio, and similarly for the number of entrances.

**A consequence for the largest common divisor.** For a bounded list of consecutive entrances the product proof gives $\log\gcd_i|z_i|=e+o(H)$. More directly, a common divisor divides every $f_i$, which controls its odd part by $3^{\ell_i}$ for any one bridge. This direct argument works regardless of the number of entrances.

## 10. Which entrances must a relation use?

Take any specified sequence of lists of at least two entrances, with span $O(H)$, possibly skipping units. Retain the local notation of Section 8. Call a relation nonmultiplicative if $\Lambda(c)\ne0$.

**Theorem 2.** There are exact nonmultiplicative relations using every listed coordinate with $\log\|c\|_\infty=o(H)$ for all sufficiently large segments if and only if for every fixed $\eta>0$,

$$
\sum_{\Delta_i\le\eta H}\Delta_i\ \ge\ H-o(H). \tag{5}
$$

The error in (5) may depend on $\eta$. This tests the total span in small gaps. One large gap cannot substitute for it.

**Necessity.** Otherwise cut at gaps greater than $\eta H$ along a subsequence for which the block spans sum to at most $(1-\epsilon)H$ with $\epsilon>0$. There are boundedly many blocks. In Section 6 use $|V_j|\le2^{s+o(H)}$, $|\Lambda|\le2^{s-H+o(H)}$ and no final divisibility gain. The log product at every stage is at most $-H+\sum S_j+o(H)$. The same descent is a contradiction.

**Sufficiency.** Condition (5) forces $m\to\infty$ and $d_1=o(H)$. At $x=\eta H$ the left side of (1), viewed as a function of $x$, is at least the sum in (5). Since its slope is at least one, $L\le\eta H+o(H)$. Thus $L=o(H)$. By Section 8 there are $m-1$ independent true relations of subexponential size.

Each coordinate hyperplane is proper on their span, as is $\Lambda=0$ since some $f_i\ne0$. Combine the vectors with integer weights in $\{0,\ldots,m+1\}$. Each forbidden equation removes at most a fraction $1/(m+2)$ by fixing all but one weight. The $m+1$ equations cannot cover the box. The extra factor in norm is at most $m(m+1)=2^{o(H)}$, proving the claim.

In particular, in a window of span $H+o(H)$ such a relation must leave no gap of order $H$ in its support, including the two unused margins.

## 11. Approximate cancellation in a fixed list

For arbitrary $m$ fixed selected entrances, $s=O(H)$, take $0\le\kappa<1/m$, $Q=\lfloor2^{\kappa H}\rfloor$. Let $M$ minimize $|c\cdot z|$ over $0<\|c\|_\infty\le Q$ for integer $c$.

**Proposition 3.** If the box has no nonzero multiplicative relation then $\log M=(1-(m-1)\kappa)H+o(H)$. Otherwise $M\le 2^{\kappa H+o(H)}$ and every minimizing vector is eventually multiplicative. These assertions hold along the respective subsequences.

Indeed, uniformly for $\Lambda(c)\ne0$ in the coefficient box,

$$
|\Lambda(c)|\ge 2^{s-(m-1)\kappa H-o(H)}.
$$

If it fails with a saving of $\epsilon H$ in the exponent, take singleton blocks in Section 6. For a retained set of size $d$, the log product is bounded by $-((m-d)\kappa+\epsilon)H+o(H)$, since every coordinate has size at most $2^{s+\kappa H+o(H)}$ and finite-place factor at most $2^{-s+o(H)}$. Descent again proves the bound.

In $c\cdot z=2^{-s}z_1\Lambda(c)+\sum c_i E_i$ the nonzero leading term then dominates because $1-(m-1)\kappa>\kappa$. A zero leading term gives just the stated small remainder. For the matching upper bound in the first case, sort the $(Q+1)^m$ dot products from $\{0,\ldots,Q\}^m$ in a range of length at most $mQ2^{H+o(H)}$ and subtract a closest pair.

For consecutive entrances with $m\ge3$, consider strict inequalities separated by a fixed positive multiple of $H$. If $\log Q<d_1$, the first case holds by Section 4. Between $d_1$ and $d_2$ only one edge is available and $M$ equals its $|f_i|$. Above $d_2$ the two shortest edges give $M=0$. Equality at exponential scale requires care.

## 12. A boundary example on positive integers

The next family shows why testing individual edges at a sharp budget can fail. For $w\ge3$ take two runs of length $w$ with counts

$$
x_1=\lfloor pw\rfloor,\qquad x_2=\lfloor p(w+4)\rfloor-1.
$$

Follow them by bridges whose first and second parity words, in chronological order, are respectively $(00001,10000)$ and $(1100,0011)$. The odd counts first agree again at each bridge end. Put $Q=2^{w+4}$, $A_1=2Q$, $A_2=Q$, $B_1=3^{x_1+1}$ and $B_2=3^{x_2+2}$. For $z_i=2^w v_i$ the bridge equations are

$$
A_1v_2=B_1v_1-15,\qquad A_2v_3=B_2v_2+15.
$$

Here $v_i$ labels odd parts, distinct from the valuation notation $v_2(\cdot)$. The additive numerators of each arm are respectively 16 and 1, then 5 and 20.

Start from the formal value $v_3=1$ and solve backwards with odd denominators. Take the odd representative $v_*$ of the resulting first value modulo $P=2A_1A_2$, $0<v_*<P$, and use $v_1=v_*+P2^{w+6}$. Each forward step consumes only the bits in its power-of-two denominator. Thus all three values are positive odd integers. In particular

$$
z_1=2^{4w+16}+2^w v_*,\qquad \lfloor z_1^{1/4}\rfloor=Q,\qquad D=O(1).
$$

To see realizability, choose any common run words with the specified counts. Each prescribed first-arm bit fixes the next free bit of its initial value because the length-$j$ slope has odd numerator over $2^j$. Choose a large positive representative. Given both words of a unit, computing the second arm formally gives an integer endpoint by the displayed identities. Each intermediate value has only powers of two in its denominator from the left and only powers of three from the right, so is integral. Integrality of each next step forces the prescribed parity.

## 13. What the boundary detects

Since $B_1<Q$ and $Q<B_2<3Q$, neither $h_1$ nor $h_2$ fits inside the box of radius $Q$. But $f_1=15\cdot2^w=-f_2$. Thus

$$
h_1+h_2=(B_1,B_2-2Q,-Q)
$$

fits in the box and annihilates the actual entrance vector. At $w=3$ this reads

$$
9(268845752)-13(9451608)-128(17943288)=0.
$$

The individual edge norms are 256 and 243. Direct enumeration gives $\lambda_1=128$ for this example. Both gaps divided by $H$ tend to $1/4$. The coefficient threshold in Theorem 1 controls logarithms only.

## 14. Verification, context and limits

[1] J.-H. Evertse, [The p-adic Subspace Theorem](https://pub.math.leidenuniv.nl/~evertsejh/dio2011-padicsubspace.pdf), Theorem 1.1, stating Schlickewei's theorem. This is the external Diophantine input.

[2] Li Xiang, [Sharp tails after trimming matching runs in Collatz paths](https://github.com/lx482422-pixel/collatz-records/blob/ab44469f0a8eba405d2d6061f4d53d6a11c38a3d/trimmed-runs/Trimmed.md), preprint VII. For related probabilistic questions see [Sharp synchronization tails for growing blocks of Collatz trajectories](https://rstation.ai/problems/collatz/papers/374). Here the input is a deterministic segment, with no random initial residue.

The [verification program](verify.py) constructs positive integer pairs, checks both parity streams and tests exact ranks in small boxes. Compare its [output](checks.txt). These are finite checks. No rate of convergence is inferred from them.

Long low-cost paths, if available, have many small relations. A remaining problem is to decide whether such paths with $s/H\to\infty$ can actually occur. We have no implication from these results to convergence or the exclusion of positive cycles.

Li Xiang initiated and directed the project. ChatGPT (如音, Ruyin) assisted substantially with the derivations, programming, writing and internal review. The paper has not been peer reviewed.
