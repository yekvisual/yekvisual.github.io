/* tabela okuyucu: görüntü bu cihazdan çıkmaz. Modeller: PaddleOCR PP-OCRv5 mobile (Apache-2.0), 8 bit ağırlık */
const V='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.30.0/dist/';let ort,det,rec,DICT;
const DEPO='ank-kamera-1';
const indir=async(u,ek)=>{let c;try{c=await caches.open(DEPO);const h=await c.match(u);if(h){const b=await h.arrayBuffer();ek(b.byteLength,1);return b}}catch{}
 const r=await fetch(u);if(!r.ok)throw Error('indirilemedi');const R=r.body.getReader(),P=[];let n=0;for(;;){const{done,value}=await R.read();if(done)break;P.push(value);n+=value.length;ek(n)}
 const b=await new Blob(P).arrayBuffer();try{await c?.put(u,new Response(b))}catch{}return b};
const hazirla=async kok=>{const B=[['wasm',V+'ort-wasm-simd-threaded.wasm',14.24e6],['det',kok+'det.onnx',1.3e6],['rec',kok+'rec.onnx',2.16e6]],S={},top=B.reduce((a,b)=>a+b[2],0);
 const son={},[mod,sz,...b]=await Promise.all([import(V+'ort.wasm.min.mjs'),fetch(kok+'harfler.txt').then(r=>r.text()),...B.map(([k,u])=>indir(u,n=>{S[k]=n;postMessage({t:'yuk',p:Math.min(1,Object.values(S).reduce((a,b)=>a+b,0)/top)})}))]);
 ort=mod.default?.InferenceSession?mod.default:mod;DICT=['',...sz.split('\n'),' '];ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=V;ort.env.wasm.wasmBinary=b[0];ort.env.logLevel='error';
 const o={executionProviders:['wasm'],graphOptimizationLevel:'all',extra:{session:{disable_quant_qdq:'1'}}};det=await ort.InferenceSession.create(b[1],o);rec=await ort.InferenceSession.create(b[2],o);postMessage({t:'hazir'})};
const kabuk=p=>{p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const f=q=>{const r=[];for(const c of q){while(r.length>1&&(r.at(-1)[0]-r.at(-2)[0])*(c[1]-r.at(-2)[1])-(r.at(-1)[1]-r.at(-2)[1])*(c[0]-r.at(-2)[0])<=0)r.pop();r.push(c)}r.pop();return r};return p.length<3?p:[...f(p),...f([...p].reverse())]};
/* en küçük alanlı dikdörtgen: merkez, eksen, en, boy */
const kutu=h=>{let b;for(let i=0;i<h.length;i++){const[p,q]=[h[i],h[(i+1)%h.length]],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,u=(q[0]-p[0])/l,v=(q[1]-p[1])/l;let a=1/0,c=-1/0,d=1/0,e=-1/0;for(const[x,y]of h){const s=x*u+y*v,t=-x*v+y*u;a=Math.min(a,s);c=Math.max(c,s);d=Math.min(d,t);e=Math.max(e,t)}const A=(c-a)*(e-d);if(!b||A<b.A)b={A,w:c-a,h:e-d,u,v,x:(a+c)/2*u-(d+e)/2*v,y:(a+c)/2*v+(d+e)/2*u}}
 if(Math.abs(b.u)<.707)b={...b,w:b.h,h:b.w,u:-b.v,v:b.u};if(b.u<0){b.u=-b.u;b.v=-b.v}return b};
const oku=async im=>{const{data:D,width:W,height:H}=im,k=Math.min(1,736/Math.max(W,H)),w=Math.max(32,Math.round(W*k/32)*32),h=Math.max(32,Math.round(H*k/32)*32),x=new Float32Array(3*w*h),M=[.485,.456,.406],S=[.229,.224,.225],fx=W/w,fy=H/h;
 /* küçültürken alan ortalaması */
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x0=i*fx|0,x1=Math.max(x0+1,(i+1)*fx|0),y0=j*fy|0,y1=Math.max(y0+1,(j+1)*fy|0);let r=0,g=0,b=0,n=0;for(let y=y0;y<y1&&y<H;y++)for(let q=x0;q<x1&&q<W;q++){const z=(y*W+q)*4;r+=D[z];g+=D[z+1];b+=D[z+2];n++}const z=j*w+i,c=[b,g,r];for(let e=0;e<3;e++)x[e*w*h+z]=(c[e]/n/255-M[e])/S[e]}
 const t0=performance.now(),o=await det.run({[det.inputNames[0]]:new ort.Tensor('float32',x,[1,3,h,w])}),p=o[det.outputNames[0]].data,t1=performance.now(),see=new Uint8Array(w*h),B=[];
 for(let s=0;s<w*h;s++)if(p[s]>.3&&!see[s]){const Q=[s];see[s]=1;let T=0;for(let a=0;a<Q.length;a++){const i=Q[a],X=i%w;T+=p[i];for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const j=i+dy*w+dx;if(X+dx<0||X+dx>=w||j<0||j>=w*h||see[j]||p[j]<=.3)continue;see[j]=1;Q.push(j)}}
  if(Q.length<24||T/Q.length<.5)continue;const c=kutu(kabuk(Q.map(i=>[i%w+.5,(i/w|0)+.5])));c.w+=1;c.h+=1;const e=c.w*c.h*1.6/(2*(c.w+c.h));c.w+=2*e;c.h+=2*e;c.s=T/Q.length;B.push(c)}
 B.sort((a,b)=>b.w*b.h-a.w*a.h);const R=[];
 for(const c of B.slice(0,9)){const cw=c.w*fx,ch=c.h*fy;if(ch<9)continue;const dik=ch>cw*1.6,en=dik?ch:cw,boy=dik?cw:ch;for(const yon of dik?[1,-1]:[0]){const rw=Math.max(48,Math.min(640,Math.round(en/boy*48/8)*8)),t=new Float32Array(3*48*rw);
   for(let j=0;j<48;j++)for(let i=0;i<rw;i++){let a=(i+.5)/rw-.5,b=(j+.5)/48-.5;if(yon)[a,b]=yon>0?[-b,a]:[b,-a];const X=(c.x+a*c.w*c.u-b*c.h*c.v)*fx-.5,Y=(c.y+a*c.w*c.v+b*c.h*c.u)*fy-.5,x0=Math.max(0,Math.min(W-2,X|0)),y0=Math.max(0,Math.min(H-2,Y|0)),u=Math.max(0,Math.min(1,X-x0)),v=Math.max(0,Math.min(1,Y-y0)),z=(y0*W+x0)*4;for(let e=0;e<3;e++){const q=z+2-e,g=(D[q]*(1-u)+D[q+4]*u)*(1-v)+(D[q+W*4]*(1-u)+D[q+W*4+4]*u)*v;t[e*48*rw+j*rw+i]=g/127.5-1}}
   const r=await rec.run({[rec.inputNames[0]]:new ort.Tensor('float32',t,[1,3,48,rw])}),O=r[rec.outputNames[0]],[,T,C]=O.dims,d=O.data;let y='',s=0,n=0,l=0;for(let i=0;i<T;i++){let m=0,q=-1;for(let c=0;c<C;c++)if(d[i*C+c]>q){q=d[i*C+c];m=c}if(m&&m!=l){y+=DICT[m]??'';s+=q;n++}l=m}
   if(n&&s/n>.45)R.push({y:y.trim(),s:s/n,x:c.x/w,yy:c.y/h,w:c.w/w,h:c.h/h})}}
 return{R,ms:[Math.round(t1-t0),Math.round(performance.now()-t1)]}};
onmessage=async({data:m})=>{try{if(m.t=='basla')await hazirla(m.kok);else if(m.t=='oku')postMessage({t:'sonuc',n:m.n,...await oku(m.im)})}catch(e){postMessage({t:'hata',m:String(e?.message||e)})}};
