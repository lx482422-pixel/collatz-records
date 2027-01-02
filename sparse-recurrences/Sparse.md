# Sparse multiples of a recurrence from two coprime periods

**Li Xiang (李响)**  
Research preprint VIII · Version 1.0.0 · 2 January 2027 · Not peer reviewed

## Abstract

A finite word has an obvious four-term annihilator modulo five. Its primitive rational recurrence behaves quite differently. For a family of degree $\ell=h(h-2)-1$, the reduction of that recurrence admits a four-term multiple of degree $\ell+O(h)$ in two classes modulo 15. In the other thirteen classes even nine terms require degree $\Omega(\ell^{3/2})$. When $20\mid h$ and $h\ge160$, the minimum degree with at most ten terms is exactly $\ell+h+1$. Over the rationals four terms require degree at least $(\ell-1)^2/4$ in all classes. The proofs include finite certificates.

## 1. Which polynomial is being multiplied?

Let $h\ge31$ be an integer, $k=h+1$, $\ell=h(h-2)-1$, $L=\ell-1$ and $a=\ell-2$. Brackets denote indicators. For $0\le i<2\ell$ put

$$
Y_i=-9-4[h\mid i-a]-4[k\mid i-a]+30[i=a].
$$

For the forward shift $S$, take the unique monic degree-$\ell$ solution of $B(S)Y_i=0$ for $0\le i<\ell$. Clear denominators and content, keeping the leading coefficient positive, to obtain $B_*$. Section 2 proves uniqueness. Write $B_5$ for its reduction modulo five.

The word takes values in the alphabet of affine errors of certain paired Collatz paths. For the shortcut steps $x\mapsto(3^b x+b)/2$, with parity $b$, read bits in time order and subtract the first state from the second. The four-step words $0101,1100$ send a difference $z$ to $(9z-9)/16$. The words $0011,1010$ give $(9z-13)/16$, and interchanging the arms changes the sign of the constant. We study the word algebraically. No realization by a long orbit is assumed or deduced.

Modulo five the spike disappears, so $C=(1-X^h)(1-X^k)$ annihilates every available window. Does a comparably sparse polynomial actually contain $B_5$ as a factor? The distinction matters even though both questions concern the same data.

## 2. Results and the recurrence equations

Let $d_j(B)$ be the minimum degree of a nonzero multiple of $B$ with at most $j$ nonzero coefficients over its indicated field, with empty minimum $+\infty$.

**Theorem 1.** For $h\equiv2,3\pmod{15}$ we have $d_4(B_5)=\ell+\Theta(h)$. For the remaining classes, $h\ge80$ and $1\le t\le9$,

$$
d_t(B_5)> L\left\lfloor h/(8t)\right\rfloor .
$$

If $20\mid h$ and $h\ge160$, then $d_{10}(B_5)=\ell+h+1$.

**Theorem 2.** For every $h\ge31$, let $P$ be the least power of two with $4P\ge L$. Then $d_4(B_*)\ge LP\ge L^2/4$. This is a necessary degree bound. Existence of a four-term rational multiple is left open.

For instance $h=160$ gives $\ell=25279$. Over $\mathbb F_5$ nine terms require degree greater than 50556, while ten suffice at degree 25440. Over $\mathbb Q$ four require at least $25278\cdot8192$.

**Deriving the equations.** Write $B_*=\sum b_iX^i$, $U=\sum b_i$, and $T_t=R_{t\bmod h}+C_{t\bmod k}$ where $R_i,C_j$ denote the sums in residue classes modulo $h,k$ respectively. Enumerating the recurrence rows by $t=a-i$ gives

$$
9U+4T_{-1}=0,\qquad 30b_t=9U+4T_t\quad(0\le t<L).
$$

Initially set $b_\ell=1$. Subtract the first equation from the others and divide those differences by two. Modulo two they force $b_t=0$ for $t<L$, then the first row forces $b_L=1$. The square system is invertible modulo two. Thus the monic solution exists uniquely with odd denominators. Primitive normalization preserves the parity pattern $B_*\equiv X^L(1+X)\pmod2$.

## 3. Two periodic components modulo five

For integer coefficients before reduction, $H_t=(9U+4T_t)/30$ is a sum of two rational periodic sequences. It agrees with $0,b_0,\dots,b_{L-1}$ on $[-1,L-1]$. It obeys the monic recurrence

$$
(X^h-1)(X^k-1)/(X-1)
$$

of order $2h$ with constant coefficient $-1$. Thus the whole two-sided sequence is integral by recurrence in both directions. After reduction modulo five its decomposition still exists. Indeed the two spaces of periodic sequences have dimensions $h,k$, intersect in the constants and span the $2h$-dimensional solution space. This avoids division by 30 in the residue field.

Write $H_t=a_{t\bmod h}+e_{t\bmod k}$ with $e_0=0$. If $H$ vanished identically, $B_5$ would be supported at $L,\ell$. In the original equations the two corresponding columns have rows $(-9,-9),(-9,-13)$ at $i=0,h-2$, of determinant 36. This contradicts primitivity. Thus $H$ is nonzero.

Reducing the integer identity $30H_t=9U+4T_t$ for every $t$ gives $U+R_i+C_j=0$ for all $i,j$ by coprimality. Write $R_i=r$, $C_j=c$ and let $S_a,S_e$ be the two period sums. For $0\le i\le h-3$ the $h$-row $i$ omits $k$-indices $i+1,i+2,i+3$, and the $k$-column $i+3$ omits $h$-indices $i,i+1,i+2$. Neither uses the two free end coefficients. Hence

$$
\begin{aligned}
(2-h)a_i+e_{i+1}+e_{i+2}+e_{i+3}&=u=S_e-r,\\
(3-h)e_{i+3}+a_i+a_{i+1}+a_{i+2}&=v=S_a-c.
\end{aligned}
$$

This gives an invertible linear update on $(a_i,a_{i+1},e_{i+1},e_{i+2},u,v)$. First solve for $e_{i+3}$, then $a_{i+2}$. In reverse solve for $a_i$, then $e_{i+1}$. Its unrestricted extension need not equal the original periodic extension.

## 4. Two small bivariate polynomials

In $\mathbb F_5[X]$ put

$$
Q=(1-X)\big(4(1+X+X^2)^2-(19-2h)(21-2h)X^2\big).
$$

It has degree five. On the unrestricted extension the two equations of Section 3 have shift matrix with rows $(2-h,S(1+S+S^2))$ and $(1+S+S^2,(3-h)S^3)$. Apply its adjugate and then $1-S$ to remove the constants. Cancelling the invertible shift and a scalar gives $Q(S)$ on both sequences. Since $X^5Q(1/X)=-Q(X)$, the same cancellation works for reversed coefficients.

Write $a^{[t]}=\sum_{i<h}a_{(t+i)\bmod h}X^i$ starting at $i=0$, and define $e^{[t]}$ similarly with period $k$. Put $W_t=(1-X^k)a^{[t]}+(1-X^h)e^{[t]}$. Then $W_t/C$ generates $H_t,H_{t+1},\ldots$, so

$$
CB_5=W_0+X^L\big((b_L+b_\ell X)C-W_L\big).
$$

The possible degrees after multiplying the pieces by $Q$ lie in the following end intervals.

| Piece | Left | Right |
|---|---|---|
| $Qa^{[0]}$ | $[0,4]$ | $[h,h+4]$ |
| $Qe^{[0]}$ | $[0,5]$ | $[k,k+4]$ |
| $Qa^{[L]}$ | $[0,6]$ | $[h,h+4]$ |
| $Qe^{[L]}$ | $[0,4]$ | $[k-1,k+4]$ |

Indeed six successive entries inside $a_0,\dots,a_{h-1}$ or $e_1,\dots,e_h$ cancel. The shifted lists start at $a_{h-2}$ and $e_1$, respectively. This explains every possible break.

Consequently $QCB_5=A(X,X^h)+X^L D(X,X^h)$ with both $A,D$ supported on $X^iY^j$, $0\le i\le7$, $0\le j\le2$. The resulting 48 univariate slots are distinct.

## 5. A finite certificate for all parameters

For the six-dimensional update $T$ of Section 3, test on its six basis vectors that $T^m=I$ and the first and third coordinates of $\sum_{j=0}^{m-1}T^j$ vanish. The program verifies the following choices.

| $h\bmod5$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $m$ | 20 | 65 | 15 | 15 | 65 |
| Representatives | 4 | 13 | 3 | 3 | 13 |

Take $31\le h<31+m$ in each row class. At each of these 36 representatives test every projective initial direction, normalizing its first nonzero coordinate to one. There are $(5^6-1)/4=3906$. Generate $a_0,\ldots,a_{h-1},e_1,\ldots,e_h$ and set $e_0=0$. Complete $b_L,b_\ell$ to make their distinct row sums $r$. Keep $H_{-1}=0$, $C_0=C_1=C_2=c$ and $hr+r+c=0$. These are necessary tests. No lifting of every candidate to characteristic zero is assumed.

**Why the test repeats.** Increasing $h$ by $m$ preserves the ends of both lists and both sums. With the last two terms temporarily set to $H_t$, every row sum is

$$
(h-2)a_i+S_e-e_{i+1}-e_{i+2}-e_{i+3}
$$

with periodic indices. For $j=0,1,2$ the column sum after completion is

$$
(h-3)e_j+S_a-a_{j-1}-a_{j-2}-a_{j-3}+b_{(h-3)k+j}.
$$

These follow by listing indices of a given residue. All end corrections and tests therefore repeat, since $5\mid m$.

Each of the 48 slots uses $b_q$ at $q=w+i-d+(j-f)h$ with $w=0,L$, $0\le d\le6$, $0\le f\le2$. Its position relative to $0,L,L+1$ is unchanged since $2h+7<L$. Below $L$, nonnegative indices use only bounded end offsets, since $L\equiv-2\bmod h$ and $L\equiv1\bmod k$. Hence both polynomials repeat. Steps 20 and 65 apply only outside the two exceptional residue classes.

## 6. What the certificate proves

Both $A,D$ are nonzero. For $h\equiv2\pmod{15}$ the certificate gives $A=P_0(X)(1-XY)^2$ with $\deg P_0\le2$ and $D=-X^2 A$. For $h\equiv3\pmod{15}$ it gives $D=P_0(X)(1-Y)^2$ with $\deg P_0\le3$ and $A=-XD$. For all other directions cancel the common bivariate factor, leaving $A_0,D_0$. Let $v$ count the vertices of the convex hull of the exponent vectors.

| Case | Directions |
|---|---|
| Exceptional classes 2 and 3 | 31 and 156 |
| $v(A_0)+v(D_0)=8,9,10$ | 32, 16, 56 respectively |

Here is how to check the cancellation. Write $A=a+bY+cY^2$, $D=d+eY+fY^2$ over $\mathbb F_5[X]$, and put $s=cd-af$, $t=ce-bf$. The code verifies $cf\ne0$ and $(s,t)\ne(0,0)$. Over $\mathbb F_5(X)$ every common factor divides $s+tY$. A common root exists exactly when $cs^2-bst+at^2=0$, which forces $t\ne0$. In this case divide both by $s+tY$ after multiplying by $t^2$. Finally remove the common content of all the coefficients in $X$. Gauss's lemma gives the reduced pair. The program checks the cross product and coprimality again.

Vertices are calculated by integer oriented areas, with an additional strictly exposing linear functional for every counted vertex. For the 104 ordinary directions the two reduced polynomials have equal positive degree in $Y$, and both have nonzero constant terms in $Y$. Section 9 describes a further test on the two extreme faces.

**Special case $20\mid h$.** At $h=40$ the single direction gives $(A,D)=4(1-X)^2(1-Y)(P_1,R_1)$, up to normalization, where

$$
\begin{aligned}
P_1&=1+4X+2X^2+Y(X+3X^2),\\
R_1&=2+4X+Y(3+X+4X^2).
\end{aligned}
$$

The period 20 carries this identity to the full class.

## 7. The two exceptional families

With the parameters in the following table, Section 6 and cancellation of one factor of $C$ give, up to a nonzero scalar,

$$
Q(1-X^u)B_5=X^b(1-X^n)(1-X^w)P_0 .
$$

| $h\bmod15$ | $u$ | $w$ | $n$ | $b$ |
|---|---|---|---|---|
| 2 | $h$ | $k$ | $L+2$ | 0 |
| 3 | $k$ | $h$ | $L-1$ | 1 |

In particular $u\mid n$, $3\mid w$, $5\nmid w$. Write $P_0=X^v P'$ with $P'(0)\ne0$. If $P'$ has no irreducible cubic factor, its roots lie in $\mathbb F_{25}^\times$ and have orders dividing $24\mid8w$. Root multiplicities in $(1-X^w)P'$ are at most four. Thus this product divides $1-X^{40w}$. Otherwise $P'$ is an irreducible cubic up to scaling. Its roots have orders dividing 124. If it divides $1-X^w$, use exponent $5w$. Otherwise it is coprime to that binomial and exponent $124w$ works. Therefore for some $M\in\{5,40,124\}$,

$$
B_5\mid X^{b+v}(1-X^n)(1-X^{Mw}).
$$

Here $n\equiv\pm3\bmod w$, so the four terms are distinct.

**Lower bound.** Suppose $F=B_5R\ne0$ has at most four terms. If $\deg(P_0R)\le u-2$, then $G=(1-X^w)P_0R$ has degree at most $2u-1$ and is nonzero modulo $X^u-1$. Indeed $\gcd(X^w-1,X^u-1)=X-1$ since $\gcd(w,u)=1$. In the product of $G$ with $\sum_{i=0}^{n/u-1}X^{iu}$ each block of length $u$ numbered 1 through $n/u-1$, starting from block 0, equals this same nonzero remainder. There are more than 24 such blocks, yet the product is a shift down by $b$ of a scalar times $QF$, with at most 24 terms. Hence $\deg(P_0R)\ge u-1$. Comparing degrees gives $\deg F\ge n+w+b-6$.

## 8. Lifting a sparse multiple to three variables

Suppose $h\ge80$, $1\le t\le10$ and $B_5\mid F=\sum c_iX^{n_i}\ne0$ with at most $t$ distinct terms and $\deg F\le L\lfloor h/(8t)\rfloor$. On the circle of residues modulo $L$ some gap has length at least $L/t$. Rotate its right endpoint to zero. This gives a common shift $0\le\delta<L$ with

$$
n_i+\delta=Lq_i+r_i,\quad 0\le r_i\le(1-1/t)L,\quad m=\max q_i\le h/(8t).
$$

Write $A'=A(X,X^h)$ and $D'=D(X,X^h)$. In $QC X^\delta F (D')^m$ replace $X^L D'$ by $-A'$ modulo $QCB_5$. Cancelling $QC$ in the resulting divisibility yields

$$
B_5\mid\sum_i c_i X^{r_i}(-A')^{q_i}(D')^{m-q_i}.
$$

No inverse of $D'$ is needed. The degree on the right is at most $(1-1/t)L+(2h+7)h/(8t)< L-(2h+6)$ for $h\ge80$, $t\le10$. Since $D\ne0$ and the slots are disjoint, $\deg B_5\ge L-(2h+6)$ by Section 4. Hence the sum vanishes.

Rotate the $r_i$ modulo $h$ likewise, obtaining $r_i+\epsilon=hb_i+a_i$ with $0\le\epsilon<h$, $0\le a_i\le(1-1/t)h$. The polynomial

$$
\sum_i c_i X^{a_i}Y^{b_i}(-A)^{q_i}D^{m-q_i}
$$

vanishes at $Y=X^h$ and has $X$-degree at most $(1-1/t)h+7m<h$. Thus it vanishes identically, since the degree intervals for different powers of $Y$ are disjoint. By substitution and Gauss's lemma,

$$
A_0+ZD_0\ \mid\ V=\sum_i c_i X^{a_i}Y^{b_i}Z^{q_i}.
$$

The triples recover the original exponents, so $V$ has exactly the support size of $F$. Also $V(X,X^h,X^L)=X^{\delta+\epsilon}F$.

## 9. Two more terms from the extreme faces

For any polynomial over a field, each vertex of its exponent hull produces a distinct vertex of the hull of a nonzero product. Choose a linear functional exposing the vertex uniquely, perturbed to expose a unique vertex of the other factor too. The product term cannot cancel. Any other decomposition of its exponent would also have to maximize the same perturbed functional on each factor, proving uniqueness.

The hull of $A_0+ZD_0$ has $v(A_0)+v(D_0)$ vertices on its two $Z$ levels. Consider each of its extreme $Y$ faces, suppressing the common power of $Y$. It has the form $a(X)+Zd(X)$ with both coefficients nonzero of degree at most seven. The corresponding face of the product is the product of face polynomials. All original vertices strictly between the two $Y$ levels still contribute distinct vertices strictly between the product levels, by the preceding argument.

The lowest and highest $Z$ levels in a product face have at least the respective endpoint counts in $X$ (one for a monomial, two otherwise). If the face has only the original number of vertices' worth of terms, all its terms must therefore be at those two levels. Removing a common $Z$ power gives $f(X)+Z^j g(X)$, $j>0$, with $f,g$ each monomial or binomial. Substituting $Z=-a/d$ forces

$$
(a/d)^j=\pm f/g.
$$

**A bounded test.** Cancel the gcd of $a,d$ and ignore zero roots. Each side of the resulting zero and pole pair has at most seven distinct points. For a binomial over $\mathbb F_5$, its nonzero root set is a coset of a finite subgroup in the algebraic closure, with uniform multiplicity a power of five. For a monomial take the empty set.

Let $S,T$ be these sets for $f,g$. At a shared point multiplicities cancel or one side survives uniformly. Thus the ordered zero and pole sets must be one of

$$
(S\setminus T,T\setminus S),\qquad (S,T\setminus S),\qquad (S\setminus T,T).
$$

Powers on the left do not affect the two sets.

## 10. Finishing the finite-field proof

If $|S|>14$, at least $|S|-7>|S|/2$ elements are shared. The intersection of two meeting cosets is a coset of the intersection of their subgroups. Thus $S\subseteq T$. Strict inclusion gives more than seven uncancelled poles. Equality forces complete cancellation or more than seven points on one side. Complete cancellation gives the empty pair, already obtained using two monomials. Interchanging $S,T$ gives the same bound.

Enumerate $1$ and $X^n+c$ for $1\le n\le14$, $5\nmid n$, $c\in\mathbb F_5^\times$. These monic square-free polynomials include all required sets, since taking fifth roots preserves the coefficient field. Use polynomial gcd for intersections and division for differences. The three patterns give 3057 distinct ordered pairs. **None** of the 208 extreme faces gives one of these pairs after reduction, removal of zero roots and passage to monic radicals. The accompanying certificate checks this finite assertion.

Thus each face needs at least one extra term. The total support of $V$ is at least $v(A_0)+v(D_0)+2\ge10$. Section 8 proves the exclusion for $t\le9$.

**Attaining ten.** For $20\mid h$ the common factor $4(1-X)^2(1-Y)$ in Section 6 divides $QC$ after $Y=X^h$, since $Q$ and $1-X^k$ each supply $1-X$. Thus

$$
J=P_1(X,X^h)+X^L R_1(X,X^h)
$$

is a multiple of $B_5$ with ten terms of degree at most $L+h+2$, attaining that degree. The pair $P_1,R_1$ is coprime. The two linear polynomials in $Y$ are nonproportional over $\mathbb F_5(X)$ and the two coefficients of $P_1$ are coprime in $X$.

When $h\ge160$, $L+h+2\le L\lfloor h/80\rfloor$. For a ten-or-fewer-term multiple of smaller degree Section 8 applies with $t=10$. Substitution gives $J\mid X^{\delta+\epsilon}F$. Since $J(0)=1$, it divides $F$, a contradiction. This proves Theorem 1.

## 11. A binary obstruction over the rationals

Write $B_*=X^L K+2G$ with $K=b_L+b_\ell X$ and $\deg G<L$. Bars denote reduction modulo two. Set $A=\bar G/\bar K\in\mathbb F_2[[X]]$, reusing a letter from the finite-field proof. We have

$$
A\equiv \psi=X+(1+X)^{-2}\pmod{X^{21}} .
$$

Indeed $15(b_t/2)=T_t-T_{-1}$ for $0\le t<L$. The two odd coefficients have $h$-indices $h-2,h-1$ and $k$-indices $1,2$. Hence $T_{-1}$ is odd and $T_t\equiv[t=1]+[t=2]$ for $0\le t<h-2$. Divide the resulting series by $1+X$.

**Lemma.** Take a dyadic integer $M=2^j$, $j\ge0$. Let $W=\sum X^{r_i}A^{q_i}$ have one to four distinct pairs with $r_i\ge0$, $\min r_i=0$, $0\le q_i<2M$. For four terms require the largest $q_i$ to occur an even number of times. Then $\nu(W)\le4M$, where $\nu$ is order at zero. Equality occurs for $(1+A+XA+X^3)^M$.

For $M=1,2,4$, discard terms starting above $4M$. An odd number of starts at zero settles the assertion. Four starts at zero with distinct pairs contradict the even multiplicity condition. Choose the two distinct exponents at zero, then zero, one or two more pairs with $1\le r\le4M$. Test the multiplicity condition only for four terms. Enumeration gives

| $M$ | Tests | Maximum order |
|---|---|---|
| 1 | 25 | 4 |
| 2 | 1206 | 8 |
| 4 | 46172 | 16 |

All these computations only need the first 21 coefficients. We retain the full unit $A$ throughout the induction.

## 12. Descent and the low-order tests

For $d\ne0$ we have $\nu(1+A^d)=2^{v_2(|d|)}$ by squaring and $\nu(1+A)=1$. Negative powers are allowed. Set $T=2^{v_2(|d|)}$, $Z=1+A^d+X^TA^e$, $s=\nu(Z)$. The following table maximizes over all indicated exponents and unrestricted $f$.

| $T$ | $e$ | Max $s$ | Max $\nu(Z+X^sA^f)$ |
|---|---|---|---|
| 1 | any | 6 | 20 |
| 2 | odd | 3 | 12 |
| 4 | odd | 5 | 10 |

Also the even-degree part of $A^e+A^f$ has order at most six for $e,f$ of opposite parity. These tests use $d,e,f$ modulo 32, since $A^{32}\equiv1\bmod X^{32}$. The code multiplies by $X+\sum_{j=0}^{10} X^{2j}$ modulo $X^{21}$ to list the powers. Each claimed order is below 21.

Assume $M\ge8$ and $\nu(W)>4M$. If all $q_i$ have equal parity, divide by $A^{\min q_i}$, retain the even-degree part and take its square root. The result has order greater than $2M$ and meets the hypotheses at $M/2$. It retains a start at zero, and if four terms remain the largest exponent still occurs evenly often. This contradicts induction.

Otherwise exactly two terms start at zero. Divide by the lower of their two powers of $A$. The first two terms become $1+A^d$, $0<d<2M$, so $T\le M$. At least one more term is needed. Write the remaining terms as $X^r A^e$ and possibly $X^s A^f$, $0<r\le s$. At least one of the exponents $d,e,f$ present is odd.

If the last starts coincide, put $U=2^{v_2(|e-f|)}$. Cancellation requires $r+U=T$, so $T$ is even. If $U>1$ both $e,f$ are odd. Then $X^r A^e(1+A^{f-e})$ contributes an uncancelled odd degree $T+1$. If $U=1$, $r=T-1$ is odd and the even-part test gives an uncancelled odd degree at most $T+5$.

## 13. Distinct starts and the lift from $B_*$

For distinct remaining starts, or just one, necessarily $r=T$. The first three terms give $Z$. We claim $\nu(Z)\le3M$. If $T\nmid e$, the coefficient at $T+2^{v_2(|e|)}$ survives, since $1+A^d$ has only multiples of $T$. If $T\mid e$, take a $T$-th root and use the first row of Section 12 to get $\nu(Z)\le6T$. This suffices unless $T=M$. Then $d=M$ and $e$ is 0 or $M$, since the lower initial exponent lies in $[0,M-1]$. The two root orders are respectively 2 and 3.

Thus the fourth term must start at $s=\nu(Z)$. For $T=1$ the table settles the claim. For even $T$ and even $e$, necessarily $f$ is odd. The first three terms have only even degrees, so degree $s+1\le3M+1$ survives. For even $T$ and odd $e$, $s=T+1$. Use the table at $T=2,4$. For $T\ge8$, after division by $X^T$ the first seven coefficients agree with $1+A^e+XA^f$, of order at most six by the first row. This finishes the lemma.

**Applying it.** Clear denominators of a four-or-fewer-term rational multiple $F=\sum 2^{a_i}c_iX^{n_i}$ with $a_i\ge0$, odd $c_i$ and distinct $n_i$. Choose a term minimizing $La_i+n_i$ and shift by $0\le\delta<L$ to make its exponent divisible by $L$. Write

$$
n_i+\delta=Lq_i+r_i,\quad 0\le r_i<L,\quad u=\min_i(a_i+q_i),\quad q_*=\max_i q_i .
$$

The selected term attains $u$ with $r_i=0$. Modulo $B_*$ replace $KX^L$ by $-2G$ in $K^{q_*} X^\delta F$, then divide by $2^u$. By primitivity and Gauss's lemma,

$$
B_*\mid\sum_i 2^{a_i+q_i-u}c_i X^{r_i}(-G)^{q_i}K^{q_*-q_i}
\quad\text{in }\mathbb Z[X].
$$

## 14. The last dyadic interval

Divide the last polynomial by the unit $K^{q_*}$ in $\mathbb Z_{(2)}[[X]]$ (odd denominators). Its reduction is

$$
W=\sum_{a_i+q_i=u}X^{r_i}A^{q_i}\equiv0\pmod{X^L}.
$$

It has distinct pairs and a start at zero. If all four terms survive, the largest surviving $q_i$ occurs evenly often. Indeed those terms have minimal $a_i$, and $2^{-\min a_i}F$ is divisible by $B_*$ over the integers. Its value at 1 is even by Section 2.

Suppose $\deg F<LP$. Then $q_*\le P$. If the surviving $q$-span were at most $P-1$, factoring out the smallest power and applying Section 11 with $M=P/2$ would give order at most $2P<L$. Thus both 0 and $P$ survive. A surviving $q=P$ has $a=u-P$, the global minimum since all $q_i\le P$. Conversely every minimum-$a$ term survives with $q=P$. So there are evenly many such terms even if fewer than four terms survived.

A $q=0$ term has $r\ge\delta$, and a $q=P$ term has $r<\delta$. In particular $\delta>0$. There are two distinct $q=P$ terms, at most one starting at zero. Cancellation at degree zero requires two starts there. Thus all four terms survive and their pairs are

$$
(0,a),\ (0,P),\ (r,P),\ (s,0),\qquad 0<a<P,\quad 0<r<\delta\le s.
$$

Set $T=2^{v_2(P-a)}\le P/2$. Then $r=T$. After dividing by $A^a$, the first three terms are the $T$-th power of $1+(1+X)A^{(P-a)/T}$. The exponent is odd. Its unit power modulo $X^4$ is $1+X+X^2$ or $1+X+X^3$, so the root order is 3 or 2. Hence $s=3T$ or $2T$, since both are below $L$. All four $q,r$ pairs are multiples of $T$.

## 15. The obstruction modulo four

Let $N=\nu(W)$. Taking the $T$-th root after division by $A^a$, the first row of Section 12 gives $N\le20T$. Since $L\ge897$ and $N\ge L$, we have $T\ge8$. Also $T\mid N$, and the lemma gives $N\le4P<2L$.

All four terms survive, so the integral series from Section 14 satisfies

$$
\widetilde W=\sum_i c_i X^{r_i}(-G/K)^{q_i}
=(X^L+2G/K)R,\qquad R\in\mathbb Z_{(2)}[[X]].
$$

Modulo four, a $T$-th power is supported on multiples of $T/2$. Indeed a $(T/2)$-th power is supported there modulo two by Frobenius. Writing it as a series in $X^{T/2}$ plus twice another series and squaring gives the assertion. Thus $\widetilde W$ has the same support restriction modulo four.

But $\nu(\bar R)=N-L<L$. At degree $N-L$, the right side has coefficient 2 modulo four since $\bar G/\bar K$ has constant term one. This is impossible. We have $4\mid T/2$ and $T\mid N$, whereas $L=(h-1)^2-3$ is 1 or 2 modulo four. This proves Theorem 2.

## 16. Scope and reproducibility

For context see M. Giesbrecht, D. S. Roche and H. Tilak, [Computing sparse multiples of polynomials](https://arxiv.org/abs/1009.3214). Here the degree bounds are family-specific and impose no coefficient height cap. These results give no general reduction from a Collatz orbit.

Run the [finite certificate](verify.py) with Python 3.10 or later and compare the [output](checks.txt). The [independent check](crosscheck.py) solves the full systems at the representatives and their next periods. It obtains the coprime pair by linear elimination and checks radical supports by Frobenius. See its [output](crosscheck.txt). The finite tables are part of the proof. The reductions to them are mathematical arguments.

Li Xiang initiated and directed the project. ChatGPT (如音, Ruyin) assisted substantially with derivations, programming, writing and internal review. No external peer review is claimed.
