/* Ditail Labs — touch screen test. Touches are read inside this page only; nothing is sent anywhere. */
(function(){
var host=document.getElementById('tt'); if(!host) return;
var L=JSON.parse(host.getAttribute('data-t')), B='/assets/touch/', X=null, last=null;
function f(s){ var a=arguments; return s.replace(/\{(\d)\}/g,function(m,i){ return a[+i+1] }) }
function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e }
function img(n,c){ var i=el('img',c); i.src=B+n+'.webp'; i.alt=''; i.draggable=false; return i }
function btn(c,x,fn){ var b=el('button',c); b.type='button'; if(x!=null) b.textContent=x; b.onclick=fn; return b }
var css='#tt{margin:18px 0;color:#fff;-webkit-tap-highlight-color:transparent}#tt *{box-sizing:border-box}#tt button,#ttx button{font:inherit;color:inherit;cursor:pointer;border:0;margin:0}#tt button:focus-visible{outline:3px solid #ffd23f;outline-offset:3px}'+
'#tt .he{position:relative;overflow:hidden;border-radius:28px;background:radial-gradient(120% 90% at 78% 12%,#3a43a0,#20265c 55%,#171b44);padding:22px 18px 18px;isolation:isolate}'+
'#tt .sc{position:relative;height:clamp(150px,38vw,210px);margin:-4px -18px 8px;pointer-events:none}#tt .sc img{position:absolute;height:auto}#tt .sc .tu{width:clamp(170px,42vw,240px);right:14px;bottom:0}#tt .sc .g1{width:clamp(74px,18vw,106px);left:26px;top:12px;animation:ttg 4.2s ease-in-out infinite}#tt .sc .g2{width:clamp(56px,14vw,84px);left:32%;top:46%;animation:ttg 5s ease-in-out -1.8s infinite}@keyframes ttg{50%{transform:translateY(-10px) rotate(-4deg)}}'+
'#tt .go{display:grid;gap:10px}#tt .go button{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;text-align:start;border-radius:22px;padding:16px 18px;background:rgba(255,255,255,.1);min-height:78px}#tt .go button:first-child{background:#ffd23f;color:#10122b}#tt .go b{display:block;font-size:20px;font-weight:800;line-height:1.25;letter-spacing:-.01em}#tt .go span{display:block;font-size:15px;line-height:1.45;font-weight:500;margin-top:4px;opacity:.92}@media (min-width:640px){#tt .go{grid-template-columns:repeat(3,1fr)}}'+
'#tt .no{margin:12px 4px 0;font-size:14px;line-height:1.5;opacity:.86}'+
'#tt .rs{display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:center;margin-bottom:16px}#tt .rs canvas{border-radius:16px;border:3px solid rgba(255,255,255,.85);display:block;background:#171b44}#tt .rs b{display:block;font-size:clamp(23px,6vw,32px);line-height:1.2;font-weight:800;letter-spacing:-.02em;text-wrap:balance}#tt .rs p{margin:8px 0 0;font-size:15px;line-height:1.5;opacity:.92}#tt .rs .im{width:96px;height:auto;margin-bottom:8px;display:block}'+
'#tt .bt{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}#tt .bt button{border-radius:999px;min-height:50px;padding:0 20px;font-weight:700;font-size:16px;background:rgba(255,255,255,.14)}#tt .bt button.y{background:#ffd23f;color:#10122b}'+
'#ttx{position:fixed;inset:0;z-index:2147483000;background:#171b44;color:#fff;touch-action:none;overscroll-behavior:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overflow:hidden;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif}#ttx canvas{position:absolute;inset:0;width:100%;height:100%}#ttx img{pointer-events:none;-webkit-user-drag:none}'+
'#ttx .pl{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:10px;transition:opacity .2s;z-index:5}#ttx .pl.of{opacity:0;pointer-events:none}#ttx .pl span{background:rgba(16,18,43,.78);border-radius:999px;padding:7px 16px;font-weight:700;font-size:16px;white-space:nowrap}#ttx .en{background:#ffd23f;color:#10122b;border-radius:999px;min-height:56px;padding:0 28px;font-weight:800;font-size:18px;white-space:nowrap;position:relative;overflow:hidden}#ttx .en i{position:absolute;inset:0 auto 0 0;width:0;background:#ff9d2e;z-index:0}#ttx .en.h i{width:100%;transition:width 1s linear}#ttx .en em{font-style:normal;position:relative;z-index:1}'+
'#ttx .ms{position:absolute;left:20px;right:20px;top:13%;text-align:center;pointer-events:none;z-index:4}#ttx .ms b{display:block;font-size:clamp(24px,6.6vw,38px);line-height:1.22;font-weight:800;letter-spacing:-.02em;text-wrap:balance}#ttx .ms u{text-decoration:none;display:block;font-weight:800;font-size:clamp(64px,20vw,120px);line-height:1.1;font-variant-numeric:tabular-nums;letter-spacing:-.03em}#ttx .ms p{margin:8px 0 0;font-size:17px;line-height:1.45;opacity:.9}'+
'#ttx .tu{position:absolute;width:min(46vw,250px);left:50%;bottom:7%;transform:translateX(-50%);height:auto}#ttx .gh{position:absolute;width:104px;height:auto;z-index:3;animation:ttp .32s cubic-bezier(.2,.9,.3,1.4) both}@keyframes ttp{from{opacity:0;scale:.3}}#ttx .rp{position:absolute;width:16px;height:16px;margin:-8px;border-radius:50%;background:#ff5a4d;box-shadow:0 0 0 7px rgba(255,90,77,.3);z-index:2}#ttx .fg{position:absolute;width:104px;height:104px;margin:-52px;border-radius:50%;border:4px solid #ffd23f;background:rgba(255,210,63,.2);display:grid;place-items:center;font-weight:800;font-size:24px;pointer-events:none}'+
'@media (prefers-reduced-motion:reduce){#tt .sc img{animation:none!important}#ttx .gh{animation:none}}';
var ss=el('style'); ss.textContent=css; document.head.appendChild(ss);

function home(){ host.textContent=''; var h=el('div','he'); if(last) h.appendChild(result()); else { var s=el('div','sc'); s.appendChild(img('g_poke','g1')); s.appendChild(img('g_flee','g2')); s.appendChild(img('t_alarm','tu')); h.appendChild(s) }
  var g=el('div','go'); [['paint',L.paint,L.paintd],['ghost',L.ghost,L.ghostd],['multi',L.multi,L.multid]].forEach(function(x){ var b=btn('',null,function(){ open(x[0]) }); b.appendChild(el('b','',x[1])); b.appendChild(el('span','',x[2])); g.appendChild(b) }); h.appendChild(g);
  h.appendChild(el('p','no',navigator.maxTouchPoints>0? L.safe : L.notouch)); host.appendChild(h) }

function result(){ var r=last, w=el('div'), a=el('div','rs'), c=picture(r,Math.min(150,innerWidth*.34)); a.appendChild(c); var t=el('div'), good=r.kind==='paint'? !r.left.length : r.kind==='ghost'? !r.hits.length : true; t.appendChild(img(r.kind==='multi'? 't_look' : good? 't_nap' : 'g_poke','im'));
  var head=r.kind==='paint'? (good? L.ok : f(L.bad,r.left.length)) : r.kind==='ghost'? (good? f(L.g0,clock(r.ms)) : f(L.g1,r.hits.length)) : f(L.m1,r.max); var b=el('b','',head); b.setAttribute('role','status'); t.appendChild(b); if(!good) t.appendChild(el('p','',r.kind==='paint'? L.badm : L.gm)); a.appendChild(t); w.appendChild(a);
  var k=el('div','bt'); k.appendChild(btn('y',L.again,function(){ open(r.kind) })); if(r.kind!=='multi') k.appendChild(btn('',L.save,function(){ share(r,head) })); w.appendChild(k); return w }
function clock(ms){ var s=Math.round(ms/1000); return Math.floor(s/60)+':'+('0'+s%60).slice(-2) }

/* the phone seen from the front: cells left blank, or the places that pressed themselves */
function picture(r,w){ var d=2, c=el('canvas'), h=w*r.h/r.w; if(h>w*2.3) h=w*2.3; if(h<w*.5) h=w*.5; c.width=w*d; c.height=h*d; c.style.width=w+'px'; c.style.height=h+'px'; var x=c.getContext('2d'), W=c.width, H=c.height; x.fillStyle='#171b44'; x.fillRect(0,0,W,H);
  if(r.kind==='paint'){ var cw=W/r.cols, ch=H/r.rows; x.fillStyle='#3fcf8e'; x.fillRect(0,0,W,H); x.fillStyle='rgba(23,27,68,.35)'; for(var i=1;i<r.cols;i++) x.fillRect(Math.round(i*cw),0,1,H); for(i=1;i<r.rows;i++) x.fillRect(0,Math.round(i*ch),W,1); x.fillStyle='#ff4b3e'; r.left.forEach(function(k){ x.fillRect(Math.floor(k%r.cols*cw),Math.floor(Math.floor(k/r.cols)*ch),Math.ceil(cw),Math.ceil(ch)) }) }
  else if(r.kind==='ghost') r.hits.forEach(function(p){ x.fillStyle='rgba(255,90,77,.32)'; x.beginPath(); x.arc(p.x/r.w*W,p.y/r.h*H,W*.085,0,7); x.fill(); x.fillStyle='#ff5a4d'; x.beginPath(); x.arc(p.x/r.w*W,p.y/r.h*H,W*.036,0,7); x.fill() });
  else { x.fillStyle='#ffd23f'; x.font='800 '+W*.42+'px system-ui,sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(r.max,W/2,H/2) } return c }
function share(r,head){ var p=picture(r,300), c=el('canvas'), W=900, H=p.height*1.1+330; c.width=W; c.height=H; var x=c.getContext('2d'); x.fillStyle='#20265c'; x.fillRect(0,0,W,H); x.fillStyle='#fff'; x.textAlign='center'; var z=50; do { x.font='800 '+z+'px system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif'; z-=2 } while(x.measureText(head).width>W-90&&z>20); x.fillText(head,W/2,104); var pw=p.width*1.1, ph=p.height*1.1; x.drawImage(p,(W-pw)/2,160,pw,ph); x.lineWidth=6; x.strokeStyle='#fff'; x.strokeRect((W-pw)/2,160,pw,ph); x.font='500 26px system-ui,sans-serif'; x.fillStyle='rgba(255,255,255,.8)'; x.fillText(new Date().toLocaleString()+'  ·  ditailgptwork.github.io/touch-test',W/2,H-62);
  c.toBlob(function(b){ var file; try{ file=new File([b],'touch-test.png',{type:'image/png'}) }catch(e){} if(file&&navigator.maxTouchPoints>0&&navigator.canShare&&navigator.canShare({files:[file]})) navigator.share({files:[file]}).catch(function(){}); else { var a=el('a'); a.href=URL.createObjectURL(b); a.download='touch-test.png'; a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href) },4000) } },'image/png') }

function open(kind){ if(X) return; var r=el('div'); r.id='ttx'; document.body.appendChild(r); X={r:r,kind:kind,off:[]}; document.documentElement.style.overflow='hidden'; try{ history.pushState({tt:1},'') }catch(e){}
  var start=function(){ if(X&&X.r===r&&!X.on){ X.on=1; ({paint:paint,ghost:ghost,multi:multi})[kind](r) } };
  if(r.requestFullscreen) r.requestFullscreen({navigationUI:'hide'}).then(function(){ setTimeout(start,380) },start); else start(); setTimeout(start,1200);
  if(navigator.wakeLock) navigator.wakeLock.request('screen').then(function(w){ if(X) X.wake=w; else w.release() },function(){});
  r.addEventListener('contextmenu',function(e){ e.preventDefault() }); r.addEventListener('touchstart',function(e){ if(e.cancelable&&!e.target.closest('button')) e.preventDefault() },{passive:false}) }
function done(res,back){ if(!X) return; var x=X; X=null; x.off.forEach(function(q){ q() }); if(x.wake) x.wake.release(); if(document.fullscreenElement) document.exitFullscreen().catch(function(){}); x.r.remove(); document.documentElement.style.overflow=''; if(res) last=res; if(!back) try{ if(history.state&&history.state.tt) history.back() }catch(e){} home(); host.scrollIntoView({block:'start'}); scrollBy(0,-10) }
addEventListener('popstate',function(){ if(X) done(X.res? X.res() : null,true) });
document.addEventListener('fullscreenchange',function(){ if(X&&X.on&&!document.fullscreenElement&&X.full) done(X.res? X.res() : null); if(X) X.full=!!document.fullscreenElement });

function sized(r,redraw){ var t; var h=function(){ clearTimeout(t); t=setTimeout(redraw,160) }; addEventListener('resize',h); X.off.push(function(){ removeEventListener('resize',h) }); redraw() }
function pill(r,label,fn){ var p=el('div','pl of'), s=el('span'), b=btn('en',null,fn? function(e){ if(!e.detail) fn() } : null), dn=0; if(fn){ b.onpointerdown=function(){ dn=1 }; b.onpointerup=function(){ if(dn){ dn=0; setTimeout(fn,30) } }; b.onpointercancel=b.onpointerleave=function(){ dn=0 } } b.appendChild(el('em','',label)); p.appendChild(s); p.appendChild(b); r.appendChild(p); p.s=s; p.b=b; return p }

/* 1. rub out every cell */
function paint(r){ var art=el('canvas'), cov=el('canvas'), a, c, W, H, cols, rows, got, left, pos={}, idle; r.appendChild(art); r.appendChild(cov); var p=pill(r,L.end,function(){ done(X.res()) }), nap=new Image(); nap.src=B+'t_nap.webp'; nap.onload=function(){ paper() };
  X.res=function(){ var l=[]; for(var i=0;i<cols*rows;i++) if(!got[i]) l.push(i); return {kind:'paint',w:W,h:H,cols:cols,rows:rows,left:l} };
  function paper(){ if(!a) return; var g=a.createLinearGradient(0,0,W,H); g.addColorStop(0,'#ffd23f'); g.addColorStop(.5,'#ff8f6b'); g.addColorStop(1,'#8d6bff'); a.fillStyle=g; a.fillRect(0,0,W,H); if(nap.naturalWidth){ var w=Math.min(W*.8,H*.62), h=w*nap.naturalHeight/nap.naturalWidth; a.drawImage(nap,(W-w)/2,(H-h)/2,w,h) } }
  function lay(){ W=r.clientWidth; H=r.clientHeight; var d=Math.min(2,devicePixelRatio||1); [art,cov].forEach(function(k){ k.width=W*d; k.height=H*d }); a=art.getContext('2d'); c=cov.getContext('2d'); a.scale(d,d); c.scale(d,d); paper(); var s=Math.max(38,Math.min(56,Math.min(W,H)/8.5)); cols=Math.round(W/s); rows=Math.round(H/s); got=new Uint8Array(cols*rows); left=cols*rows; for(var y=0;y<rows;y++) for(var x=0;x<cols;x++) cell(x,y); say() }
  function cell(x,y){ var w=W/cols,h=H/rows; c.fillStyle='#171b44'; c.fillRect(x*w,y*h,w+1,h+1); c.fillStyle='#2b3272'; c.beginPath(); if(c.roundRect) c.roundRect(x*w+2,y*h+2,w-4,h-4,8); else c.rect(x*w+2,y*h+2,w-4,h-4); c.fill() }
  function say(){ p.s.textContent=f(L.left,left) }
  function hit(px,py){ var x=Math.min(cols-1,Math.max(0,Math.floor(px/W*cols))), y=Math.min(rows-1,Math.max(0,Math.floor(py/H*rows))), k=y*cols+x; if(got[k]) return; got[k]=1; left--; c.clearRect(x*W/cols-.5,y*H/rows-.5,W/cols+1,H/rows+1); if(!left){ say(); if(navigator.vibrate) navigator.vibrate([40,60,90]); setTimeout(function(){ if(X&&X.r===r) done(X.res()) },1100) } }
  function wake(){ p.classList.add('of'); clearTimeout(idle); idle=setTimeout(function(){ say(); if(left) p.classList.remove('of') },900) }
  function line(q,e){ var dx=e.clientX-q[0], dy=e.clientY-q[1], n=Math.hypot(dx,dy); if(n<70) for(var i=8;i<n;i+=8) hit(q[0]+dx*i/n,q[1]+dy*i/n); hit(e.clientX,e.clientY) }
  r.onpointerdown=function(e){ if(e.target.closest('button')) return; try{ r.setPointerCapture(e.pointerId) }catch(x){} pos[e.pointerId]=[e.clientX,e.clientY]; hit(e.clientX,e.clientY); wake() };
  r.onpointermove=function(e){ if(!pos[e.pointerId]) return; var l=e.getCoalescedEvents? e.getCoalescedEvents() : [e]; if(!l.length) l=[e]; l.forEach(function(v){ line(pos[e.pointerId],v); pos[e.pointerId]=[v.clientX,v.clientY] }); wake() };
  r.onpointerup=r.onpointercancel=function(e){ if(!pos[e.pointerId]) return; delete pos[e.pointerId]; wake() };
  X.off.push(function(){ clearTimeout(idle) }); sized(r,lay); wake() }

/* 2. hands off: whatever presses now is a ghost */
function ghost(r){ var hits=[], t0=0, m=el('div','ms'), b=el('b','',L.ready), u=el('u','','3'), q=el('p','',L.readyd), tu=img('t_look','tu'), tick, hold; m.appendChild(b); m.appendChild(u); m.appendChild(q); r.appendChild(m); r.appendChild(tu);
  X.res=function(){ return t0? {kind:'ghost',w:r.clientWidth,h:r.clientHeight,hits:hits,ms:Date.now()-t0} : null };
  var p=pill(r,L.hold,null); p.s.style.display='none'; p.b.appendChild(el('i')); var n=3;
  var cd=setInterval(function(){ n--; if(n>0) u.textContent=n; else { clearInterval(cd); t0=Date.now(); b.textContent=L.run; q.textContent=L.rund; p.classList.remove('of'); u.textContent='0:00'; tick=setInterval(function(){ u.textContent=clock(Date.now()-t0) },500) } },1000);
  X.off.push(function(){ clearInterval(cd); clearInterval(tick); clearTimeout(hold) });
  r.onpointerdown=function(e){ if(!t0) return; if(e.target.closest('.en')){ p.b.classList.add('h'); clearTimeout(hold); hold=setTimeout(function(){ done(X.res()) },1000); return }
    var x=e.clientX, y=e.clientY; hits.push({x:x,y:y,t:Date.now()-t0}); q.textContent=f(L.g1,hits.length); if(hits.length===1) tu.src=B+'t_alarm.webp'; if(navigator.vibrate) navigator.vibrate(30); var d=el('div','rp'); d.style.left=x+'px'; d.style.top=y+'px'; r.appendChild(d); if(r.querySelectorAll('.gh').length<14){ var g=img('g_poke','gh'), right=x>r.clientWidth/2; g.style.left=(right? x-106 : x+2)+'px'; g.style.top=(y-42)+'px'; if(right) g.style.transform='scaleX(-1)'; r.appendChild(g) } };
  r.onpointerup=r.onpointercancel=function(){ p.b.classList.remove('h'); clearTimeout(hold) } }

/* 3. how many fingers at once */
function multi(r){ var on={}, max=0, m=el('div','ms'), b=el('b','',L.put), u=el('u','','0'), q=el('p',''); m.appendChild(b); m.appendChild(u); m.appendChild(q); r.appendChild(m); var p=pill(r,L.end,function(){ done(X.res()) }); p.s.style.display='none'; p.style.top='88%'; p.classList.remove('of'); X.res=function(){ return max? {kind:'multi',w:r.clientWidth,h:r.clientHeight,max:max} : null };
  function show(){ var k=Object.keys(on).length; if(k>max){ max=k; q.textContent=f(L.m1,max) } u.textContent=k; Object.keys(on).forEach(function(i,j){ on[i].textContent=j+1 }) }
  r.onpointerdown=function(e){ if(e.target.closest('button')) return; try{ r.setPointerCapture(e.pointerId) }catch(x){} var d=el('div','fg'); d.style.left=e.clientX+'px'; d.style.top=e.clientY+'px'; r.appendChild(d); on[e.pointerId]=d; show() };
  r.onpointermove=function(e){ var d=on[e.pointerId]; if(d){ d.style.left=e.clientX+'px'; d.style.top=e.clientY+'px' } };
  r.onpointerup=r.onpointercancel=function(e){ var d=on[e.pointerId]; if(d){ d.remove(); delete on[e.pointerId]; show() } } }

host.style.minHeight=''; home();
})();
