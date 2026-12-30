/* Ditail Labs — photo to line drawing. The photo is opened inside this page only; nothing is sent anywhere. */
(function(){
var host=document.getElementById('pc'); if(!host) return;
var L=JSON.parse(host.getAttribute('data-t'));
var css='#pc{background:var(--card);border-radius:24px;padding:22px 18px;text-align:center;margin:18px 0}#pc.over{outline:3px dashed #2f4fee}'+
'#pc .b{box-sizing:border-box;font:700 17px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;border:0;border-radius:999px;min-height:56px;padding:12px 26px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;margin:6px;text-align:center;background:var(--bg);color:var(--fg);border:1px solid var(--line)}#pc .y{background:#ffd23f;color:#10207a;border-color:#ffd23f}#pc .b:disabled{opacity:.5}'+
'#pc input[type=file]{position:absolute;width:1px;height:1px;opacity:0}#pc .s{color:var(--mut);font-size:.92rem;margin:.6em 0 0}'+
'#pc .v{position:relative;margin:0 auto 14px;max-width:560px;border-radius:18px;overflow:hidden;background:#fff;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:pointer}#pc .v canvas,#pc .v img{display:block;width:100%;height:auto;pointer-events:none}#pc .v img{position:absolute;inset:0;opacity:0;transition:opacity .15s}#pc .v.o img{opacity:1}#pc .v.busy canvas{opacity:.35}'+
'#pc .r{display:flex;align-items:center;gap:12px;max-width:560px;margin:0 auto 10px;font:600 15px/1.2 system-ui,sans-serif;color:var(--fg)}#pc .r input{flex:1;height:36px;accent-color:#2f4fee;min-width:90px}'+
'#pc .d{display:flex;gap:10px;max-width:520px;margin:0 auto 14px}#pc .d img{flex:1 1 0;min-width:0;width:50%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:18px;background:#fff}'+
'#pcp{display:none}@media print{body.pcp>*{display:none!important}body.pcp>#pcp{display:block!important;position:static;margin:0;width:100%;height:96vh;object-fit:contain}body.pcp{margin:0!important;padding:0!important;background:#fff!important}@page{margin:8mm}}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e; }
function btn(x,f,c){ var b=el('button','b'+(c?' '+c:''),x); b.type='button'; b.onclick=f; return b; }
var inp=el('input'); inp.type='file'; inp.accept='image/*'; inp.id='pcf';
function pick(t,y){ var l=el('label','b'+(y?' y':''),t); l.htmlFor='pcf'; l.tabIndex=0; l.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); inp.click(); } }); return l; }
var start=el('div'),work=el('div'); work.hidden=true; host.appendChild(inp); host.appendChild(start); host.appendChild(work);
var pair=el('div','d'); [['/assets/pc-photo.jpg',L.a1],['/assets/pc-lines.png',L.a2]].forEach(function(q){ var i=new Image(); i.src=q[0]; i.alt=q[1]; i.width=480; i.height=480; pair.appendChild(i); }); start.appendChild(pair);
start.appendChild(pick(L.pick,1)); start.appendChild(btn(L.sample,function(){ load('/assets/pc-photo.jpg',1); })); start.appendChild(el('p','s',L.safe));
var view=el('div','v'),cv=el('canvas'),ph=new Image(); ph.alt=''; view.appendChild(cv); view.appendChild(ph); work.appendChild(view);
var row=el('div','r'),sl=el('input'); sl.type='range'; sl.min=1; sl.max=5; sl.step=1; sl.value=3; sl.setAttribute('aria-label',L.simple+' – '+L.fine); row.appendChild(el('span','',L.simple)); row.appendChild(sl); row.appendChild(el('span','',L.fine)); work.appendChild(row);
var hint=el('p','s',L.hold); work.appendChild(hint); var acts=el('div'); work.appendChild(acts);
acts.appendChild(btn(L.print,print,'y')); acts.appendChild(btn(L.save,save)); acts.appendChild(btn(L.trace,trace)); acts.appendChild(pick(L.other)); work.appendChild(el('p','s',L.safe));
var src=null,job=0,url=null,wk=null;
/* ---- 선 뽑기: 색마다 둘레보다 어두운 곳만 남기고, 작은 부스러기는 지운다 ---- */
function core(p,w,h,lv){
  var A=[[4,100,1100,10,10,228],[3,120,2200,9,9,228],[2,150,4200,8,8,228],[1,170,8000,7,7,228],[1,200,40000,6,7,215]][lv-1],n=w*h,M=Math.max(w,h),R=Math.max(3,M/A[1]|0),v=new Uint8Array(n).fill(255),g=new Int32Array(n),t=new Int32Array(n),f=new Int32Array(n),s=new Int32Array(n),i,j,z,q,top=255-A[4];
  for(z=0;z<3;z++){ for(i=0,j=z;i<n;i++,j+=4) g[i]=p[j]; blur(g,t,f,A[0]); if(A[0]>1) blur(f,t,f,A[0]); blur(g,t,s,R); blur(s,t,s,R); for(i=0;i<n;i++){ q=255-Math.max(0,Math.min(255,(top-((f[i]+20)*255/(s[i]+20)|0))*A[3])); if(q<v[i]) v[i]=q; } }
  sweep(M*M/A[2]|0,A[5],t,g); var o=new Uint8ClampedArray(n*4); for(i=0,j=0;i<n;i++,j+=4){ o[j]=o[j+1]=o[j+2]=v[i]; o[j+3]=255; } return o;
  function blur(a,t,o,r){ var m=2*r+1,x,y,i,s,q; for(y=0;y<h;y++){ q=y*w; s=a[q]*(r+1); for(i=1;i<=r;i++) s+=a[q+Math.min(i,w-1)]; for(x=0;x<w;x++){ t[q+x]=s/m|0; s+=a[q+Math.min(x+r+1,w-1)]-a[q+Math.max(x-r,0)]; } } for(x=0;x<w;x++){ s=t[x]*(r+1); for(i=1;i<=r;i++) s+=t[Math.min(i,h-1)*w+x]; for(y=0;y<h;y++){ o[y*w+x]=s/m|0; s+=t[Math.min(y+r+1,h-1)*w+x]-t[Math.max(y-r,0)*w+x]; } } }
  /* 이어진 덩어리의 넓이를 재서 작은 것을 지우고, 남은 선에 붙은 가장자리만 남긴다 */
  function sweep(least,T,id,st){ var next=0,keep=[false],i,p,q,x,y,xx,yy,top,size; id.fill(0); for(i=0;i<n;i++) if(!id[i]&&v[i]<T){ next++; top=0; size=0; st[top++]=i; id[i]=next; while(top){ p=st[--top]; size++; x=p%w; y=p/w|0; for(yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++) for(xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++){ q=yy*w+xx; if(!id[q]&&v[q]<T){ id[q]=next; st[top++]=q; } } } keep[next]=size>=least; }
    for(i=0;i<n;i++) if(v[i]<255&&!keep[id[i]]){ if(!id[i]){ x=i%w; y=i/w|0; if(x>0&&keep[id[i-1]]||x<w-1&&keep[id[i+1]]||y>0&&keep[id[i-w]]||y<h-1&&keep[id[i+w]]||x>1&&keep[id[i-2]]||x<w-2&&keep[id[i+2]]||y>1&&keep[id[i-2*w]]||y<h-2&&keep[id[i+2*w]]) continue; } v[i]=255; } }
}
function worker(){ if(wk!==null) return wk; try{ wk=new Worker(URL.createObjectURL(new Blob(['onmessage=function(e){var d=e.data,o=('+core+')(new Uint8ClampedArray(d.b),d.w,d.h,d.l);postMessage({b:o.buffer,j:d.j},[o.buffer])}'],{type:'text/javascript'}))); wk.onmessage=function(e){ done(e.data.b,e.data.j); }; wk.onerror=function(){ wk=false; run(); }; }catch(e){ wk=false; } return wk; }
function run(){ if(!src) return; var c=document.createElement('canvas'),x,D; c.width=src.w; c.height=src.h; x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,src.w,src.h); x.drawImage(src.i,0,0,src.w,src.h); D=x.getImageData(0,0,src.w,src.h); job++; view.classList.add('busy'); var w=worker(),j=job,l=+sl.value; if(w) w.postMessage({b:D.data.buffer,w:src.w,h:src.h,l:l,j:j},[D.data.buffer]); else setTimeout(function(){ if(j===job) done(core(D.data,src.w,src.h,l).buffer,j); },30); }
function done(b,j){ if(j!==job||!src) return; if(cv.width!==src.w||cv.height!==src.h){ cv.width=src.w; cv.height=src.h; } cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(b),src.w,src.h),0,0); view.classList.remove('busy'); view.dataset.j=j; }
function load(u,sample){ var i=new Image(); i.onload=function(){ var m=Math.max(i.naturalWidth,i.naturalHeight); if(!m) return bad(); var k=Math.min(1700,Math.max(1200,m))/m; src={i:i,w:Math.max(1,Math.round(i.naturalWidth*k)),h:Math.max(1,Math.round(i.naturalHeight*k))}; cv.width=src.w; cv.height=src.h; cv.getContext('2d').drawImage(i,0,0,src.w,src.h); ph.src=u; start.hidden=true; work.hidden=false; run(); host.scrollIntoView({block:'start',behavior:'smooth'}); }; i.onerror=bad; i.src=u; }
function bad(){ var p=host.querySelector('.bad')||el('p','s bad'); p.textContent=L.bad; p.setAttribute('role','alert'); host.appendChild(p); setTimeout(function(){ p.remove(); },4000); }
function take(f){ if(!f||!/^image\//.test(f.type||'image/')) return bad(); if(url) URL.revokeObjectURL(url); url=URL.createObjectURL(f); load(url); }
inp.addEventListener('change',function(){ take(inp.files[0]); inp.value=''; });
sl.addEventListener('change',run); sl.addEventListener('input',function(){ clearTimeout(sl._t); sl._t=setTimeout(run,180); });
['pointerdown','pointerup','pointercancel','pointerleave'].forEach(function(n){ view.addEventListener(n,function(){ view.classList.toggle('o',n==='pointerdown'); }); }); view.addEventListener('contextmenu',function(e){ e.preventDefault(); });
['dragenter','dragover'].forEach(function(n){ host.addEventListener(n,function(e){ e.preventDefault(); host.classList.add('over'); }); }); ['dragleave','drop'].forEach(function(n){ host.addEventListener(n,function(e){ e.preventDefault(); host.classList.remove('over'); }); });
host.addEventListener('drop',function(e){ if(e.dataTransfer.files[0]) take(e.dataTransfer.files[0]); }); document.addEventListener('paste',function(e){ var f=[].slice.call((e.clipboardData||{}).files||[])[0]; if(f) take(f); });
/* 가로 사진은 돌려서 종이에 꽉 차게 */
function print(){ var c=cv; if(cv.width>cv.height){ c=document.createElement('canvas'); c.width=cv.height; c.height=cv.width; var x=c.getContext('2d'); x.translate(c.width,0); x.rotate(Math.PI/2); x.drawImage(cv,0,0); } var i=document.getElementById('pcp')||document.body.appendChild(new Image()); i.id='pcp'; i.alt=''; i.onload=function(){ document.body.classList.add('pcp'); window.print(); setTimeout(function(){ document.body.classList.remove('pcp'); },800); }; i.src=c.toDataURL('image/png'); }
function save(){ cv.toBlob(function(b){ var a=document.createElement('a'),u=URL.createObjectURL(b); a.href=u; a.download='line-drawing.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); },4000); },'image/png'); }
/* 같은 사이트의 따라 그리기 쪽으로 그림을 넘긴다. 이 탭 안에만 있다가 열리면 지워진다 */
function trace(){ try{ sessionStorage.setItem('tr-img',cv.toDataURL('image/png')); }catch(e){ return bad(); } location.href=L.href; }
window.__pc={core:core,run:run};
})();
