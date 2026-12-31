'use strict';
// Decision algorithm for the modular difference set. Run with node decide.js 111.
// The early tests use the finite covering lemmas in Appendix A.
// d=P/Q. P and Q are BigInts, Q>0 and not divisible by 3.
function decide(P,Q=1n) {
  if(Q<=0n || Q%3n===0n) throw Error("Require Q > 0 with 3 not dividing Q");
  if(P<0n) P=-P; // exchange the two arms
  const root={key:"0:"+P,a:0,b:0,h:P,pow:1n,m:0,prev:null};
  const best=new Map([[root.key,root]]);
  let layer=[root];
  for(let i=1;;i++){
    const next=new Map();
    const pow=layer[0].pow*3n;
    const cap=pow.toString(2).length-1;
    // floor(alpha*i - c/10) by taking the bit length after the tenth power.
    const ell=(pow**10n).toString(2).length-1;
    const low=Math.floor((ell-11)/10), mid=Math.floor((ell-21)/10);
    const high=Math.floor((ell-31)/10);
    for(const prev of layer) {
      for(let a=prev.a+1;a<=cap;a++) for(let b=prev.b+1;b<=cap;b++){
        const m=Math.max(a,b);
        const r=(prev.h<<BigInt(m-prev.m))+(Q<<BigInt(m-a))-(Q<<BigInt(m-b));
        if(r%3n)continue;
        const h=r/3n,key=(b-a)+":"+h;
        const cand={key,a,b,h,pow,m,prev};
        if(m<=mid || (m<=low && Math.min(a,b)<=high))
          return {kind:"cover",round:i,cand};
        const old=next.get(key)||best.get(key);
        if(old && (pow<<BigInt(old.m))<=(old.pow<<BigInt(m)))continue;
        if(old)for(let s=prev;s;s=s.prev) if(s.key===key)
          return {kind:"cycle",round:i,cand,start:s};
        next.set(key,cand);
      }
    }
    if(!next.size)return {kind:"extinct",round:i};
    for(const [key,cand] of next)best.set(key,cand);
    layer=Array.from(next.values());
  }
}

function show(P,Q=1n){
  const {kind,round,cand,start}=decide(P,Q);
  console.log("shift",P.toString()+"/"+Q.toString(),kind,"decision round",round);
  if(!cand)return;
  const a=[],b=[];
  for(let t=cand;t.prev;t=t.prev){a.push(t.a-t.prev.a);b.push(t.b-t.prev.b);}
  console.log("witness for absolute shift",a.reverse().join(","),"/",b.reverse().join(","));
  if(start)console.log("repeat from depth",round-steps(cand,start),"state",start.key);
}
function steps(t,s){let n=0;while(t!==s){n++;t=t.prev;}return n;}
if(typeof module!=="undefined"){
  module.exports={decide};
  if(require.main===module){
    const args=process.argv.slice(2);
    if(!args.length || args.length>2)throw Error("node decide.js P [Q]");
    show(BigInt(args[0]),args.length===2?BigInt(args[1]):1n);
  }
}
