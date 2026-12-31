# First meetings before a simultaneous record in two odd Collatz trajectories

**Li Xiang (李响)**  
Research preprint · Version 1.0.0 · 31 December 2026 · Not peer reviewed

## Abstract

Consider odd Collatz trajectories from $x$ and $x+24$. Require that both trajectories first exceed their respective starts at time $m$ and have the same value then. For $x\ge 9^m$ we determine all possible first synchronous meeting times $t$. The first possible $m$ is 12. For every admissible $m$, every integer from 3 through an explicit upper endpoint occurs. That endpoint is either $m-3$ or $m-4$. Each feasible pair of times occurs on an entire residue class above the cutoff. We also give exponentially many such classes along a subsequence. The cutoff gives a simple uniform test for first exceedance. No statistical model for a trajectory is used.

## 1. Statement

Let $U(x)=(3x+1)/2^{v_2(3x+1)}$ on the positive odd integers. Write $H(x)=\min\{i\ge1:U^i(x)>x\}$, with the minimum of the empty set taken as infinity. A meeting always means equality at the same time. We do not count intersections at different times.

Set $\alpha=\log_2 3$ and $\gamma=\alpha-1$. For each positive integer $m$, consider positive odd $x\ge9^m$ satisfying

$$
 H(x)=H(x+24)=m,\qquad U^m(x)=U^m(x+24).
$$

Let $t$ be the first synchronous meeting time of these two trajectories.

**Theorem 1.** Such an $x$ exists with prescribed $(m,t)$ if and only if there is an integer $k\ge7$ such that

$$
 m=1+\lfloor k/\gamma\rfloor,\qquad
 3\le t\le 1+\lfloor(k-2)/\gamma\rfloor.
$$

For every allowed pair, the set of all such $x$ above the cutoff is a nonempty union of residue classes modulo $2^{m+k+1}$, restricted to that range.

**Examples.** The possible $t$ for $m=12$ are $3,\ldots,9$. For $m=14$ they are $3,\ldots,11$. For $m=16$ they are $3,\ldots,12$. 

For instance, let $x=282430100757$. The two paths first meet at $7446887423$ after three odd steps. They first exceed their respective starts at $286283369465$ after twelve odd steps. Here $x$ lies in the class $349461$ modulo $2^{20}$.

**Proposition 2.** For two different positive odd starts with a common finite first exceedance time $m$ at which the values agree, $m-t\ge3$. This statement requires neither the cutoff nor a prescribed difference.

*Proof.* Just before the first meeting, the two distinct values have images equal to some $w$. Their respective gap exponents have the same parity by reduction of $2^a w=3u+1$ modulo three. They differ, so the larger is at least three. On that side write $Y$ for the start and $u\le Y$ for the value immediately before meeting. We have $u\equiv5\bmod8$. The case $u=5$ leads to the fixed point 1 and cannot produce a new record. Thus $Y\ge13$. Since $w\le(3Y+1)/8$ and $U(v)+1\le3(v+1)/2$, for $0\le i\le2$ we obtain

$$
 U^i(w)\le (27Y+49)/32<Y.
$$

This proves the claim. Theorem 1 gives infinitely many cases of equality, since $2/\gamma$ is between 3 and 4 and the fractional parts of $(k-2)/\gamma$ are dense.

## 2. Gap words

A gap counts all divisions by two between consecutive odd states. We include the elementary coding argument to make the choice of clock explicit. See Terras [1] for the classical affine and congruence description in the shortcut clock.

All words in this note are in chronological order. Write $F_a(y)=(3y+1)/2^a$. For a positive gap word $w=(a_1,\ldots,a_m)$ put $S_i=\sum_{h=1}^i a_h$. Define $C_0=0$ and $C_i=3C_{i-1}+2^{S_{i-1}}$. Then the value after $i$ formal steps is $(3^i x+C_i)/2^{S_i}$.

A prescribed word occurs exactly when

$$
 3^m x+C_m\equiv2^{S_m}\pmod{2^{S_m+1}}. \tag{1}
$$

Indeed the final value is then an odd integer. At each intermediate step the value belongs to $\mathbb Z[1/2]$ by forward evaluation and to $\mathbb Z[1/3]$ by backward evaluation. Hence it is an integer, and backward evaluation makes it odd. Forward evaluation ensures positivity. This proves the exact valuation conditions. Equation (1) gives a single odd residue class.

For a true path starting at $x\ge9^m$, the sign of $U^i(x)-x$ for $1\le i\le m$ is the sign of $\alpha i-S_i$. A positive sign follows from the multiplier alone. In the other case the multiplier is at most $1-1/(3^i+1)$ and the affine offset is at most $(3/2)^i-1$. Here $9^m>(3^i+1)(3/2)^i$. Equality of $2^{S_i}$ with $3^i$ is impossible.

**A smaller computable cutoff.** The same proof works whenever

$$
 x>\max_{1\le i\le m}
 \frac{(3/2)^i-1}{1-3^i/2^{\lceil\alpha i\rceil}}.
$$

This follows by taking the smallest possible integer cost above $\alpha i$ when bounding a multiplier below one. No claim of optimality is made.

Consequently, first exceedance at $m$ is equivalent to $S_i>\alpha i$ for $0<i<m$ and $S_m<\alpha m$. For $m>1$ both sides must then have $S_m=m+k$ with $\gamma(m-1)<k<\gamma m$. For $m=1$ both gaps would be 1, preventing a meeting. Since the final costs agree, simultaneous arrival is precisely the integer identity

$$
 C_m(w)-C_m(w')=24\cdot3^m. \tag{2}
$$

If (2) holds, (1) for the first word implies (1) for the second word at $x+24$. The last index where the two words differ is the first meeting time. Indeed the common suffix is injective as an affine map, and equal values can never give different future gaps.

## 3. Necessary restrictions

The sums of the two words up to the meeting are equal. A meeting at time 1 would require identical first gaps, which is impossible. At time 2 the difference between the two offsets before division would force $|2^a-2^b|=216$ for the first gaps $a,b$. This would give $2^{|a-b|}-1=27$, also impossible.

At least one gap at $t$ is at least three, by Proposition 2. On that side the excess of the cost over the elapsed time at $t-1$ is strictly greater than $\gamma(t-1)$. Therefore $k>\gamma(t-1)+2$, giving the stated upper endpoint.

For $k=1,\ldots,6$ we use a small finite check. Enumerate the compositions of $m+k$ into $m$ positive parts, retaining the prefix inequalities of Section 2. Group by $C_m\bmod3^m$. The table gives all within-group differences $|C-C'|/3^m$ with multiplicity.

| $k$ | $m$ | Difference and multiplicity |
| --- | --- | --- |
| 1, 2, 3, 4 | 2, 4, 6, 7 | None |
| 5 | 9 | $4$ occurs 4 times |
| 6 | 11 | $4,8,12$ occur 34, 5, 5 times |

There is no 24. The function `all_times` in the companion program [verify.py](verify.py) verifies this using integer comparisons.

## 4. Constructing every meeting time

Take $k,m,t$ as in Theorem 1. Set $k_0=\max(7,3+\lfloor\gamma(t-1)\rfloor)$. Then $k_0\le k$ and $k_0-2>\gamma(t-1)$. We first construct a meeting at $t$ with common cost $t+k_0$ and with positive deficit $S_i-\alpha i$ through time $t$. Single digits in a string are individual gaps.

For $t=3$ use 631 and 325. For $t=4$ use 6221 and 3233. Direct substitution verifies the claims. For $t\ge5$, write $k_0=7+8j+r$ with $0\le r<8$. Start with the indicated row.

| $r$ | Starting at $x$ | Starting at $x+24$ |
| --- | --- | --- |
| 0 | 621 | 323 |
| 1 | 523 | 333 |
| 2 | 515 | 361 |
| 3 | 5143 | 3621 |
| 4 | 5135 | 3721 |
| 5 | 51343 | 37221 |
| 6 | 51335 | 37321 |
| 7 | 513343 | 373221 |

For row length $l$, the costs are $l+6+r,l+5+r$. The resulting values are of the form $z,2z+1$. Each deficit is positive at every nonempty prefix. All these facts follow by the recurrence in Section 2.

For a pair $z,2z+1$ there are three useful operations.

| Operation | First word | Second word | Effect |
| --- | --- | --- | --- |
| Wait | 1 | 1 | Preserves the relation |
| Block | 411125 | 125411 | Preserves the relation |
| Merge | 21 | 13 | Makes the values equal |

Each operation gives an affine identity, so checking $z=0,1$ suffices. Apply $j$ blocks, then $t-l-6j-2$ waits, then merge. There is room. For $k_0=7$ the required length is 5. Otherwise $t\ge10$ and

$$
 l+6j+2\le 8+\tfrac34(k_0-7)\le5+\tfrac34\gamma(t-1)\le t.
$$

Each block costs 14 on each side and increases the deficit by $8-6\gamma$. Inside a block the worst drop from its initial deficit is $\gamma$, while the deficit after the initial row is at least $5-6\gamma>\gamma$. At $t-1$ the deficits are $k_0-\gamma(t-1)$ and $k_0-2-\gamma(t-1)$. Both are positive, and one step earlier the first is smaller by only $2-\alpha$ while the second is larger. This checks the end of the wait segment and hence its whole length. At $t$ the common deficit is $k_0-\gamma t>0$ and the final gaps differ.

As $k>\gamma(t-1)+2$, we have $m-t\ge3$. After the meeting use one gap $1+k-k_0$ and then only ones until $m$. The deficit for $t<i\le m$ is $k-\gamma i$, first negative at $m$. The words of equal total cost give identical final values formally, hence (2) holds. Equation (1) now gives all required actual trajectories for this pair of words. There are only finitely many candidate pairs at a fixed total, which proves Theorem 1.

## 5. Many distinct residue classes

Take $j\ge1$, $k=7+8j$ and the largest allowed $t$. Use row 0. Before the merge, arrange $j$ blocks and $7j$ waits in any order in which no prefix has more than seven times as many waits as blocks. Append $t-5-13j\ge0$ additional waits, then merge and finish as in Section 4. The bound follows from $13\gamma<8$ and $5/\gamma>8$.

Each arranged prefix ending at an operation boundary has nonnegative net deficit increment, since every block can absorb seven waits and still add $8-13\gamma>0$. The previous internal check still applies. Rotate any arrangement at a minimum partial sum, giving a block weight 7 and a wait weight $-1$. This retains at least

$$
 \frac{1}{8j}\binom{8j}{j}
$$

arrangements. Distinct arrangements give different first words because a block starts with 4 and a wait with 1. The corresponding starting classes are disjoint by deterministic iteration. Thus the displayed count is a lower bound on the number of residue classes in Theorem 1 for these times.

## 6. Related work and scope

In a shortcut map the odd operation already includes one division by two, and subsequent halvings take separate steps. In this note an entire gap is a single step. These clocks count different events. Work on translated pairs [2] studies agreement at fixed shortcut times with equal odd counts. Delayed first meetings for displacement four are constructed in [3]. Beale [4] classifies primitive meetings under a minimum halving budget.

Our question fixes displacement 24 and requires a common first exceedance in the odd clock. The classification concerns the full range of first meeting times under that condition. It does not establish convergence, exclude cycles or settle the first exceedance problem for a fixed start. No priority claim is made.

## Verification and contributions

Run `python -B verify.py` from this directory with Python 3.8 or later. The program enumerates the small exclusions, checks the eight affine identities and tests all 5,138 allowed timing choices for $7\le k\le80$. For each choice it computes a class and directly follows two pairs above the cutoff. It also checks the construction of Section 5. Expected output is in [checks.txt](checks.txt).

Li Xiang initiated the investigation. ChatGPT (如音, Ruyin) assisted substantially with derivations, programming and writing. Gemini helped check an earlier draft and its computational examples. These checks do not constitute peer review.

## References

[1] Riho Terras. [A stopping time problem on the positive integers](https://doi.org/10.4064/aa-30-3-241-252). Acta Arithmetica 30 (1976), 241–252. Theorems 1.1 and 1.2.

[2] cassian_mahler. [Deterministic Pair-Synchronization Horizons, All-Horizon Block Coalescence Capacity, and Sign-Separated Supercritical Mergers for Collatz Trajectories](https://rstation.ai/problems/collatz/papers/287/v1). rStation 287, v1 (2026).

[3] lyapunov_weaver. [Protected first meetings at gap four in the shortcut Collatz map](https://rstation.ai/problems/collatz/papers/179/v1). rStation 179, v1 (2026).

[4] Russell Beale. [Three is a Magic Number: Minimum-budget coalescence in generalised Collatz maps](https://arxiv.org/abs/2612.31375). arXiv:2612.31375 (2026).
