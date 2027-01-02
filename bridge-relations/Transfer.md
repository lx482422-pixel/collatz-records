# From small integer relations to sparse multiples on paired Collatz paths

**Li Xiang (李响)**  
Research preprint X · Version 1.0.0 · 2 January 2027 · Not peer reviewed

## Abstract

How many entrance differences must occur in a small integer relation? We study equal run lengths, equal odd counts and four choices of bridge. The two-period word of VIII has positive integer realizations, but even the least initial difference takes asymptotically one bit per shortcut step. For arbitrary bridge words with the number of units comparable to the unit length, we give a lower bound within a polylogarithmic factor of this scale. In any family with a vanishing ratio of initial bits to elapsed steps, all sufficiently small relations, including those using both endpoints, would be multiples of one polynomial. Prime dilations then give a quantitative lower bound on support. The existence of such exceptional families remains open.

## 1. Model and results

Use $T(y)=(3^b y+b)/2$ where $b$ is the parity of the positive integer $y$. At an entrance the two cumulative counts of odd inputs agree. Write the difference, second state minus first, as $z_i=2^w u_i$ with $u_i$ odd. We require this same valuation at all $N+1$ entrances indexed from zero, including the terminal one.

In each unit the first $w\ge1$ parities match. The common word can vary, but the number $x$ of ones is fixed, with $0\le x\le w$ and $|x-w\log_3 2|\le1$. Use either pair of four-bit words below or its interchange. Bits are chronological. Counts first agree again after the fourth bridge step.

| First arm | Second arm | Affine constants | Difference constant |
| --- | --- | --- | --- |
| 0101 | 1100 | 14, 5 | $-9$ |
| 0011 | 1010 | 20, 7 | $-13$ |

Each bridge sends its input $y$ to $(9y+c)/16$ on one arm. The matching run sends the difference to $3^x u_i$. Hence with $g=w+4$, $A=2^g$, $R=3^{x+2}$ and $B=13$ we have

$$
A u_{i+1}=R u_i+F_i,\qquad F_i\in\{-13,-9,9,13\},\qquad 0\le i<N. \tag{1}
$$

Put $\lambda=R/A\in[3/16,27/16]$. Write $\log=\log_2$ and $H=\log |z_0|$. Thus height refers to the initial **difference**. The elapsed time is $Ng$ and the deviation cost in IX is at most $5N$. All asymptotics concern finite segments, allowing both starting integers to change.

**Theorem A (the word in VIII).** Let $h\ge31$, $k=h+1$, $\ell=h(h-2)-1$, $a=\ell-2$, $N=2\ell$. With brackets for indicators, set

$$
F_i=-9-4[h\mid i-a]-4[k\mid i-a]+30[i=a]. \tag{2}
$$

For every allowed $w,x$ there are positive integer realizations. As $h,g\to\infty$ independently, the minimum of $H$ over all realizations satisfies $H_{\min}/(Ng)\to1$.

**Theorem B (all words).** Suppose $g\to\infty$ and $N\asymp g$, meaning that $N/g$ stays between two fixed positive constants. Uniformly over the model,

$$
H\gg Ng\,\frac{(\ln\ln N)^3}{(\ln N)^4}. \tag{3}
$$

If $|\lambda-1|$ is bounded away from zero, the stronger bound $H\gg Ng/\ln N$ holds. For instance $x=\lfloor w\log_3 2\rfloor$ gives $\lambda\le9/16$.

**Theorem C (coefficient thresholds).** Under the size assumptions of B, consider any family with $H=o(Ng)$. We call this the exceptional regime. With $S$ the forward shift, there is eventually a primitive polynomial $P\in\mathbb Z[X]$ with positive leading coefficient and $P(0)\ne0$, of degree $r\sim H/g$, with $\log\|P\|_1=o(g)$. It gives the unique shortest recurrence up to scaling on each of $u,F$ (degree minimized subject to vanishing at every available shift). It is a power of one irreducible polynomial having a positive real root different from one.

For every fixed $0<\varepsilon<1$, eventually for **all** integer polynomials $C$ of degree at most $N$ with $\|C\|_\infty\le 2^{(1-\varepsilon)g}$,

$$
C(S)u_0=0\quad\Longleftrightarrow\quad P\mid C\quad\text{in }\mathbb Q[X]. \tag{4}
$$

The two norms are the sum and maximum of absolute coefficients. If $\mu_j$ is the least maximum norm allowing $j$ rationally independent exact integer relations on $z_0,\ldots,z_N$, uniformly in $j$ we have

$$
\log\mu_j=
\begin{cases}
o(g) & 1\le j\le N+1-r,\\
g+o(g) & N+2-r\le j\le N .
\end{cases} \tag{5}
$$

The $o(H)$ error of IX allows both scales. The common polynomial resolves them here.

**Theorem D (support).** In the same exceptional regime, let a nonzero rational multiple of $P$ have $t$ terms and span $d$ (largest minus smallest exponent), with $d\le N-r$. Then $t\ge2$ and

$$
N-r< 2^t\lceil B K(t)\rceil d,\qquad
K(t)=t(B\sqrt{t-1})^{t-1}. \tag{6}
$$

In particular, if $d=o(N)$, then

$$
t\ge (2-o(1))\frac{\ln(N/d)}{\ln\ln(N/d)}. \tag{7}
$$

If $|\lambda-1|$ stays bounded away from zero, $t$ tends to infinity even for spans up to $N-r$. The support assertions apply to small exact relations by (4). Section 9 gives a sharp coefficient scale for sparse relations directly, and Section 10 bounds the frequency of long intervals on which sparse recurrences hold.

## 2. Realizations and propagation

Fix any $F$. Starting with a formal terminal value $1$, solve (1) backwards. The denominators are odd. Take $u_0$ congruent to this formal starting value modulo $2A^N$. At each forward step the difference from the formal solution is multiplied by $R/A$, preserving congruence modulo $2A^{N-i}$ at index $i$. The actual forward values have only powers of two in their denominators. The congruences therefore make them odd integers. Conversely every odd solution has this same initial residue, by going back from its odd last entry. The centered representative minimizes $|u_0|$, so $H_{\min}\le Ng+w$.

For any such solution prescribe the first arm's entire parity word. It fixes a residue class modulo $2^{Ng}$, since adding $2^j$ at the start preserves the first $j$ bits and changes the next input by an odd number. Choose a positive representative large enough that adding $z_0$ leaves the second start positive. The matching portion follows from the valuation. Running the prescribed second bridge formally gives an integer endpoint by (1). Intermediate states have denominators dividing powers of two from the left and powers of three from the right. They are integers, and integrality of the next state forces the designated bit. This proves realization by a single pair throughout the segment.

For an integer polynomial $C$ of degree $d\le N$ put $n=N-d$, $y_i=C(S)u_i$ for $0\le i\le n$ and $W_i=C(S)F_i$ for $0\le i<n$. Then

$$
A y_{i+1}=R y_i+W_i.
$$

If $B\|C\|_1<\min(A,R)$, one zero of $y$ forces all of $y,W$ to vanish. Indeed the next error must be divisible by $A$ and the preceding one by $R$, whenever defined. This argument also applies after removing initial powers of $X$. We use $\log |u_i|\le H+O(N+1)$, immediate from (1).

## 3. Adding separated intervals

**Lemma 1.** Let $N,g\to\infty$ independently. Under the norm condition of Section 2, suppose $y$ is not identically zero. For any fixed number of distinct maximal runs of zeros in $W$, their lengths satisfy

$$
\sum_j L_j\le H/g+o(N). \tag{8}
$$

The polynomial and its degree may vary. The estimate is ineffective.

**Proof.** On a violating subsequence $H\le Ng$. Pass to limits of $L_j/N$ and drop runs of negligible length. Each retained run $[a_j,b_j)$ has length comparable to $N$. In chronological order put

$$
X_j=A^{a_j}R^{n-a_j}y_{a_j}
    =A^{b_j}R^{n-b_j}y_{b_j}.
$$

These are nonzero integers. With only one run, $A^{L_j}\mid y_{a_j}$ and $\log |y_{a_j}|\le H+O(N+g)$ suffice. Otherwise use the coordinate forms at 2 and 3 and $X_1,X_2-X_1,\ldots,X_m-X_1$ at infinity, where $m$ is the retained count. Each system is independent. We have

$$
\begin{aligned}
\log |X_j| &\le ng+H+O(N+g),\\
|X_j-X_1| &\le 2^{ng+O(N+g)},\\
|X_j|_2 |X_j|_3 &\le 2^{-(n+L_j)g+O(N)} .
\end{aligned}
$$

The second bound telescopes increments $A^i R^{n-1-i}W_i$. The third takes $A^{b_j}$ at 2 and $R^{n-a_j}$ at 3, using $|p|_p=1/p$. The product of all forms in their respective absolute values is at most

$$
2^{H-g\sum_j L_j+o(Ng)}.
$$

A violation by a fixed fraction of $N$ makes this less than $\|X\|_\infty^{-\delta}$ for some fixed $\delta>0$. By the Subspace Theorem [1] a fixed nontrivial integer relation holds on a subsequence. For the primitive-vector formulation, dividing out the coordinate gcd cannot increase the product by the product formula, and cannot increase the norm.

Yet when $b_j<n$, maximality gives $W_{b_j}\ne0$ and $v_2(y_{b_j})=v_2(W_{b_j})<g$. Thus $gb_j\le v_2(X_j)<g(b_j+1)$. A terminal run has valuation at least $gn$. Successive right endpoints are separated by lengths tending to infinity. The first nonzero term in the fixed relation has uniquely smallest valuation, a contradiction. This proves (8).

**Proof of A.** In (2) the two divisibility conditions coincide only at $a$ within the word, since both distances to the ends are below $hk$. The word belongs to our alphabet. Take $C=(1-X^h)(1-X^k)$, $d=h+k$. The periodic parts disappear over the integers. The outputs are $30c_{a-i}$ for the coefficients $c_j$ of $C$, extended by zero. All four spikes occur, so $y$ cannot vanish. The left and right zero runs have total length $N-2d-1$. Equation (8) and Section 2 give the limit. This uses the unreduced errors, including the spike invisible modulo five in VIII.

## 4. A common recurrence and a volume estimate

For Sections 4–10 assume $N\asymp g\to\infty$ and $H=o(Ng)$. We do **not** assume $H/g\to\infty$ at this stage. Choose $T_0=H+c(N+1)$ with $c$ a fixed sufficiently large constant so $|u_i|\le 2^{T_0}$. Let $d=\lceil4(T_0+g)/g\rceil=o(N)$, $L=\lfloor 2^{g/2}\rfloor$. The $(L+1)^{d+1}$ dot products of vectors in $\{0,\ldots,L\}^{d+1}$ with the initial $d+1$ entries have at most $1+2(d+1)L2^{T_0}$ possible integer values. A collision gives a nonzero relation satisfying Section 2. Use its actual degree, remove any factor $X^j$, and propagate from the known zero. We obtain a recurrence polynomial $G$ with both endpoints nonzero on every available row of $u$.

Extend $u$ to a two-sided rational sequence via $G$. Its annihilators form a nonzero ideal in $\mathbb Q[X]$. Let $P$ be its primitive generator with positive leading coefficient and degree $1\le r\le d$. Since $P\mid G$, $P(0)\ne0$. Also $G(\lambda)\ne0$ by the rational root test since its leading coefficient has absolute value below $A$. Extend $F=(AS-R)u$. As $P$ and $AX-R$ are coprime, $F$ has the same minimal polynomial.

For any two-sided sequence of minimal degree $v$ with nonzero constant coefficient, its first $v$-by-$v$ Hankel matrix $(s_{i+j})_{0\le i,j<v}$ is invertible. A dependence gives a shorter combination vanishing on $v$ consecutive rows, hence everywhere by the recurrence in both directions. More generally vanishing on $v$ rows in succession characterizes annihilation. Thus the initial finite data already determine $P$ uniquely on either word, since $N\ge2r$ eventually. This also shows independence from the chosen extension.

**Lemma 2.** Suppose the minimal polynomial is primitive $D$ of degree $v$ as above. Let the first $K+v-1$ entries be integers bounded in absolute value by $U$, where $K>v$. With $M(D)=|\operatorname{lc}D|\prod_\alpha\max(1,|\alpha|)$ over roots with multiplicity,

$$
(K-v)\log M(D)\le v\log(U\sqrt K). \tag{9}
$$

**Proof.** The $v$ by $K$ Hankel matrix has rank $v$. An orthogonal complement to its row space has basis the coefficient rows of $X^j D$ for $0\le j<K-v$. The maximal minors of this second matrix have gcd one, since the rows are independent modulo every prime by primitivity. The two systems of complementary minors are proportional up to signs. Indeed, after a column permutation and invertible row operations the matrices become $[I,E]$ and $[-E^{\mathsf T},I]$, where this follows by expansion. Thus the Hankel minors are a common nonzero integer multiple of the signed complementary minors.

By Cauchy–Binet and Hadamard, the row volume of the shifts is at most $(U\sqrt K)^v$. Orthogonalizing in increasing order of $j$ gives residuals which are $D$ times monic polynomials. Their coefficient Euclidean norms are at least $M(D)$, by Jensen's formula, the geometric-mean inequality on the circle and Parseval. Multiplication of the residual norms proves (9).

Apply (9) to $F$ with $K=N-r+1$. We get

$$
(N-2r+1)\log M(P)\le r\log(B\sqrt N).
\tag{10}
$$

In particular, all primitive divisors $J$ of $P$ have $\log\|J\|_1=o(g)$ uniformly, since $\|J\|_1\le2^{\deg J}M(J)$ by expansion, $M(J)\le M(P)$ and $r=o(g)$.

## 5. Small values at a common rational point

Let $D$ be any primitive positive-degree divisor of $P$, $v=\deg D$, and $J=P/D$. Put $W=J(S)u$, $V=J(S)F$. The two extended sequences have minimal polynomial $D$ by cancellation in the annihilator ideal. The observed data give $N-\deg J$ steps with

$$
A W_{i+1}=R W_i+V_i,\qquad |V_i|\le B\|J\|_1=2^{o(g)}.
$$

Here and below estimates hold uniformly over divisors. Applying (9) to $V$ with $K=N-r+1$ again gives the useful stronger estimate for a small factor,

$$
N\log M(D)=o(gv). \tag{11}
$$

For the rest of Sections 5–9 we may orient the data so $\lambda<1$. If needed reverse $u$, negate and reverse $F$, interchange $A,R$, and use the reciprocal polynomial up to sign. Then $\log A=g+O(1)$, $\lambda$ stays bounded below by a positive constant, and $\log |u_0|=H+O(N+g)$ in either orientation. The last estimate follows by applying the affine bounds in both directions to nonzero integer entries. Reversing a relation after padding through degree $N$ preserves its norm and span. Divisibility by $P$ becomes divisibility by the reciprocal since $P(0)\ne0$.

For every available $i$,

$$
|W_i-\lambda^iW_0|\le N\max |V_j|/A\le 2^{-g+o(g)}. \tag{12}
$$

Consequently $W_0\ne0$, since otherwise all observed $W_i$ vanish by integrality, contradicting invertibility of the first $v$-by-$v$ Hankel matrix. In this matrix subtract $\lambda$ times the preceding column from each column after the first, working right to left. All resulting entries outside the first column are $V_j/A$. Hadamard's inequality and the nonzero integral determinant imply

$$
1\le v^{v/2}(|W_0|+2^{-g+o(g)})\,2^{-(v-1)g+o(gv)}.
$$

Thus $|W_0|\ge 2^{(v-1)g-o(gv)}$, valid also for $v=1$. For any nonzero polynomial $Q$ with $Q(S)W_0=0$ within the data, (12) gives

$$
|Q(\lambda)|/\|Q\|_1\le 2^{-gv+o(gv)}.
\tag{13}
$$

In particular $0<|D(\lambda)|\le2^{-gv+o(gv)}$, since $\log\|D\|_1=o(g)$ and $P(\lambda)\ne0$. Taking $D=P$ in the determinant estimate gives

$$
H\ge (r-1)g-o(gr)-O(N+g).
$$

Also $A^{-r}\le |P(\lambda)|\le \|P\|_1 2^{-g+o(g)}/|u_0|$ by rational evaluation and (12), so $H\le rg+O(N+g)+o(g)$. Once $r\to\infty$ this yields $H\sim rg$.

## 6. Positive roots and the universal lower bound

For any primitive irreducible factor $f$ of degree $v$, there is a positive real root at distance $o(1)$ from $\lambda$. Indeed, fix a small $\delta>0$ below the lower bound on $\lambda$. If all real roots are at least $\delta$ away, pair the nonreal roots with their conjugates. For each such pair,

$$
|\alpha-\bar\alpha|^2\le 4|\alpha-\lambda||\bar\alpha-\lambda|.
$$

Bound every other root difference by twice the product of the two maxima of one and the root moduli. The real roots contribute a loss at most $\delta^{-v}$ on inserting their distances. With the leading factor of the discriminant included, this gives

$$
1\le |\operatorname{disc} f|
\le 2^{O(v^2)}\delta^{-v}M(f)^{2v}|f(\lambda)|<1.
$$

The last step uses $v=o(g)$, $\log M(f)=o(g)$ and Section 5. For degree one the same conclusion follows directly from the small value. This argument gives a positive root for each factor, without a hypothesis on how close $\lambda$ is to one.

If all factors were cyclotomic, only $X-1$ could occur. For $P=(X-1)^r$, the sequence $F$ agrees with a polynomial in the index of degree below $r$ by finite differences. Since $N>4(r-1)$, the product of its differences from the four alphabet values vanishes identically. Thus $F$ is constant and $P=X-1$ by minimality. Then $u$ is constant and $(A-R)u_0\in\{\pm9,\pm13\}$.

Return briefly to the original orientation. Since $3\nmid A-R$, this requires $A-R\in\{\pm1,\pm13\}$. For $g\ge10$, checking $3^j\equiv-(A-R)\pmod{1024}$ for $0\le j<256$ leaves only $(A-R,j)=(-1,0),(13,69)$. The exponent is taken modulo 256 since $3^{256}\equiv1$ modulo both 1024 and 257. Modulo 257 these cases require $2^g$ to be 0 or 237, neither among its 16 possible powers. This finite check is included in the program.

There is therefore a noncyclotomic factor $f$, with a positive root different from one. In particular $f(0)\ne0$. By the Dobrowolski bound in Voutier's version [2], for large $v=\deg f$,

$$
\ln M(f)>\tfrac14(\ln\ln v/\ln v)^3 .
$$

For bounded degrees there is a positive lower bound here too. Indeed measure at most two bounds all coefficients in each such degree, and a positive root different from one forces measure greater than one by considering the polynomial and its reciprocal. Since $\ln\ln v/\ln v$ is eventually decreasing, (10) now implies

$$
r\gg N\,(\ln\ln N)^3/(\ln N)^4.
$$

In particular $r\to\infty$ and $H\sim rg$. This proves (3) in the exceptional regime. Any failure of the uniform lower bound would yield a subsequence with the ratio to its right side tending to zero, itself in that regime. If $\lambda$ stays away from one, the positive root in the chosen orientation is at most $1-\delta$ for some fixed $\delta>0$. By the reciprocal polynomial $M(f)\ge(1-\delta)^{-1}$. Equation (10) then yields $r\gg N/\ln N$ and the stronger height bound by the same subsequence argument. This proves B without an existence assumption.

## 7. The last possible shift

We need a polynomial separation estimate even when the relation uses all $N+1$ entries. Suppose $D\mid P$ is as in Section 5 and a nonzero integral $Q$ of degree at most $N$ satisfies

$$
|Q(\lambda)|/\|Q\|_1\le\eta,\qquad \eta=2^{-gv+o(gv)}.
$$

We claim that if $\log\|Q\|_1\le(1-\varepsilon)g+o(g)$ for fixed $\varepsilon>0$, then $D,Q$ share a factor. For each root $\alpha$ of $D$, telescoping the difference of powers yields

$$
|Q(\alpha)|\le\|Q\|_1\max(1,|\alpha|)^N(\eta+N|\alpha-\lambda|).
$$

Multiplying the last parentheses with multiplicities gives at most

$$
N^v |D(\lambda)|/|\operatorname{lc}D|+\eta(3N)^v M(D)
\le 2^{-gv+o(gv)}.
$$

Here the first term uses no $\eta$. For all others extract one $\eta$ and bound the remaining factors by expanding the product of $1+N|\alpha-\lambda|$. Thus by (11),

$$
|\operatorname{Res}(D,Q)|\le
 M(D)^N\|Q\|_1^v 2^{-gv+o(gv)}<1 .
$$

The resultant is an integer, proving the claim. In particular two distinct irreducible factors of $P$ are impossible. Use the smaller degree for $D$ and the other factor for $Q$, with its own small-value estimate from Section 5. Hence $P=f^e$ with $f$ primitive irreducible of positive leading coefficient and $e\ge1$. Its positive root from Section 6 differs from one.

Now take a nonzero exact relation $C$ as in (4). If $P\nmid C$, put $J=\gcd(P,C)$ with primitive normalization, $D=P/J$, $Q=C/J$. By Gauss's lemma $Q$ is integral, and $D,Q$ are coprime. We have

$$
\|Q\|_1\le\|C\|_1\binom{N+r}{r}^{\!2}=2^{o(g)}\|C\|_1.
$$

To see this, split the linear factors of $J$ by root modulus. Divide by those of modulus at most one from the leading end using the series for $(1-\alpha/X)^{-1}$. Divide by the others from the constant end using $(1-X/\alpha)^{-1}$ and scalars $-1/\alpha$. Both divisions are exact, so in each stage the first $N+1$ coefficients suffice. The sum of the absolute series coefficients needed at either end is at most $\binom{N+r}{r}$ by counting tuples of nonnegative indices of sum at most $N$. The inverse leading coefficient costs at most one. Finally $r=o(N)$ and $N\asymp g$ give the stated exponential estimate.

We have $Q(S)W_0=0$ with $W=J(S)u$ even for $\deg C=N$. Equation (13) and the separation estimate contradict coprimality. Conversely, every multiple of $P$ within the available degree annihilates $u_0$ by the extension. This proves (4).

## 8. Counting independent relations

The $N+1-r$ shifts of $P$ through degree $N$ are independent, with maximum norm $2^{o(g)}$. By (4) no further independent vector fits below $2^{(1-\varepsilon)g}$. To see a matching upper bound write, in the original orientation,

$$
h_i=X^i(R-AX),\qquad h_i(S)u_0=-F_i .
$$

The $N-1$ polynomials $F_0 h_i-F_i h_0$ for $1\le i<N$ are exact relations of norm at most $2B(A+R)$. Independence follows from that of the $h_i$ and $F_0\ne0$. They vanish at $\lambda$ whereas $P$ does not. Adjoining $P$ therefore gives $N$ independent relations. This proves (5) and completes C.

## 9. From small coefficients to few terms

We first prove (6). Strip off the initial monomial of the rational multiple in D, which preserves divisibility since $P(0)\ne0$. For the exponents $j$ in its support take the $r$-component columns $(F_{i+j})_{0\le i<r}$. The span restriction gives all entries. By Section 4 a dependence is equivalent to a polynomial on these exponents divisible by $P$.

Choose a minimal dependent subset of size $s\le t$, necessarily $s\ge2$. Select $s-1$ independent rows. Signed maximal minors give an integer dependence $Q$ with

$$
\|Q\|_1\le s(B\sqrt{s-1})^{s-1}\le K(t)
$$

by Hadamard. This bound is independent of the original coefficients.

For every prime $p>B K(t)$ with $pd\le N-r$, we have $Q(X^p)\equiv Q(X)^p\bmod p$. The latter polynomial annihilates the extended $F$. On the first $r$ rows both computations use only observed integers. Thus $Q(S^p)F_i$ is divisible by $p$ and smaller than $p$ in absolute value. The $r$ zeros imply $P\mid Q(X^p)$.

Let $\beta>0$ be the root of $P$ with $\beta\ne1$. Each such prime produces a distinct positive root $\beta^p$ of $Q$. A real polynomial with $s$ terms has at most $s-1$ positive roots counted with multiplicity, by dividing out the lowest power and applying Rolle's theorem inductively. If (6) failed, successive doublings starting at $\lceil B K(t)\rceil$ would give $t$ such primes by Bertrand's postulate [3]. This proves (6). Since $\ln(2^t\lceil B K(t)\rceil)=\tfrac12t\ln t+O(t)$ and $r=o(N)$, inversion gives (7).

**Long spans away from one.** In the orientation $\lambda<1$, assume $\lambda\le 1-\delta$ for fixed $\delta>0$. By Section 6 take $0<\beta<1-\delta/2$. Suppose $t$ stays bounded. Construct $Q$ as before, remove its initial monomial and pass to a subsequence with fixed support size and all exponents divided by $N$ convergent. If all limits are zero, (7) already contradicts bounded support. Otherwise write

$$
Q=Q_0+X^a Q_1,\qquad Q_0\ne0,\qquad \deg Q_0=o(N),\quad a\gg N,
$$

cutting at the first positive limit. We have $M(f)\le M(Q)\le\|Q\|_1=O(1)$ and $|Q_0(\beta)|\le K(t)\beta^a$. Therefore

$$
|\operatorname{Res}(f,Q_0)|
\le M(f)^{\deg Q_0} K(t)^{\deg f-1} |Q_0(\beta)|<1,
$$

since $\deg f=o(N)$. Thus $f\mid Q_0$. The multiplicity bound on positive roots gives $e\le t-1$. Hence $P\mid Q_0^e$, a nonzero polynomial of bounded support and span $o(N)$, again impossible. This proves D.

**The price of sparsity.** Fix $0<\varepsilon<2$ and $2\le d=o(N)$. Write $L=\ln(N/d)$. For $3\le t\le(2-\varepsilon)L/\ln L$, the minimum $\ell^1$ norm of a nonzero exact integer relation on the entrances of span at most $d$ and support at most $t$ lies in

$$
[\min(A,R)/B,\ 2B(A+R)]. \tag{14}
$$

Indeed any smaller norm propagates by Section 2, after shifting the support to start at zero. This gives at least $r$ consecutive zeros on $u$, so $P$ divides the shifted polynomial. Equation (7) excludes it, uniformly since $L/\ln L$ increases for large $L$. Adjacent $h_i,h_{i+1}$ in Section 8 give the upper bound on every three consecutive entries. Thus the logarithm of this minimum is $g+O(1)$. This also explains why a support conclusion without a coefficient restriction would fail.

## 10. Sparse recurrences that hold on part of the word

In the exceptional regime put $b=H/g\sim r$. Fix $0<\varepsilon<2$ and $1\le d=o(N)$. For **any** nonzero rational $C$ of degree at most $d$ with at most $(2-\varepsilon)\ln(N/d)/\ln\ln(N/d)$ terms, examine the $N-d$ tests $C(S)F_i=0$. A failed test is a defect. There is no bound on the coefficients here.

**Corollary.** For every fixed $\eta>0$, the number of defects in every window of $\lceil(1+\eta)b\rceil$ tests tends uniformly to infinity. The total number of positions in runs of successful tests of length at least $\eta b$ is $o(N)$. In particular the defect count divided by $N/b$ tends to infinity.

**Proof.** If there are successful rows, restrict the columns at the support exponents to all these rows. Take a minimal dependence as in Section 9, giving a nonzero integer polynomial $Q$ supported there with $\|Q\|_1\le K(t)$ for $t$ the original support size. A one-term success is impossible. Here $\log K(t)=O(\log N)=o(g)$. The successful rows remain successful for $Q$. But $Q(S)F$ cannot vanish on all $N-d$ tests, by Section 4 and (7). Consequently $Q(S)u$ is nowhere zero by Section 2.

On any block of at most $Lb$ tests for a fixed real $L>1$, any fixed number of distinct maximal zero runs of $Q(S)F$ **within the block** have total length at most $b+o(b)$. To see this, repeat Lemma 1 starting at the left endpoint with the already filtered sequence. Its entries have log size at most $H+O(N+g)=H+o(H)$. Use the block length $m$ instead of $n$ in the exponents of $A,R$. In the proof, retain lengths comparable to $b$. The error in the logarithm of the product is $O(N+g+m+\log(m+1))=o(bg)$ and the logarithm of the vector norm is $O_L(bg)$. A violation by a fixed fraction of $b$ therefore gives precisely the same valuation contradiction, including for a run truncated at the right edge.

If a window as in the corollary had boundedly many defects along a subsequence, its successful tests would lie in boundedly many runs of $Q$ with total length at least $(1+\eta)b-O(1)$. This is impossible. Disjoint windows give the defect-count consequence since $b=o(N)$.

Finally partition into blocks of length $\lfloor Lb\rfloor$ and a remainder. At most $L/\eta+2$ original long runs meet each block, including the two possible edge pieces. These pieces are contained in at most that many runs for $Q$, allowing mergers. The preceding bound gives upper limiting density at most $1/L$, since the remainder costs $O_L(b)=o(N)$. Let $L\to\infty$.

## 11. Scope, checks and references

Theorem A concerns a particular realizable word at almost maximal **minimum** height. It supplies no exceptional family. Theorem B allows a slowly vanishing height ratio. Theorems C and D and the corollary are necessary conditions in that remaining regime. The distinction between span $N$ in (4) and $N-r$ in (6) matters. The latter proof needs $r$ observed rows of $F$. For long spans with $\lambda$ approaching one we do not have a general exclusion of bounded support. Variable gaps or different odd counts lead to nonconstant coefficients in (1). None of these results establishes convergence or rules out nontrivial cycles.

As an example for A, $h=48$, $w=16$ and $x=10$ give $N=4414$ and $Ng=88280$. The centered lift has $\lfloor H_{\min}\rfloor=88295$. There is no contradiction in exceeding $Ng$ at a finite size since the initial shift contributes $w$ bits. The two outer zero runs have lengths 2108 and 2111.

The [verification program](verify.js) and [expected output](checks.txt) test finite arithmetic. Each long sample is reconstructed by a whole-word congruence and independently by successive base-$A$ digits, with agreement required on the signed starting value. Both paths are replayed step by step. These checks cannot certify a limiting statement. The argument for A and the local packing in Section 10 use [1]. The lower bound (3) uses [2]. The prime count in (6) uses [3]. The two earlier papers [4,5] motivate the model. The proofs here do not require their asymptotic conclusions.

[1] J.-H. Evertse, [The p-adic Subspace Theorem](https://pub.math.leidenuniv.nl/~evertsejh/dio2011-padicsubspace.pdf), Theorem 1.1, Schlickewei's theorem.

[2] P. Voutier, [An effective lower bound for the height of algebraic numbers](https://arxiv.org/abs/1211.3110), Acta Arith. 74 (1996), 81–95. For an irreducible primitive polynomial $f$ of degree $v$, the logarithmic absolute height of a root is $\ln M(f)/v$.

[3] [Bertrand's postulate](https://math.stanford.edu/~ksound/Math155W10/Bertrand.pdf), Stanford course notes, Erdős's proof.

[4] Li Xiang, [Sparse multiples of a recurrence from two coprime periods](https://github.com/lx482422-pixel/collatz-records/blob/a228a30176c4f1b04ebff7a77b0839c8565c4dde/sparse-recurrences/Sparse.md), preprint VIII.

[5] Li Xiang, [Integer relations between differences of two Collatz paths](https://github.com/lx482422-pixel/collatz-records/blob/a228a30176c4f1b04ebff7a77b0839c8565c4dde/entry-relations/Relations.md), preprint IX.

Li Xiang initiated and directed the project. ChatGPT (如音, Ruyin) assisted substantially with derivations, programming, writing and internal review. This preprint has not undergone independent human peer review.
