/* Ditail Labs — Korean pollen calendar. Built from the daily pollen risk index published by the Korea Meteorological Administration (KMA). Past records only; nothing here is a forecast. */
(function(){
var host=document.getElementById('kp'); if(!host) return;
var L=JSON.parse(host.getAttribute('data-t')), LG=document.documentElement.lang||'ko', B='/assets/kp/', KEY='ditail-kp-1', D, U, st={}, YD={}, SP={a:[3,1,91],b:[3,1,91],c:[7,1,92]}, calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
try{ st=JSON.parse(localStorage.getItem(KEY)||'{}') }catch(e){}
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(st)) }catch(e){} }
function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e }
function f(s){ var a=arguments; return s.replace(/\{(\d)\}/g,function(m,i){ return a[+i+1] }) }
function now(){ var d=new Date(Date.now()+9*3600e3+new Date().getTimezoneOffset()*60e3); return new Date(d.getFullYear(),d.getMonth(),d.getDate()) }
function dt(sp,n,y){ return new Date(y||2027,SP[sp][0],SP[sp][1]+n) }
function fmt(d,o){ return new Intl.DateTimeFormat(LG,o||{month:L.m||'long',day:'numeric'}).format(d) }
function of(sp,n){ return fmt(dt(sp,n)) }
function rng(sp,a,b){ var x=dt(sp,a), y=dt(sp,b); return fmt(x)+L.to+(x.getMonth()===y.getMonth()? fmt(y,{day:'numeric'}) : fmt(y)) }
function v36(s,i){ return parseInt(s[i],36)/35 }
function ten(v){ return Math.round(v*10) }
function k10(v){ var n=ten(v); return n===1&&L.k101? L.k101 : f(L.k10,n) }
function dn(n){ return n===1&&L.d1? L.d1 : f(L.d,n) }
function full(u){ return u.p<7||(u.n==='고성군'||u.n==='광주')? D.p[u.p]+' '+u.n : u.n }
function name(u){ return u.x||(u.n==='전체'? D.p[u.p] : full(u)) }
function km2(a,b){ var x=(a.lo-b.lo)*.807, y=a.la-b.la; return x*x+y*y }

var RAMP=[[0,[225,230,227]],[.06,[255,244,196]],[.22,[255,226,112]],[.42,[255,186,46]],[.62,[243,121,28]],[.85,[201,56,18]],[1,[176,38,14]]];
function rgb(v){ for(var i=1;i<RAMP.length;i++) if(v<=RAMP[i][0]){ var a=RAMP[i-1], b=RAMP[i], k=(v-a[0])/(b[0]-a[0]); return a[1].map(function(c,j){ return Math.round(c+(b[1][j]-c)*k) }) } return RAMP[RAMP.length-1][1] }
function css3(v){ return v<.03? 'var(--line)' : 'rgb('+rgb(v).join(',')+')' }

var css='#kp{margin:18px 0;color:var(--fg);-webkit-tap-highlight-color:transparent}#kp *{box-sizing:border-box}#kp button,#kp select{font:inherit;color:inherit}#kp :focus-visible{outline:3px solid #14324a;outline-offset:2px}'+
'#kp .he{position:relative;overflow:hidden;border-radius:28px;background:linear-gradient(172deg,#b9f0d6,#8fe0c0 58%,#74d1ad);color:#0f2f2b;padding:20px 20px calc(70vw - 16px);isolation:isolate}@media (min-width:640px){#kp .he{padding:26px 26px 30px;min-height:408px}#kp .he .bg{font-size:min(50px,5.5vw)!important}}'+
'#kp .sl{position:relative;display:inline-block;max-width:100%}#kp .sl select{appearance:none;-webkit-appearance:none;border:0;background:#fff;color:#0f2f2b;border-radius:999px;padding:11px 44px 11px 20px;font-weight:800;font-size:18px;min-height:48px;max-width:100%;cursor:pointer}#kp .sl:after{content:"";position:absolute;inset-inline-end:19px;top:50%;width:9px;height:9px;border:solid #0f2f2b;border-width:0 2.5px 2.5px 0;transform:translateY(-70%) rotate(45deg);pointer-events:none}'+
'#kp .he p{margin:0}#kp .he .lb{margin:18px 0 2px;font-weight:700;font-size:16px}#kp .he .bg{font-weight:800;font-size:clamp(33px,9.6vw,58px);line-height:1.1;letter-spacing:-.035em;text-wrap:balance}#kp .he .pi{display:inline-block;margin-top:12px;background:#ffd23f;border-radius:999px;padding:8px 16px;font-weight:800;font-size:16px}#kp .he .ot{margin-top:14px;font-weight:600;font-size:15px;line-height:1.6;max-width:21em}#kp .he .ot b{font-weight:800;white-space:nowrap}'+
'#kp .wh{position:absolute;inset-inline-end:2px;bottom:-4px;width:67%;height:auto;z-index:-1}@media (min-width:640px){#kp .wh{width:min(47%,356px);inset-inline-end:16px;bottom:10px}}@media (min-width:640px){#kp .bl:nth-of-type(1){left:50%!important}#kp .bl:nth-of-type(3){left:44%!important;bottom:60px!important}}#kp .bl{position:absolute;z-index:-1;animation:kpb 7s ease-in-out infinite}@keyframes kpb{50%{transform:translate(10px,-16px) rotate(18deg)}}'+
'#kp .pn{background:var(--card);border-radius:28px;padding:20px 16px;margin-top:12px}#kp .pn h2{margin:0 2px 2px;font-size:20px;font-weight:800;letter-spacing:-.01em}#kp .pn .su{margin:0 2px 12px;color:var(--mut);font-size:14px;line-height:1.5}'+
'#kp .tb{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}#kp .tb button{border:0;background:var(--bg);border-radius:999px;min-height:42px;padding:0 16px;font-weight:700;font-size:15px;cursor:pointer}#kp .tb button[aria-pressed=true]{background:var(--fg);color:var(--bg)}'+
'#kp .sg{position:relative;touch-action:pan-y;cursor:pointer}#kp .sg canvas{display:block;width:100%;height:100%}#kp .sw{position:relative}#kp .da{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 10px;margin:2px 2px 4px;pointer-events:none}#kp .da b{font-size:27px;font-weight:800;letter-spacing:-.03em;line-height:1.2}#kp .da span{font-size:15px;font-weight:700;line-height:1.4}@media (min-width:640px){#kp .da{position:absolute;left:2px;top:0;margin:0;display:block;z-index:1}#kp .da b,#kp .da span{display:block}}'+
'#kp .ky{position:absolute;right:0;bottom:2px;display:flex;flex-direction:column;gap:3px;font-size:12.5px;font-weight:600;color:var(--mut);pointer-events:none}@media (min-width:640px){#kp .ky{right:12%;bottom:26px;font-size:14px}#kp .da b{font-size:38px}#kp .da span{font-size:16px}}#kp .ky span{display:flex;align-items:center;gap:7px}#kp .ky i{width:20px;display:grid;place-items:center}#kp .ky canvas{width:20px;height:20px}'+
'#kp .pl{display:flex;align-items:center;gap:12px;margin-top:6px}#kp .go{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:var(--fg);color:var(--bg);cursor:pointer;display:grid;place-items:center;padding:0}#kp .go svg{width:20px;height:20px;fill:currentColor}#kp .sd{flex:1;min-width:0}#kp .mo{position:relative;height:18px;font-size:13px;font-weight:700;color:var(--mut)}#kp .mo span{position:absolute;top:0;white-space:nowrap}'+
'#kp input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:36px;margin:0;background:none;cursor:pointer;display:block}#kp input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:8px;background:var(--tr,var(--line))}#kp input[type=range]::-moz-range-track{height:8px;border-radius:8px;background:var(--tr,var(--line))}#kp input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;margin-top:-13px;border-radius:50%;background:url(/assets/kafun-ball.webp) center/contain no-repeat;border:0}#kp input[type=range]::-moz-range-thumb{width:34px;height:34px;border:0;border-radius:50%;background:url(/assets/kafun-ball.webp) center/contain no-repeat}'+
'#kp .rw{display:flex;align-items:center;margin-top:5px}#kp .rw>span{width:var(--lw);flex:none;font-weight:700;font-size:14px;line-height:1.15;padding-inline-end:6px}#kp .ce{flex:1;display:flex;gap:3px}#kp .ce button{flex:1;min-width:0;height:42px;border:0;padding:0;border-radius:6px;cursor:pointer;background:var(--line)}#kp .ce button[aria-pressed=true]{box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--fg);position:relative;z-index:1}#kp .mx{margin-inline-start:var(--lw)}#kp .wk{background:var(--bg);border-radius:18px;padding:13px 16px;margin-top:12px;font-size:16px;line-height:1.5}#kp .wk b{font-weight:800}'+
'#kp .hd{margin:16px 2px 0;font-weight:700;font-size:15px}#kp .fa{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}#kp .fa div{background:var(--bg);border-radius:18px;padding:11px 12px;min-width:0}#kp .fa span{display:block;color:var(--mut);font-size:13px;font-weight:600}#kp .fa b{font-size:17px;font-weight:800;line-height:1.35}'+
'#kp .ys{display:grid;grid-template-columns:auto 1fr auto;gap:5px 10px;align-items:center;font-size:14px;font-weight:700}#kp .ys canvas{width:100%;height:22px;display:block;border-radius:5px}#kp .ys em{font-style:normal;text-align:end;font-variant-numeric:tabular-nums;font-weight:600;color:var(--mut);font-size:13px}#kp .lg{display:flex;flex-wrap:wrap;gap:5px 14px;margin:12px 2px 0;font-size:13px;color:var(--mut)}#kp .lg span{display:inline-flex;align-items:center;gap:6px}#kp .lg i{width:13px;height:13px;border-radius:4px;display:inline-block}'+
'@media (prefers-reduced-motion:reduce){#kp .bl{animation:none}}';
var ss=el('style'); ss.textContent=css; document.head.appendChild(ss);

/* 꽃가루 알갱이 그림: 단계마다 한 번만 그려 두고 돌려 쓴다 */
var BALL=[], N=24;
function balls(){ var mut=getComputedStyle(host).getPropertyValue('--mut').trim()||'#6b7280'; for(var i=0;i<=N;i++){ var v=i/N, c=el('canvas'), g; c.width=c.height=64; g=c.getContext('2d'); g.translate(32,32); if(i===0){ g.globalAlpha=.42; g.fillStyle=mut; g.beginPath(); g.arc(0,0,27,0,7); g.fill(); BALL.push(c); continue }
  var q=rgb(v), base='rgb('+q.join(',')+')', dk='rgb('+q.map(function(x){ return Math.round(x*.86) }).join(',')+')', li='rgba(255,255,255,.55)'; g.fillStyle=dk; for(var k=0;k<14;k++){ g.beginPath(); g.arc(Math.cos(k/14*6.2832)*25,Math.sin(k/14*6.2832)*25,5.2,0,7); g.fill() } g.fillStyle=base; g.beginPath(); g.arc(0,0,25,0,7); g.fill(); g.fillStyle=li; g.beginPath(); g.ellipse(-8,-10,8,5.4,-.6,0,7); g.fill(); BALL.push(c) } }

var MAPW=300, MAPH=498;
function xy(la,lo){ var x=(lo-D.g.lon0)*D.g.cx*D.g.k, y=(D.g.lat0-la)*D.g.k; if(la<34&&lo<127.2) y-=36; if(lo>130.5){ x=287; y=116 } if(lo<126.2&&la>37&&la<37.4) x=Math.max(x,38); return [x,y] }
function mesh(){ D.g.p.forEach(function(p){ if(p[1]>455&&p[0]<100) p[1]-=36 }); var uo=xy(37.5,130.9); D.g.p.push([uo[0],uo[1]]);
  var S=U.filter(function(u){ return u.n!=='전체' }).map(function(u){ var q=xy(u.la,u.lo); return {u:u,x:q[0],y:q[1]} });
  D.g.p.forEach(function(p){ var b=S.map(function(s){ var x=s.x-p[0], y=s.y-p[1]; return [x*x+y*y,s.u] }).sort(function(a,c){ return a[0]-c[0] }).slice(0,p[0]>280&&p[1]<150? 1 : 4), w=0; b.forEach(function(k){ k[0]=1/(k[0]+30); w+=k[0] }); p[2]=b.map(function(k){ return [k[0]/w,k[1]] }); p[3]=0 }) }

var cur, sp, day, WIN={}, raf, listeners=[];
function pick(u,quiet){ cur=u; st.u=u.p+'|'+u.n; save(); if(!quiet) paint() }
function today(s){ var t=now(); return Math.round((t-new Date(t.getFullYear(),SP[s][0],SP[s][1]))/864e5) }

function heroSp(u){ var o=['a','b','c']; for(var i=0;i<3;i++){ var r=u['r'+o[i]]; if(r[0]!=null&&r[1]>=today(o[i])) return o[i] } for(i=0;i<3;i++) if(u['r'+o[i]][0]!=null) return o[i]; return 'a' }
function hero(){ var h=el('div','he'), w=el('div','sl'), q=el('select'), g, last; q.setAttribute('aria-label',L.pick);
  var list=L.c? L.c.map(function(c){ return U.filter(function(u){ return u.p+'|'+u.n===c[0] })[0] }) : U; list.forEach(function(u,i){ if(!L.c&&u.p!==last){ last=u.p; g=el('optgroup'); g.label=D.p[u.p]; q.appendChild(g) } var o=el('option','',L.c? u.x : u.n==='전체'? f(L.all,D.p[u.p]) : full(u)); o.value=i; if(u===cur) o.selected=true; (L.c?q:g).appendChild(o) });
  if(L.c&&list.indexOf(cur)<0){ var o=el('option','','–'); o.selected=true; o.disabled=true; q.insertBefore(o,q.firstChild) }
  q.onchange=function(){ pick(list[+q.value]); host.querySelector('select').focus({preventScroll:true}) }; w.appendChild(q); h.appendChild(w);
  var s=heroSp(cur), r=cur['r'+s], t=today(s); h.appendChild(el('p','lb',L.lb[s]));
  if(r[0]==null) h.appendChild(el('p','bg',L.rare)); else { h.appendChild(el('p','bg',rng(s,r[0],r[1]))); var y=now().getFullYear(), left=r[0]-t; if(t>r[1]) left=Math.round((new Date(y+1,SP[s][0],SP[s][1]+r[0])-now())/864e5); h.appendChild(el('span','pi', left>0? f(L.left,left) : L.on)) }
  var ot=el('p','ot'); ['a','b','c'].forEach(function(k){ if(k===s) return; var z=cur['r'+k]; if(ot.childNodes.length) ot.appendChild(el('br')); ot.appendChild(document.createTextNode(L.nm[k]+' ')); ot.appendChild(el('b','',z[0]==null? L.rare : rng(k,z[0],z[1]))) }); h.appendChild(ot);
  [[72,22,30],[90,150,18],[8,-150,22]].forEach(function(b,j){ var m=el('img','bl'); m.src='/assets/kafun-ball.webp'; m.alt=''; m.style.cssText='left:'+b[0]+'%;'+(b[1]>0? 'top:'+b[1] : 'bottom:'+-b[1])+'px;width:'+b[2]+'px;animation-delay:-'+j*2.3+'s'; h.appendChild(m) });
  var im=el('img','wh'); im.src=B+'car.webp'; im.alt=''; im.width=668; im.height=697; h.appendChild(im); return h }

function mapCard(){ var n=el('div','pn'); n.appendChild(el('h2','',L.map)); n.appendChild(el('p','su',L.mapsub)); var tb=el('div','tb'); ['a','b','c'].forEach(function(k){ var b=el('button','',L.nm[k]); b.type='button'; b.setAttribute('aria-pressed',k===sp); b.onclick=function(){ stop(); sp=k; day=null; paint() }; tb.appendChild(b) }); n.appendChild(tb);
  var sg=el('div','sg'), cv=el('canvas'), da=el('div','da'), db=el('b'), ds=el('span'); da.appendChild(db); da.appendChild(ds); var sw=el('div','sw'); sw.appendChild(da); sw.appendChild(sg); sg.appendChild(cv); n.appendChild(sw); cv.setAttribute('role','img');
  var ky=el('div','ky'); [[.8,L.k[3]],[.5,L.k[2]],[.25,L.k[1]],[0,L.k[0]]].forEach(function(k){ var x=el('span'), i=el('i'), c=el('canvas'); c.width=c.height=40; var g=c.getContext('2d'), z=size(k[0],22); g.drawImage(BALL[Math.round(k[0]*N)],20-z,20-z,z*2,z*2); i.appendChild(c); x.appendChild(i); x.appendChild(document.createTextNode(k[1])); ky.appendChild(x) }); sg.appendChild(ky);
  var pl=el('div','pl'), go=el('button','go'), sd=el('div','sd'), mo=el('div','mo'), i=el('input'), W=WIN[sp]; go.type='button'; i.type='range'; i.min=W[0]; i.max=W[1]; i.step='any'; i.setAttribute('aria-label',L.date);
  for(var m=0;m<3;m++){ var d0=Math.round((new Date(2027,SP[sp][0]+m,1)-dt(sp,0))/864e5); if(d0<W[0]) d0=m===0&&W[0]<24? W[0] : -1; if(d0<0||d0>W[1]-4) continue; var x=el('span','',fmt(new Date(2027,SP[sp][0]+m,1),{month:L.m||'long'})); x.style.insetInlineStart=(d0-W[0])/(W[1]-W[0])*100+'%'; mo.appendChild(x) }
  sd.appendChild(mo); sd.appendChild(i); pl.appendChild(go); pl.appendChild(sd); n.appendChild(pl);
  var H=0,WD=0,sc=1,ox=0,dpr=1,g=cv.getContext('2d');
  function size(v,s){ return s*(v<.03? .15 : .2+.34*Math.sqrt(v)) }
  function lay(){ WD=sg.clientWidth; H=Math.min(560,Math.max(400,Math.round(WD*1.36))); sc=Math.min(H/(MAPH+6),WD/(MAPW+14)); H=Math.round(sc*(MAPH+6)); sg.style.height=H+'px'; ox=WD<560? WD-MAPW*sc-2 : (WD-MAPW*sc)*.46; dpr=Math.min(3,window.devicePixelRatio||1); cv.width=WD*dpr; cv.height=H*dpr; frame() }
  function val(u,t){ var s=u[sp], a=Math.floor(t), k=t-a; return v36(s,a)*(1-k)+(k? v36(s,Math.min(a+1,s.length-1))*k : 0) }
  function frame(){ if(!WD) return; g.setTransform(dpr*sc,0,0,dpr*sc,dpr*ox,dpr*3*sc); g.clearRect(-ox/sc,-6,WD/sc+10,H/sc+12); var p=D.g.p, S=D.g.s, a=Math.floor(day), k=day-a;
    for(var i=0;i<p.length;i++){ var v=0; p[i][2].forEach(function(w){ var s=w[1][sp]; v+=w[0]*(v36(s,a)*(1-k)+(k? v36(s,Math.min(a+1,s.length-1))*k : 0)) }); var z=size(v,S); g.drawImage(BALL[v<.03?0:Math.max(1,Math.min(N,Math.round(v*N)))],p[i][0]-z,p[i][1]-z,z*2,z*2) }
    var q=xy(cur.la,cur.lo); g.lineWidth=5; g.strokeStyle=getComputedStyle(n).backgroundColor; g.beginPath(); g.arc(q[0],q[1],9.5,0,7); g.stroke(); g.lineWidth=2.6; g.strokeStyle=getComputedStyle(n).color; g.stroke();
    var v=val(cur,day); db.textContent=of(sp,Math.round(day)); ds.textContent=f(L.at,name(cur),k10(v)); i_.setAttribute('aria-valuetext',db.textContent+' '+ds.textContent); cv.setAttribute('aria-label',L.map+' '+db.textContent) }
  var i_=i, playing=false; function icon(){ go.innerHTML=playing? '<svg viewBox="0 0 20 20"><path d="M4 2h4v16H4zM12 2h4v16h-4z"/></svg>' : '<svg viewBox="0 0 20 20"><path d="M5 1.8v16.4L18 10z"/></svg>'; go.setAttribute('aria-label',playing? L.pause : L.play) }
  function track(){ var a=[], s=cur[sp]; for(var d=W[0];d<=W[1];d+=2) a.push(css3(v36(s,d))+' '+((d-W[0])/(W[1]-W[0])*100).toFixed(1)+'%'); i.style.setProperty('--tr','linear-gradient(90deg,'+a.join(',')+')') }
  function stop(){ playing=false; cancelAnimationFrame(raf); icon() } window.__kpstop=stop;
  function play(to){ if(day>=W[1]-.5) day=W[0]; playing=true; icon(); var t0=null; function step(ts){ if(!playing||!cv.isConnected) return; if(t0!=null) day=Math.min(to,day+Math.min(60,ts-t0)/1000*8.5); t0=ts; i.value=day; frame(); if(day>=to){ stop(); return } raf=requestAnimationFrame(step) } raf=requestAnimationFrame(step) }
  go.onclick=function(){ playing? stop() : play(W[1]) }; i.oninput=function(){ stop(); day=+i.value; frame() };
  sg.onclick=function(e){ var r=cv.getBoundingClientRect(), x=(e.clientX-r.left-ox)/sc, y=(e.clientY-r.top)/sc-3, b=null, bd=1e9; U.forEach(function(u){ if(u.n==='전체'&&!L.c) return; if(L.c&&!u.x) return; var q=xy(u.la,u.lo), d=(q[0]-x)*(q[0]-x)+(q[1]-y)*(q[1]-y); if(d<bd){ bd=d; b=u } }); if(b&&bd<(L.c? 9000 : 900)){ var keep=day; stop(); var top=sg.getBoundingClientRect().top; pick(b); day=keep; redraw(); var s2=host.querySelector('.sg'); if(s2) scrollBy(0,s2.getBoundingClientRect().top-top) } };
  function redraw(){ var c=host.querySelector('.sg'); if(c&&c.__f) c.__f(day) } sg.__f=function(d){ day=d; i.value=d; frame() };
  if(day==null){ var t=today(sp), best=W[0]; for(var d=W[0];d<=W[1];d++) if(v36(cur[sp],d)>v36(cur[sp],best)) best=d; day=t>=W[0]&&t<=W[1]? t : best }
  i.value=day; icon(); track(); n.__lay=lay; n.__auto=function(){ if(calm||st.seen) return; st.seen=1; save(); var to=day; day=W[0]; play(to) }; return n }

function calCard(){ var n=el('div','pn'); n.style.setProperty('--lw',L.lw||'58px'); n.appendChild(el('h2','',f(L.cal,name(cur)))); n.appendChild(el('p','su',L.calsub)); var box=el('div','wk'), btn=[]; box.setAttribute('aria-live','polite');
  function group(ks,from,to){ var mo=el('div','mo mx'), wks=[]; for(var d=from;d<to;d+=7) wks.push(d); for(var m=0;m<3;m++){ var d0=Math.round((new Date(2027,SP[ks[0]][0]+m,1)-dt(ks[0],0))/864e5); if(d0<from) d0=d0+30>from+6&&m===0? from : -1; if(d0<0||d0>=to) continue; var x=el('span','',fmt(new Date(2027,SP[ks[0]][0]+m,1),{month:L.m||'long'})); x.style.insetInlineStart=(d0-from)/(wks.length*7)*100+'%'; mo.appendChild(x) } n.appendChild(mo);
    ks.forEach(function(k){ var r=el('div','rw'); r.appendChild(el('span','',L.nm[k])); var c=el('div','ce'); wks.forEach(function(w){ var v=0,z=0; for(var q=w;q<w+7&&q<SP[k][2];q++){ v+=v36(cur[k],q); z++ } v=z? v/z : 0; var b=el('button'); b.type='button'; b.style.background=css3(v); b.__=[k,w,v]; var txt=rng(k,w,Math.min(w+6,SP[k][2]-1)); b.setAttribute('aria-label',L.nm[k]+' '+txt+' '+k10(v)); b.onclick=function(){ sel(b) }; btn.push(b); c.appendChild(b) }); r.appendChild(c); n.appendChild(r) }) }
  function sel(b){ btn.forEach(function(x){ x.setAttribute('aria-pressed',x===b) }); box.textContent=''; box.appendChild(el('b','',rng(b.__[0],b.__[1],Math.min(b.__[1]+6,SP[b.__[0]][2]-1)))); box.appendChild(document.createTextNode(L.sep+f(L.wk,L.nm[b.__[0]],k10(b.__[2])))) }
  group(['a','b'],0,70); n.appendChild(el('div','')).style.height='14px'; group(['c'],14,84); n.appendChild(box); var top=btn[0]; btn.forEach(function(b){ if(b.__[2]>top.__[2]) top=b }); sel(top);
  n.appendChild(el('p','hd',L.hd)); var fa=el('div','fa'); ['a','b','c'].forEach(function(k){ var r=cur['r'+k], d=el('div'); d.appendChild(el('span','',L.nm[k])); d.appendChild(el('b','',f(L.days,Math.round(r[2])))); fa.appendChild(d) }); n.appendChild(fa); return n }

var LV=['var(--line)','#ffe27a','#ff9a2e','#c93812'];
function yearCard(){ var n=el('div','pn'); n.appendChild(el('h2','',f(L.yr,name(cur),(L.nq||L.nm)[sp]))); n.appendChild(el('p','su',L.yrsub)); var ys=el('div','ys'); n.appendChild(ys); var lg=el('div','lg'); LV.forEach(function(c,j){ var x=el('span'), i=el('i'); i.style.background=c; x.appendChild(i); x.appendChild(document.createTextNode(L.lv[j])); lg.appendChild(x) }); n.appendChild(lg);
  function fill(){ var R=(YD[cur.p]||{})[cur.n]; if(!R) return; var s=R['abc'.indexOf(sp)], NN=SP[sp][2], line=getComputedStyle(host).getPropertyValue('--line').trim(), W=WIN[sp]; ys.textContent=''; ys.appendChild(el('span','','')); var mo=el('div','mo'); for(var m=0;m<3;m++){ var d0=Math.round((new Date(2027,SP[sp][0]+m,1)-dt(sp,0))/864e5); if(d0<W[0]) d0=m===0&&W[0]<24? W[0] : -1; if(d0<0||d0>W[1]-4) continue; var x=el('span','',fmt(new Date(2027,SP[sp][0]+m,1),{month:L.m||'long'})); x.style.insetInlineStart=(d0-W[0])/(W[1]-W[0]+1)*100+'%'; mo.appendChild(x) } ys.appendChild(mo); ys.appendChild(el('em','',L.hi));
    D.y.slice().reverse().forEach(function(y){ var j=D.y.indexOf(y), q=s.slice(j*NN,(j+1)*NN), c=el('canvas'), g, days=0, any=false, NW=W[1]-W[0]+1; c.width=NW*8; c.height=44; g=c.getContext('2d'); for(var d=0;d<NN;d++){ var v=q[d]; if(v==='-') continue; any=true; if(v>='2') days++; if(d<W[0]||d>W[1]) continue; g.fillStyle=v==='0'? line : LV[+v]; g.fillRect((d-W[0])*8,0,7,44) } ys.appendChild(el('span','',y+(L.y||''))); ys.appendChild(c); c.setAttribute('role','img'); c.setAttribute('aria-label',y+' '+dn(days)); ys.appendChild(el('em','',any? dn(days) : '–')) }) }
  if(YD[cur.p]) fill(); else fetch(B+'y-'+cur.p+'.json').then(function(r){ return r.json() }).then(function(d){ YD[cur.p]=d; fill() }); return n }

function paint(){ cancelAnimationFrame(raf); var y=scrollY; host.textContent=''; host.appendChild(hero()); var m=mapCard(); host.appendChild(m); m.__lay(); host.appendChild(calCard()); host.appendChild(yearCard()); if(y) scrollTo(0,y); listeners.forEach(function(o){ o.disconnect() }); listeners=[]; if(!st.seen&&!calm&&window.IntersectionObserver){ var o=new IntersectionObserver(function(e){ if(e[0].isIntersecting){ o.disconnect(); m.__auto() } },{threshold:.55}); o.observe(m.querySelector('.sg')); listeners.push(o) } }
function size(v,s){ return s*(v<.03? .15 : .2+.34*Math.sqrt(v)) }
function stop(){ if(window.__kpstop) window.__kpstop() }

fetch(B+'kp.json').then(function(r){ return r.json() }).then(function(d){ D=d; U=d.u; balls(); if(L.c) L.c.forEach(function(c){ U.forEach(function(u){ if(u.p+'|'+u.n===c[0]) u.x=c[1] }) }); mesh();
  ['a','b','c'].forEach(function(k){ var lo=SP[k][2], hi=0; U.forEach(function(u){ for(var i=0;i<SP[k][2];i++) if(v36(u[k],i)>.05){ if(i<lo) lo=i; if(i>hi) hi=i } }); WIN[k]=[Math.max(0,lo-3),Math.min(SP[k][2]-1,hi+4)] });
  cur=U.filter(function(u){ return u.p+'|'+u.n===(st.u||L.def||'0|전체') })[0]||U[0]; if(L.c&&!cur.x) cur=U[0]; sp=heroSp(cur); host.style.minHeight=''; paint();
  var rw=innerWidth; addEventListener('resize',function(){ if(innerWidth===rw) return; rw=innerWidth; var m=host.querySelectorAll('.pn')[0]; if(m&&m.__lay) m.__lay() }); if(window.matchMedia) matchMedia('(prefers-color-scheme:dark)').addEventListener&&matchMedia('(prefers-color-scheme:dark)').addEventListener('change',function(){ BALL=[]; balls(); paint() }) });
})();
