# Distinct record endpoints and linked records for the odd Collatz map

**Li Xiang (李响)** · Research preprint · v1.0.0 · 31 December 2026

[Read the paper](PAPER.md) · [PDF](PAPER.pdf) · [中文说明](README.zh-CN.md) · [Verification code](verify.py) · [Expected output](checks.txt)

**Second preprint** · [First meetings before a simultaneous record in two odd Collatz trajectories](first-meetings/First_meetings.md) · [PDF](first-meetings/First_meetings.pdf) · [Code](first-meetings/verify.py) · [中文说明](first-meetings/README.zh-CN.md)

**Third preprint** · [A dichotomy for fixed translates of odd Collatz record sets](fixed-translates/Dichotomy.md) · [PDF](fixed-translates/Dichotomy.pdf) · [Decision tool](fixed-translates/decide.js) · [中文说明](fixed-translates/README.zh-CN.md)

**Fourth preprint** · [The 3-adic boundary of differences of odd Collatz records](ternary-boundary/Boundary.md) · [PDF](ternary-boundary/Boundary.pdf) · [Verification code](ternary-boundary/verify.js) · [中文说明](ternary-boundary/README.zh-CN.md)

**Fifth preprint** · [Exact returns and synchronization for Collatz paths at distance 24](exact-returns/Returns.md) · [PDF](exact-returns/Returns.pdf) · [Verification code](exact-returns/verify.js) · [中文说明](exact-returns/README.zh-CN.md)

**Sixth preprint** · [Two clocks for synchronization of Collatz paths](two-clocks/Clocks.md) · [PDF](two-clocks/Clocks.pdf) · [Verification code](two-clocks/verify.js) · [中文说明](two-clocks/README.zh-CN.md)

**Seventh preprint** · [Sharp tails after trimming matching runs in Collatz paths](trimmed-runs/Trimmed.md) · [PDF](trimmed-runs/Trimmed.pdf) · [Verification code](trimmed-runs/verify.js) · [中文说明](trimmed-runs/README.zh-CN.md)

**Eighth preprint** · [Sparse multiples of a recurrence from two coprime periods](sparse-recurrences/Sparse.md) · [PDF](sparse-recurrences/Sparse.pdf) · [Finite certificate](sparse-recurrences/verify.py) · [Cross-check](sparse-recurrences/crosscheck.py) · [中文说明](sparse-recurrences/README.zh-CN.md)

**Ninth preprint** · [Integer relations between differences of two Collatz paths](entry-relations/Relations.md) · [PDF](entry-relations/Relations.pdf) · [Verification code](entry-relations/verify.py) · [中文说明](entry-relations/README.zh-CN.md)

**Tenth preprint** · [From small integer relations to sparse multiples on paired Collatz paths](bridge-relations/Transfer.md) · [Verification code](bridge-relations/verify.js) · [中文说明](bridge-relations/README.zh-CN.md)

Two odd Collatz paths starting at 31 and 125 both reach 47 in one odd step. Both set a height record at 161 on step four. How many different record values remain when we count that endpoint once?

The paper studies the odd map $U(x)=(3x+1)/2^{v_2(3x+1)}$. A record exceeds **every** earlier odd state, including the start. At depth $n$ we restrict the final value to $[3^n,3^{n+1})$.

## Findings

- The number of distinct record endpoints has order $2^{nh}/n^{3/2}$, where $h\approx 1.505644$. Counting histories gives the same order.
- For records at times $n$ and $n+m$ on one path, the number of distinct intermediate values is exactly $P_n A_m$. Here $P_n$ counts distinct record endpoints at depth $n$ and $A_m$ counts record histories at depth $m$ in their respective intervals. The fraction lost on passing from intermediate to final values goes to zero faster than any inverse power of $n$, uniformly in $m$.
- For $m\ge3L$, the fraction of distinct final values admitting a path with an extra record at least $L$ steps from both specified times is of order $L^{-1/2}$.

The arguments use a first-gap decoding estimate from [functor_vector, rStation 467, v2](https://rstation.ai/problems/collatz/papers/467) and an explicit logarithmic bound of Rhin. [Section 1](PAPER.md#1-which-records-are-counted) separates these dependencies. The preprint has not been peer reviewed. It makes no claim to resolve the Collatz conjecture.

## A finite example

For records at times 6 and 12 with the last value in $[3^{12},3^{13})$, the exact counts are

| Object counted | Count |
| --- | ---: |
| Starting integers | 900 |
| Distinct values at time 6 | 660 |
| Distinct values at time 12 | 654 |
| Final values with a witness also setting a record at time 8, 9 or 10 | 459 |

## Reproduce the checks

Run the following from the repository root using Python 3.8 or later. Only the standard library is needed.

~~~sh
python verify.py
~~~

A shorter run is available with `python verify.py --depth 8`. The default run checks every depth through 12. The forward scan is exhaustive because all starts for a final record lie below that endpoint. It compares the multiplicity of **every** endpoint with inverse enumeration. The script also tests the exact linked-record identities and the finite part of the separation inequality. It does not test the external decoder or prove asymptotic estimates.

## Attribution and citation

Li Xiang initiated and directed this project. ChatGPT (如音, Ruyin) assisted substantially with the mathematics, programming and writing. Gemini helped check a preceding draft. The new transfer argument and linked-record results postdate that check.

Please cite Li Xiang, *Distinct record endpoints and linked records for the odd Collatz map*, research preprint, v1.0.0 (2026), with the [repository URL](https://github.com/lx482422-pixel/collatz-records) and the commit used. Corrections with a specific equation or reproducible example are welcome in Issues.
