"use strict";
// Direct orbits. p=4/5 gives rational weights in the finite identities.
function check(x,tag){if(!x)throw Error(tag);}
const F=(x,a)=>a?(3*x+1)/2:x/2,mod=(x,m)=>(x%m+m)%m;
function decode(C,k,n){
  let w=0;
  for(let i=0;i<n;i++){
    if(C%2){w+=2**i; C-=3**(--k);}
    C/=2;
  }
  check(k===0 && C===0,"decode");return w;
}

// Compare the integer trajectories with the graph at every prefix.
// Bits in a pair are shown in the order of the two starting values.
function example(){
  const pairs=["00","00","00","01","10","00","01","00","10"];
  const states=[[0,12],[0,6],[0,3],[1,5],[0,2],[0,1],[1,2],[1,1],[0,0]];
  let d=0,z=24,x=80,y=104,m=0,j=0,k=0;
  for(let i=0;i<pairs.length;i++){
    const a=x%2,b=y%2;
    check(String(a)+String(b)===pairs[i],"input pair");
    const u=Math.max(0,d),v=u-d,c=Math.min(u+b,v+a);
    const nu=u+b-c,nv=v+a-c;
    check(b===mod(a+z,2),"second bit");
    z=(3**(a+b-c)*z+3**nv*b-3**nu*a)/2;
    d+=b-a;
    m+=a;k+=b;if(a!==b)j++;
    x=F(x,a);y=F(y,b);
    check(d===states[i][0] && z===states[i][1],"prefix state");
    check(z===3**nv*y-3**nu*x && d===k-m,"prefix graph identity");
    check((x===y && k===m)===(i===8),"first hit time");
    if(i===5)check(d===0 && z===1 && x===4 && y===5,"six-step path");
  }
  check(x===2 && y===2 && k===2 && m===2 && j===4,"two clocks");
  console.log("80 and 104, state after 6 steps (0,1), first hit at 9, mismatches 4 PASS");
}
example();

// Chronological 01,00,10 from difference 9. Last bits differ but 3 divides D.
check(1-4===-3 && 9*3-3===8*3,"regression");
let pairs=0,hits=0,last=0,div3=0,examples=0;
for(let n=1;n<=16;n++){
  const N=2**n,first=new Set(),second=new Set();
  let affinity=0,common=0,live=0,total=0,normalized=0;
  for(let X=0;X<N;X++){
    let x=X,y=X+24,z=24,d=0,A=0,B=0,wa=0,wb=0,j=0,other=0;
    let C=0,D=0,sync=0,wh=1,pre=0;
    const as=[],bs=[];
    for(let s=0;s<n;s++){
      const a=x%2,b=y%2,u=Math.max(d,0),v=u-d;
      as.push(a);bs.push(b);
      wa+=a*2**s;wb+=b*2**s;
      const c=Math.min(u+b,v+a),r=u+b-c,t=v+a-c;
      check(b===mod(z+a,2),"parity");
      wh*=a!==b?5:(a?8:2);
      if(!sync){
        if(a!==b)j++;
        if(d!==0 || a!==b)other++;
      }
      const old=z;
      z=(3**(a+b-c)*z+3**t*b-3**r*a)/2;
      if(!d && a===b)check(z*2===old*3**a,"diagonal");
      d+=b-a;A+=a;B+=b;
      x=F(x,a);y=F(y,b);
      C=3**a*C+2**s*a;D=3**b*D+2**s*b;
      check(z===3**t*y-3**r*x && d===B-A,"graph");
      check(!d || z%3!==0,"reachable state");
      if(!sync && !d && !z){
        check((u===1 && v===0 && a===1 && old===1) ||
              (v===1 && u===0 && b===1 && old===-1),"penultimate state");
        sync=s+1;
      }
      if(s===2)pre=A;
    }
    check(N*x===3**A*X+C && N*y===3**B*(X+24)+D,"affine");
    check(decode(C,A,n)===wa && decode(D,B,n)===wb,"word");
    first.add(wa);second.add(wb);
    if(!d && as[n-1]!==bs[n-1]){
      pairs++;if((D-C)%3===0)div3++;
      check(mod(D-C,16)===8,"v2 of difference is exactly 3");
      // (D-C)/8 = 3^(A-pre) times the normalized suffix difference.
      let ta=0,tb=0,suffix=0;
      for(let i=3;i<n;i++){
        ta+=as[i];tb+=bs[i];
        suffix+=2**(i-3)*(bs[i]*3**(A-pre-tb)-as[i]*3**(A-pre-ta));
      }
      check(8*suffix===D-C,"suffix identity");examples++;
    }
    if(!sync || sync===n){
      const scale=2**(5*other+5);
      check(3**A*scale>=N,"open size");
      if(!d && (z===24 || z===0))check(N*scale>=3**A,"terminal size");
    }
    const h=2**(A+B);
    check(BigInt(wh)*4n**BigInt(j)===BigInt(h)*2n**BigInt(n)*5n**BigInt(j),"tilt");
    affinity+=h;total+=4**A;normalized+=wh;
    if(sync){
      check(A===B,"balanced");common+=4**A;
      if(sync===n){hits++;check(j>0 && !(j%2),"even mismatch return");}
    }else live+=h;
  }
  check(first.size===N && second.size===N,"bijections");
  check(total===5**n && normalized===10**n,"mass");
  check(affinity===common+live,"Hellinger");last=live;
}
for(let l=3;l<=15;l++){
  let a=1,i=0,m=2**l;
  do{a=a*3%m; i++;}while(a!==1);
  check(i===2**(l-2),"order");
}
check(div3>0 && examples>0,"regression sample");
console.log("all starts at depths 1..16, total",2**17-2);
console.log("equal counts with final mismatch",pairs,"of which difference divisible by three",div3);
console.log("first synchronization prefixes",hits);
console.log("live weight numerator at 16, denominator 5^16",last);
let paths=new Map([[0,1]]),middle=1;
for(let n=1;n<=24;n++){
  const next=new Map();let ret=0;
  for(let [d,num] of paths)for(let x of [d+1,d-1]){
    if(x===0)ret+=num;else next.set(x,(next.get(x)||0)+num);
  }
  if(!(n%2))middle=middle*2*(n-1)/(n/2);
  check(ret===(n%2?0:middle/(n-1)),"first excursion");
  check([...next.values()].reduce((a,b)=>a+b,0)===middle*(1+n%2),"excursion tail");
  paths=next;
}
console.log("simple walk first-return law 1..24 PASS");
check(pairs===9435 && hits===801 && div3===2721,"aggregate counts");
console.log("PASS");
