# Sharp tails after trimming matching runs in Collatz paths

**Li Xiang (李响)** · Research preprint VII · v1.0.0 · 2 January 2027 · Not peer reviewed

[Paper and proofs](Trimmed.md) · [PDF](Trimmed.pdf) · [中文说明](README.zh-CN.md) · [Code](verify.js) · [Expected output](checks.txt)

Start two paths at **431 and 475**. At every step halve an even number and send an odd number to $(3x+1)/2$. After 14 steps the paths are at 58 and 64. Each has used seven odd steps.

A step belongs to a matching run if the paths have used equally many odd steps **before** it and the two current inputs have the same parity. The three runs in this example have lengths 2, 4 and 3. There are five other steps. Deleting the two longest runs leaves $14-4-3=7$ steps. Deleted steps are omitted from the count only. The paths themselves are unchanged.

## How much time can remain?

Study the words that have yet to synchronize in both value and odd count by time $n$. For each fixed nonzero starting difference $y$ and horizon $n$, sum their symmetric weights subject to at least $t$ steps remaining after the $k$ longest runs are deleted. Then take the supremum over $y,n$. Call it $A_k(t)$.

For the critical bias $p=\log_3 2$, the edge weights for $00$, $11$ and each mismatch are $1-p$, $p$ and $\sqrt{p(1-p)}$. The weight of a word is the product of its edge weights. The same results hold under condition (2) in the paper.

- **Fixed $k$.** The supremum has order $t^{-k/2}$. The moment of order $k/2$ stays uniformly finite. Integrating the envelope first would miss this fact.
- **Growing $k$.** For sufficiently large $x=t/k$, put $L=x\min(k,\ln(e+x))$. The logarithm of $A_k(t)$ is $-(k/2)\ln L+O(k)$, uniformly in $k$.
- **Different thresholds.** For fixed $m$ and $h_1\ge\cdots\ge h_m\ge1$, the corresponding mass when the $i$th longest run reaches $h_i$ for every $i$ has order $(h_2\cdots h_m)^{-1/2}$. Choosing the initial difference can supply the longest run.
- **Height.** With $n-\log_2|y|\ge g$, the supremum of the total surviving mass has order $g^{-1/2}$ as $g$ grows.

The lower bounds allow the initial difference and horizon to vary with the thresholds. They give no matching lower bound for a prescribed difference such as 24. The weights do not count natural densities of integers. The [strict exponential loss question](../exact-returns/Returns.md) and the Collatz conjecture remain open in this work.

## Finite checks

Run `node verify.js` in this directory with a modern Node.js installation. No packages are needed. The code uses a rational bias $p=1/5$ to compare exact weighted histograms from two independent calculations on 65,520 starting classes. It also checks the example above and realizes positive integer pairs for the lower bounds at the critical bias, including 795 lists of run thresholds. These tests check identities and constructions. The proofs establish the asymptotic bounds.

Li Xiang initiated and directed the project. ChatGPT (如音, Ruyin) assisted with derivations, code, writing and internal checks.
