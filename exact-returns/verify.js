"use strict";
// Every pair is ordered. Strings have their outermost bit on the left.
function ok(x){if(!x)throw Error("failed");}
function F(w){
 let c=0n,j=0,s=0;
 for(const b of w){s++;c*=2n;if(b==="1")c+=3n**BigInt(j++);}
 return {s,j,c};
}
function shift(a,b){
 let x=F(a),y=F(b);
 ok(x.s===y.s&&x.j===y.j);
 let num=y.c-x.c+24n*3n**BigInt(x.j),den=2n**BigInt(x.s);
 ok(num%den===0n);return num/den;
}
const [P,Q,T,U,V]=[["10111110001","11010111001"],["00111011","11010011"],["1010111101001","1111011010001"],["010000","001000"],["1100000000","0000011000"]];
for(const [x,y] of [P,Q,T])ok(shift(x,y)===24n);
ok(shift(...U)===1n&&shift(...V)===-1n);
for(let w of P){
 let m=0;
 for(let i=0;i<w.length;i++)if(w[i]==="1")ok(3**(++m)>2**(i+1));
}
for(let w of T){
 ok(w.endsWith("1"));let m=0;
 for(let i=w.length-1;i>=0;i--){
  if(w[i]==="1")m++;
  if(!i||w[i-1]==="1")ok(3**m<2**(w.length-i));
 }
}
ok(7*8-5*11===1&&3**7>2**11&&3**5<2**8);
console.log("templates PASS");
function step(d,z,a){
 const b=((z+a)%2+2)%2;
 const u=Math.max(d,0),v=Math.max(-d,0),c=Math.min(u+b,v+a);
 const t=(3**(a+b-c)*z+3**(v+a-c)*b-3**(u+b-c)*a)/2;
 ok(Number.isSafeInteger(t));
 return [d+b-a,t,b];
}
function loops(S){
 let records=[];
 let rows=new Map([["0,24",[0,24,new Map([[0,1n]])]]]);
 for(let s=1;s<=S;s++){
   let next=new Map();
   for(let [d,z,hist] of rows.values())for(let a=0;a<2;a++){
    const [e,y,b]=step(d,z,a);
    if(Math.abs(e)>S-s)continue;
    const key=e+","+y;
    if(!next.has(key))next.set(key,[e,y,new Map()]);
    const r=next.get(key)[2];
    for(let [j,x] of hist)r.set(j+a,(r.get(j+a)||0n)+x);
   }
   rows=next;
   let ret=rows.get("0,24")?.[2]||new Map();
   records.push(ret);
 }
 return records;
}

function byNumerator(s){
 const hist=new Map(), C=Array.from({length:s+1},()=>new Set());
 function go(i,m,c){
  if(i===s){ok(!C[m].has(c));C[m].add(c);return;}
  go(i+1,m,2*c);go(i+1,m+1,2*c+3**m);
 }
 go(0,0,0);
 for(let m=0;m<=s;m++){
  let d=24*(2**s-3**m);
  let count=0n;
  for(const x of C[m])if(C[m].has(x+d))count++;
  if(count)hist.set(m,count);
 }
 return hist;
}
const K=30,C=loops(K),key=r=>[...r].sort((a,b)=>a[0]-b[0]).map(x=>x.join(":")).join(" ");
for(let s=1;s<=18;s++)ok(key(C[s-1])===key(byNumerator(s)));
console.log("exact numerator cross-check 1..18 PASS");
for(let s=8;s<=K;s++)console.log(s,key(C[s-1])||"-");
for(let i=1;i<K;i++)for(let j=1;j+i<=K;j++){
 const tmp=new Map();
 for(let [a,x] of C[i-1])for(let [b,y] of C[j-1])tmp.set(a+b,(tmp.get(a+b)||0n)+x*y);
 for(let [m,n] of tmp)ok((C[i+j-1].get(m)||0n)>=n);
}
console.log("coefficient inequalities PASS");
// A self-contained check of the 14-bit reduction used in the proof.
// This enumerates constants and marks the residues directly.
function covering(){
 const A=[];
 function gen(n,j,x){
  if(n===14){if(j===9)A.push(x);return;}
  gen(n+1,j,2*x);if(j<9)gen(n+1,j+1,2*x+3**j);
 }
 gen(0,0,0);const P=3**9,H=2**14;
 const J=A.filter(v=>v>=19171&&v<=72310),W=new Set(A);
 const diffs=new Set();
 for(let x of J)for(let y of J)diffs.add(((x-y)%P+P)%P);
 ok(A.length===2002&&J.length===972&&diffs.size===P);
 ok(8*53139<(7*P-8*H)*64&&53139+P<64*H);
 for(let h=2;h<64;h++){
  let found=false;
  for(let d=1;8*d<=7*h;d++)for(let x of A)if(W.has(x+H*h-P*d))found=true;
  ok(found);
 }
 console.log("14-bit covering and reduction PASS");
}
covering();

// Short paths, with bits in the order in which step() consumes them.
function from(d,z,bits){
 for(const a of bits)[d,z]=step(d,z,+a);
 return [d,z].join();
}
ok(from(0,-1,"101000")==="0,1");
ok(from(1,1,"0011")==="0,-1");
ok(from(0,1,"111101110001")==="0,24");
ok(from(0,1,"001")==="0,0");
function descend(d,z){
 let turns=0;
 function push(a){[d,z]=step(d,z,a);turns++;}
 while(d>0){
  if(d===1&&z===1){
   for(const a of "0011")push(+a);
   break;
  }
  if(z%2!==0){push(1);continue;}
  const v=3**d-1,k=Math.log2(v&-v);
  const r=z%2**(k+1)===0;
  push(r?1:0);
  for(let j=1;j<k&&z%2===0;j++) push(0);
  ok(z%2!==0);
 }
 ok(d===0&&z!==0);return turns;
}
for(let d=1;d<=10;d++)for(let z=-512;z<=512;z++)ok(descend(d,z)<=5*d+4);
console.log("balancing tests PASS");
// Compare the affine test with simultaneous ordinary integer steps.
// The count of odd steps must agree, even if the particular numbers meet earlier.
function meet(s){
 const coef={};
 for(let X=0;X<2**s;X++){
  let x=X,y=X+24,d=0,z=24,j=0,i=0;
  for(let t=1;t<=s;t++){
   const a=x%2,b=y%2;
   const [e,w,bb]=step(d,z,a);ok(bb===b);
   j+=a;i+=b;
   x=a?(3*x+1)/2:x/2;y=b?(3*y+1)/2:y/2;
   d=e;z=w;ok(d===i-j);
   ok((x===y&&i===j)===(d===0&&z===0));
   if(d===0&&z===0){
    if(X<2**t){ok(t>=9);if(t===9)ok(X===80&&j===2);const k=t+","+j;coef[k]=(coef[k]||0)+1;}
    break;
   }
  }
 }
 ok(coef["9,2"]===1);
 console.log("first balanced meetings by bits,ones through",s,JSON.stringify(coef));
}
meet(17);
console.log("PASS");
