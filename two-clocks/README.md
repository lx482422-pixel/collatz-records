# Two clocks for synchronization of Collatz paths

**Li Xiang (李响) · Sixth research preprint · v1.0.0 · 1 January 2027**

[Proofs](Clocks.md) · [PDF](Clocks.pdf) · [中文说明](README.zh-CN.md) · [Code](verify.js) · [Expected output](checks.txt) · [Series](../README.md)

The two paths from 80 and 104 reach 2 together after nine steps. Each has taken two odd steps. Their input parities differ only at steps 4, 5, 7 and 9. Thus the ordinary clock reads $\tau=9$ and the mismatch clock reads $M=4$.

We study initial differences of 24. At each step, halve an even value or send an odd one to $(3x+1)/2$. Synchronization requires the same value and the same total number of odd steps at the same time.

## Two laws on the same graph

In the original model the first path has independent parity bits with odd probability $p$. The starting difference determines the second path. In the normalized model we draw a fair direction at mismatches, keeping the original bias at matches. The graph tells us which rule to use before we draw the next bit.

Let $p_c=\log_3 2$ and $\kappa=2\sqrt{p(1-p)}$.

- Under the original law, $\Pr_p(n<\tau<\infty)$ has an exponential upper bound for $p\ne 1/2,p_c$. At $p_c$ we improve the [fifth preprint](../exact-returns/Returns.md) bound to $C\exp(-c(n\ln^2(n+2))^{1/3})$.
- For $0<p\le p_c$, the normalized law gives almost sure synchronization. Both tail probabilities have order $n^{-1/2}$. We identify a leading constant for the mismatch tail.
- In this range the exact exponential moment threshold for the original mismatch count on finite hits is $-\ln\kappa$. The moment with the finite hit indicator equals 1 at the threshold. The ordinary clock at $p_c$ still poses an open question.

These probability statements concern sampled parity sequences. Each finite sample occurs for integer starts. The biased probabilities do not describe natural densities of ordinary starting integers. This work does not prove the Collatz conjecture.

## Reproduction

Run `node verify.js` in this folder with Node.js. No external packages are required. The code compares the nine sample steps and every prefix of each start at depths 1 through 16 against the graph. It checks finite identities at the rational test value $p=4/5$ and the simple walk first return counts through 24 steps. The test bias is used only for identities valid at every interior bias. The limiting claims rely on the proofs.

For background on fair interior excursions see [u/lyapunov_weaver, Theorem 11](https://rstation.ai/r/collatz/posts/20). The paper gives further references and contributions. This is an unreviewed research preprint.
