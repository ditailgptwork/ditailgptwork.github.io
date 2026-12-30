/* Ditail Labs — trace a picture from the screen. The picture is opened inside this page only; nothing is sent anywhere. */
(function(){
var host=document.getElementById('tr'); if(!host) return;
var L=JSON.parse(host.getAttribute('data-t'));
var css='#tr{background:var(--card);border-radius:24px;padding:26px 18px;text-align:center;margin:18px 0}#tr.over{outline:3px dashed #2f4fee}'+
'#tr .b,#trx .b{box-sizing:border-box;font:700 17px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;border:0;border-radius:999px;min-height:56px;padding:12px 26px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;margin:6px;text-align:center}'+
'#tr .y{background:#ffd23f;color:#10207a}#tr .w{background:var(--bg);color:var(--fg);border:1px solid var(--line)}#tr input{position:absolute;width:1px;height:1px;opacity:0}#tr .s{color:var(--mut);font-size:.92rem;margin:.6em 0 0}'+
'#trx{position:fixed;inset:0;z-index:2147483000;background:#fff;touch-action:none;overscroll-behavior:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overflow:hidden;color:#10207a}'+
'#trx .wr{position:absolute;left:50%;top:50%;transform-origin:0 0;pointer-events:none}#trx .wr>*{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;pointer-events:none;-webkit-user-drag:none}#trx .wr canvas,#trx .wr svg{display:none}#trx.line .wr canvas{display:block}#trx.line .wr img{visibility:hidden}#trx.grid .wr svg{display:block}'+
'#trx .g{position:absolute;inset:0;pointer-events:none;display:none}#trx.grid.white .g{display:block}'+
'#trx .h{position:absolute;left:72px;right:12px;top:14px;background:#eef2ff;border-radius:20px;padding:11px 14px;font:500 15px/1.35 system-ui,sans-serif;text-align:center}'+
'#trx .x{position:absolute;left:10px;top:10px;width:50px;height:50px;border:0;border-radius:50%;background:#eef2ff;color:#10207a;font:700 24px/50px system-ui;padding:0;cursor:pointer}'+
'#trx .t{position:absolute;left:12px;right:12px;bottom:14px;background:#10207a;border-radius:28px;padding:10px;display:flex;flex-wrap:wrap;gap:8px;max-width:620px;margin:0 auto}'+
'#trx .t .b{flex:1 1 40%;margin:0;padding:8px 6px;min-height:52px;font-size:15px;background:#34418f;color:#fff}#trx .t .on{background:#ffd23f;color:#10207a}#trx .t .ice{flex:1 1 100%;min-height:58px;font-size:19px;background:#ffd23f;color:#10207a}'+
'#trx .p{position:absolute;right:12px;top:12px;width:56px;height:56px;border:0;border-radius:50%;background:#10207a;opacity:.32;display:none;padding:0;cursor:pointer}#trx .p.on{opacity:1}'+
'#trx .n{position:absolute;left:50%;bottom:44px;transform:translateX(-50%);background:#10207a;color:#fff;border-radius:22px;padding:12px 20px;font:700 15px/1.3 system-ui,sans-serif;opacity:0;transition:opacity .4s;pointer-events:none;width:max-content;max-width:86vw;text-align:center}'+
'#trx.ice .h,#trx.ice .x,#trx.ice .t{display:none}#trx.ice .p{display:block}#trx.white .flip,#trx.white .ln{display:none}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e; }
var inp=el('input'); inp.type='file'; inp.accept='image/*'; inp.id='trf';
var pick=el('label','b y',L.pick); pick.htmlFor='trf'; pick.tabIndex=0;
pick.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); inp.click(); } });
var white=el('button','b w',L.white); white.type='button';
host.appendChild(inp); host.appendChild(pick); host.appendChild(white); host.appendChild(el('p','s',L.safe));
var box,img,wr,url,P={x:0,y:0,s:1,r:0,m:1,w:0},nat={w:1,h:1},ice=false,lock=null,held=null,note,pad,ring,t0=0,isWhite=false;
function put(){ if(!wr) return; wr.style.transform='translate('+P.x+'px,'+P.y+'px) rotate('+P.r+'deg) scale('+(P.s*P.m)+','+P.s+') translate('+(-nat.w/2)+'px,'+(-nat.h/2)+'px)'; }
function fit(){ var k=Math.min(innerWidth/nat.w,innerHeight/nat.h); P={x:0,y:0,s:k,r:0,m:1,w:0}; put(); }
function open(src){
  shut(); isWhite=!src; box=el('div'); box.id='trx'; if(isWhite) box.className='white';
  if(src){ img=new Image(); img.alt=''; img.onload=function(){ nat={w:img.naturalWidth,h:img.naturalHeight}; wr.style.width=nat.w+'px'; wr.style.height=nat.h+'px'; wr.appendChild(rules()); fit(); }; img.onerror=function(){ shut(); alertBox(L.bad); }; img.src=src; wr=el('div','wr'); wr.appendChild(img); box.appendChild(wr); } else img=wr=null;
  var g=el('canvas','g'); box.appendChild(g);
  var x=el('button','x','\u00d7'); x.type='button'; x.setAttribute('aria-label',L.close); x.onclick=leave; box.appendChild(x);
  if(src) box.appendChild(el('div','h',L.fit));
  var t=el('div','t'); var a=el('label','b',L.pick); a.htmlFor='trf'; t.appendChild(a);
  var ln=el('button','b ln',L.line); ln.type='button'; ln.onclick=function(){ var on=!box.classList.contains('line'); if(on&&!wr.querySelector('canvas')){ var c=draw(); if(!c) return; wr.insertBefore(c,wr.querySelector('svg')); } box.classList.toggle('line',on); ln.classList.toggle('on',on); ln.setAttribute('aria-pressed',on); }; t.appendChild(ln);
  var gr=el('button','b',L.grid); gr.type='button'; gr.onclick=function(){ var on=box.classList.toggle('grid'); gr.classList.toggle('on',on); gr.setAttribute('aria-pressed',on); if(!wr) lines(g); }; t.appendChild(gr);
  var fl=el('button','b flip',L.flip); fl.type='button'; fl.onclick=function(){ P.m=-P.m; fl.classList.toggle('on',P.m<0); fl.setAttribute('aria-pressed',P.m<0); put(); }; t.appendChild(fl);
  var fr=el('button','b ice',L.ice); fr.type='button'; fr.onclick=freeze; t.appendChild(fr); box.appendChild(t);
  pad=el('button','p'); pad.type='button'; pad.setAttribute('aria-label',L.out);
  pad.innerHTML='<svg viewBox="0 0 56 56" width="56" height="56"><path fill="#fff" d="M20 26v-4a8 8 0 0 1 16 0v4h1a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3zm3.4 0h9.2v-4a4.6 4.6 0 0 0-9.2 0z"/><circle class="k" cx="28" cy="28" r="25" fill="none" stroke="#ffd23f" stroke-width="4" stroke-dasharray="0 158" transform="rotate(-90 28 28)" stroke-linecap="round"/></svg>';
  ring=pad.querySelector('.k'); pad.addEventListener('pointerdown',function(e){ e.preventDefault(); e.stopPropagation(); hold(true); }); ['pointerup','pointercancel','pointerleave'].forEach(function(n){ pad.addEventListener(n,function(){ hold(false); }); });
  pad.addEventListener('click',function(e){ if(e.detail===0) thaw(); }); // 화면 읽기 도구와 자판
  box.appendChild(pad); note=el('div','n'); note.setAttribute('role','status'); box.appendChild(note);
  hand(box); document.body.appendChild(box); document.documentElement.style.overflow='hidden';
  if(!(history.state&&history.state.tr)) try{ history.pushState({tr:1},''); }catch(e){}
}
function lines(c){ var w=innerWidth,h=innerHeight,q=devicePixelRatio||1; c.width=w*q; c.height=h*q; c.style.width=w+'px'; c.style.height=h+'px'; var k=c.getContext('2d'); k.scale(q,q); k.strokeStyle='rgba(242,80,59,.45)'; k.lineWidth=1; var s=Math.min(w,h)/6,i; for(i=w/2%s;i<w;i+=s){ k.beginPath(); k.moveTo(i,0); k.lineTo(i,h); k.stroke(); } for(i=h/2%s;i<h;i+=s){ k.beginPath(); k.moveTo(0,i); k.lineTo(w,i); k.stroke(); } }
/* 그림에 붙어 같이 움직이는 격자 */
function rules(){ var n='http://www.w3.org/2000/svg',v=document.createElementNS(n,'svg'),q=document.createElementNS(n,'path'),w=nat.w,h=nat.h,s=Math.min(w,h)/6,d='',i; for(i=w/2%s;i<=w+.5;i+=s) d+='M'+i+' 0V'+h; for(i=h/2%s;i<=h+.5;i+=s) d+='M0 '+i+'H'+w; v.setAttribute('viewBox','0 0 '+w+' '+h); v.setAttribute('preserveAspectRatio','none'); q.setAttribute('d',d); q.setAttribute('stroke','rgba(242,80,59,.6)'); q.setAttribute('stroke-width','1.2'); q.setAttribute('fill','none'); q.setAttribute('vector-effect','non-scaling-stroke'); v.appendChild(q); return v; }
/* 사진 → 선 그림: 빨강·초록·파랑마다 둘레보다 어두운 곳만 남기고 잔풀 같은 부스러기는 지운다. 이 기기 안에서만 계산한다 */
function draw(){ try{ var m=Math.max(nat.w,nat.h),k=m/Math.min(1700,Math.max(1200,m)),w=Math.round(nat.w/k),h=Math.round(nat.h/k),c=el('canvas'); c.width=w; c.height=h; var x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,w,h); x.drawImage(img,0,0,w,h); var D=x.getImageData(0,0,w,h); D.data.set(core(D.data,w,h,3)); x.putImageData(D,0,0); return c; }catch(e){ return null; } }
function core(p,w,h,lv){
  var A=[[4,100,1100,10,10,228],[3,120,2200,9,9,228],[2,150,4200,8,8,228],[1,170,8000,7,7,228],[1,200,40000,6,7,215]][lv-1],n=w*h,M=Math.max(w,h),R=Math.max(3,M/A[1]|0),v=new Uint8Array(n).fill(255),g=new Int32Array(n),t=new Int32Array(n),f=new Int32Array(n),s=new Int32Array(n),i,j,z,q,top=255-A[4];
  for(z=0;z<3;z++){ for(i=0,j=z;i<n;i++,j+=4) g[i]=p[j]; blur(g,t,f,A[0]); if(A[0]>1) blur(f,t,f,A[0]); blur(g,t,s,R); blur(s,t,s,R); for(i=0;i<n;i++){ q=255-Math.max(0,Math.min(255,(top-((f[i]+20)*255/(s[i]+20)|0))*A[3])); if(q<v[i]) v[i]=q; } }
  sweep(M*M/A[2]|0,A[5],t,g); var o=new Uint8ClampedArray(n*4); for(i=0,j=0;i<n;i++,j+=4){ o[j]=o[j+1]=o[j+2]=v[i]; o[j+3]=255; } return o;
  function blur(a,t,o,r){ var m=2*r+1,x,y,i,s,q; for(y=0;y<h;y++){ q=y*w; s=a[q]*(r+1); for(i=1;i<=r;i++) s+=a[q+Math.min(i,w-1)]; for(x=0;x<w;x++){ t[q+x]=s/m|0; s+=a[q+Math.min(x+r+1,w-1)]-a[q+Math.max(x-r,0)]; } } for(x=0;x<w;x++){ s=t[x]*(r+1); for(i=1;i<=r;i++) s+=t[Math.min(i,h-1)*w+x]; for(y=0;y<h;y++){ o[y*w+x]=s/m|0; s+=t[Math.min(y+r+1,h-1)*w+x]-t[Math.max(y-r,0)*w+x]; } } }
  /* 이어진 덩어리의 넓이를 재서 작은 것을 지우고, 남은 선에 붙은 가장자리만 남긴다 */
  function sweep(least,T,id,st){ var next=0,keep=[false],i,p,q,x,y,xx,yy,top,size; id.fill(0); for(i=0;i<n;i++) if(!id[i]&&v[i]<T){ next++; top=0; size=0; st[top++]=i; id[i]=next; while(top){ p=st[--top]; size++; x=p%w; y=p/w|0; for(yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++) for(xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++){ q=yy*w+xx; if(!id[q]&&v[q]<T){ id[q]=next; st[top++]=q; } } } keep[next]=size>=least; }
    for(i=0;i<n;i++) if(v[i]<255&&!keep[id[i]]){ if(!id[i]){ x=i%w; y=i/w|0; if(x>0&&keep[id[i-1]]||x<w-1&&keep[id[i+1]]||y>0&&keep[id[i-w]]||y<h-1&&keep[id[i+w]]||x>1&&keep[id[i-2]]||x<w-2&&keep[id[i+2]]||y>1&&keep[id[i-2*w]]||y<h-2&&keep[id[i+2*w]]) continue; } v[i]=255; } }
}
function hand(b){
  var f=new Map(),o=null,tw=0;
  function read(){ var a=Array.from(f.values()).slice(0,2),n=a.length; if(!n) return null; var r={n:n,x:a.reduce(function(s,p){return s+p[0]},0)/n,y:a.reduce(function(s,p){return s+p[1]},0)/n}; if(n===2){ var dx=a[1][0]-a[0][0],dy=a[1][1]-a[0][1]; r.d=Math.hypot(dx,dy); r.a=Math.atan2(dy,dx)*180/Math.PI; } return r; }
  b.addEventListener('pointerdown',function(e){ if(ice||e.target.closest('button,label')) return; f.set(e.pointerId,[e.clientX,e.clientY]); o=read(); tw=0; try{ b.setPointerCapture(e.pointerId); }catch(_){} });
  b.addEventListener('pointermove',function(e){ if(ice||!f.has(e.pointerId)) return; f.set(e.pointerId,[e.clientX,e.clientY]); var c=read(); if(o&&c&&o.n===c.n){ var cx=innerWidth/2,cy=innerHeight/2,gx=P.x,gy=P.y;
      if(c.n===2&&o.d>8){ var k=Math.max(.02,Math.min(40,P.s*c.d/o.d))/P.s,a=c.a-o.a; if(a>180)a-=360; if(a<-180)a+=360; tw+=a; if(Math.abs(tw)<9) a=0; P.w=(P.w||0)+a; var nr=Math.round(P.w/90)*90,to=Math.abs(P.w-nr)<4?nr:P.w; a=to-P.r; var r=a*Math.PI/180,dx=(gx-(o.x-cx))*k,dy=(gy-(o.y-cy))*k; gx=(o.x-cx)+dx*Math.cos(r)-dy*Math.sin(r); gy=(o.y-cy)+dx*Math.sin(r)+dy*Math.cos(r); P.s*=k; P.r=to; }
      P.x=gx+c.x-o.x; P.y=gy+c.y-o.y; put(); } o=c; });
  function up(e){ f.delete(e.pointerId); o=read(); } b.addEventListener('pointerup',up); b.addEventListener('pointercancel',up);
  b.addEventListener('wheel',function(e){ e.preventDefault(); if(ice) return; if(e.shiftKey){ P.r+=(e.deltaY||e.deltaX)>0?2:-2; P.w=P.r; } else P.s*=e.deltaY>0?.95:1.05; put(); },{passive:false});
  ['touchmove','gesturestart','gesturechange','contextmenu','dblclick','selectstart'].forEach(function(n){ b.addEventListener(n,function(e){ if(e.cancelable) e.preventDefault(); },{passive:false}); });
  b.addEventListener('touchstart',function(e){ if(ice&&!e.target.closest('.p')&&e.cancelable) e.preventDefault(); },{passive:false});
}
function say(x){ note.textContent=x; note.style.opacity=1; clearTimeout(note._t); note._t=setTimeout(function(){ if(note) note.style.opacity=0; },2800); }
function awake(){ if('wakeLock' in navigator) navigator.wakeLock.request('screen').then(function(l){ lock=l; }).catch(function(){}); }
function freeze(){ ice=true; box.classList.add('ice'); say(L.out); awake(); var d=document.documentElement,f=d.requestFullscreen||d.webkitRequestFullscreen; if(f){ try{ var r=f.call(d,{navigationUI:'hide'}); if(r&&r.catch) r.catch(function(){}); }catch(e){} } }
function thaw(){ if(!ice) return; ice=false; hold(false); box.classList.remove('ice'); note.style.opacity=0; if(lock){ lock.release().catch(function(){}); lock=null; } if(document.fullscreenElement&&document.exitFullscreen) document.exitFullscreen().catch(function(){}); }
function hold(on){ clearInterval(held); held=null; if(!pad) return; pad.classList.toggle('on',on); ring.setAttribute('stroke-dasharray','0 158'); if(!on) return; t0=Date.now(); held=setInterval(function(){ var k=(Date.now()-t0)/2000; ring.setAttribute('stroke-dasharray',(157*Math.min(1,k))+' 158'); if(k>=1){ if(navigator.vibrate) navigator.vibrate(30); thaw(); } },40); }
function shut(){ if(!box) return; thaw(); ice=false; box.remove(); box=img=wr=pad=note=null; if(url){ URL.revokeObjectURL(url); url=null; } document.documentElement.style.overflow=''; }
function leave(){ shut(); if(history.state&&history.state.tr) history.back(); }
function alertBox(x){ var s=host.querySelector('.s'); s.textContent=x; }
function take(f){ if(!f||!/^image\//.test(f.type||'image/')) return; var u=URL.createObjectURL(f); open(u); url=u; }
inp.onchange=function(){ var f=inp.files[0]; inp.value=''; take(f); };
white.onclick=function(){ open(null); };
document.addEventListener('visibilitychange',function(){ if(ice&&document.visibilityState==='visible') awake(); });
addEventListener('popstate',function(){ if(!box) return; if(ice){ try{ history.pushState({tr:1},''); }catch(e){} say(L.out); } else shut(); });
addEventListener('keydown',function(e){ if(!box||e.key!=='Escape') return; if(ice) thaw(); else leave(); });
addEventListener('resize',function(){ if(box&&!wr&&box.classList.contains('grid')) lines(box.querySelector('.g')); });
['dragover','dragleave','drop'].forEach(function(n){ host.addEventListener(n,function(e){ e.preventDefault(); host.classList.toggle('over',n==='dragover'); if(n==='drop') take(e.dataTransfer.files[0]); }); });
addEventListener('paste',function(e){ var i=[].slice.call((e.clipboardData||{}).items||[]).filter(function(x){ return /^image\//.test(x.type); })[0]; if(i) take(i.getAsFile()); });
window.__trace={P:function(){return P},ice:function(){return ice},open:open};
/* 「사진 → 선 그림」 쪽에서 넘어온 그림. 읽자마자 지운다 */
try{ var given=sessionStorage.getItem('tr-img'); if(given){ sessionStorage.removeItem('tr-img'); if(/^data:image\/png/.test(given)) open(given); } }catch(e){}
})();
