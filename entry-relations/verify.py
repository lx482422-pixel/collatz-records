"""Integer examples for Relations.md, Python 3.10+, standard library only."""
from itertools import product
from fractions import Fraction


def check(ok):
    if not ok:
        raise ArithmeticError("verification failure")


def floorlog3(w):
    # floor(log_3(2^w)) without floating point
    lo, hi = 0, w+1
    while hi-lo > 1:
        mid = (hi+lo)//2
        if 3**mid <= (1 << w):
            lo = mid
        else:
            hi = mid
    return lo


def advance(x):
    return (3*x+1)//2 if x % 2 else x//2


def numerator(word):
    m, b = 1, 0
    for bit in word:
        if bit == '1':
            b = 3*b+m
        m *= 2
    return b


def realize(w, specs, extra):
    # spec = (common count, first bridge, second bridge)
    rows = []
    first = second = ''
    for x, a, b in specs:
        check(len(a) == len(b) and 0 <= x <= w)
        run = '0'*(w-x)+'1'*x
        first += run+a
        second += run+b
        check(a.count('1') == b.count('1'))
        check(all(a[:i].count('1') != b[:i].count('1') for i in range(1,len(a))))
        rows.append((1 << (w+len(a)), 3**(x+a.count('1')),
                     numerator(a)-numerator(b)))
    P = 2 << len(first)
    v = 1
    for A, B, f in reversed(rows):
        v = (A*v+f)*pow(B, -1, P) % P
    z = [(v+P*(1 << extra)) << w]
    for A, B, f in rows:
        next_z, rem = divmod(B*z[-1]-(f << w), A)
        check(rem == 0 and next_z > 0)
        z.append(next_z)
    check(all((v & -v)==1 << w for v in z))
    # Build the first start by lifting bits; do not prescribe the second path.
    seed = 0
    current = 0
    odd = 0
    for j, bit in enumerate(first):
        if current % 2 != int(bit):
            seed += 1 << j
            current += 3**odd
        check(current % 2 == int(bit))
        odd += int(bit)
        current = advance(current)
    X = seed+(1 << len(first))
    Y = X+z[0]
    ends, t = [], 0
    for _, a, b in specs:
        t += w+len(a)
        ends.append(t)
    for i,(a,b) in enumerate(zip(first,second),1):
        check((X%2,Y%2) == (int(a),int(b)))
        X, Y = advance(X), advance(Y)
        if i in ends:
            check(Y-X == z[ends.index(i)+1])
    return z, rows


def rank(vecs):
    pivots = {}
    for c in vecs:
        r = list(map(Fraction,c))
        for j,v in enumerate(r):
            if not v:
                continue
            if j not in pivots:
                pivots[j] = [t/v for t in r]
                break
            r[:] = [x-v*y for x,y in zip(r,pivots[j])]
    return len(pivots)


def box(z, Q):
    # Exact integer kernel in the box: solve for the last coefficient.
    for c in product(range(-Q,Q+1), repeat=len(z)-1):
        y, rem = divmod(-sum(a*b for a,b in zip(c,z)),z[-1])
        if not rem and abs(y)<=Q and any(c):
            yield c+(y,)


def small():
    # Independent scans of the cube and the sorted maximum-norm thresholds.
    hits = 0
    for X in range(1,45):
        for Y in range(X+1,60):
            x,y = X,Y
            z = [y-x]
            bal = 0
            for _ in range(40):
                old = bal
                bal += x%2-y%2
                x, y = advance(x), advance(y)
                if old and not bal:
                    if x == y:
                        break
                    z.append(y-x)
                    if len(z)==4:
                        break
            if len(z)!=4:
                continue
            hits += 1
            Q = 4
            rel = set(box(z,Q))
            direct = {c for c in product(range(-Q,Q+1),repeat=4)
                      if any(c) and sum(a*b for a,b in zip(c,z))==0}
            check(rel == direct)
            basis, minima = [], []
            for c in sorted(rel, key=lambda u:max(map(abs,u))):
                if rank(basis+[c]) > len(basis):
                    basis.append(c)
                    minima.append(max(map(abs,c)))
                if len(basis)==3:
                    break
            for r in range(1,Q+1):
                check(rank(box(z,r))==sum(t<=r for t in minima))
            if hits <= 3:
                print("starts",X,Y,"entries",z,"minima <= 4",minima)
            if hits==25:
                return
    check(hits==25)


def test_boundary():
    for w in list(range(3,101))+[125,250,500]:
        Q = 1 << (w+4)
        specs = [(floorlog3(w),'00001','10000'),
                 (floorlog3(w+4)-1,'1100','0011')]
        z, ((A,B,f),(C,D,g)) = realize(w,specs,w+6)
        check(Q**4<=z[0]<(Q+1)**4 and (A,C,f,g)==(2*Q,Q,15,-15))
        check(B<Q<D<3*Q)
        c = (B,D-A,-C)
        check(max(map(abs,c))==Q and sum(x*y for x,y in zip(z,c))==0)
        if w==3:
            check(z==[268845752,9451608,17943288] and c==(9,-13,-128))
            check(rank(box(z,Q-1))==0 and rank(box(z,Q))==1)
            print("boundary",w,z,c,"first minimum",Q)
    print("101 positive-pair boundary cases PASS")


def equal_runs():
    # The exact three-term vector needs the sum A+B in the middle.
    good = []
    for w in (4,6,8,12,16,20,24):
        z, rows = realize(w,[(floorlog3(w),'001','100')]*2,w)
        A,B,f = rows[0]
        check(f==3 and B*z[0]-(A+B)*z[1]+A*z[2]==0)
        check(max(A,B)**16<=z[0]**5)
        good.append((A+B)**16<=z[0]**5)
    check(good == [False]+[True]*6)
    print("three-point vector fits floor(z1^(5/16))",good)


if __name__ == "__main__":
    small()
    test_boundary()
    equal_runs()
    print("PASS")
