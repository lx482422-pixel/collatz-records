'use strict';
// Verification for "A dichotomy for fixed translates of odd Collatz record sets".
const {decide}=require('./decide.js');
function ok(x) {if(!x)throw Error("check failed");}
function log(...x){console.log(x.join(" "));}
function bridges() {
  // Strings act from the outside in, so evaluate starting at the right.
  function bits(s,x) {
    let den=1n;
    for(let j=s.length-1;j>=0;j--){
      if(s[j]==="1") x=3n*x+den;
      den*=2n;
    }
    return x;
  }
  function gaps(s){return [...s].map(j=>"0".repeat(Number(j)-1)+"1").join("");}
  const a=gaps("12111121212121"), b=gaps("11221111111113");
  const c=gaps("323"), d=gaps("126");
  ok(a.length===19 && b.length===18 && c.length===8 && d.length===9);
  for(const w of [a,b]) {
    let k=0;
    for(let j=0;j<w.length;j++) if(w[j]==="1") ok(3**(++k)>2**(j+1));
    ok(k===14);
  }
  for(const x of [0n,1n]) {
    ok(2n*bits(b,x)-bits(a,2n*x+1n)===24n*2n**19n);
    ok(2n*bits(c,x+24n)===2n*bits(d,x)+512n);
    ok(bits("1100",x)-bits("0001",3n*x+1n)===16n);
    ok(bits("111111110000",x+1n)-bits("100011101111",x)===24n*4096n);
    ok(bits("001000",x+24n)-bits("010000",x)===64n);
  }
  for(let h=1;h<=4096;h++){
    let l="",r="",z=h,swapped=false;
    while(z>1) {
      if(z%2===0){l="0"+l;r="0"+r;z/=2;continue;}
      l="0"+l;r="1"+r;z=(3*z+1)/2;
      while(z%2===0){l="0"+l;r="0"+r;z/=2;}
      if(z===1){const tmp="0001"+r;r="1100"+l;l=tmp;swapped=true;break;}
      l="1"+l;r="0"+r;z=(z-1)/2;
    }
    l="100011101111"+l;r="111111110000"+r;
    ok(l.length===r.length);
    for(const x of [0n,1n])
      ok(bits(r,x+BigInt(swapped?0:h))-bits(l,x+BigInt(swapped?h:0))===24n*2n**BigInt(l.length));
  }
  log("bridges and sample shifts 1..4096 OK");
}

function constants() {
  // For z=x/y>=1, bound ln(z) using 96 terms of 2*atanh((x-y)/(x+y)).
  const D=10n**24n;
  function lo(x,y=1n) {
    const u=x-y,v=x+y;
    ok(u>=0n && 3n*u<=2n*v);
    let s=0n,b=u,c=v;
    for(let i=1n;i<=191n;i+=2n) {
      s+=2n*D*b/(i*c);
      b*=u*u;c*=v*v;
    }
    ok(2n*D*b*v*v < 193n*c*(v*v-u*u));
    return s;
  }
  function hi(x,y=1n){return lo(x,y)+97n;}
  const N=10000000n,A=16417941n,B=A+1n;
  function lower(x){return x*lo(x,N)+(x-N)*lo(N,x-N);}
  function upper(x){return x*hi(x,N)+(x-N)*hi(N,x-N);}
  ok(upper(A)<N*lo(3n) && lower(B)>N*hi(3n));
  ok(15849625n*hi(2n)<N*lo(3n));
  ok((B-15849625n)*1000000n<(B-N)*88552n);
  // R=5.3575, t=2.29, t0=2.2, rho(t0)<5.014.
  const lR=lo(53575n,20000n)+lo(2n);
  const h3tt=hi(3n)+2n*hi(229n,100n);
  ok(A*lR>N*h3tt);
  ok(50140n**3n*229n**4n<53575n**3n*220n**4n);
  ok(1000000n*lo(300000n,272705n)>88552n*(h3tt-lR));
  log("critical root, slope, tail cut and final lower bound OK");
}

function graph(D,Z) {
  const states=[[0,1]], incoming=[[]], ids=new Map([[1,0]]);
  for(let i=0;i<states.length;i++) {
    const [d,z]=states[i], p=Math.max(d,0), q=p-d;
    for(let a=0;a<=1;a++) for(let b=0;b<=1;b++) {
      const e=d+a-b, u=2*z-a*3**p+2*b*3**q, h=3**Math.min(p+a,q+b);
      if(Math.abs(e)>D || u%h || Math.abs(u)>Z*h) continue;
      const w=u/h, id=e*(2*Z+1)+w;
      if(!ids.has(id)) {
        ids.set(id,states.length);states.push([e,w]);incoming.push([]);
      }
      incoming[ids.get(id)].push([i,a+b]);
    }
  }
  const keep=[0], ix=new Map([[0,0]]), edges=[];
  for(const j of keep) for(const [i,c] of incoming[j]) {
    if(!ix.has(i)) {ix.set(i,keep.length);keep.push(i);}
    edges.push([ix.get(i),ix.get(j),c]);
  }
  return [keep.length,edges];
}
function bound(n,E,a,b,steps,lower,num,den) {
  // Doubles only propose the vector. The certificate is entirely integral.
  const I=Int32Array.from(E,e=>e[0]),J=Int32Array.from(E,e=>e[1]);
  const W=Int32Array.from(E,e=>[b*b,a*b,a*a][e[2]]);
  const v=new Float64Array(n).fill(1), w=new Float64Array(n);
  for(let r=0;r<steps;r++) {
    w.fill(0);
    for(let k=0;k<I.length;k++) w[I[k]]+=W[k]*v[J[k]];
    const m=w[0];
    for(let i=0;i<n;i++) v[i]=w[i]/m;
  }
  const V=Array.from(v,x=>BigInt(Math.round(x*2**300))), U=Array(n).fill(0n);
  for(let k=0;k<I.length;k++) U[I[k]]+=BigInt(W[k])*V[J[k]];
  let count=0;
  for(let i=0;i<n;i++) {
    const margin=BigInt(den)*U[i]-BigInt(num*b*b)*V[i];
    if(V[i]>0n && (lower?margin>0n:margin<0n)) count++;
  }
  log("positive tests for t="+a+"/"+b,count,n);
  ok(count===n);
}
function spectral() {
  const [n,E]=graph(12,6000);
  log("graph",n,E.length);
  ok(n===59784 && E.length===108002);
  bound(n,E,229,100,1100,true,53575,10000);
  bound(n,E,11,5,900,false,5014,1000);
}

function numerators(n,S,u) {
  // Prefix i must satisfy 10*j < 10*i*alpha + u. u=null disables it.
  const out=new Set(), caps=[0];
  for(let i=1;i<=n;i++) {
    let c=S-n+i;
    while(u!==null && 2n**BigInt(10*c)>=3n**BigInt(10*i)*2n**BigInt(u)) c--;
    caps.push(c);
  }
  function go(i,last,C) {
    if(i===n){ok(Number.isSafeInteger(C));out.add(C);return;}
    for(let j=last+1;j<=caps[i+1];j++)
      go(i+1,j,C+3**i*2**(S-j));
  }
  go(0,0,0);
  return out;
}
function residues(n,S,u,scale=1,pad=0) {
  const Q=3**n, A=new Set();
  let offset;
  for(const x of numerators(n,S,u)) {
    const z=(x*2**pad)%Q;
    if(offset===undefined) offset=z%scale;
    ok(z%scale===offset);
    A.add((z-offset)/scale);
  }
  return A;
}
function diffs(A,B,M) {
  // Bit j of the result represents j in A-B mod M.
  const m=BigInt(M);
  let v=0n,T=0n;
  for(const a of A) v|=1n<<BigInt(a);
  v|=v<<m;
  for(const b of B) T|=v>>BigInt(b);
  return T&((1n<<m)-1n);
}
function cardinal(T) {return T.toString(2).replace(/0/g,"").length;}
function covers() {
  const Q=3**12;
  const A=residues(12,19,21),U=residues(12,20,31),V=residues(12,18,11);
  const x=cardinal(diffs(A,A,Q)),y=cardinal(diffs(U,V,Q));
  log("symmetric and unequal costs",A.size,U.size,V.size,x,y);
  ok(A.size===21133 && U.size===48674 && V.size===7517);
  ok(x===Q && y===Q);
  ok(3n**12n>2n**19n && 3n**(12n*149n*10n)>2n**(19n*149n*10n+29n));
  ok(3n**9n>2n**14n && 3n**40n>2n**61n);
  const P=3**9,H=2**14;
  const C=numerators(9,14,null);
  const F=new Set([...C].filter(x=>19171<=x && x<=72310));
  ok(C.size===2002 && F.size===972);
  ok(cardinal(diffs(new Set([...F].map(x=>x%P)),new Set([...F].map(x=>x%P)),P))===P);
  ok(8*53139<(7*P-8*H)*64 && 53139+P<64*H);
  for(let h=2;h<64;h++) {
    let found=false;
    for(let d=1;d<=7*h/8 && !found;d++) for(const c of C)
      if(C.has(c+H*h-P*d)){found=true;break;}
    ok(found);
  }
  log("14-bit reduction: all residues and 2..63 OK");
}

function density() {
  const n=14,M=3**13;
  const [A,B,C,D]=[19,20,21,22].map(s=>residues(n,s,0,3,22-s));
  // The common numerator offset modulo 3 is 2*2^22 mod 3.
  const X=diffs(B,B,M), Z=diffs(C,A,M);
  // Negation mod M by reversing the nonzero bits.
  const neg=(BigInt("0b"+(Z>>1n).toString(2).padStart(M-1,"0").split("").reverse().join(""))<<1n)|(Z&1n);
  const good=X|Z|neg, possible=diffs(D,D,M);
  log("14 sums",A.size,B.size,C.size,D.size);
  log("symmetric, combined, possible, total",cardinal(X),cardinal(good),cardinal(possible),3**14);
  ok(3n**140n>2n**221n && 3n**14n<2n**23n);
  ok(A.size===4191 && B.size===9374 && C.size===15691 && D.size===19206);
  ok(cardinal(good)===1018205);
  for(const which of [good,possible]) {
    let list=[];
    for(let d=3;d<60;d+=3) {
      const r=(d/3*2**22)%M;
      if((which>>BigInt(r))&1n) list.push(d);
    }
    log("first shifts",list.join(","));
  }
  ok((good&possible)===good && cardinal(X)===1006133 && cardinal(possible)===1045641);
}

function scan(N) {
  // A state [a,b,h] uses the common binary length max(a,b).
  const caps=Array.from({length:121},(_,i)=>{
    const Z=3n**BigInt(10*i), ell=Z.toString(2).length-1;
    return [0,11,21,31].map(e=>Math.floor((ell-e)/10));
  });
  function when(d) {
    let states=[[0,0,BigInt(d)]];
    for(let i=1;i<=120;i++) {
      const next=new Map(),[cap,low,mid,high]=caps[i];
      for(const [a,b,h] of states) for(let u=a+1;u<=cap;u++)
        for(let v=b+1;v<=cap;v++) {
          const m=Math.max(u,v);
          const r=(h<<BigInt(m-Math.max(a,b)))+(1n<<BigInt(m-u))-(1n<<BigInt(m-v));
          if(r%3n!==0n)continue;
          if(m<=mid || (m<=low && Math.min(u,v)<=high))return i;
          next.set([u,v,r/3n].join(","),[u,v,r/3n]);
        }
      states=[...next.values()];
      if(!states.length)return -i;
    }
    return 0;
  }
  const hist=new Map();
  let cycles=0,latest=0,first=0;
  let yes=0,no=0,last=0,example=0;
  for(let d=1;d<=N;d++) {
    const k=d%3?-1:when(d);
    const ans=decide(BigInt(d));
    ok((k>0)===(ans.kind!=="extinct"));
    if(ans.kind==="cycle")cycles++;
    if(ans.round>latest){latest=ans.round;first=d;}
    hist.set(k,(hist.get(k)||0)+1);
    if(k>0)yes++;
    if(k<0)no++;
    if(Math.abs(k)>last){last=Math.abs(k);example=d;}
  }
  ok(N===1000000 && yes===218159 && no===781841 && last===62 && example===111);
  ok(when(927)===-15 && hist.get(62)===1 && hist.get(-27)===2 && Math.min(...hist.keys())===-27);
  log("compressed search: cycles, latest round, first attaining it",cycles,latest,first);
  ok(when(3)===18 && when(111)===62);
  log("finite scan: N, high, extinct, open, latest depth, first attaining it",N,yes,no,N-yes-no,last,example);
  log("depth:count",Array.from(hist).sort((a,b)=>a[0]-b[0]).map(p=>p.join(":")).join(" "));
}

function example111(){
  const X="11211231211221211231211221211231211221211231211221222112122111";
  const Y="12112212122212112212122212112212122212112212122212121211212211";
  function C(w) {
    let z=0n,s=0;
    ok(w.length===62);
    for(let i=0;i<w.length;i++) {
      s+=Number(w[i]);
      ok(2n**BigInt(s)<3n**BigInt(i+1));
      z=z*2n**BigInt(w[i])+3n**BigInt(i);
    }
    ok(s===96);
    return z;
  }
  ok((111n<<96n)+C(X)-C(Y)===24n*3n**62n);
  log("explicit affine witness at d=111 OK");
}

for(const b of [2,3])for(let e=0;e<=22;e++)ok(BigInt(b**e)===BigInt(b)**BigInt(e));
ok(3n**9n>2n**14n && 3n**10n>2n**15n);
bridges();
constants();
spectral();
covers();
density();

example111();
scan(1000000);
log("PASS");
