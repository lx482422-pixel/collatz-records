# The 3-adic boundary of differences of odd Collatz records

**Li Xiang (李响)** · Research preprint IV · v1.0.0 · Not peer reviewed

[Paper](Boundary.md) · [PDF](Boundary.pdf) · [中文说明](README.zh-CN.md) · [Verifier](verify.js) · [Expected output](checks.txt)

A shift is a difference between endpoint residues at a specified depth. For each rational shift with denominator prime to three, [the previous paper](../fixed-translates/Dichotomy.md) gives a finite decision. For an infinite ternary expansion there is a third possibility. Every prefix can be extended both to a surviving shift and to an extinct one.

This paper identifies that exceptional set with the topological boundary of the difference set. It has Hausdorff dimension about 0.607057026 and admits uniform two-sided mass bounds on all ternary balls centered on it. These bounds control how many prefixes still need a decision at each depth. They also give an error estimate for counting positive integer shifts up to a cutoff.

## Reproduce the finite certificate

Run the following in this directory with a current Node.js runtime. No packages or network access are needed.

~~~sh
node verify.js
~~~

Compare the entire output with [checks.txt](checks.txt). The script rebuilds the covering tests and finite types from scratch, checks the return matrices and their exact reduction, and encloses the dimension by integer arithmetic. The two long integers in the dimension line have denominator $10^{95}$. The mass lines use $10^{32}$. The script ends with PASS. The proof that these finite checks suffice is in Sections 2–10 of the paper.

For a specific integer shift, see [the decision tool](../fixed-translates/README.md). The estimates concern changing starting points and do not settle the Collatz conjecture.

Li Xiang initiated and directed the project. ChatGPT (如音, Ruyin) assisted with mathematics, programming and writing. Gemini contributed suggestions, an earlier draft check and the matrix reduction. Cite this paper with the author, title, version and commit used.
