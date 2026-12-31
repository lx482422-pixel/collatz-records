"use strict";
// Exact return dynamics and dimension bounds for the 3-adic exceptional set.
// All combinatorial decisions use integers or BigInts. No third-party modules.
function ok(value){if(!value)throw Error("certificate failure");}
function log(...args){console.log(...args);}
// Finite covering test from the preceding paper, Appendix A.
function covers(){
 const m=3**12;
 function set(S,u){
  const caps=[0], A=new Set();
  for(let i=1;i<=12;i++){
   let j=S-12+i;
   while(2n**BigInt(10*j)>=3n**BigInt(10*i)*2n**BigInt(u))j--;
   caps.push(j);
  }
  function go(i,last,n){
   if(i===12){A.add(n%m);return;}
   for(let j=last+1;j<=caps[i+1];j++)go(i+1,j,n+3**i*2**(S-j));
  }
  go(0,0,0);
  return [...A];
 }
 function all(A,B){
  const seen=new Uint8Array(m);
  let missing=m;
  for(const x of A)for(const y of B){
   const r=x<y?m+x-y:x-y;
   if(!seen[r]){seen[r]=1;if(--missing===0)return true;}
  }
  return false;
 }
 const X=set(19,21),A=set(20,31),B=set(18,11);
 ok(3**12>2**19&&X.length===21133&&A.length===48674&&B.length===7517);
 ok(all(X,X)&&all(A,B));
 log("both covers modulo",m,"verified");
}
covers();
function phase_cert(){
 const WS=["121201212122","12120121201212120121201212122","12120121201212122"];
 const prefix="1212120121201212122";
 const B=[[1,0],[160,-10],[271,-17],[-30,2]];
 const add=(x,y)=>[x[0]+y[0],x[1]+y[1]], sub=(x,y)=>[x[0]-y[0],x[1]-y[1]];
 function le(x,y){
  const [a,b]=sub(y,x);
  return (2n**BigInt(Math.max(0,a)))*(3n**BigInt(Math.max(0,10*b)))>=
         (2n**BigInt(Math.max(0,-a)))*(3n**BigInt(Math.max(0,-10*b)));
 }
 const lt=(x,y)=>!le(y,x);
 function run(la,rb,w,point){
  let z=[0,0];
  for(let i=0;i<w.length;i++){
   z=add(z,[-10*(Number(w[i])||2),1]);
   const lo=add(la,z), hi=add(rb,z), ub=point?lt:le;
   ok(le([0,0],lo)&&ub(hi,[10,0]));
   ok(w[i]==='0'?ub(hi,B[0]):le(B[0],lo));
   if(i===w.length-1)ok(le(B[0],lo)&&ub(hi,B[3]));
   else ok(ub(hi,B[0])||le(B[3],lo));
  }
  return z;
 }
 run([0,0],[0,0],prefix,true);
 const Z=WS.map((w,i)=>{ok(lt(B[i],B[i+1]));return run(B[i],B[i+1],w,false);});
 function children(T,digit,exitInfo=false){
  const step=digit||2,g=digit?0:1, L=[new Map(),new Map(),new Map()];
  for(const [a,b,h] of T){
   ok(a<=25&&b<=25&&h>=0&&h<=1000000);
   for(let x=0;x<a+step;x++)for(let y=0;y<b+step;y++){
    const v=h*2**step+2**x-2**y;
    const c=((step===1?v:-v)%3+3)%3;
    if(!L[c])continue;
    const lo=Math.min(x,y), hi=Math.max(x,y);
    if(lo>=2+g || (lo>=1+g&&hi>=3+g)){L[c]=null;continue;}
    const s=[x,y,(v+c*2**step)/3];
    L[c].set(s.join(),s);
   }
  }
  const out=L.filter(V=>V&&V.size).map(V=>{
   const A=[...V.values()].sort((a,b)=>a[2]-b[2]||a[0]-b[0]||a[1]-b[1]);
   const m=A[0][2];for(const x of A)x[2]-=m;return A;
  });
  return exitInfo?[L.filter(x=>!x).length,L.filter(x=>x&&x.size===0).length,out]:out;
 }
 const I=new Map(),E=[],T=[];
 function intern(A){
  const s=A.join();
  if(!I.has(s)){I.set(s,T.length);T.push(A);E.push([]);}
  return I.get(s);
 }
 function walk(initial,w){
  let V=new Map([[initial,1n]]);
  for(const a of w){
   let Y=new Map();
   for(const [i,m] of V){
    if(!E[i][a])E[i][a]=children(T[i],+a).map(intern);
    for(const j of E[i][a])Y.set(j,(Y.get(j)||0n)+m);
   }
   V=Y;
  }
  return V;
 }
 const S=[...walk(intern([[0,0,0]]),prefix).keys()];
 const P=WS.map(w=>S.map(i=>walk(i,w)));
 ok(S.length===37);
 for(const A of P)for(const row of A)for(const j of row.keys())ok(S.includes(j));
 const K=S.filter((i,k)=>P[0][k].size);
 ok(K.length===12 && K.some(i=>T[i].length===1 && T[i][0].join()==="0,1,0"));
 const M=P.map(A=>{
  for(let i=0;i<S.length;i++) ok(!!A[i].size===K.includes(S[i]));
  return K.map(i=>K.map(j=>{const x=A[S.indexOf(i)].get(j);ok(x>0n);return x;}));
 });
 log("active states",K.length,"M minima", M.map(A=>Math.min(...A.flat().map(Number))).join(","));

 // A 29-step block is a 17-step block followed by a 12-step block.
 for(let i=0;i<12;i++)for(let j=0;j<12;j++){
  const x=M[2][i].reduce((s,v,k)=>s+v*M[0][k][j],0n);
  ok(x===M[1][i][j]);
 }
 const G=[-110,7]; // left endpoint of the larger section
 ok(lt(G,B[0]));
 function first(l,r,w,expected){
  let z=[0,0];
  for(let i=0;i<w.length;i++){
   z=add(z,[-10*(Number(w[i])||2),1]);
   const u=add(l,z),v=add(r,z);
   ok(le([0,0],u)&&le(v,[10,0]));
   if(i===w.length-1)ok(le(G,u)&&le(v,B[3]));
   else ok(le(v,G)||le(B[3],u));
  }
  ok(z.join()===expected.join());
 }
 first(G,B[1],WS[0],Z[0]);
 first(B[1],B[3],WS[2],Z[2]);
 ok(add(B[1],Z[2]).join()===G.join()&&add(B[2],Z[2]).join()===B[0].join());
 log("29=17+12 and expanded first returns verified");

 const swap=K.map(id=>{
  const a=T[id],m=a.at(-1)[2];
  const t=a.map(([x,y,h])=>[y,x,m-h]).sort((p,q)=>p[2]-q[2]||p[0]-q[0]||p[1]-q[1]);
  return K.findIndex(j=>T[j].join()===t.join());
 });
 const reps=swap.map((v,i)=>v>i?i:-1).filter(i=>i>=0);
 ok(reps.length===6 && swap.every((j,i)=>swap[j]===i && j!==i));
 const Q=[M[0],M[2]].map(A=>reps.map(i=>reps.map(j=>{
  const t=A[i][j]+A[i][swap[j]];
  ok(t===A[swap[i]][j]+A[swap[i]][swap[j]]);return t;
 })));
 // Six times the common left factor. Indices refer to deterministic BFS order.
 const U6=[[2n,2n,0n],[5n,2n,0n],[0n,6n,0n],[0n,0n,6n],[6n,0n,0n],[6n,0n,0n]];
 function mul(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)));}
 function det([[a,b,c],[d,e,f],[g,h,i]]){return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);}
 const small=Q.map((A,j)=>{
  const R=[A[4],A[2],A[3]];
  ok(mul(U6,R).flat().every((x,i)=>x===6n*A.flat()[i]));
  const C=mul(R,U6).map(r=>r.map(x=>{ok(x>0n&&x%2n===0n);return x/2n;}));
  ok(det(C)!==0n);
  log("3*T"+(j?17:12),C.map(r=>r.join(",")).join(" / "));
  return C;
 });
 ok(T.length===1380);
 ok(T.every(t=>t.length<=50&&t.every(([a,b,h])=>a<=4&&b<=4&&h<=34)));
 log("types, max triples, max budget, max spread",T.length,Math.max(...T.map(t=>t.length)),
     Math.max(...T.flat().map(([a,b])=>Math.max(a,b))),Math.max(...T.flat().map(x=>x[2])));

 // All transcendental bounds use fixed-point integers with common scale D.
 const D=10n**95n;
 // 112 terms of 2 atanh(z), with 0 <= z <= 1/3.
 function logUnit(a,b){
  const x=a-b,y=a+b;
  ok(b>0n&&x>=0n&&3n*x<=y);
  let u=x,v=y,l=0n;
  for(let j=1n;j<=223n;j+=2n){
   l+=2n*D*u/(j*v);u*=x*x;v*=y*y;
  }
  ok(2n*D*u*y*y<225n*v*(y*y-x*x));
  return [l,l+113n];
 }
 const [dl,dh]=logUnit(2n,1n);
 function ln(a,b){
  ok(a>=b&&b>0n);
  let k=0n;
  while(a>2n*b){b*=2n;k++;}
  const [l,h]=logUnit(a,b);
  return [l+k*dl,h+k*dh];
 }
 const [l3,h3]=ln(3n,1n);
 const L=l3*D/dh, H=h3*D/dl+1n;
 function width([a,b]){
  const t=BigInt(a)*(D/10n), s=BigInt(b);
  return [t+s*(s<0n?H:L),t+s*(s<0n?L:H)];
 }
 function split(depth){
  let A=[{l:G,r:B[3],z:[0,0],w:[]}];
  for(let i=0;i<depth;i++){
   const C=[];
   for(const {l,r,z,w} of A)for(const j of [0,2]){
    const a=sub(j?B[1]:G,z),b=sub(j?B[3]:B[1],z);
    const u=le(l,a)?a:l,v=le(r,b)?r:b;
    if(lt(u,v))C.push({l:u,r:v,z:add(z,Z[j]),w:w.concat(j)});
   }
   A=C;
  }
  let u=[0,0];for(const {l,r} of A)u=add(u,sub(r,l));
  ok(u.join()===sub(B[3],G).join());return A;
 }
 function prod(w){
  let v=Array(K.length).fill(1n);
  for(const k of w)v=v.map((_,j)=>v.reduce((s,x,i)=>s+x*M[k][i][j],0n));
  return v;
 }
 function bracket(depth){
  const A=split(depth);
  let left=0n,right=0n;
  for(const {l,r,w} of A){
   const v=prod(w),u=prod(w.slice(1));
   let p=0,q=0;
   for(let j=1;j<K.length;j++){
    if(v[j]*u[p]<v[p]*u[j])p=j;
    if(v[j]*u[q]>v[q]*u[j])q=j;
   }
   const [a,b]=width(sub(r,l));ok(a>0n&&a<=b);
   left+=a*ln(v[p],u[p])[0];
   right+=b*ln(v[q],u[q])[1];
  }
  const lo=left/h3,hi=right/l3+1n;
  log("window,arcs,lower,upper (scale 10^95)",depth,A.length,lo.toString(),hi.toString());
  return [lo,hi];
 }
 const [lo,hi]=bracket(30);
 const decimals=6070570259999159623500926394671031361019184659436670629767959131305553n;
 ok(lo>decimals*10n**25n && hi<(decimals+1n)*10n**25n);
 // Direct counts of the two kinds of exits, with multiplicity.
 function mass(N) {
  let L=new Map([[intern([[0,0,0]]),1n]]),pow=1n,yes=0n,no=0n;
  const exits=new Map();
  for(let i=1,c=0;i<=N;i++){
   pow*=3n;
   const n=pow.toString(2).length-1;
   const a=pow**10n<(1n<<BigInt(10*n+1))?0:n-c;
   c=n;
   const R=new Map();
   yes*=3n; no*=3n;
   for(const [id,m] of L){
    const key=id*3+a;
    if(!exits.has(key))exits.set(key,children(T[id],a,true));
    const [y,f,V]=exits.get(key);
    yes+=BigInt(y)*m; no+=BigInt(f)*m;
    for(const t of V){
     const j=intern(t);R.set(j,(R.get(j)||0n)+m);
    }
   }
   L=R;
   const pending=Array.from(L.values()).reduce((u,v)=>u+v,0n);
   ok(yes+no+pending===pow);
   if(i===14 || i===N || i===64 || i===128){
    const s=10n**32n;
    log("level, passed, extinct, pending",i,yes.toString(),no.toString(),pending.toString());
    log("survival mass bounds (scale 10^32)",(yes*s/pow).toString(),((pow-no)*s/pow+1n).toString());
   }
  }
 }
 mass(200);
 log("PASS");
}
phase_cert();
