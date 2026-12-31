/* Ditail Labs — rotation sensor test. Sensor readings stay inside this page; nothing is sent anywhere. */
(function(){
var host=document.getElementById('rt'); if(!host) return;
var L=JSON.parse(host.getAttribute('data-t')), B='/assets/rot/';
function f(s){ var a=arguments; return s.replace(/\{(\d)\}/g,function(m,i){ return a[+i+1] }) }
function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e }
function img(n,c,w,h){ var i=el('img',c); i.src=B+n+'.webp'; i.alt=''; i.width=w; i.height=h; i.draggable=false; return i }
function btn(c,x,fn){ var b=el('button',c,x); b.type='button'; b.onclick=fn; return b }
var css='#rt{margin:18px 0;color:#fff;-webkit-tap-highlight-color:transparent}#rt *,#rtx *{box-sizing:border-box}#rt button,#rtx button{font:inherit;color:inherit;cursor:pointer;border:0;margin:0}#rt button:focus-visible,#rtx button:focus-visible{outline:3px solid #ffd23f;outline-offset:3px}'+
'#rt .he{position:relative;overflow:hidden;border-radius:28px;background:radial-gradient(120% 90% at 50% 8%,#3a43a0,#20265c 55%,#171b44);padding:18px 18px 22px}'+
'#rt .st{position:relative;width:min(100%,340px);aspect-ratio:1;margin:0 auto}#rt .st svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}#rt .st .sg{fill:none;stroke:rgba(255,255,255,.16);stroke-width:13;stroke-linecap:round;transition:stroke .35s}#rt .st .sg.on{stroke:#ffd23f}#rt .st .bl{fill:#fff;transition:opacity .3s}'+
'#rt .tu{position:absolute;inset:0;display:grid;place-items:center;will-change:transform}#rt .tu img{width:60%;height:auto;display:block;-webkit-user-drag:none;user-select:none;-webkit-user-select:none}#rt .tu .dn{display:none}#rt.dead .tu .up{display:none}#rt.dead .tu .dn{display:block;width:66%}'+
'#rt .ms{text-align:center;max-width:32em;margin:10px auto 0}#rt .ms b{display:block;font-size:clamp(22px,5.8vw,30px);line-height:1.24;font-weight:800;letter-spacing:-.02em;text-wrap:balance}#rt .ms p{margin:8px 0 0;font-size:16px;line-height:1.5;opacity:.94;text-wrap:pretty}'+
'#rt .bt{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px}#rt .bt button,#rtx .bt button{border-radius:999px;min-height:52px;padding:0 22px;font-weight:700;font-size:16px;background:rgba(255,255,255,.14)}#rt .bt button.y,#rtx .bt button.y{background:#ffd23f;color:#10122b}'+
'#rt .qr{display:block;width:148px;height:148px;margin:14px auto 0;border-radius:16px;background:#fff;padding:10px}'+
'#rt .nb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}#rt .nb div{background:var(--card);color:var(--fg);border-radius:18px;padding:12px 14px;min-width:0}#rt .nb b{display:block;font-size:15px;line-height:1.35}#rt .nb span{display:block;font-size:15px;line-height:1.6;color:var(--mut);font-variant-numeric:tabular-nums;white-space:pre-wrap;direction:ltr;text-align:start}#rt .nb u{text-decoration:none;font-weight:700;color:var(--fg)}@media (max-width:420px){#rt .nb{grid-template-columns:1fr}}'+
'#rtx{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(120% 90% at 50% 8%,#3a43a0,#20265c 55%,#171b44);color:#fff;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:20px;text-align:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif}#rtx img{width:min(46vmin,260px);height:auto}#rtx b{font-size:clamp(20px,5vmin,30px);line-height:1.25;font-weight:800;text-wrap:balance}#rtx .bt{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}'+
'@media (prefers-reduced-motion:reduce){#rt .st .sg{transition:none}}';
document.head.appendChild(el('style',null,css));

var he=el('div','he'), st=el('div','st'), tu=el('div','tu'), ms=el('div','ms'), bt=el('div','bt'), nb=el('div','nb');
var NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg'); svg.setAttribute('viewBox','-170 -170 340 340'); svg.setAttribute('aria-hidden','true');
function pt(a,r){ a=a*Math.PI/180; return (-Math.sin(a)*r).toFixed(1)+' '+(Math.cos(a)*r).toFixed(1) } /* 0 = 아래, 90 = 왼쪽, 180 = 위, 270 = 오른쪽 */
var sg=[0,90,180,270].map(function(a){ var p=document.createElementNS(NS,'path'); p.setAttribute('class','sg'); p.setAttribute('d','M'+pt(a-33,150)+'A150 150 0 0 1 '+pt(a+33,150)); svg.appendChild(p); return p });
var bl=document.createElementNS(NS,'circle'); bl.setAttribute('class','bl'); bl.setAttribute('r','15'); bl.setAttribute('cx','0'); bl.setAttribute('cy','150'); svg.appendChild(bl);
var up=img('t_walk','up',560,381), dn=img('t_flip','dn',560,340); tu.appendChild(up); tu.appendChild(dn); st.appendChild(svg); st.appendChild(tu); he.appendChild(st); he.appendChild(ms); he.appendChild(bt); host.textContent=''; host.appendChild(he); host.appendChild(nb);
var nA=el('div'), nG=el('div'); nA.appendChild(el('b',null,L.na)); nG.appendChild(el('b',null,L.ng)); var sA=el('span'), sG=el('span'); nA.appendChild(sA); nG.appendChild(sG); nb.appendChild(nA); nb.appendChild(nG); nb.hidden=true;

function say(t,p,bs){ ms.textContent=''; ms.appendChild(el('b',null,t)); if(p) [].concat(p).forEach(function(x){ if(x) ms.appendChild(el('p',null,x)) }); bt.textContent=''; (bs||[]).forEach(function(b){ if(b) bt.appendChild(b) }) }
var ua=navigator.userAgent, apple=/iP(hone|ad|od)/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1), sign=apple?-1:1; /* 아이폰은 부호가 반대 */
var can=typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function', ios=apple&&can; /* 요즘 크롬에도 requestPermission이 있어서 이것만으로 아이폰이라 보면 안 된다 */
var coarse=!!(window.matchMedia&&matchMedia('(any-pointer:coarse)').matches), inapp=/KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|Line\/|NAVER\(|MicroMessenger|TikTok|musical_ly/i.test(ua);
function scr(){ var o=screen.orientation; if(o&&typeof o.angle==='number') return ((o.angle%360)+360)%360; return (((window.orientation||0)%360)+360)%360 }

var S=null;
function fresh(){ return {n:0,g:null,th:0,vis:{},side:0,ang0:scr(),turned:false,t0:Date.now(),lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9],done:'',odd:0,gy:0,last:0,asked:false} }
function num(v){ return (v==null||isNaN(v))?'–':(v>=0?' ':'−')+Math.abs(v).toFixed(1) }
function onM(e){
  if(!S) return; var g=e.accelerationIncludingGravity, r=e.rotationRate;
  if(g&&g.x!=null&&g.y!=null&&!(g.x===0&&g.y===0&&(g.z===0||g.z==null))){
    var a=[g.x*sign,g.y*sign,(g.z||0)*sign]; S.n++; S.last=Date.now(); S.g=S.g?S.g.map(function(v,i){ return v+(a[i]-v)*.2 }):a;
    for(var i=0;i<3;i++){ if(a[i]<S.lo[i]) S.lo[i]=a[i]; if(a[i]>S.hi[i]) S.hi[i]=a[i] }
  }
  if(r&&r.alpha!=null){ S.r=r; var m=Math.max(Math.abs(r.alpha),Math.abs(r.beta||0),Math.abs(r.gamma||0)); if(m>S.gy) S.gy=m }
}
function loc(v){ try{ return v.toLocaleString(document.documentElement.lang||'en',{minimumFractionDigits:1,maximumFractionDigits:1}) }catch(e){ return v.toFixed(1) } }
function range(){ return Math.max(S.hi[0]-S.lo[0],S.hi[1]-S.lo[1],S.hi[2]-S.lo[2]) }
function frame(){
  if(!S) return; requestAnimationFrame(frame);
  if(S.n&&S.g){
    var x=S.g[0], y=S.g[1], z=S.g[2], flat=Math.hypot(x,y)<3.6;
    if(!flat){
      var t=Math.atan2(x,y)*180/Math.PI-scr(), d=((t-S.th)%360+540)%360-180; S.th+=d*(Math.abs(d)>60?.3:.22);
      var q=((Math.round(S.th/90)%4)+4)%4, off=Math.abs(((S.th-q*90)%360+540)%360-180);
      if(off<24&&!S.vis[q]){ S.vis[q]=1; sg[q].classList.add('on') }
      var dev=((Math.round(Math.atan2(x,y)*2/Math.PI))%4+4)%4; /* 기기 기준 네 방향 */
      if(S.d0==null) S.d0=dev; if(dev!==S.d0&&(dev-S.d0)%2!==0){ if(!S.side) S.side=Date.now() } else S.side=0;
    }
    if(S.done!=='dead'&&S.done!=='none') tu.style.transform='rotate('+S.th.toFixed(1)+'deg)'; var a=S.th*Math.PI/180; bl.setAttribute('cx',(-Math.sin(a)*150).toFixed(1)); bl.setAttribute('cy',(Math.cos(a)*150).toFixed(1));
    if(scr()!==S.ang0) S.turned=true;
    var mag=Math.hypot(x,y,z); if(mag<6.8||mag>13){ if(!S.odd) S.odd=Date.now() } else S.odd=0;
    if(!S.done){
      if(S.side&&Date.now()-S.side>(S.turned?500:2200)) end(S.turned?'both':'lock');
      else if(S.odd&&Date.now()-S.odd>3500) end('odd');
      else if(flat&&!S.flat){ S.flat=true; say(L.go,L.flat) } else if(!flat&&S.flat){ S.flat=false; say(L.go,L.god) }
      else if(!S.asked&&Date.now()-S.t0>9000&&range()<1.2){ S.asked=true; say(L.ask,L.askd,[btn('y',L.yes,function(){ end('dead') }),btn('',L.no,start)]) }
    } else if(S.done==='lock'&&S.turned) end('both');
  } else if(!S.done&&Date.now()-S.t0>2600) end(coarse?'none':'desk');
  if(S.n||S.r){ if(!S.nt||Date.now()-S.nt>160){ S.nt=Date.now(); nb.hidden=false; var G=S.g||[null,null,null]; sA.textContent='x '+num(G[0])+'   y '+num(G[1])+'   z '+num(G[2])+'\n= '+(S.g?Math.hypot(G[0],G[1],G[2]).toFixed(1):'–')+' m/s²'; var R=S.r||{}; sG.textContent=S.r?('α '+num(R.alpha)+'   β '+num(R.beta)+'   γ '+num(R.gamma)+'\n'+(S.gy>20?L.gok:L.gtry)):L.gno } }
}
function end(k){
  S.done=k; host.classList.toggle('dead',k==='dead'||k==='none'); if(k==='dead'||k==='none'){ tu.style.transform='none'; bl.style.opacity=0 } else bl.style.opacity=1;
  var more=btn('',L.more,function(){ var h=document.getElementById('r-'+(k==='none'||k==='odd'?'dead':k)); if(h) h.scrollIntoView({behavior:'smooth',block:'start'}) }), again=btn('',L.again,start), hand=canLock()?btn('y',L.hand,byHand):null;
  if(k==='both') say(L.both,L.bothd,[more,again]);
  else if(k==='lock') say(L.lock,[inapp?L.inapp:L.lockd],[more,again]);
  else if(k==='dead') say(L.dead,L.deadd,[hand,more,again]);
  else if(k==='none') say(L.none,[L.noned,inapp?L.inapp:null],[hand,more,again]);
  else if(k==='odd') say(L.odd,f(L.oddd,loc(Math.hypot(S.g[0],S.g[1],S.g[2]))),[hand,more,again]);
  else { say(L.desk,L.deskd,[]); var q=el('img','qr'); q.src=B+'qr-'+(host.getAttribute('data-q')||'en')+'.svg'; q.alt=''; q.width=148; q.height=148; ms.appendChild(q) }
}
function start(){
  host.classList.remove('dead'); bl.style.opacity=1; sg.forEach(function(p){ p.classList.remove('on') }); tu.style.transform=''; S=null;
  var run=function(){ S=fresh(); window.removeEventListener('devicemotion',onM); window.addEventListener('devicemotion',onM); say(L.go,L.god); requestAnimationFrame(frame) };
  if(ios) DeviceMotionEvent.requestPermission().then(function(p){ if(p==='granted') run(); else say(L.deny,L.denyd,[btn('y',L.again,start)]) }).catch(function(){ say(L.ready,L.readyd,[btn('y',L.start,start)]) });
  else { if(can) try{ DeviceMotionEvent.requestPermission().catch(function(){}) }catch(e){} setTimeout(run,30) }
}
function canLock(){ return !!(document.documentElement.requestFullscreen&&screen.orientation&&screen.orientation.lock&&coarse) }
function byHand(){
  var x=el('div'); x.id='rtx'; var im=img('t_walk','',560,381), t=el('b',null,L.handt), b=el('div','bt'), k=0, seq=['landscape-primary','portrait-secondary','landscape-secondary','portrait-primary'];
  function out(){ try{ screen.orientation.unlock() }catch(e){} document.removeEventListener('fullscreenchange',fs); if(document.fullscreenElement) document.exitFullscreen().catch(function(){}); if(x.parentNode) x.parentNode.removeChild(x) }
  function fs(){ if(!document.fullscreenElement) out() }
  function turn(){ var o=seq[k++%4]; screen.orientation.lock(o).catch(function(){ if(k<8&&o==='portrait-secondary') turn(); else t.textContent=L.handn }) }
  b.appendChild(btn('y',L.turn,turn)); b.appendChild(btn('',L.out,out)); x.appendChild(im); x.appendChild(t); x.appendChild(b); document.body.appendChild(x);
  document.documentElement.requestFullscreen().then(function(){ document.addEventListener('fullscreenchange',fs); turn() }).catch(function(){ t.textContent=L.handn });
}
if(ios||!coarse&&!('ondevicemotion' in window)){ if(ios) say(L.ready,L.readyd,[btn('y',L.start,start)]); else { S=fresh(); end('desk'); S=null } } else start();
document.addEventListener('visibilitychange',function(){ if(S&&!S.done&&!document.hidden) S.t0=Date.now() });
})();
