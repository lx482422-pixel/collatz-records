"""Finite checks for Distinct record endpoints and linked records for the odd Collatz map.

Python >= 3.8, standard library. No network, data files, or floating point.
"""
import argparse
from collections import Counter, defaultdict
from itertools import accumulate, combinations
from math import comb


def require(ok, label):
    if not ok:
        raise ArithmeticError(label)


def lift(r, modulus):
    """Unique odd representative of r in [modulus,3*modulus)."""
    return modulus + r + (r % 2) * modulus


def step(x):
    v = 3 * x + 1
    return v // (v & -v)


def inverse_words(n):
    """Produce (residue, total, gaps), with gaps read from the endpoint."""
    p = [3**i for i in range(n+1)]
    cap = [v.bit_length()-1 for v in p]
    q = p[n]
    powers = [pow(2, -s, q) for s in range(cap[n]+1)]

    def extend(gaps, s, r):
        i = len(gaps)
        if i == n:
            yield r, s, gaps
            return
        for u in range(s+1, cap[i+1]+1):
            yield from extend(gaps+(u-s,), u, (r+p[i]*powers[u]) % q)
    return extend((), 0, 0)


def forward(n):
    """All starts are below the last record, so this independent scan is complete."""
    q = 3**n
    result = Counter()
    for first in range(1, 3*q, 2):
        y = high = first
        for _ in range(n):
            high = max(high, y)
            y = step(y)
            if y == 1:
                break
        if y > high and q <= y < 3*q:
            result[y] += 1
    return result


def word_counts(limit):
    row = {0: 1}
    totals = [1]
    for k in range(1, limit+1):
        cap = (3**k).bit_length()-1
        row = {s: sum(v for t, v in row.items() if t < s)
               for s in range(k, cap+1)}
        require(k*row[cap] >= comb(cap-1, k-1), ("rotation", k))
        totals.append(sum(row.values()))
    return totals


def trace(y, gaps):
    path = [y]
    for g in gaps:
        x, r = divmod((path[-1] << g)-1, 3)
        require(r == 0 and x > 0 and x % 2 and step(x) == path[-1], "pullback")
        path.append(x)
    path.reverse()
    return path


def verify_pairs(n, words, residues, counts):
    """Use actual records along one path. Never join different witnesses at z."""
    q = 3**n
    ways = Counter()
    past = defaultdict(dict)
    events = defaultdict(set)
    endpoint_events = defaultdict(set)
    for r, _, gaps in words[n]:
        z = lift(r, q)
        seq = trace(z, gaps)
        high = seq[0]
        dates = []
        for i in range(1, n+1):
            if seq[i] > high:
                dates.append(i)
                high = seq[i]
        require(dates[-1] == n, "last record")
        ways[z] += 1
        for i in dates[:-1]:
            y = seq[i]
            require(y >= 3**i, "middle size")
            if y in past[i]:
                require(past[i][y] == z, "deterministic future")
            past[i][y] = z
            for j in dates:
                if i < j < n:
                    events[i, j].add(y)
                    endpoint_events[i, j].add(z)
    for a in range(1, n):
        b = n-a
        candidates = {}
        for r in residues[a]:
            for _, s, gaps in words[b]:
                # The future word must be evaluated at full precision.
                w = sum(3**i*pow(2, -t, q) for i, t in enumerate(accumulate(gaps)))
                z = lift((w+3**b*pow(2, -s, q)*r) % q, q)
                y = trace(z, gaps)[0]
                require(y % (3**a) == r and y not in candidates, "pair injectivity")
                candidates[y] = z
        require(candidates == past[a], ("pair equality", a, b))
        require(len(candidates) == len(residues[a])*counts[b], "pair product")
        images = set(candidates.values())
        require(len(residues[a])*len(residues[b]) <= len(images) <= len(candidates),
                "distinct targets")
        for j in range(a+1, n):
            require(len(events[a, j]) == len(residues[a])*counts[j-a]*counts[n-j],
                    ("three records", a, j, n))
        for i, j in combinations(range(a+1, n), 2):
            require(len(events[a, i] & events[a, j]) ==
                    len(residues[a])*counts[i-a]*counts[j-i]*counts[n-j],
                    ("four records", a, i, j, n))
        if a == n//2:
            window = max(1, b//3)
            center = set().union(*(endpoint_events[a, j]
                                   for j in range(a+window, n-window+1)))
            print("linked", a, b, len(candidates), len(images), window, len(center))
    return ways



def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--depth", default=12, type=int, choices=range(2, 13))
    d = parser.parse_args().depth
    for i in range(1, 256):
        q = 3**i
        u = 1 << q.bit_length()
        require(q*(u-q)*2**i >= u*(q-2**i), ("separation", i))
    require(2**255 >= 512**14, "large-index base case")
    require(257**14 < 2*256**14, "monotone ratio")
    print("separation 1..255 and large-index arithmetic OK")
    counts = word_counts(d)
    words = {n: list(inverse_words(n)) for n in range(1, d+1)}
    residues = {n: {r for r, _, _ in words[n]} for n in words}
    print("level n A_n P_n maximum_multiplicity")
    print("linked a b distinct_middles distinct_ends L ends_with_an_extra_record")
    for n in range(1, d+1):
        require(len(words[n]) == counts[n], ("word count", n))
        ways = verify_pairs(n, words, residues, counts)
        require(ways == forward(n), ("forward check", n))
        require(len(ways) == len(residues[n]), "residue lift")
        print("level", n, counts[n], len(ways), max(ways.values()))
    print("PASS through depth", d)


if __name__ == "__main__":
    main()
