"use strict";
// Collatz Records X. Run with node verify.js. No packages or file access.
// All orbit and certificate arithmetic uses integers.
function verify(log) {
  const ok = (x, why) => { if (!x) throw new Error(why); };
  const abs = x => x < 0n ? -x : x;
  const bits = x => abs(x).toString(2).length;
  const pow2 = n => 1n << BigInt(n);
  const pow3 = n => 3n ** BigInt(n);
  const mod = (x, m) => ((x % m) + m) % m;
  function inv2(x, n) {
    ok(x % 2n !== 0n, 'odd input');
    let y = 1n;
    for (let k = 1; k < n; k *= 2)
      y = BigInt.asUintN(Math.min(n, 2*k), y * (2n - x*y));
    ok(BigInt.asUintN(n, x*y) === 1n, 'inverse');
    return y;
  }

  const cases = [];
  for (const c of [-13, -1, 1, 13]) {
    for (let j = 0; j < 256; ++j) {
      if (mod(pow3(j) + BigInt(c), 1024n)) continue;
      const a = mod(pow3(j) + BigInt(c), 257n);
      for (let g = 0; g < 16; ++g) ok(pow2(g)%257n !== a, 'constant');
      cases.push([c,j,Number(a)]);
    }
  }
  ok(pow3(256)%1024n === 1n && pow3(256)%257n === 1n &&
     pow2(16)%257n === 1n, 'periods');
  ok(JSON.stringify(cases) === '[[-1,0,0],[13,69,237]]','residues');
  log('A-R, exponent mod 256, A mod 257: ' + JSON.stringify(cases));

  const alphabet = [-13,-9,9,13];
  function bridge(f) {
    const pair = Math.abs(f) === 9 ? ['0101','1100'] : ['0011','1010'];
    return f < 0 ? pair : pair.reverse();
  }
  function affine(word) {
    let m = 1n, c = 0n, a = 1n;
    for (const b of word) {
      if (b === '1') { m *= 3n; c = 3n*c+a; }
      a *= 2n;
    }
    return [m,c,a];
  }
  for (const f of alphabet) {
    const [p,q] = bridge(f), [m,c] = affine(p), [r,e] = affine(q);
    ok(m === 9n && r === m && e-c === BigInt(f), 'bridge constants');
    let delta = 0;
    for (let j = 0; j < 4; ++j) {
      delta += Number(q[j])-Number(p[j]);
      ok((delta === 0) === (j === 3), 'bridge return');
    }
  }

  function run(F,w,x) {
    const N = F.length, g = w+4, L = N*g, R = pow3(x+2), A = pow2(g);
    ok(x <= w && x >= 0 && pow3(x)*3n >= pow2(w) &&
       pow3(x) <= 3n*pow2(w),'rate');
    // Simultaneous affine products for the difference and the first arm.
    const runWord = '1'.repeat(x)+'0'.repeat(w-x);
    const add = new Map(alphabet.map(f => [f,affine(runWord+bridge(f)[0])[1]]));
    let D = 0n, C = 0n, M = 1n, a = 1n;
    for (const f of F) {
      D = R*D + a*BigInt(f);
      C = R*C + a*add.get(f);
      M *= R; a *= A;
    }
    const inv = inv2(M,L+1);
    const u0 = BigInt.asIntN(L+1,(a-D)*inv);
    ok((u0 & 1n) && abs(u0) < a, 'centered lift');
    let left = BigInt.asUintN(L,-C*inv);
    const z = u0*pow2(w);
    left += (1n+abs(z)/a)*a;
    let right = left+z;
    ok(left > 0n && right > 0n, 'positive pair');

    // Replay both actual paths bit by bit, without the affine formula.
    const u = [u0];
    for (let i = 0; i < N; ++i) {
      const [p,q] = bridge(F[i]), l = runWord+p, r = runWord+q;
      for (let j = 0; j < g; ++j) {
        const b = left & 1n, c = right & 1n;
        ok(b === BigInt(l[j]) && c === BigInt(r[j]), 'parity');
        left = (b ? 3n*left+1n : left) >> 1n;
        right = (c ? 3n*right+1n : right) >> 1n;
      }
      const v = (right-left) >> BigInt(w);
      ok((v & 1n) && v*pow2(w) === right-left, 'entrance');
      ok(A*v-R*u[i] === BigInt(F[i]), 'error');
      u.push(v);
    }
    ok(M*u0+D === a*u[N], 'full product');
    for (let j = 0; j+1 < N; ++j)
      ok(BigInt(F[j+1])*(R*u[j]-A*u[j+1]) ===
         BigInt(F[j])*(R*u[j+1]-A*u[j+2]), 'three-term relation');
    return {u,A,R,L,height:bits(z)-1};
  }

  // All 256 words. At g=8 the case F=13, u=1 is genuinely constant.
  let tests = 0, hits = 0, constants = 0;
  for (let n = 0; n < 256; ++n) {
    const F = [0,2,4,6].map(j => alphabet[(n>>j)&3]);
    const {u,A,R} = run(F,4,3);
    if (u.every(v => v === u[0])) ++constants;
    // Two independent ways to get the closest odd lift.
    let v = 1n;
    for (let j = 3; j >= 0; --j) {
      const s = 1+8*(4-j);
      v = BigInt.asUintN(s,(A*v-BigInt(F[j]))*inv2(R,s));
    }
    ok(BigInt.asIntN(33,v) === u[0], 'backward lift');
    for (let k = 0; k < 125; ++k) {
      const c = [0,1,2].map(j => BigInt(Math.floor(k/5**j)%5-2));
      if (c.every(x => !x) || !c[0] || !c[2]) continue;
      const dot = (a,i) => c.reduce((s,x,j) => s+x*BigInt(a[i+j]),0n);
      const y = [0,1,2].map(i => dot(u,i));
      ++tests;
      if (!y.includes(0n)) continue;
      ++hits;
      ok(y.every(x => !x) && !dot(F,0) && !dot(F,1),'propagation');
    }
  }
  ok(hits > 0 && constants === 2, 'nonvacuous toy cases');
  log('4-unit words=256, constant lifts=' + constants +
      ', filters=' + tests + ', propagated=' + hits);

  function valuation(y) {
    const v = abs(y);
    ok(v !== 0n, 'nonzero');
    return bits(v & -v)-1;
  }
  log('h  g  x  N  Ng  floor(H_min)  outer zero lengths');
  for (const [h,w,x] of [[31,4,3],[31,12,7],[32,8,5],[40,10,7],[48,16,10]]) {
    const k = h+1, d = h+k, ell = h*(h-2)-1, N = 2*ell, a = ell-2;
    const F = Array.from({length:N},(_,i) =>
      -9-4*((i-a)%h === 0)-4*((i-a)%k === 0)+30*(i === a));
    ok(F.every(f => alphabet.includes(f)), 'alphabet');
    const {u,A,R,L,height} = run(F,w,x);
    // Build the word again by periodic sieves, then solve one digit at
    // a time, without the large affine product or its modular inverse.
    const G = Array(N).fill(-9);
    for (const period of [h,k])
      for (let j = a%period; j < N; j += period) G[j] -= 4;
    G[a] += 30;
    let y = 0n, m = 1n, T = 1n, start = 0n;
    // After i steps a change of T=A^i at the start adds m=R^i to y.
    for (let j = 0; j < N; ++j) {
      const rhs = R*y+BigInt(G[j]);
      m *= R;
      let digit = 0n;
      for (let bit = 1n; bit < A; bit <<= 1n)
        if ((rhs+digit*m) & bit) digit += bit;
      ok((rhs+digit*m)%A === 0n,'digit lift');
      y = (rhs+digit*m)/A;
      start += digit*T;
      T *= A;
    }
    if (!(y & 1n)) start -= T;
    ok(start === u[0], 'independent signed lift');
    const filter = (arr,i) => arr[i]-arr[i+h]-arr[i+k]+arr[i+d];
    const spikes = [], n = N-d, g = w+4;
    for (let i = 0; i < n; ++i) {
      const value = filter(F,i);
      if (value) spikes.push([i,value]);
      ok(A*filter(u,i+1)-R*filter(u,i) === BigInt(value), 'filtered step');
    }
    const wanted = [[a-d,30],[a-k,-30],[a-h,-30],[a,30]];
    ok(JSON.stringify(spikes) === JSON.stringify(wanted), 'four spikes');
    const s = a-d, t = n-1-a;
    ok(s+t === N-2*d-1 && 13n*4n < A && 13n*4n < R, 'two runs');
    ok(valuation(filter(u,0)) === g*s+1, 'left stop');
    ok(valuation(filter(u,a+1)) >= g*t, 'right stop');
    ok(filter(u,0)*R**BigInt(s) === A**BigInt(s)*filter(u,s), 'left plateau');
    ok(filter(u,a+1)*R**BigInt(t) === A**BigInt(t)*filter(u,n),'right plateau');
    log([h,g,x,N,L,height,s+'+'+t].join('  '));
  }
  log('PASS');
}
verify(s => console.log(s));
