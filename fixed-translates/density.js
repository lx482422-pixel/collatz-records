"use strict";
// Independent count by dominance at a common binary length.
// In practice normalize using h*2^(C_i-M) and allow signed offsets.
// Discard a dominated member only at equal aligned offset.
function assert(c){if(!c)throw Error('mismatch');}
function count(N,prune){
 let U=new Map([["0,0,0",1n]]),good=0n,dead=0n,three=1n,last=0;
 const hints=new Map(),levels=[];
 for(let i=0;i<=32;i++)assert(BigInt(2**i)===(1n<<BigInt(i)));
 function branch(key,L,delta,code) {
  const labels=key.split("|").map(t=>t.split(",").map(Number));
  let per=new Map();
  for(let [x,y,h] of labels) {
   assert(x<=30 && y<=30 && Math.abs(h)<2**42);
   for(let a=x+L-1;a>=0;a--)for(let b=y+L-1;b>=0;b--){
    const r=(h+code)*2**L+2**a-2**b;
    if(r%3!==0)continue;
    if(a>=delta+2&&b>=delta+2 || a>=delta+3&&b>=delta+1 || a>=delta+1&&b>=delta+3)return "P";
    const j=r/3;
    if(!per.has(j))per.set(j,[]);
    const back=per.get(j);
    if(prune && back.some(([u,v])=>u>=a&&v>=b))continue;
    if(prune)per.set(j,back.filter(([u,v])=>u>a||v>b).concat([[a,b]]));
    else if(!back.some(([u,v])=>u===a&&v===b))back.push([a,b]);
   }
  }
  if(!per.size)return "E";
  const top=prune?Math.max(...per.keys()):Math.min(...per.keys());
  return Array.from(per.entries()).flatMap(([j,t])=>t.map(([a,b])=>[a,b,j-top].join(","))).sort().join("|");
 }
 for(let i=1;i<=N;i++){
  three*=3n;good*=3n;dead*=3n;
  let c=last+1;
  if(three>(1n<<BigInt(c+1)))c++;
  const L=c-last;last=c;
  const delta=three**10n<(1n<<BigInt(10*c+1))?1:0;
  const V=new Map();
  for(const [key,n] of U) {
   const s=L+":"+delta+":"+key;
   if(!hints.has(s))hints.set(s,[-1,0,1].map(t=>branch(key,L,delta,t)));
   for(const item of hints.get(s)){
    if(item==="P")good+=n;
    else if(item==="E")dead+=n;
    else V.set(item,n+(V.get(item)||0n));
   }
  }
  U=V;
  levels.push([good,dead]);
  assert(good+dead+Array.from(V.values()).reduce((a,b)=>a+b,0n)===three);
  if(prune && (i===14||i===64||i===128||i===N))console.log(i,good.toString(),dead.toString(),(three-good-dead).toString());
 }
 assert(good*10n**32n/three===21818927574158145126390479426712n);
 assert((three-dead)*10n**32n/three===21818927574158145126390479426712n);
 return levels;
}
const A=count(200,true),B=count(200,false);
for(let i=0;i<200;i++)assert(A[i][0]===B[i][0] && A[i][1]===B[i][1]);
console.log("All 200 levels agree. Verified common floor of both bounds times 10^32:");
console.log((A[199][0]*10n**32n/3n**200n).toString());
