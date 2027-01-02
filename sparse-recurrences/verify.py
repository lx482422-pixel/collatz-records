"""Finite certificate for Sparse.md, Python >= 3.10.

All arithmetic for coefficients and boundary conditions is in F_5.  The
convex hulls use ordinary integer coordinates.  No inputs or dependencies.
"""
from collections import Counter
from itertools import product

PERIOD = (20, 65, 15, 15, 65)
BASIS = [tuple(int(i == j) for i in range(6)) for j in range(6)]


def require(ok):
    if not ok:
        raise ArithmeticError("certificate failed")


def step(x, h):
    a, b, e, f, u, v = x
    g = (u - (2-h)*a - e - f) % 5
    c = (v - (3-h)*g - a - b) % 5
    return b, c, f, g, u, v


def certify_period(r, period):
    require(period % 5 == 0)
    for x in BASIS:
        y = x
        sa = se = 0
        for _ in range(period):
            sa += y[0]
            se += y[2]
            y = step(y, r)
        require(y == x and sa % 5 == se % 5 == 0)


def build(h, x):
    k = h + 1
    L = h*(h-2) - 2
    a, e = [x[0], x[1]], [0, x[2], x[3]]
    for _ in range(h-2):
        x = step(x, h)
        a.append(x[1])
        e.append(x[3])
    # Form the actual lists, then complete the two unfinished rows.
    b = [(a[i % h]+e[i % k]) % 5 for i in range(L)] + [0, 0]
    r = sum(b[::h]) % 5
    for i in (L, L+1):
        b[i] = (r-sum(b[i % h::h])) % 5
    require(all(sum(b[i::h]) % 5 == r for i in range(h)))
    cols = [sum(b[i::k]) % 5 for i in range(k)]
    c = cols[3]
    require(all(y == c for y in cols[3:]))
    residual = [(a[-1]+e[-1]) % 5] + [(v-c) % 5 for v in cols[:3]]
    residual.append((sum(b)+r+c) % 5)
    return residual, b


def directions(h):
    matrix = list(zip(*(build(h, x)[0] for x in BASIS)))
    # Normalize the first nonzero entry. All 3906 lines are tested.
    for i in range(6):
        for tail in product(range(5), repeat=5-i):
            x = (0,)*i + (1,) + tail
            if all(sum(a*b for a, b in zip(x, row)) % 5 == 0 for row in matrix):
                err, b = build(h, x)
                require(not any(err) and any(b))
                yield b


def trim(a):
    a = [x % 5 for x in a]
    while a and not a[-1]:
        a.pop()
    return a


def minus(a, b):
    r = a[:] + [0]*max(0, len(b)-len(a))
    for i, v in enumerate(b):
        r[i] -= v
    return trim(r)


def mul(a, b):
    if not a or not b:
        return []
    out = [0]*(len(a)+len(b)-1)
    for i, x in enumerate(a):
        if x:
            for j, y in enumerate(b):
                out[i+j] += x*y
    return trim(out)


def qr(a, b):
    require(bool(b))
    q = [0]*max(0, len(a)-len(b)+1)
    while len(a) >= len(b):
        i = len(a)-len(b)
        q[i] = a[-1]*pow(b[-1], -1, 5) % 5
        a = minus(a, [0]*i + [q[i]*x for x in b])
    return trim(q), a


def gcd_all(rows):
    g = []
    for a in rows:
        while a:
            g, a = a, qr(g, a)[1]
    return g


def divide(a, b):
    q, r = qr(a, b)
    require(not r)
    return q


def wings(h, b):
    # Direct multiplication in X, before splitting into coefficients of Y.
    k, L = h+1, len(b)-2
    z = (19-2*h)*(21-2*h)
    g = mul([4, 4, 4-z, z-4, -4, -4], b)
    for t in (h, k):
        g = minus(g, [0]*t+g)
    require(len(g) <= L+2*h+8)
    g += [0]*(L+2*h+8-len(g))
    pair = []
    for u in (0, L):
        rows = []
        for j in range(3):
            t = u + j*h
            rows.append(trim(g[t:t+8]))
            g[t:t+8] = [0]*8
        require(any(rows))
        pair.append(rows)
    require(not any(g))
    return pair


def test_quadratics(A, D):
    # c D - f A = S + T Y. Tests coprimality over F_5(X)[Y].
    a, b, c = A
    d, e, f = D
    require(c and f)
    S = minus(mul(c, d), mul(a, f))
    T = minus(mul(c, e), mul(b, f))
    require(S or T)
    test = minus(mul(c, mul(S, S)), mul(T, minus(mul(b, S), mul(a, T))))
    return S, T, test


def reduced(A, D):
    S, T, test = test_quadratics(A, D)
    if test:
        P, R = A, D
    else:
        require(T)
        P, R = ([minus(mul(b, T), mul(c, S)), mul(c, T)] for a, b, c in (A, D))
    g = gcd_all(P+R)
    P, R = ([divide(v, g) for v in rows] for rows in (P, R))
    require(len(gcd_all(P+R)) == 1)
    if len(P) == 2:
        require(minus(mul(P[0], R[1]), mul(P[1], R[0])))
    else:
        require(test_quadratics(P, R)[2])
    # Verify A R = D P in the original bivariate ring.
    for t in range(len(P)+2):
        res = []
        for i in range(3):
            if 0 <= t-i < len(P):
                j = t-i
                res = minus(res, minus(mul(A[i], R[j]), mul(D[i], P[j])))
        require(not res)
    return P, R


def vertices(rows):
    pts = sorted((x, y) for y, row in enumerate(rows) for x, v in enumerate(row) if v)
    require(len(pts) > 1)

    def chain(seq):
        out = []
        for x, y in seq:
            while len(out) >= 2:
                (i, j), (u, v) = out[-2:]
                if (u-i)*(y-j) > (v-j)*(x-i):
                    break
                out.pop()
            out.append((x, y))
        return out[:-1]

    hull = set(chain(pts) + chain(reversed(pts)))
    # Each returned vertex is checked by an independent exposing direction.
    for i, j in hull:
        require(any(all(a*(x-i)+b*(y-j) < 0 for x, y in pts if (x, y) != (i, j))
                    for a in range(-6, 7) for b in range(-16, 17)))
    return len(hull)




def monic(a):
    require(bool(a))
    return tuple(x*pow(a[-1], -1, 5) % 5 for x in a)


def radical(a):
    if len(a) == 1:
        return (1,)
    der = trim([i*x for i, x in enumerate(a)][1:])
    if not der:
        return radical(a[::5])
    g = gcd_all([a, der])
    p = divide(a, g)
    v = list(radical(g))
    return monic(mul(v, divide(p, gcd_all([p, v]))))


def allowed():
    base = [[1]] + [[c]+[0]*(n-1)+[1] for n in range(1, 15)
                    if n % 5 for c in range(1, 5)]
    pairs = set()
    for a, b in product(base, repeat=2):
        g = gcd_all([a, b])
        x, y = monic(divide(a, g)), monic(divide(b, g))
        pairs.update([(x, y), (monic(a), y), (x, monic(b))])
    return pairs


def face(a, b):
    require(a and b and max(len(a), len(b)) <= 8)
    while not a[0]:
        a = a[1:]
    while not b[0]:
        b = b[1:]
    g = gcd_all([a, b])
    return radical(divide(a, g)), radical(divide(b, g))


def special(h, A, D):
    if h % 15 == 2:
        require(1 <= len(A[0]) <= 3)
        require(A == [mul(A[0], f) for f in ([1], [0, 3], [0, 0, 1])])
        require(D == [mul([0, 0, 4], row) for row in A])
    else:
        require(1 <= len(D[0]) <= 4)
        require(D == [mul(D[0], f) for f in ([1], [3], [1])])
        require(A == [mul([0, 4], row) for row in D])


def ten(A, D):
    for original, pair in [(A, [[1, 4, 2], [0, 1, 3]]),
                           (D, [[2, 4], [3, 1, 4]])]:
        a, b = pair
        rows = [a, minus(b, a), minus([], b)]
        require(original == [mul([4, 2, 4], row) for row in rows])


def classification():
    counts = Counter()
    reps = faces = tens = 0
    candidates = allowed()
    require(len(candidates) == 3057)
    for r, period in enumerate(PERIOD):
        certify_period(r, period)
        for h in range(31, 31+period):
            if h % 5 != r:
                continue
            reps += 1
            freq = Counter()
            for b in directions(h):
                A, D = wings(h, b)
                if h % 15 in (2, 3):
                    special(h, A, D)
                    freq[2] += 1
                else:
                    P, R = reduced(A, D)
                    count = vertices(P)+vertices(R)
                    require(8 <= count <= 10)
                    require(len(P) == len(R) >= 2)
                    for j in (0, -1):
                        require(face(P[j], R[j]) not in candidates)
                        faces += 1
                    if h % 20 == 0:
                        ten(A, D)
                        tens += 1
                    freq[count] += 1
            require(freq)
            counts.update(freq)
            print("h =", h, "directions =", sum(freq.values()),
                  "vertex totals =", dict(sorted(freq.items())))
    require(reps == 36 and counts == {2: 187, 8: 32, 9: 16, 10: 56})
    require(tens == 1 and faces == 208)
    print("representatives", reps, "directions", sum(counts.values()),
          "histogram", dict(sorted(counts.items())))
    print("faces excluded", faces, "candidate pairs", len(candidates))
    print("h=40 factorization PASS")


def binary():
    # Low bit = constant coefficient. Work to order 21.
    from itertools import combinations
    mask = (1 << 21) - 1
    def val(x):
        x &= mask
        require(x != 0)
        return (x & -x).bit_length()-1
    psi = 2 + sum(1 << j for j in range(0, 21, 2))
    powers = [1]
    for _ in range(32):
        w = powers[-1]
        v = 0
        for j in range(21):
            if (w >> j) & 1:
                v ^= psi << j
        powers.append(v & mask)
    require(powers.pop() == 1)
    for M, target in [(1, 25), (2, 1206), (4, 46172)]:
        counts = high = 0
        pool = list(product(range(1, 4*M+1), range(2*M)))
        for a, b in combinations(range(2*M), 2):
            for num in range(3):
                for extra in combinations(pool, num):
                    qs = [a, b]+[q for r, q in extra]
                    if num == 2 and qs.count(max(qs)) % 2:
                        continue
                    v = powers[a] ^ powers[b]
                    for r, q in extra:
                        v ^= powers[q] << r
                    counts += 1
                    high = max(high, val(v))
        print("binary M", M, "base tests", counts, "maximum", high)
        require((counts, high) == (target, 4*M))
    for T, bounds in [(1,(6,20)), (2,(3,12)), (4,(5,10))]:
        u = v = 0
        for d in range(T, 32, 2*T):
            for e in (range(32) if T == 1 else range(1, 32, 2)):
                z = 1 ^ powers[d] ^ (powers[e] << T)
                s = val(z)
                u = max(u, s)
                v = max(v, max(val(z ^ (w << s)) for w in powers))
        require((u, v) == bounds)
        print("binary T", T, "maxima", u, v)
    top = max(val((powers[e] ^ powers[f]) & 0x155555)
              for e in range(0,32,2) for f in range(1,32,2))
    require(top == 6)
    print("opposite parity even part", top)


if __name__ == "__main__":
    binary()
    classification()
    print("PASS")
