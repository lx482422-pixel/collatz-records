# How long can two Collatz paths wait to synchronize?

**Li Xiang (李响) · Fifth research preprint · v1.0.0 · 1 January 2027**

[Proofs](Returns.md) · [PDF](Returns.pdf) · [中文说明](README.zh-CN.md) · [Code](verify.js) · [Expected output](checks.txt) · [Series](../README.md)

Start at 80 and 104. At each step halve an even value or send an odd one to $(3x+1)/2$. Both paths reach 2 after nine steps, each with two odd steps. For every pair $80+512k,104+512k$ the same calculation gives final value $2+9k$. This persistence under lifting explains why synchronization includes equality of the two odd-step counts.

The [third paper](../fixed-translates/Dichotomy.md) studies pairs of record residues separated by 24. Let $I(n)$ count distinct pairs at depth $n$ and put $\alpha=\log_2 3$, $B=\alpha^\alpha/(\alpha-1)^{\alpha-1}$. This paper links their growth to the waiting time $\tau$ for synchronization. Assign the first path independent parity bits with odd probability $1/\alpha$. The other path is determined. All finite samples occur for integer starts. The biased law makes no claim about the natural density of starts.

- For any widening sublinear band on the surplus at every one, the restricted count has an exponential growth rate. Exact returns give the same rate.
- The full count satisfies $I(n)\ll(B-\epsilon)^n$ for some $\epsilon>0$ **if and only if** $\tau$ has a finite positive exponential moment conditional on eventual synchronization.
- We prove $\Pr(S<\tau<\infty)\le C\exp(-cS^{1/3})$. The conditional waiting time has all positive moments. The exponential-moment question remains open.

Run `node verify.js` here with Node.js. No packages are needed. The checks compare two return counts through length 18, extend the graph calculation to 30 and test all starts below $2^{17}$ through time 17 or synchronization.

This preprint does not prove the Collatz conjecture. Li Xiang initiated and directed the project. ChatGPT (如音) contributed to proofs, code and writing. Gemini checked an earlier draft. No peer review is implied.
