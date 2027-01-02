"""Independent checks of the finite table, Python >=3.10 standard library.
No transition matrix or bivariate gcd routines from verify.py.
"""
from collections import Counter
from itertools import product


def require(b):
    if not b:
        raise ArithmeticError("independent audit failed")


def kernel(cols, first=False):
    # Incremental column elimination with a witness for each relation.
    pivot = {}
    for i, vec in enumerate(cols):
        v = [x % 5 for x in vec]
        p = [0]*len(cols)
        p[i] = 1
        for j in range(len(v)):
            x = v[j]
            if x == 0:
                continue
            if j not in pivot:
                u = pow(x, -1, 5)
                pivot[j] = ([y*u%5 for y in v], [y*u%5 for y in p])
                break
            a, b = pivot[j]
            v = [(y-x*z)%5 for y,z in zip(v,a)]
            p = [(y-x*z)%5 for y,z in zip(p,b)]
        else:
            yield p
            if first:
                return


def diagram(h):
    # Variables A_0..A_{h-1}, E_1..E_h, b_{l-1}, b_l. E_0=0.
    k, L = h+1, h*(h-2)-2
    def index(t):
        return [t%h]+([h+t%k-1] if t%k else []) if t<L else [2*h+t-L]
    m = 2*h+2
    a = [[0]*m for _ in range(h)]
    e = [[0]*m for _ in range(k)]
    u = [0]*m
    for t in range(L+2):
        for j in index(t):
            a[t%h][j] += 1
            e[t%k][j] += 1
            u[j] += 1
    # Impose every residue condition directly, including H_{-1}=0.
    rows = [[int(i in index(-1)) for i in range(m)]]
    rows += [[u[i]+r[i]+e[0][i] for i in range(m)] for r in a]
    rows += [[u[i]+a[0][i]+c[i] for i in range(m)] for c in e[1:]]
    basis = list(kernel(list(zip(*rows))))
    require(1 <= len(basis) <= 4)
    Q = [4,8,12-(19-2*h)*(21-2*h),8,4]
    def terms(t):
        # C Q = (1-X^h)(1-X^k)(1-X) times the quartic
        for j,c in enumerate(Q):
            for a0,a1,a2 in product(range(2),repeat=3):
                b = t-j-a0-a1*h-a2*k
                if 0<=b<=L+1:
                    yield b, c*(-1)**(a0+a1+a2)
    w = [list(terms(i+h*j+L*u)) for u in range(2) for j in range(3) for i in range(8)]
    def edge(x):
        return [sum(c*sum(x[j] for j in index(t)) for t,c in cell)%5 for cell in w]
    base = [edge(x) for x in basis]
    seen = Counter()
    for i in range(len(base)):
        for rest in product(range(5),repeat=len(base)-i-1):
            coeff = (1,) + rest
            vals = [sum(x*y for x,y in zip(r,coeff))%5 for r in zip(*base[i:])]
            unit = pow(next(x for x in vals if x),-1,5)
            seen[tuple(x*unit%5 for x in vals)] += 1
    return seen



def normalize(p):
    while p and not p[-1]:
        p.pop()
    if not p:
        return ()
    return tuple(t*pow(p[-1], -1, 5) % 5 for t in p)

def quo(p,q,exact=True):
    # Work projectively in X, always with monic factors.
    require(q and q[-1]==1)
    r = list(p)
    v = [0]*max(0,len(p)-len(q)+1)
    for j in reversed(range(len(v))):
        v[j] = r[j+len(q)-1]
        for i,c in enumerate(q):
            r[i+j] = (r[i+j]-v[j]*c)%5
    if exact:
        require(not any(r))
        return normalize(v)
    return normalize(r)

def common(p,q):
    while q:
        p,q = q,quo(p,q,False)
    return p

def roots(p):
    # gcd(p,X^(5^420)-X) gives each factor once for degree <= 7.
    require(1 <= len(p) <= 8)
    if len(p)==1:
        return (1,)
    z = [0,1]
    for _ in range(420):
        y = [0]*(5*len(z)-4)
        y[::5] = z
        for i in range(len(y)-1,len(p)-2,-1):
            a = y[i]
            for j,c in enumerate(reversed(p)):
                y[i-j] = (y[i-j]-a*c)%5
        z = y[:len(p)-1]
    z += [0,0]
    z[1] = (z[1]-1)%5
    return common(p,normalize(z))

def prohibited():
    choices = [(1,)]+[(a,)+(0,)*(d-1)+(1,) for d in range(1,15)
                       if d%5!=0 for a in range(1,5)]
    out = set()
    for p,q in product(choices,repeat=2):
        c = common(p,q)
        x,y = quo(p,c),quo(q,c)
        out.update([(x,y),(x,q),(p,y)])
    require(len(out)==3057)
    return out

invalid = prohibited()

def two_faces(keys,sol):
    for j in (0,max(y for (_,y,_),c in zip(keys,sol) if c)):
        polys = []
        for k in (0,1):
            z = [0]*8
            for (x,y,u),c in zip(keys,sol):
                if y==j and u==k:
                    z[x]=c
            require(any(z))
            while not z[0]:
                z.pop(0)
            polys.append(normalize(z))
        a,d = polys
        g = common(a,d)
        require((roots(quo(a,g)),roots(quo(d,g))) not in invalid)

def vertex_sum(data,regular):
    # Solve D P - A R = 0. First minimize the largest Y degree, then X.
    # Each solution is a multiple of the reduced pair in the UFD.
    # This first dependence therefore differs from it only by a scalar.
    A, D = data[:24], data[24:]
    for dy in range(3):
        keys = list(product(range(8),range(dy+1),range(2)))
        cols = []
        for x,y,u in keys:
            col = [0]*75
            for j,c in enumerate((D,A)[u]):
                col[(y+j//8)*15+x+j%8] = (-1)**u*c
            cols.append(col)
        sol = next(kernel(cols,True),None)
        if sol is not None:
            break
    require(sol is not None)
    if regular:
        two_faces(keys,sol)
    tot = 0
    for u in (0,1):
        points = [(x,y) for (x,y,b),c in zip(keys,sol) if b==u and c]
        require(points)
        # At fixed y only the leftmost and rightmost can be exposed.
        candidates = set()
        for y in set(t for _,t in points):
            row = [x for x,j in points if y==j]
            candidates.update([(min(row),y),(max(row),y)])
        vertices = set()
        for a,b in product(range(-5,6),range(-15,16)):
            values = {z:a*z[0]+b*z[1] for z in candidates}
            top = max(values.values())
            best = [z for z,v in values.items() if v==top]
            if len(best)==1:
                vertices.add(best[0])
        tot += len(vertices)
    return tot


if __name__ == "__main__":
    hist = Counter()
    count = 0
    for r,p in enumerate([20,65,15,15,65]):
        subtotal = Counter()
        for h in range(31,31+p):
            if h%5!=r:
                continue
            g = diagram(h)
            require(g==diagram(h+p))
            for w,n in g.items():
                v = vertex_sum(w, h%15 not in (2,3))
                require(v==2 if h%15 in (2,3) else v>=8)
                subtotal[v] += n
            count += 1
        hist.update(subtotal)
        print("mod 5",r,"direct checks h and h+"+str(p),sorted(subtotal.items()))
    require(hist=={2:187,8:32,9:16,10:56} and count==36)
    print("direct full systems",2*count,"projective directions at representatives",sum(hist.values()))
    print("nonexceptional face checks by Frobenius PASS")
    print("PASS")

