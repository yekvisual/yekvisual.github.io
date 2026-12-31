/* isteğe bağlı kamera: yalnız düğmeye basılınca iner. Görüntü cihazda işlenir, hiçbir yere gönderilmez. */
/* okunan yazıları AVM'nin mağaza adlarıyla eşleştir */
const kr=s=>s.replace(/[l1|]/g,'i').replace(/[0q]/g,'o').replace(/5/g,'s').replace(/8/g,'b').replace(/vv/g,'w').replace(/rn/g,'m');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[b.length]};
const benz=(o,n)=>{if(o==n)return 1;const a=kr(o),b=kr(n);if(a==b)return b.length<3?.85:.97;const L=b.length,K=a.length;if(L<4||K<3)return 0;
 if(a.includes(b))return L>=5?.94:K<=L*2?.86:.7;if(K>=4&&b.includes(a)&&K/L>=.5)return .72+.2*K/L;
 let e=1-lev(a,b)/Math.max(K,L);if(K>L+2&&L>=6)for(let i=0;i+L<=K;i++)e=Math.max(e,(L<9?.88:.96)-lev(a.slice(i,i+L),b)/L);return e};
const eslestir=(R,ADL,norm)=>{const S=R.map(r=>({...r,n:norm(r.y)})).filter(r=>r.n.length>1).slice(0,9),C=S.map(r=>({n:r.n,b:r.h,x:r.x,s:r.s}));if(!C.length)return[];
 for(const a of S)for(const b of S)if(a!=b){const dik=b.yy>a.yy&&b.yy-a.yy<(a.h+b.h)*1.5&&Math.abs(a.x-b.x)<(a.w+b.w)/2,yan=b.x>a.x&&Math.abs(a.yy-b.yy)<Math.max(a.h,b.h)*.7&&b.x-b.w/2-a.x-a.w/2<Math.max(a.h,b.h)*2.5;if(dik||yan)C.push({n:a.n+b.n,b:Math.max(a.h,b.h),x:(a.x+b.x)/2,s:Math.min(a.s,b.s)})}
 const mx=Math.max(...C.map(c=>c.b)),B=[];for(const{ad,ns,kisa}of ADL){let e;for(const c of C)for(const n of ns){const q=Math.max(benz(c.n,n),kisa&&kr(c.n)==kr(kisa)?.9:0);if(q<.7)continue;const p=q*(.72+.28*Math.sqrt(c.b/mx))*(.8+.2*c.s)*(1-.3*Math.abs(c.x-.5))/.97;if(!e||p>e.p)e={ad,p,q,x:c.x,n}}if(e)B.push(e)}
 return B.sort((a,b)=>b.p-a.p||b.n.length-a.n.length)};

/* tabelada çoğu zaman yalnız ilk kelime yazar (KIKO, Paper): o AVM'de tekse kabul et */
const adlar=(L,norm)=>{const A=[...new Map(L.map(ad=>[norm(ad),ad])).values()],ilk=ad=>norm(ad.split(/[\s&+]+/)[0]),say={};for(const a of A)say[ilk(a)]=(say[ilk(a)]||0)+1;const GEN=/^(kent|optik|kuafor|eczane|saat|cafe|kahve|coffee|spor|cep|moda|turk|super|the|royal|house|star|city|ankara|terzi|kuyum|taki|mini|baby|kids|big|gold|lost|dream|food|burger|doner|pizza)/;
 return A.map(ad=>{const k=ilk(ad),n=norm(ad),t=n.replace(/(magazasi|magazalari|magaza|jeans|optik)$/,'');return{ad,ns:t.length>3&&t!=n&&!A.some(b=>b!=ad&&norm(b)==t)?[n,t]:[n],kisa:k.length>3&&k!=n&&say[k]==1&&!GEN.test(k)&&!A.some(b=>norm(b)==k)?k:''}})};

const KOK=new URL('./',import.meta.url).href;
const CSS=`#kam{position:fixed;inset:0;z-index:99;background:#1b0f2b;color:#fff;font:400 16px/1.4 Outfit,system-ui,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none}
#kam *{box-sizing:border-box}#kam [hidden]{display:none!important}#kam video,#kam .kare{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#kam .gol{position:absolute;inset:0;background:linear-gradient(#1b0f2bb0,transparent 22%,transparent 52%,#1b0f2bd0);pointer-events:none}
#kam button,#kam label.b{font:inherit;font-weight:600;color:inherit;border:0;cursor:pointer;min-height:48px;padding:0 20px;border-radius:24px;background:#ffffff24;display:inline-flex;align-items:center;justify-content:center;gap:8px}
#kam button:focus-visible,#kam label.b:focus-within{outline:3px solid #ffe67a;outline-offset:2px}#kam .pri{background:var(--hot,#ff2e63);color:#fff}
#kam .kap{position:absolute;right:16px;top:calc(12px + env(safe-area-inset-top));width:48px;padding:0;font-size:22px;background:#1b0f2ba0}
#kam .dur{position:absolute;left:16px;right:76px;top:calc(12px + env(safe-area-inset-top));min-height:48px;display:flex;align-items:center;gap:10px;font-weight:500}
#kam .dur i{flex:none;width:12px;height:12px;border-radius:50%;background:#ffe67a}#kam .dur.var i{background:#3fd6bf}
#kam .cer{position:absolute;left:8%;right:8%;top:24%;height:24%;pointer-events:none;--c:#ffffffd0}#kam .cer.var{--c:#3fd6bf}
#kam .cer b{position:absolute;width:34px;height:34px;border:solid var(--c);border-width:4px 0 0 4px;border-radius:14px 0 0}#kam .cer b:nth-child(2){right:0;transform:rotate(90deg)}#kam .cer b:nth-child(3){right:0;bottom:0;transform:rotate(180deg)}#kam .cer b:nth-child(4){bottom:0;transform:rotate(270deg)}
#kam .ok{position:absolute;left:0;right:0;top:44%;height:26%;display:grid;place-items:center;perspective:520px;pointer-events:none}#kam .ok svg{width:min(46vw,210px);height:auto;filter:drop-shadow(0 14px 10px #0007)}
#kam .kut{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:520px;margin:auto;background:#2a1a42f2;border-radius:28px;padding:18px;max-height:62%;overflow:auto}
#kam h2{font-size:26px;line-height:1.1;font-weight:700;letter-spacing:-.01em;margin:0 0 6px;color:#fff}#kam p{margin:0 0 12px;color:#e2d8ee}#kam p b{color:#fff}#kam .kucuk{font-size:14px;margin:10px 0 0}
#kam .sat{display:flex;flex-wrap:wrap;gap:8px}#kam .sec{display:grid;gap:8px;margin:0 0 12px}#kam .sec button{justify-content:space-between;text-align:left;border-radius:18px;padding:8px 16px}#kam .sec small{font-weight:400;opacity:.8}
#kam .cub{height:8px;border-radius:4px;background:#ffffff24;overflow:hidden;margin:4px 0 12px}#kam .cub i{display:block;height:100%;width:100%;background:#ffe67a;transform-origin:0 0;transform:scaleX(0)}
#kam .tam{position:absolute;inset:0;display:grid;place-items:center;padding:76px 20px 24px;overflow:auto}#kam .tam>div{max-width:440px}#kam .tam h2{font-size:34px;margin-bottom:12px}#kam .tam p{font-size:17px}#kam input[type=file]{position:absolute;opacity:0;width:1px;height:1px}
@media(orientation:landscape){#kam .kut{left:auto;right:12px;width:min(420px,44%);margin:0;max-height:76%}#kam .cer{right:50%;left:5%;top:26%;height:40%}#kam .ok{right:48%}}`;
const U=Math.PI/180,aci=a=>((a+540)%360+360)%360-180;
export const ac=api=>{
 if(document.getElementById('kam'))return;
 const {esc,norm}=api,A=api.A,once=(()=>{try{return localStorage.getItem('ank-kam')}catch{}})();
 const el=document.createElement('div');el.id='kam';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Kamerayla yerimi bul');
 el.innerHTML=`<style>${CSS}</style><video playsinline muted autoplay hidden></video><canvas class="kare" hidden></canvas><div class="gol" hidden></div><div class="cer" hidden><b></b><b></b><b></b><b></b></div><div class="ok" hidden aria-hidden="true"><svg viewBox="0 0 100 110"><path d="M50 4 94 56 68 56 68 106 32 106 32 56 6 56z" fill="#fff" stroke="#ff2e63" stroke-width="7" stroke-linejoin="round"/></svg></div><div class="dur" hidden role="status"><i></i><span></span></div><div class="kut" hidden aria-live="polite"></div><div class="tam"><div></div></div><button class="kap" aria-label="Kamerayı kapat">✕</button>`;
 document.body.append(el);const $=s=>el.querySelector(s),vid=$('video'),kut=$('.kut'),tam=$('.tam'),okE=$('.ok'),okS=okE.firstElementChild;
 const AD=adlar(A.P.filter(p=>!p.poi).map(p=>p.name),norm),yer=ad=>A.P.filter(p=>!p.poi&&p.r&&norm(p.name)==norm(ad));
 let isci=null,hazir=false,yuk=0,akis=null,bitti=false,n=0,gor=[],bul=null,mes=false,t0=0,canli=false,yaw=null,capa=null,rel=null,zam=0,secim=false,foto=null,bekle=null;
 const kapat=()=>{if(bitti)return;bitti=true;dur();isci?.terminate();clearTimeout(zam);removeEventListener('deviceorientation',don);document.removeEventListener('visibilitychange',gorun);removeEventListener('keydown',tus);el.remove();api.odak?.()};
 const dur=()=>{canli=false;akis?.getTracks().forEach(t=>t.stop());akis=null;vid.srcObject=null};
 const tus=e=>{if(e.key=='Escape')kapat()};addEventListener('keydown',tus);
 const gorun=()=>{if(document.hidden&&akis){dur();tamYaz('Kamera duraklatıldı',`<p>Sayfadan ayrılınca kamerayı kapattım.</p><div class="sat"><button class="pri" data-k="bas">Devam et</button></div>`)}};document.addEventListener('visibilitychange',gorun);
 const tamYaz=(b,h)=>{for(const s of['.gol','.cer','.ok','.dur','.kut'])$(s).hidden=true;vid.hidden=true;$('.kare').hidden=true;tam.hidden=false;tam.firstElementChild.innerHTML=`<h2>${b}</h2>${h}`};
 const FOTO='<label class="b"><input type="file" accept="image/*" capture="environment">Fotoğraftan oku</label>';
 const giris=()=>tamYaz('Tabelayı göster, yerini bulayım',`<p>Önünde durduğun mağazanın tabelasını kadraja al. <b>${esc(A.ad)}</b> içinde hangi katta${A.harita?' ve nerede':''} olduğunu söyleyeyim.</p><div class="sat"><button class="pri" data-k="bas">Kamerayı başlat</button>${FOTO}</div><p class="kucuk">${once?'':'İlk açılışta yaklaşık 7 MB iner, sonra telefonda kalır. '}Görüntü telefonundan çıkmaz, kaydedilmez.</p>`);
 /* okuyucu */
 const okuyucu=()=>{if(isci)return;isci=new Worker(KOK+'isci.js',{type:'module'});isci.onerror=()=>hata('Okuyucu başlatılamadı.');isci.onmessage=({data:m})=>{if(bitti)return;if(m.t=='yuk'){yuk=m.p;const i=$('.cub i');if(i)i.style.transform=`scaleX(${yuk})`}
   else if(m.t=='hazir'){hazir=true;try{localStorage.setItem('ank-kam','1')}catch{}if(foto)fotoOku();else if(canli){t0=Date.now();ara();kare()}}else if(m.t=='sonuc')sonuc(m);else if(m.t=='hata')hata(hazir?'Görüntü okunamadı.':'Okuyucu inmedi. Bağlantını kontrol et.')};isci.postMessage({t:'basla',kok:KOK})};
 const hata=t=>{isci?.terminate();isci=null;hazir=false;mes=false;dur();foto=null;tamYaz('Olmadı',`<p>${t}</p><div class="sat"><button class="pri" data-k="bas">Yeniden dene</button><button data-k="liste">Listeden seç</button></div>`)};
 const basla=()=>{/* izinler aynı dokunuşta istenmeli */let ok=1;try{DeviceOrientationEvent.requestPermission?.().catch(()=>{})}catch{}
  if(!navigator.mediaDevices?.getUserMedia)return izinsiz();const G=navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}});okuyucu();
  G.then(async s=>{if(bitti)return s.getTracks().forEach(t=>t.stop());akis=s;foto=null;bul=null;gor=[];capa=rel=null;secim=false;vid.srcObject=s;tam.hidden=true;for(const q of['.gol','.cer','.dur','.kut'])$(q).hidden=false;vid.hidden=false;$('.kare').hidden=true;try{await vid.play()}catch{}canli=true;t0=Date.now();if(hazir){ara();kare()}else{durum('Okuyucu iniyor…');kut.innerHTML=`<div class="cub"><i style="transform:scaleX(${yuk})"></i></div><p style="margin:0">Bu yalnız ilk seferde sürer.</p>`}},e=>izinsiz(e))};
 const izinsiz=e=>tamYaz('Kameraya ulaşamadım',`<p>${e?.name=='NotAllowedError'?'Kamera izni kapalı. Tarayıcı ayarlarından açabilir ya da tabelanın fotoğrafını çekebilirsin.':'Bu tarayıcı kamerayı açamadı. Tabelanın fotoğrafını çekmeyi dene.'}</p><div class="sat">${FOTO}<button data-k="liste">Listeden seç</button></div>`);
 const durum=(t,v)=>{$('.dur span').textContent=t;$('.dur').classList.toggle('var',!!v);$('.cer').classList.toggle('var',!!v)};
 const ara=()=>{durum('Tabela arıyorum');const h=api.sel;kut.innerHTML=`<p style="margin:0">${h?`Hedefin <b>${esc(h.name)}</b>. `:''}Bir mağaza tabelasını kadraja al.</p>`};
 /* ekranda görünen bölümü al */
 const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});
 const kare=()=>{clearTimeout(zam);if(!canli||bitti||mes||!hazir)return;const W=vid.videoWidth,H=vid.videoHeight;if(!W){zam=setTimeout(kare,200);return}const o=innerWidth/innerHeight,w=Math.min(W,H*o),h=Math.min(H,W/o),k=Math.min(1,1280/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);x.drawImage(vid,(W-w)/2,(H-h)/2,w,h,0,0,c.width,c.height);mes=true;bekle={yaw,fov:(W>H?68:52)*w/W};isci.postMessage({t:'oku',n:++n,im:x.getImageData(0,0,c.width,c.height)})};
 const sonuc=m=>{mes=false;const E=eslestir(m.R,AD,norm).filter(e=>e.p>=.78);if(foto)return fotoSonuc(E,m.R);if(!canli)return;
  const z=Date.now();gor=gor.filter(g=>z-g.z<20000);for(const e of E.slice(0,3))gor.push({...e,z,n:m.n});
  const e=E[0];if(e&&!secim){const s=gor.filter(g=>g.ad==e.ad&&g.n>m.n-4).length;if(s>=2)bulundu(e)}
  if(!bul&&!secim&&z-t0>9000&&!kut.querySelector('[data-k]'))kut.innerHTML=`<p>Henüz okuyamadım. Tabelaya biraz yaklaş ya da karşısına geç.</p><div class="sat"><button data-k="liste">Listeden seç</button>${FOTO}</div>`;
  zam=setTimeout(kare,bul?900:z-t0>60000?1200:200)};
 /* aynı mağaza birden çok yerdeyse az önce görülen komşularla ayır */
 const ayir=(ad,L)=>{if(L.length<2)return L[0];const K=[...new Set(gor.filter(g=>g.ad!=ad).map(g=>g.ad))].map(yer),S=L.map(p=>K.reduce((s,Y)=>s+(A.F[p.f].tile?(Y.length==1&&Y[0].f==p.f?1:0):Y.some(q=>q.f==p.f&&Math.hypot(q.ex-p.ex,q.ey-p.ey)<420)?1:0),0)),b=Math.max(...S);return b&&S.filter(s=>s==b).length==1?L[S.indexOf(b)]:null};
 const bulundu=e=>{const L=yer(e.ad);if(!L.length){/* listede var, planda yeri yok */if(bul!=e.ad){bul=e.ad;okE.hidden=true;const p=A.P.find(p=>p.name==e.ad);durum(e.ad,1);kut.innerHTML=`<h2>${esc(e.ad)}</h2><p>${p&&A.F[p.f].kisa!='•'?`<b>${esc(A.F[p.f].ad)}</b> üzerindesin, ama `:''}bu mağazanın planda yeri işaretli değil. Yanındaki tabelayı göster.</p>`}return}
  if(L.includes(api.start)&&bul==api.start){capala(e);return}const p=ayir(e.ad,L);if(!p)return sor(e,L);yerles(p,e)};
 const sor=(e,L)=>{secim=true;bekle.e=e;durum(e.ad,1);kut.innerHTML=`<h2>${esc(e.ad)}</h2><p>Burada birden çok ${esc(e.ad)} var. Hangisindesin?</p><div class="sec">${L.map(p=>`<button data-p="${p.i}">${esc(A.F[p.f].ad)}<small>${api.yaninda(p).replace(/<\/?b>/g,'')}</small></button>`).join('')}</div>`};
 const capala=e=>{if(bekle?.yaw!=null)capa=bekle.yaw+(e.x-.5)*bekle.fov};
 const yerles=(p,e)=>{bul=p;secim=false;capa=null;capala(e);if(api.start!=p)api.setStart(p);navigator.vibrate?.(40);rel=yon(p);durum(`${p.name} okundu`,1);yaz(p)};
 const yaz=p=>{const h=api.sel,k=A.F[p.f],kat=k.kisa=='•'?A.ad:k.ad,y=api.yaninda(p);
  if(h==p||h&&norm(h.name)==norm(p.name)&&h.f==p.f&&(h.gk==p.gk||k.tile)){okE.hidden=true;kut.innerHTML=`<h2>Geldin!</h2><p><b>${esc(h.name)}</b> tam burası.</p><div class="sat"><button class="pri" data-k="harita">Tamam</button></div>`;return}
  const d=document.createElement('div');d.innerHTML=h?api.adim():'';const L=[...d.querySelectorAll('li span')].map(s=>s.innerHTML);
  kut.innerHTML=`<h2>${esc(kat)}</h2><p>${h?`<b>${esc(p.name)}</b> önündesin.`:`<b>${esc(p.name)}</b> önündesin${y?`, ${y}`:''}.`}</p>${h?`<p><b data-y></b> ${L[0]||''}${L[1]?`<br>Sonra: ${L[1]}`:''}</p>`:''}<div class="sat">${h?'':'<button class="pri" data-k="nereye">Nereye gideceksin?</button>'}<button ${h?'class="pri" ':''}data-k="harita">Haritada göster</button><button data-k="yanlis">Yanlış yer</button></div>${h&&rel!=null?'<p class="kucuk">Ok yaklaşıktır. Yürüdükçe yeni bir tabela göster, yenilensin.</p>':''}`;ciz()};
 /* mağazaya bakarken rotanın ilk yönü: + sağ, − sol */
 const yon=p=>{const R=api.route;if(!R||!api.sel)return null;const Q=[];for(const i of R){const q=A.N[i];if(q.f!=p.f)break;Q.push([q.x,q.y])}if(!Q.length)return null;let fx=0,fy=0,O=Q[0];const o=api.izgara(A,p.f);
  if(o){for(const D of api.DD){const fr=api.koridor(o,D),C=api.kapi(o,fr,p),b=o.ks.indexOf(p.gk);if(!C.length)continue;const Y=[[1,1,0,0],[o.W,0,1,0],[-1,-1,0,0],[-o.W,0,-1,0]];/* önünde gerçekten yürünen kenarlar; geniş koridor daha ağır */for(const i of C)for(const q of Y)if(o.own[i+q[0]]==b||o.own[i+2*q[0]]==b){let u=0;while(u<16&&fr[i-u*q[0]])u++;if(u>4){q[3]+=u;q[4]=(q[4]||0)+u*(i%o.W);q[5]=(q[5]||0)+u*(i/o.W|0)}}const T=Y.reduce((s,q)=>s+q[3],0),m=Y.reduce((a,q)=>q[3]>a[3]?q:a);if(T&&m[3]/T>=.66){fx=m[1];fy=m[2];O=[o.ox+(m[4]/m[3]+.5)*8,o.oy+(m[5]/m[3]+.5)*8]/* tabelanın önü */}break}if(!fx&&!fy)return null/* birkaç cephesi var: yanlış ok göstermektense yazıyla anlat */}
  else{fx=p.ex-Q[0][0];fy=p.ey-Q[0][1];if(Math.hypot(fx,fy)<4)return null}
  if(api.sel.f==p.f&&Q.length<2)Q.push([api.sel.ex,api.sel.ey]);let k=1;while(k<Q.length-1&&Math.hypot(Q[k][0]-O[0],Q[k][1]-O[1])<130)k++;if(k>=Q.length)return null;let dx=Q[k][0]-O[0],dy=Q[k][1]-O[1];/* koridorun ortasına çekilme payı dönüş sayılmaz */const L=Math.hypot(fx,fy),g=(dx*fx+dy*fy)/L;if(g<0){const t=Math.min(60,-g)/L;dx+=fx*t;dy+=fy*t}if(Math.hypot(dx,dy)<12)return null;return aci((Math.atan2(dy,dx)-Math.atan2(fy,fx))/U)};
 const ciz=()=>{if(rel==null||!bul||!canli){okE.hidden=true;return}const a=aci(rel+(capa!=null&&yaw!=null?capa-yaw:0)),b=Math.abs(a);okE.hidden=false;okS.style.transform=`rotateX(54deg) rotateZ(${a.toFixed(1)}deg)`;const y=kut.querySelector('[data-y]'),t=b<28?'Düz ilerle.':b>140?'Arkana dön.':a>0?'Sağa dön.':'Sola dön.';if(y&&y.textContent!=t)y.textContent=t};
 let rf=0;const don=e=>{if(e.alpha==null)return;const a=e.alpha*U,b=e.beta*U,g=e.gamma*U,X=-(Math.cos(a)*Math.sin(g)+Math.sin(a)*Math.sin(b)*Math.cos(g)),Y=-(Math.sin(a)*Math.sin(g)-Math.cos(a)*Math.sin(b)*Math.cos(g));if(Math.hypot(X,Y)<.35)return;yaw=Math.atan2(X,Y)/U;if(!rf)rf=requestAnimationFrame(()=>{rf=0;if(!bitti)ciz()})};addEventListener('deviceorientation',don);
 /* fotoğraf */
 const fotoAl=async f=>{dur();try{const b=await createImageBitmap(f,{imageOrientation:'from-image'}),k=Math.min(1,1600/Math.max(b.width,b.height));c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);x.drawImage(b,0,0,c.width,c.height);b.close()}catch{return hata('Fotoğraf açılamadı.')}foto=x.getImageData(0,0,c.width,c.height);bul=null;gor=[];capa=rel=null;tamYaz('Okuyorum…',hazir?'':`<div class="cub"><i style="transform:scaleX(${yuk})"></i></div><p>Okuyucu iniyor, yalnız ilk seferde sürer.</p>`);okuyucu();if(hazir)fotoOku()};
 const fotoOku=()=>{mes=true;bekle={yaw:null,fov:0};isci.postMessage({t:'oku',n:++n,im:foto})};
 const fotoSonuc=E=>{foto=null;const L=E.slice(0,3).flatMap(e=>yer(e.ad)).slice(0,6);tamYaz(L.length?'Bunlardan hangisi?':'Tabelayı okuyamadım',(L.length?`<div class="sec">${L.map(p=>`<button data-p="${p.i}">${esc(p.name)}<small>${A.F[p.f].kisa=='•'?'':esc(A.F[p.f].ad)}</small></button>`).join('')}</div>`:'<p>Tabelanın karşısına geçip yazı büyük görünecek şekilde bir daha çek.</p>')+`<div class="sat">${FOTO}<button data-k="liste">Listeden seç</button></div>`)};
 el.addEventListener('change',e=>{const f=e.target.files?.[0];if(f)fotoAl(f)});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const{k,p}=b.dataset;if(b.classList.contains('kap')||k=='harita')return kapat();if(p){const q=A.P[p];if(canli)yerles(q,bekle.e||{x:.5});else{kapat();api.setStart(q)}return}
  if(k=='bas')basla();if(k=='liste'){kapat();api.ask()}if(k=='nereye'){kapat();api.nereye()}if(k=='yanlis'){bul=null;gor=[];rel=null;okE.hidden=true;t0=Date.now();ara()}});
 giris();$('.pri').focus({preventScroll:true})};
