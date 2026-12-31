# A dichotomy for fixed translates of odd Collatz record sets

**Li Xiang (李响)** · Research preprint · Not peer reviewed

[Paper](Dichotomy.md) · [PDF](Dichotomy.pdf) · [中文说明](README.zh-CN.md) · [Decision tool](decide.js) · [Verification](verify.js) · [Expected output](checks.txt)

The question is whether odd Collatz record endpoints can occur in pairs at a given modular difference at arbitrarily large depths. For a fixed nonzero integer difference the paper proves a dichotomy and provides a terminating decision procedure. This does not resolve the Collatz conjecture.

## Computational supplement · Density of surviving shifts

Among the first million positive shifts, 218,159 survive. How does that compare with the limiting proportion? For the natural density $\eta$ of Section 12, the following interval follows from an integer computation.

$$
0.21818927574158145126390479426712
\le\eta<
0.21818927574158145126390479426713.
$$

The density refers to positive integer **shifts**. It does not estimate the probability that an individual orbit converges.

Run `node density.js` in this folder. The [script](density.js) counts entire congruence classes, including every ternary lift in the absence of an earlier decision. It compares two implementations of state retention on all 200 levels.

### Counting all lifts

At depth $i$ put $C_i=\lfloor i\alpha\rfloor$, with $\alpha=\log_2 3$. In the notation of Section 2, set $Q=1$ and store the following triple for each witness over a chosen integer representative of the difference class.

$$
 x=C_i-a,\quad y=C_i-b,\quad H=2^{C_i-M}h .
$$

Here $x,y$ are integer offsets, distinct from the real surplus variable of Section 2. Initially the only triple is $(0,0,0)$. Every still undecided class carries a **set** of triples. Normalize the set by subtracting a common offset from all third coordinates.

Adding $c3^i$ to the representative increases every $H$ by $c2^{C_i}$. The three lifted sets may therefore be computed by adding $z=-1,0,1$ to all third coordinates in turn. These give the three possible residues of the common correction modulo 3. A change by a multiple of 3 induces only another common translation at the next level, so normalization can permute children but preserves all counts.

For $L=C_{i+1}-C_i$ enumerate the new offsets and accept integral $H'$ as follows.

$$
 0\le u<x+L,\qquad 0\le v<y+L,\qquad
 H'=(2^L(H+z)+2^u-2^v)/3.
$$

This is (1) with costs aligned to $C_{i+1}$. A lift with no successor is extinct. If any successor satisfies Appendix A, the entire lift survives. Otherwise the new set is retained. For the threshold test, add the common fractional part of $(i+1)\alpha$ to each new offset. Whether this fraction is below $1/10$ is decided by comparing $3^{10(i+1)}$ with $2^{10C_{i+1}+1}$.

The full calculation keeps all distinct triples and normalizes at the minimum. The second calculation normalizes at the maximum and drops a triple if another with the same third coordinate dominates both its offsets. This is safe since the latter has a superset of its possible next offset pairs with identical new third coordinates. The current threshold test is applied before pruning. Equal sets are grouped with their multiplicities. Each earlier decision contributes three times its count at the next level.

### Why the enclosure is rigorous

Let $G_n,F_n,U_n$ count the surviving, extinct and undecided classes modulo $3^n$, respectively. At level 14 the counts are $1\,018\,205$, $3\,737\,328$ and $27\,436$. Every class has natural density $3^{-n}$, so

$$
 G_n/3^n\le\eta\le (3^n-F_n)/3^n.
$$

At level 200 the two rational bounds, each multiplied by $10^{32}$ and rounded down, give the same integer, 21818927574158145126390479426712. No assumption about how the remaining classes split is necessary. The supplement uses the state normalization developed with ChatGPT (Ruyin) after the main manuscript, following Gemini's suggestion to study the unresolved ternary lifts.
