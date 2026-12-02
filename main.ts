import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',Z=e.MAKEFUN_OUTPUT_DIR??'/output';
const fl=Math.floor;
const E=c=>({e:c}),X=v=>v&&v.e,F=x=>Number.isFinite(x)?x:E(v3);
const v1='#VALUE!',v2='#DIV/0!',v3='#NUM!',v4='#N/A';
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?v?1:0:(m=>m?+m[1]/(m[2]?100:1):E(v1))(NT.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??E(v1));
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z0=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const O=(a,b)=>{if(a===null)a=Z0(b);if(b===null)b=Z0(a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0;}return a<b?-1:a>b?1:0;};
const L=(v,l,t)=>{let f=-1;const e=X(v),q=R(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||e||R(x)!==q)continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const D=(y,m,d)=>{y-=m<=2;const a=fl(y/400),o=y-a*400;return a*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468;};
const C=z=>{z+=719468;const a=fl(z/146097),q=z-a*146097,o=fl((q-fl(q/1460)+fl(q/36524)-fl(q/146096))/365),y=q-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),m=p+(p<10?3:-9);return[o+a*400+(m<=2?1:0),m,y-fl((153*p+2)/5)+1];};
const EP=D(1899,12,30);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const P=s=>{
  const ts=[];let m;TK.lastIndex=0;
  while(TK.lastIndex<s.length&&(m=TK.exec(s)))ts.push(m);
  let i=0;
  const op=v=>ts[i]&&ts[i][5]===v;
  const prim=()=>{
    const t=ts[i++];
    if(t[1])return['l',+t[1]];
    if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
    if(t[3]){const r=t[3].replaceAll('$','').split(':'),a=[r[0].charCodeAt(0)-64,+r[0].slice(1)];if(r.length<2)return['r',a[0],a[1]];const b=[r[1].charCodeAt(0)-64,+r[1].slice(1)];return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
    if(t[4]){const w=t[4].toUpperCase();if(op('(')){const A=[];for(i++;!op(')');op(',')&&i++)A.push(ex(0));i++;return['f',w,A];}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w];}
    const e=ex(0);i++;return e;
  };
  const pc=()=>{let a=op('-')||op('+')?['u',ts[i++][5],pc()]:prim();for(;op('%');i++)a=['p',a];return a;};
  const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
  const ex=d=>{let a=d>4?pc():ex(d+1);while(d<5&&ts[i]&&LV[d].includes(ts[i][5]))a=['b',ts[i++][5],a,ex(d+1)];return a;};
  return ex(0);
};
const Q=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const A=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const M=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of A(q)){if(X(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(W(n));if(X(v))return v;o.push(v);}}return o;};
const WN=a=>{const v=N(W(a));return X(v)?v:Math.trunc(v);};
const J={
SUM:a=>{const x=M(a);return X(x)?x:F(x.reduce((s,y)=>s+y,0));},
AVERAGE:a=>{const x=M(a);if(X(x))return x;return x.length?F(x.reduce((s,y)=>s+y,0)/x.length):E(v2);},
MIN:a=>{const x=M(a);return X(x)?x:x.length?Math.min(...x):0;},
MAX:a=>{const x=M(a);return X(x)?x:x.length?Math.max(...x):0;},
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of A(q))if(typeof v=='number')n++;continue;}const v=W(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!X(N(v)))n++;}return n;},
IF:a=>{if(a.length<2||a.length>3)return E(v1);const c=B(W(a[0]));return X(c)?c:c?W(a[1]):a.length>2?W(a[2]):false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E(v1);const v=W(a[0]);if(X(v))return v;if(v===null)return E(v4);const q=Q(a[1]);if(!q)return E(v1);const c=WN(a[2]);if(X(c))return c;const p=a.length>3?B(W(a[3])):true;if(X(p))return p;if(c<1)return E(v1);if(c>q[3]-q[1]+1)return E('#REF!');const k=L(v,A([0,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E(v4):V(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return E(v1);const q=Q(a[0]);if(!q)return E(v1);let r=WN(a[1]);if(X(r))return r;let c=1;if(a.length>2){c=WN(a[2]);if(X(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return E(v1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E('#REF!');return V(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return E(v1);const v=W(a[0]);if(X(v))return v;if(v===null)return E(v4);const q=Q(a[1]);if(!q)return E(v1);let t=1;if(a.length>2){t=WN(a[2]);if(X(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return E(v4);const k=L(v,A(q),t);return k<0?E(v4):k+1;},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?A(q):[W(n)]){const t=T(v);if(X(t))return t;s+=t;}}return s;},
LEFT:a=>K(a,1),RIGHT:a=>K(a,0),
LEN:a=>{if(a.length!==1)return E(v1);const t=T(W(a[0]));return X(t)?t:t.length;},
DATE:a=>{if(a.length!==3)return E(v1);const p=a.map(WN);for(const x of p)if(X(x))return x;if(p[0]<1900||p[0]>9999)return E(v3);const m=p[0]*12+p[1]-1,y=fl(m/12),s=D(y,m-y*12+1,1)+p[2]-1-EP;return s<61||s>2958465?E(v3):s;},
YEAR:a=>U(a,0),MONTH:a=>U(a,1),DAY:a=>U(a,2)
};
const K=(a,l)=>{if(a.length<1||a.length>2)return E(v1);const t=T(W(a[0]));if(X(t))return t;const n=a.length>1?WN(a[1]):1;if(X(n))return n;if(n<0)return E(v1);return l?t.slice(0,n):n===0?'':t.slice(-n);};
const U=(a,k)=>{if(a.length!==1)return E(v1);let n=N(W(a[0]));if(X(n))return n;n=fl(n);return n<61||n>2958465?E(v3):C(n+EP)[k];};
const W=n=>{
  switch(n[0]){
    case 'l':return n[1];
    case 'r':return V(n[1],n[2]);
    case 'g':return E(v1);
    case 'n':return E('#NAME?');
    case 'u':{const v=W(n[2]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:-x||0;}
    case 'p':{const x=N(W(n[1]));return X(x)?x:x/100;}
    case 'f':return J[n[1]]?J[n[1]](n[2]):E('#NAME?');
    default:return Y(n[1],W(n[2]),W(n[3]));
  }
};
const Y=(o,a,b)=>{
  if(o==='&'){const s=T(a);if(X(s))return s;const t=T(b);return X(t)?t:s+t;}
  if(o.length>1||o==='='||o==='<'||o==='>'){if(X(a))return a;if(X(b))return b;const r=O(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0;}
  const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
  if(o==='/')return y===0?E(v2):F(x/y);
  if(o==='^'){if(x===0&&y===0)return E(v3);if(x===0&&y<0)return E(v2);const p=Math.pow(x,y);return Number.isNaN(p)?E(v3):F(p);}
  return F(o==='+'?x+y:o==='-'?x-y:x*y);
};
const FV=v=>typeof v=='object'?v&&v.e||'0':typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0);
let Cc,FC,Y9;
const V=(c,r)=>{const x=Cc.get(r*32+c);return!x?null:!x.a?x.v:Y9.has(x)?E('#CIRC!'):x.v===undefined?x.v=W(x.a)??0:x.v;};
const WB=t=>{
  Cc=new Map();FC=[];
  for(const l of t.split('\n')){
    if(!l)continue;
    const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,w=+f.slice(1),x={c,r:w,ref:f};
    if(s[0]==='='){try{x.a=P(s.slice(1));}catch{x.a=['l',E(v1)];}FC.push(x);}
    else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
    Cc.set(w*32+c,x);
  }
  const Dp=new Map(),wk=(n,s)=>{if(!Array.isArray(n))return;if(n[0]==='r'){const g=Cc.get(n[2]*32+n[1]);if(g&&g.a)s.add(g);}else if(n[0]==='g'){for(const g of FC)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g);}else for(const a of n)wk(a,s);};
  for(const f of FC){const s=new Set();wk(f.a,s);f.d=s;}
  Y9=new Set();
  for(const f of FC){const s=new Set(f.d);for(const x of s)for(const y of x.d)s.add(y);if(s.has(f))Y9.add(f);}
  return FC.map(x=>x.ref+'\t'+FV(V(x.c,x.r))+'\n').join('');
};
for(const id of fs.readdirSync(I).sort()){
  const d=Z+'/'+id;
  fs.mkdirSync(d,{recursive:true});
  fs.writeFileSync(d+'/values.txt',WB(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
