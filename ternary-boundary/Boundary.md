# The 3-adic boundary of differences of odd Collatz records

**Li Xiang (李响)**  
Research preprint · Version 1.0.0 · Not peer reviewed

## Abstract

A shift can pair two record residues at every finite depth even when no finite prefix of its ternary expansion guarantees survival. We identify these exceptional shifts with the boundary of a compact difference set. The boundary is Ahlfors regular of dimension $D=0.60705702599991596235\ldots$ and contains no rational point. A calculation at returns of an irrational rotation gives two positive matrices. A bounded error estimate for their products gives uniform descendant counts, two decision-time tails and an $O(X^D)$ error in counting surviving positive integer shifts up to $X$.

## 1. What does a shift specify?

One odd Collatz step sends $x$ to $(3x+1)/2^{v_2(3x+1)}$. Read the numbers of divisions by two backwards from a record endpoint. For a word $w=(g_1,\ldots,g_n)$ of positive integers, put $\alpha=\log_2 3$ and write

$$
 S_i=\sum_{j=1}^i g_j,\qquad D_i=i\alpha-S_i,\qquad
 W_w=\sum_{i=1}^n3^{i-1}2^{-S_i}.
$$

Call the word legal when $D_i>0$ at every nonempty prefix. The endpoint congruence follows by successively reversing odd steps. We use the modular model of [1, Section 1] throughout. Put

$$
 R_n=\{W_w\bmod 3^n:w\text{ legal of length }n\},\qquad
 K=\{z\in\mathbb Z_3:z\bmod3^n\in R_n\ \forall n\}.
$$

For a shift $d\in\mathbb Z_3$, a witness at depth $n$ consists of two such words $A,B$ with $W_B-W_A\equiv d\bmod3^n$. Only the residue classes are paired. The starting integers may change with depth. None of the conclusions requires or implies convergence of individual Collatz trajectories.

## 2. Two finite decisions

Every legal word extends by ones. Thus $K$ is compact with projections exactly $R_n$. A witness at every depth is equivalent to $d\in K-K$, by nested compactness in $K^2$. An empty witness level gives an **extinct** cylinder. Stop also if a witness has smaller and larger final surpluses $r,s$ satisfying

$$
 r\ge2.1\quad\text{or}\quad (r\ge1.1\ \text{and}\ s\ge3.1).
 \tag{1}
$$

Call that cylinder **passed**. The whole cylinder lies in $K-K$. We include the covering argument of [1, Appendix A], since here the shift may have arbitrary future digits.

Represent gaps by positions of ones in a binary word. Zeros after the last one can be charged against the surplus before the next word. For a block of length $L$ with twelve ones at positions $p_j$ starting from 1, use

$$
 C=\sum_{j=1}^{12}3^{j-1}2^{L-p_j},\qquad p_j<j\alpha+b.
$$

Let $A(L,b)$ be the resulting set of $C$ modulo $3^{12}$. Enumeration in [verify.js](verify.js) gives

| $(L,b)$ | $(19,2.1)$ | $(20,3.1)$ | $(18,1.1)$ |
| --- | ---: | ---: | ---: |
| Size | 21,133 | 48,674 | 7,517 |

The first set minus itself and the second minus the third both cover all 531,441 classes. The script lists increasing positions, then marks residues of pairwise differences until all are seen.

If $r\ge2.1$, pad both lengths to their maximum $M$. Add 19 bits per arm. The increment to $W_B-W_A$ is $3^n2^{-M-19}(C_B-C_A)$, so every lift by twelve digits can be matched. Both budgets gain $12\alpha-19>0$, allowing indefinite repetition.

In the other case of (1) with $r<2.1$, the length difference is an integer at least two. Pad the shorter length to $M-2$, leaving budgets at least 3.1 and 1.1 on the shorter and longer sides. Append blocks of lengths 20 and 18 respectively. They end at the same length $M+18$, so again the new difference uses a common unit times a difference of numerators after removing $3^n$. Both budgets end at least $1.1+12\alpha-18>2.1$. This proves the assertion.

Write $U_n$ for the set of depth $n$ cylinders still undecided, starting with the full space at depth zero. Put $E=\bigcap_n\bigcup_{C\in U_n} C$. A depth $n$ cylinder is a ball of radius $3^{-n}$.

**Theorem.** We have $E=\partial(K-K)$ and $E\cap\mathbb Q=\varnothing$. There is a probability measure supported on $E$ such that, uniformly for $z\in E$ and $n\ge0$,

$$
 \mu(z+3^n\mathbb Z_3)\asymp 3^{-Dn},\qquad |U_n|\asymp 3^{Dn},
$$

$$
 0.607057025999<D<0.607057026000.
$$

The Hausdorff and both box dimensions are $D$ and $0<\mathcal H^D(E)<\infty$. Under Haar probability, each outcome separately has probability of first occurring after depth $n$ comparable to $3^{-(1-D)n}$. The number of surviving positive integers up to $X$ is $\rho X+O(X^D)$, where $\rho$ is the Haar measure of $K-K$.

Exclusion of rationals uses [1, Sections 2–5]. For $P/Q$ with $3\nmid Q$, that argument gives either extinction or a finite pair with both surpluses at least 5. Its proof allows rational shifts even though the endpoint growth comparison in [1] concerns integers. The dimension and tail estimates below do not use this exclusion.

## 3. A finite description of all witnesses

Put $C_i=\lfloor i\alpha\rfloor$, $\varphi_i=i\alpha-C_i$ and $\delta=C_{i+1}-C_i$. At depth $i$ take an integer representative $d$ of the cylinder. For each witness with total costs $a,b$ record the triple

$$
 x=C_i-a,\qquad y=C_i-b,\qquad H=2^{C_i}(d+W_A-W_B)/3^i .
$$

All entries are integers. The surpluses are $x+\varphi_i,y+\varphi_i$. Remove duplicates and subtract the least third coordinate from every third coordinate. Call this finite set the **type**. The initial type is $\{(0,0,0)\}$.

Changing the representative by $c3^i$ adds $2^{C_i}c$ to all the old third coordinates. This multiplier is a unit modulo 3. In normalized coordinates, enumerate the children by adding the same $z\in\{0,1,2\}$ to all third coordinates. A multiple of three left over in this common translation gives only a common integer translation in the next generation. Normalization thus permutes the children without affecting descendant counts.

For every triple enumerate

$$
 0\le u<x+\delta,\qquad 0\le v<y+\delta,\qquad
 H'=\frac{2^\delta(H+z)+2^u-2^v}{3}.
$$

These are exactly the positive gaps $x+\delta-u,y+\delta-v$ allowed by legality. Keep $(u,v,H')$ if $H'$ is integral. For each $z$ stop the whole child if any triple passes (1), or if none survives the integrality test. Otherwise normalize again. Equal child types from different $z$ retain their multiplicities.

Set $g=\mathbf1_{\{\varphi_{i+1}<1/10\}}$. With $l=\min(u,v)$ and $h=\max(u,v)$, the pass test is $l\ge2+g$ or both $l\ge1+g$ and $h\ge3+g$. If $g=1$ then $\delta=2$. Label that step 0 and every other step by $\delta$.

## 4. Returns of the phase

Let $R(x)=\{x+\alpha\}$ denote rotation modulo one. For the section $J=[b_0,b_3)$ use the partition

$$
 b_0=1/10,\quad b_1=16-10\alpha,\quad
 b_2=27.1-17\alpha,\quad b_3=2\alpha-3.
$$

From phase zero the first entrance is at depth 19 with labels 1212120121201212122. The table includes the step of first return.

| Starting phase | Steps | Labels |
| --- | ---: | --- |
| $[b_0,b_1)$ | 12 | 121201212122 |
| $[b_1,b_2)$ | 29 | 12120121201212120121201212122 |
| $[b_2,b_3)$ | 17 | 12120121201212122 |

Each label adds $\alpha-\delta$ to both endpoints. The certificate verifies containment in $[0,1)$, the label test against $1/10$, avoidance of $J$ before the last step, and return into $J$. Signs of $a/10+b\alpha$ reduce to comparing integer powers.

Starting with the singleton at zero, the 19 steps give 37 types. The script applies all three words to every one of them. Every undecided output belongs to the same list. Exactly 25 types have no undecided output under any word. Each of the other 12, called **active**, reaches every active type under every word. One of these is $\{(0,1,0)\}$.

With parent rows and child columns let $M_j$ count active descendants after $j$ steps. The minima for $j=12,29,17$ are respectively 6, 375600 and 124. Entrywise integer multiplication gives

$$
 M_{29}=M_{17}M_{12}. \tag{2}
$$

These tests close the computation by induction. Including intermediate steps the computation visits 1,380 types. Each has at most 50 triples with $0\le x,y\le4$ and normalized third coordinate at most 34. These bounds concern distinct triples. Many witnesses may give the same triple.

## 5. Two matrices suffice

Enlarge the section to $J'=[7\alpha-11,2\alpha-3)$. Its first returns have length 12 to the left of $b_1$ and 17 at and to the right of $b_1$. This is verified by the same endpoint test, now without imposing any label condition beyond the rotation increments. The subinterval $[b_1,b_2)$ translates after 17 steps exactly onto $J'\setminus J$ and returns to $J$ after another 12 steps. Equation (2) therefore permits matrix products along $J'$. The intermediate factorization is algebraic. The actual types at the inserted time need not lie in the list of 37.

There is a further exact simplification for counting active descendants. Exchanging arms takes $(x,y,H)$ to $(y,x,H_{\max}-H)$ in a normalized type. This pairs the active types in six orbits. For $j=12,17$, summing columns in each pair gives the same result for either representative row. Denote the resulting six by six matrix by $Q_j$.

In the enumeration order of [verify.js](verify.js), retain rows 5, 3, 4 of $Q_j$ in that order as $R_j$ (indices start at one). A direct check gives $Q_j=U R_j$ with

$$
 6U^\top=\begin{pmatrix}2&5&0&0&6&6\\2&2&6&0&0&0\\0&0&6&0&0&0\end{pmatrix}.
$$

Writing $T_j=R_jU$ gives

$$
 3T_{12}=\begin{pmatrix}388&352&384\\7028&6380&6780\\2632&2368&2496\end{pmatrix},\qquad
 3T_{17}=\begin{pmatrix}9888&8976&9552\\172140&155880&165480\\65164&58984&62568\end{pmatrix}.
$$

Both are nonsingular. Thus $Q_{j_1}\cdots Q_{j_k}=U T_{j_1}\cdots T_{j_{k-1}}R_{j_k}$. This reduction preserves totals with a symmetric terminal weight. We use the full twelve states for the dimension certificate.

## 6. Uniform control of logarithmic growth

From $x\in J'$ let $A_0,A_1,\ldots$ be the matrices $M_{12},M_{17}$ read at successive visits, starting at $x$. For $k\ge1$ form rows

$$
 v_k=\mathbf1^\top A_0\cdots A_{k-1},\qquad
 u_k=\mathbf1^\top A_1\cdots A_{k-1}.
$$

Let $\ell_k,q_k$ be the base-three logarithms of the minimum and maximum coordinate ratios $v_{k,j}/u_{k,j}$. The empty product is the identity. Appending another matrix replaces each ratio by a convex average. If $m_*,M_*$ are the least and greatest entries of the two matrices, every such average contains the same weight vector

$$
 (m_*/M_*)u_k\big/\sum_j u_{k,j}
$$

as a component. Thus the range contracts by a factor at most $1-m_*/M_*<1$. The ratios remain in a fixed compact subinterval of $(0,\infty)$. Consequently $[\ell_k,q_k]$ shrinks uniformly to a function $F$ with error $O(\eta^k)$ for some $0<\eta<1$. Extend all three functions by zero outside $J'$.

For any nonzero nonnegative column $V$, the logarithm of $v_kV/u_kV$ lies in the same interval. Take $V=\mathbf1$ and remove the first matrix successively. The logarithmic differences telescope. Their errors sum to $O(1)$, independent of the word length and initial phase. Replacing the starting row by any coordinate row also costs only $O(1)$ by positivity of the first matrix.

Thus between original visits to $J$ separated by $N$ steps, the log count of active descendants of a single active cylinder equals

$$
 \sum_{i=0}^{N-1}F(R^ix)+O(1).
$$

Here $x$ is its starting phase. Equation (2) is used only on complete original returns. Set $D=\int_{J'}F(x)\,dx$. The integral already incorporates the frequency of visits.

## 7. A bounded error for every starting phase

The endpoints of $J'$ and its cut are on the same rotation orbit. Each jump of $\ell_k$ is at $\{r\alpha\}$ with $|r|\le17k+10$, since at most $17k$ steps are needed to pull back these endpoints. There are $O(k)$ intervals of constancy. Each has length $\lambda=\{s\alpha\}$ with $|s|=O(k)$. For an interval starting at $a$, interpreted modulo one,

$$
 \mathbf1_{[a,a+\lambda)}(x)-\lambda
 =\{x-a-\lambda\}-\{x-a\}.
$$

Along any $N$ iterates the two sums differ by at most $2|s|$ uncancelled terms. Apply this to the uniformly convergent series

$$
 F=\ell_1+\sum_{k\ge1}(\ell_{k+1}-\ell_k).
$$

The total error in replacing the orbit sum by $ND$ is bounded by a constant times $1+\sum k^2\eta^k$. In particular every active cylinder has $\asymp3^{DN}$ active descendants after $N$ steps to any later original section time. All constants are uniform.

## 8. From counts to a measure

At original section times, the active cylinders are precisely the cylinders meeting $E$. Positivity gives an infinite continuation of each active one, while all others disappear by the next return. For an arbitrary sufficiently large $n$, each active cylinder at the last visit at or before $n$ has a descendant meeting $E$ at depth $n$. Conversely every undecided cylinder at $n$ has an active ancestor at the visit one return earlier. The two gaps together are at most 58 steps. Bounding the intermediate branching by three proves $|U_n|\asymp3^{Dn}$.

The same argument starting at any undecided cylinder gives an upper bound $C3^{DN}$ for the number of undecided descendants $N$ levels later. One can advance to the next original visit, discard inactive types if a further return fits, and use the active estimate up to the penultimate visit. All omitted pieces have bounded length.

At each of a sequence of original visits tending to infinity choose one point of $E$ in each active cylinder, giving equal weight to the points. Take a weakly convergent subsequence on the compact space. Since cylinders are clopen, the uniform descendant estimates give every active cylinder of depth $n$ limiting mass $\asymp3^{-Dn}$. For any cylinder meeting $E$, use a point of the intersection to bracket it by active cylinders at neighboring visits. This proves the asserted regularity. Covering by cylinders gives the upper Hausdorff measure bound, and the mass estimate gives the lower bound. The same count proves both box dimension statements.

## 9. Where both decisions remain possible

From any active cylinder take a witness and append four gaps of one to each arm. This determines a lift passing by then, since $4(\alpha-1)>2.1$. For extinction take an active descendant of type $\{(0,1,0)\}$ at the next original visit. Its next label is 1. There are only two candidate gap pairs and hence at most two nonempty children. One child is extinct.

Every neighborhood of a point of $E$ contains such an active cylinder and therefore contains points of both $K-K$ and its complement. The converse follows because a finite decision gives an open neighborhood on one side. This proves $E=\partial(K-K)$.

The Haar probability of remaining undecided through $n$ is $3^{-n}|U_n|$. For each separate outcome take all active cylinders at the first original visit strictly after $n$. Each contains a cylinder with that decision after at most 30 more steps. This gives the matching lower bounds for both tails. In particular $E$ is Haar null.

For $n=\lfloor\log_3 X\rfloor$, each first-decision cylinder through depth $n$ contributes an error at most one when its Haar mass times $X$ is compared with its count in $[1,X]$. There are at most $\sum_{j=1}^n3|U_{j-1}|=O(3^{Dn})$ such cylinders. The remaining contribution is $O((1+X/3^n)|U_n|)$ including its Haar term. This gives the stated $O(X^D)$ error.

## 10. Numerical certificates

Run [verify.js](verify.js) with Node.js using the command in the accompanying guide. The expected output is in [checks.txt](checks.txt). The program reconstructs the types from the root. It checks the covers, interval itineraries, closure, positivity, factorization and symmetry reduction before evaluating the growth bounds.

At $k=30$ the expanded section splits into 31 intervals. The certificate computes outward bounds for $\int\ell_k$ and $\int q_k$, which enclose $D$. The first 70 fractional digits, grouped here across two lines, are

$$
 \begin{aligned}
 &0.60705702599991596235009263946710313\\
 &\phantom{0.}61019184659436670629767959131305553\ldots
 \end{aligned}
$$

All logarithms use integer bounds with scale $10^{95}$. Remove powers of two to reduce an argument $y$ to $[1,2]$. Sum 112 terms of $2\operatorname{atanh} z$ with $z=(y-1)/(y+1)$. Each term loses less than one scaled unit to truncation. The tail is at most $2z^{225}/(225(1-z^2))$, checked to be below one scaled unit. Endpoint lengths use the corresponding bounds on $\alpha$ with signs taken into account.

At depth 200, the passed fraction and one minus the extinct fraction enclose the survival density, independently of the dimension calculation. This reproduces the value in [2],

$$
 0.21818927574158145126390479426712\le\rho
 <0.21818927574158145126390479426713.
$$

## References and contributions

[1] Li Xiang. [A dichotomy for fixed translates of odd Collatz record sets](https://github.com/lx482422-pixel/collatz-records/blob/0aceac74cfa3fdfdf93dff84c3b758c583f63ee2/fixed-translates/Dichotomy.md). Research preprint, v1.0.0 (2026).

[2] Li Xiang. [Survival density computation and two implementations](https://github.com/lx482422-pixel/collatz-records/tree/0cadf296a6f99a91214dae65615e80c48560760d/fixed-translates). Supplement to [1].

Li Xiang initiated and directed the project. ChatGPT (如音, Ruyin) contributed substantially to the mathematics, software and exposition. Gemini suggested studying ternary branches, checked an earlier draft and contributed the three-dimensional reduction and high-precision comparison. AI checks are separate from peer review.
