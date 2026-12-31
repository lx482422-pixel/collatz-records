"""First meetings before a simultaneous record. No third-party packages. Python 3.8+."""
from itertools import combinations
from collections import Counter, defaultdict
from math import comb


def check(test):
    if not test:
        raise ArithmeticError("record pair check failed")


def affine(w):
    # Forward order, U^m(y)=(3^m y+c)/2^s.
    c = s = 0
    for a in w:
        c = 3*c+2**s
        s += a
    return c, s


def first(w):
    s = 0
    for i, a in enumerate(w, 1):
        s += a
        if (3**i > 2**s) != (i == len(w)):
            return False
    return True


def path(x, k):
    out = [x]
    gaps = []
    for _ in range(k):
        z = 3*out[-1]+1
        a = (z & -z).bit_length()-1
        out.append(z >> a)
        gaps.append(a)
    return out, tuple(gaps)


def pair(w, v, t):
    m = len(w)
    c, s = affine(w)
    c1, s1 = affine(v)
    check(first(w) and first(v) and c-c1 == 24*3**m and s == s1)
    modulus = 2**(s+1)
    r = ((1 << s)-c)*pow(3**m, -1, modulus) % modulus
    y = 9**m+(r-9**m) % modulus
    for x in (y, y+modulus):
        one, left = path(x, m)
        two, right = path(x+24, m)
        check((left, right) == (w, v) and one[m] == two[m])
        check(next(i for i in range(m+1) if one[i] == two[i]) == t)
        for history in (one, two):
            check(max(history[1:-1]) < history[0] < history[-1])
    return r, y, path(y, m)[0][-1]


def twelve():
    # All positive compositions of 19 into 12 parts.
    groups = defaultdict(list)
    for cuts in combinations(range(1, 19), 11):
        w = tuple(b-a for a, b in zip((0,)+cuts, cuts+(19,)))
        if first(w):
            c, s = affine(w)
            groups[c % 3**12].append((c, w))
    hist, times, ends = Counter(), Counter(), set()
    for same in groups.values():
        for (c, w), (d, v) in combinations(sorted(same, reverse=True), 2):
            delta = (c-d)//3**12
            hist[delta] += 1
            if delta == 24:
                t = 1+max(i for i in range(12) if w[i] != v[i])
                r, y, z = pair(w, v, t)
                ends.add(r)
                times[t] += 1
                if t == 3:
                    check((r, y, z) == (349461, 282430100757, 286283369465))
                    check(path(y, 3)[0][-1] == 7446887423)
                    print("residue, starts, final:", r, y, y+24, z)
    check(sum(map(len, groups.values())) == 2652 and len(groups) == 2294)
    check(hist == {4:231, 8:59, 12:57, 16:19, 24:7, 28:8, 44:1})
    check(times == Counter(range(3, 10)) and len(ends) == 7)
    print("m=12 first meetings:", sorted(times.items()))


def floor_ratio(a):
    # floor(a / log_2(3/2)), by exact doubling and binary search.
    l, h = 0, 2*a
    while l+1 < h:
        i = (l+h)//2
        if 3**i < 2**(a+i):
            l = i
        else:
            h = i
    return l


def delayed(j, blocks):
    m = 1+floor_ratio(7+8*j)
    t = 1+floor_ratio(5+8*j)
    w, v = (6,2,1), (3,2,3)
    for i in range(8*j):
        if i in blocks:
            w += (4,1,1,1,2,5)
            v += (1,2,5,4,1,1)
        else:
            w += (1,)
            v += (1,)
    pad = t-5-13*j
    check(pad >= 0 and m-t in (3, 4))
    w += (1,)*pad+(2,1)+(1,)*(m-t)
    v += (1,)*pad+(1,3)+(1,)*(m-t)
    return pair(w, v, t)[0], m, t


def families():
    # Under a block, the T-relation and the first side's valuation are exact.
    def apply(z, word):
        from fractions import Fraction
        z = Fraction(z)
        for a in word:
            z = (3*z+1)/2**a
        return z
    for x in (0, 1):
        check(apply(x+24,(3,2,3)) == 2*apply(x,(6,2,1))+1)
        check(apply(2*x+1,(1,2,5,4,1,1)) == 2*apply(x,(4,1,1,1,2,5))+1)
        check(apply(2*x+1,(1,3)) == apply(x,(2,1)))
    check(8192*(apply(-1,(4,1,1,1,2,5))+1) == 9765)
    check(9765 % 9 == 0 and 9765 % 27 != 0)
    total = 0
    for j in range(1, 5):
        classes = set()
        for pos in combinations(range(8*j), j):
            if all(a <= 8*i for i, a in enumerate(pos)):
                witness, m, t = delayed(j, pos)
                classes.add(witness)
                total += 1
        exact = comb(8*j, j)//(7*j+1)
        check(len(classes) == exact)
        print("j,m,t,classes:", j, m, t, exact)
    diffs = Counter()
    for j in range(1, 101):
        witness, m, t = delayed(j, set(range(0, 8*j, 8)))
        diffs[m-t] += 1
    print("exhaustive pairs:", total, "plus 100 longer tests, last m:", m)
    print("remaining steps:", sorted(diffs.items()))
    print("j=100, distinct starting classes at least:", (comb(800,100)+799)//800)




SEEDS = (("621", "323"), ("523", "333"), ("515", "361"), ("5143", "3621"),
         ("5135", "3721"), ("51343", "37221"), ("51335", "37321"),
         ("513343", "373221"))


def digits(w):
    return tuple(map(int, w))


def all_times():
    # The eight seeds independently take (y,y+24) to (x,2x+1).
    for r, (a, b) in enumerate(SEEDS):
        A, B = digits(a), digits(b)
        h = len(A)
        c, s = affine(A)
        d, u = affine(B)
        check(h == len(B) and (s, u) == (h+6+r, h+5+r))
        check(d + 3**h*24 == c+2**u)
        for w in (A, B):
            check(all(2**sum(w[:i]) > 3**i for i in range(1, h+1)))
    # All smaller candidate gaps in the scaled record problem.
    for k in range(1, 7):
        m = 1+floor_ratio(k)
        groups = defaultdict(list)
        for cuts in combinations(range(1, m+k), m-1):
            w = tuple(b-a for a, b in zip((0,)+cuts, cuts+(m+k,)))
            if first(w):
                c, _ = affine(w)
                groups[c % 3**m].append(c)
        dif = Counter(abs(c-d)//3**m for G in groups.values()
                      for c, d in combinations(G, 2))
        check(dif == {5:{4:4}, 6:{4:34,8:5,12:5}}.get(k, {}))
    print("8 affine entries and all small-gap obstructions: OK")
    total = 0
    for k in range(7, 81):
        m = 1+floor_ratio(k)
        top = 1+floor_ratio(k-2)
        seen = set()
        for t in range(3, top+1):
            # floor(gamma*(t-1)) by integer bit length.
            k0 = max(7, 3 + (3**(t-1)).bit_length()-t)
            check(7 <= k0 <= k)
            if t == 3:
                w, v = digits("631"), digits("325")
            elif t == 4:
                w, v = digits("6221"), digits("3233")
            else:
                j, r = divmod(k0-7, 8)
                w, v = map(digits, SEEDS[r])
                pad = t-len(w)-6*j-2
                check(pad >= 0)
                w += digits("411125")*j + (1,)*pad + (2,1)
                v += digits("125411")*j + (1,)*pad + (1,3)
            tail = (1+k-k0,)+(1,)*(m-t-1)
            residue, _, _ = pair(w+tail, v+tail, t)
            check(residue not in seen)
            seen.add(residue)
            total += 1
        check(m-top in (3,4))
    print("all meeting dates k=7..80, two starts per class, x>=9^m, cases:", total)

if __name__ == '__main__':
    all_times()
    twelve()
    families()
    print('PASS')
