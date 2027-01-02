"use strict";
// Finite tests only. Run with Node.js and no packages.
// p = 1/5 makes both the normalized and the symmetric weights rational.
// The long constructions use the critical odd count via integer powers.
function check(ok, message) { if (!ok) throw Error(message); }
const mod = (a, b) => (a % b + b) % b;
const edge = (a, b) => 2 ** (2 - a - b);  // symmetric numerator over 5
const hist = (map, key, n) => map.set(key, (map.get(key) || 0) + n);

// Direct positive-integer orbits. Count a diagonal step from the state
// BEFORE the step, whether or not the preceding excursion has just ended.
function direct(y, n) {
  const counts = new Map(), words = 2 ** n;
  let norm = 0, moment = 0, survivors = 0, gram = 0;
  for (let i = 0; i < words; i++) {
    let X = words + 32 + i, Y = X + y, A = 0, B = 0, off = 0, head = 0;
    let hat = 1, j = 0, hit = false;
    const heads = [];
    for (let k = 0; k < n; k++) {
      const a = X % 2, b = Y % 2;
      if (A === B && a === b) head++;
      else { if (head) heads.push(head); head = 0; off++; }
      hat *= a === b ? (a ? 2 : 8) : 5;
      j += +(a !== b);
      X = a ? (3 * X + 1) / 2 : X / 2;
      Y = b ? (3 * Y + 1) / 2 : Y / 2;
      A += a; B += b;
      if (A === B && X === Y) hit = true;
      if (y % 2 && A === B) {
        const diff = (Y - X) * 2 ** (k + 1) - 3 ** A * y;
        check(Math.abs(diff) % 2 === 1 && Math.abs(diff) <= 3 ** (k + 1) - 2 ** (k + 1),
              "affine difference after a first mismatch");
      }
    }
    norm += hat;
    const weight = 2 ** (2 * n - A - B);
    check(BigInt(weight) * 2n ** BigInt(n) * 5n ** BigInt(j) ===
          BigInt(hat) * 4n ** BigInt(j), "change of weight");
    if (hit) continue;
    if (head) heads.push(head);
    heads.sort((a, b) => b - a);
    let t = n;
    const key = [off];
    for (let k = 1; k <= 4; k++) {
      t -= heads[k - 1] || 0;
      key.push(t);
      if (k === 2) moment += weight * (1 + t);
    }
    hist(counts, key.join(","), weight);
    survivors++; gram += weight;
  }
  check(norm === 10 ** n && gram <= 5 ** n, "total weight");
  return {counts, moment, survivors};
}

// Independent graph recursion. Subtract the k largest runs by counting
// the surviving boxes at each height, without sorting the run lengths.
function graph(y, n) {
  const counts = new Map();
  function visit(d, z, steps, w, runs, weight) {
    if (!d && !z) return;
    if (!steps) {
      const all = w ? runs.concat(w) : runs;
      const off = n - all.reduce((a, b) => a + b, 0);
      const key = [off, off, off, off, off];
      for (let h = 1; h <= n; h++) {
        const num = all.filter(l => l >= h).length;
        if (!num) break;
        for (let k = 1; k <= 4; k++) key[k] += Math.max(0, num - k);
      }
      hist(counts, key.join(","), weight);
      return;
    }
    for (let a = 0; a < 2; a++) {
      const b = mod(z + a, 2), u = Math.max(d, 0), v = u - d;
      const c = Math.min(u + b, v + a), r = u + b - c, s = v + a - c;
      const next = (3 ** (a + b - c) * z + 3 ** s * b - 3 ** r * a) / 2;
      check(Number.isSafeInteger(next), "integer graph state");
      const diag = !d && a === b;
      visit(r - s, next, steps - 1, diag ? w + 1 : 0,
            !diag && w ? runs.concat(w) : runs, weight * edge(a, b));
    }
  }
  visit(0, y, n, 0, [], 1);
  return counts;
}

let starts = 0, live = 0, reference = 0;
for (const y of [-24, -7, -1, 1, 3, 8, 24, 31]) for (let n = 1; n <= 12; n++) {
  const {counts, moment, survivors} = direct(y, n), other = graph(y, n);
  check(counts.size === other.size, "number of histogram bins");
  for (const [key, value] of counts) check(other.get(key) === value, "histogram mismatch");
  starts += 2 ** n; live += survivors;
  if (y === 24 && n === 12) reference = moment;
}
console.log("8 shifts, depths 1..12, start classes", starts, "surviving", live);
console.log("joint weighted histograms of B,T1,T2,T3,T4 PASS");
console.log("y=24 n=12 p=1/5 sum of S*(1+T2) =", reference + "/" + 5 ** 12);

// Two common input bits in reverse order. All tests depend only on
// residues modulo 9. H = 3^v - 3^u is a unit on a nonzero layer.
let pairs = 0;
for (let H = 1; H < 9; H++) if (H % 3) for (let z = 0; z < 9; z++) {
  let mass = 0;
  for (const i of [0, 1]) for (const j of [0, 1]) {
    const prev = i ? (2 * z - H) / 3 : 2 * z;
    const init = j ? (2 * prev - H) / 3 : 2 * prev;
    if (Number.isInteger(prev) && Number.isInteger(init)) mass += edge(i, i) * edge(j, j);
  }
  check(mass <= 25 - Math.min(4, 1), "reverse pair loss");
  pairs++;
}
console.log("reverse two-match bound modulo 9,", pairs, "cases PASS");

// Use the affine numerator C of the first word to realize the prescribed
// pair sequence by two positive integers. A single representative word is
// checked per case. The large families are not exhaustively enumerated.
function inverse(a, modulus) {
  let b = modulus, u = 1n, v = 0n;
  while (b) {
    const q = a / b;
    [a, b] = [b, a - q * b];
    [u, v] = [v, u - q * v];
  }
  check(a === 1n, "unit");
  return mod(u, modulus);
}
function realize(y, path, expected, k, lower, end, start = null) {
  let C = 0n, P = 1n, N = 1n;
  for (const pair of path) {
    if (pair[0] === "1") { C = 3n * C + N; P *= 3n; }
    N *= 2n;
  }
  let X = start === null ? N + mod(-C * inverse(P, N), N) : start, Y = X + y;
  let d = 0, w = 0;
  const heads = [];
  for (const [a, b] of path) {
    check(X % 2n === BigInt(a) && Y % 2n === BigInt(b), "realized parities");
    if (!d && a === b) w++;
    else { if (w) heads.push(w); w = 0; }
    d += Number(b) - Number(a);
    X = a === "1" ? (3n * X + 1n) / 2n : X / 2n;
    Y = b === "1" ? (3n * Y + 1n) / 2n : Y / 2n;
    check(d || X !== Y, "premature absorption");
  }
  if (w) heads.push(w);
  check(heads.join(",") === expected.join(",") && d === 0, "run lengths");
  check(end === null || Y - X === end, "final difference");
  const removed = heads.sort((a, b) => b - a).slice(0, k).reduce((a, b) => a + b, 0);
  check(path.length - removed >= lower, "trimmed remainder");
}
const example = "11 11 10 11 01 11 00 00 00 10 01 00 11 00".split(" ");
realize(44n, example, [2,4,3], 2, 7, 6n, 431n);
console.log("431 and 475, n=14, runs 2 4 3, final difference 6 PASS");
const run = (H, x) => Array(x).fill("11").concat(Array(H - x).fill("00"));
function repeat(k, s, t) {
  const H = Math.ceil(t / s), m = k + s;
  let x = 0;
  while (3n ** BigInt(2 * x + 1) < 2n ** BigInt(2 * H)) x++;
  check(x <= H && 3n ** BigInt(2 * x - 1) < 2n ** BigInt(2 * H), "nearest critical count");
  const N = 2n ** BigInt((m - 1) * (H + 3) + 1);
  const den = inverse(3n ** BigInt(x + 1), N);
  let u = 1n;
  for (let j = 1; j < m; j++) u = (3n + (u << BigInt(H + 3))) * den % N;
  check(u % 2n === 1n, "lifted odd part");
  let path = [];
  for (let j = 1; j < m; j++) path.push(...run(H, x), "01", "00", "10");
  path.push(...run(H, 0));  // the final run is unrestricted
  realize(u << BigInt(H), path, Array(m).fill(H), k, t, null);
  return path.length;
}
const cases = [[1,1,64],[2,1,17],[3,1,128],[8,2,1024],[21,5,1680],[40,10,3200],[64,14,6400]];
let longest = 0;
for (const [k,s,t] of cases) longest = Math.max(longest, repeat(k,s,t));
console.log("equal runs, k+s construction,", cases.length, "positive pairs, longest word", longest);

// n - log2(y) in [w,w+2) by integer comparisons. Reflect the bridge
// 01,00,10 to 10,00,01. The last L-3 inputs are chosen to be even.
let maxGapLength = 0;
for (let x = 2; x <= 8; x++) {
  const pow = 3n ** BigInt(x), w = pow.toString(2).length - 1;
  const L = 2 * 3 ** (x - 1), top = 1n << BigInt(L);
  check((top - 1n) % pow === 0n, "divisibility");
  const y = ((top - 1n) / pow) << BigInt(w);
  check(top / 4n < y && y <= top, "height gap");
  const path = run(w,x).concat(["10","00","01"], run(L - 3,0));
  realize(y, path, [w,L - 3], 1, 0, 3n);
  maxGapLength = Math.max(maxGapLength, path.length);
}
console.log("height gap, reflected bridge, x=2..8, longest word", maxGapLength);

// Unequal ranks in Section 9. Check every nondecreasing list of up to
// five lengths in 1..7, including repeated thresholds, then larger cases.
function unequal(lengths) {
  const a = lengths.map(w => {
    let j = 0;
    while (3n ** BigInt(2 * j + 1) < 2n ** BigInt(2 * w)) j++;
    return j;
  });
  const N = 1n << BigInt(1 + lengths.slice(1).reduce((t,w) => t+w+3, 0));
  let u = 1n;
  for (let i = lengths.length - 2; i >= 0; i--) {
    u = (3n + (u << BigInt(lengths[i+1]+3))) * inverse(3n ** BigInt(a[i]+1), N) % N;
  }
  let path = [];
  lengths.forEach((w,i) => {
    if (i+1 === lengths.length) path.push(...run(w,0));
    else path.push(...run(w,a[i]), "01","00","10");
  });
  const m = lengths.length;
  realize(u << BigInt(lengths[0]), path, lengths, m-1, lengths[0], null);
}
let lists = 0;
function visitLists(prefix) {
  if (prefix.length) { unequal(prefix); lists++; }
  if (prefix.length === 5) return;
  for (let w = prefix[prefix.length-1] || 1; w <= 7; w++) visitLists(prefix.concat(w));
}
visitLists([]);
check(lists === 791, "nondecreasing list count");
const extra = [[1,128,128],[17,64,256],[3,8,13,128,1024],[1,1,2,8,9,16,16,64,65]];
for (const v of extra) unequal(v);
console.log("rank thresholds, positive pairs", lists + extra.length, "PASS");
console.log("PASS");
