/* Floating clock, timer and stopwatch: one small window that stays above the others (Document Picture-in-Picture). Ditail Labs, 2027-01 */
(function(){
var R=document.getElementById("fc"); if(!R) return;
var T=JSON.parse(R.getAttribute("data-t")), L=document.documentElement.lang||"en", can="documentPictureInPicture" in window, ua=navigator.userAgent, andr=/Android/.test(ua), phone=andr||/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
var TONE=[["#FFC107","#14182A"],["#0C192E","#FFFFFF"],["#FFFFFF","#0C192E"],["#070B08","#3DF07A"],["#140606","#FF4B3E"],["#FFD9E4","#8A1546"],["#1459C7","#FFFFFF"],["#00B140","#FFFFFF"]];
var LOOK=["","led","pixel","space","round","type"], B=location.origin+"/assets/fl/";
var FONT=LOOK.slice(1).map(function(n){return "@font-face{font-family:fc-"+n+";src:url("+B+n+".woff2) format('woff2');font-display:swap}"}).join("");
var WCSS=".fcw{position:relative;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;height:100%;box-sizing:border-box;padding:2px 4px;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans',sans-serif;direction:ltr}"+
".fcw .r{white-space:nowrap;line-height:1.04;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-.01em;display:flex;align-items:baseline;justify-content:center}.fcw .r[hidden]{display:none}"+
".fcw .r small{font:700 .3em system-ui,sans-serif;opacity:.75;margin-inline-start:.3em}.fcw.pre .c small{order:-1;margin:0 .3em 0 0}"+
".fcw .k{cursor:pointer}.fcw .k.off{opacity:.55}.fcw .k.over{animation:fcb 1s steps(2,jump-none) infinite}@keyframes fcb{0%{opacity:1}100%{opacity:.35}}"+
".fcw .m{position:absolute;visibility:hidden;font-size:100px;white-space:nowrap;left:0;top:0;font-weight:800;letter-spacing:-.01em;font-variant-numeric:tabular-nums;pointer-events:none}"+
".fcw .h{position:absolute;right:4px;bottom:4px;display:flex;gap:4px;opacity:0;transition:opacity .15s}.fcw:hover .h,.fcw .h:focus-within{opacity:1}.fcw .h button{all:unset;box-sizing:border-box;cursor:pointer;min-width:26px;height:22px;padding:0 7px;border-radius:11px;background:rgba(0,0,0,.62);color:#fff;font:700 12px/22px system-ui,sans-serif;text-align:center}.fcw .h button:focus-visible{outline:2px solid #fff}"+
LOOK.map(function(n,i){return i?".fcw.l"+i+" .r,.fcw.l"+i+" .m{font-family:fc-"+n+",monospace;font-weight:400;letter-spacing:0}":""}).join("");
var CSS="#fc{background:#0f1424;color:#fff;border-radius:24px;padding:20px 16px 18px;margin:16px 0 8px}#fc *{box-sizing:border-box}#fc [hidden]{display:none!important}"+
"#fc .box{width:min(100%,560px);margin:0 auto;border-radius:20px;overflow:hidden;box-shadow:0 8px 24px #0006;position:relative}#fc .box .fcw .h{display:none}"+
"#fc .gone{display:flex;align-items:center;justify-content:center;text-align:center;min-height:120px;border:2px dashed #ffffff40;border-radius:20px;padding:16px;color:#cdd4e6}"+
"#fc .big{display:flex;align-items:center;justify-content:center;gap:10px;width:min(100%,560px);margin:16px auto 0;font:800 1.25rem/1.2 system-ui,sans-serif;border:0;border-radius:18px;min-height:62px;padding:12px 20px;background:#FFC107;color:#14182A;cursor:pointer;text-decoration:none;text-align:center}#fc .big svg{width:26px;height:26px;flex:none}"+
"#fc .no{width:min(100%,560px);margin:16px auto 0;background:#1a2036;border-radius:18px;padding:14px 16px;font-size:.98rem;line-height:1.5;text-align:center}"+
"#fc .g{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px auto 0;max-width:640px;align-items:center}"+
"#fc .b{font:600 .95rem/1.2 system-ui,sans-serif;border:0;border-radius:999px;min-height:44px;padding:10px 16px;background:#242b44;color:#fff;cursor:pointer}#fc .b[aria-pressed=true]{background:#fff;color:#14182A}#fc .b:focus-visible,#fc .big:focus-visible,#fc .sw:focus-visible{outline:3px solid #7cc4ff;outline-offset:2px}"+
"#fc .sw{width:40px;height:40px;border-radius:50%;border:3px solid #ffffff2e;cursor:pointer;padding:0;font:800 .8rem/1 system-ui,sans-serif}#fc .sw[aria-pressed=true]{border-color:#fff;box-shadow:0 0 0 3px #7cc4ff}"+
"#fc .lk{font-size:1.1rem;min-width:84px;font-variant-numeric:tabular-nums}"+LOOK.map(function(n,i){return i?"#fc .lk"+i+"{font-family:fc-"+n+",monospace;font-weight:400}":""}).join("")+
"#fc input[type=number]{font:700 1.15rem/1 system-ui,sans-serif;width:5.2em;border:0;border-radius:12px;padding:10px 12px;min-height:44px;background:#fff;color:#14182A;text-align:center}#fc .n{font-size:.95rem;color:#cdd4e6;margin-inline-end:4px}#fc .g label{display:inline-flex;align-items:center;gap:6px;font-size:.95rem}"+
"#fc .o{text-align:center;margin:12px 0 0;font-size:.95rem;color:#cdd4e6}#fc .o b{color:#ffd54a;font-weight:700}#fc hr{border:0;border-top:1px solid #ffffff1f;margin:16px auto 4px;max-width:560px}"+
"@media (prefers-reduced-motion:reduce){.fcw .k.over{animation:none}}";
var st=document.createElement("style"); st.textContent=FONT+CSS+WCSS; document.head.appendChild(st);
function el(t,c,x){var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e}
function btn(c,x,f,p){var b=el("button",c,x); b.type="button"; if(p!=null) b.setAttribute("aria-pressed",p?"true":"false"); b.onclick=f; return b}
var h0=false; try{h0=/h1[12]/.test(new Intl.DateTimeFormat(undefined,{hour:"numeric"}).resolvedOptions().hourCycle||"")}catch(e){}
var S={c:1,t:0,s:0,look:0,tone:0,dec:0,h12:h0?1:0,snd:1,set:1500}, SZ={}; try{SZ=JSON.parse(localStorage.getItem("fc1s")||"{}")||{}}catch(e){}
try{var sv=JSON.parse(localStorage.getItem("fc1")||"{}"); for(var k in S) if(typeof sv[k]==="number") S[k]=sv[k]}catch(e){}
var q0=new URLSearchParams(location.search); if(q0.has("timer")){var mm=parseFloat(q0.get("timer")); S.t=1; if(mm>0&&mm<1000) S.set=Math.round(mm*60)} if(q0.has("stopwatch")) S.s=1; if(!(S.c||S.t||S.s)) S.c=1;
function save(){try{localStorage.setItem("fc1",JSON.stringify(S))}catch(e){}}
/* ---- the window itself ---- */
var W=el("div","fcw"), rc=el("div","r c"), dc=el("span"), ap=el("small"), rt=el("div","r k t"), dt=el("span"), rs=el("div","r k s"), ds=el("span"), M=el("span","m"), H=el("div","h");
rc.append(dc,ap); rt.append(dt); rs.append(ds); rc.setAttribute("role","timer"); rt.setAttribute("role","button"); rs.setAttribute("role","button"); rt.tabIndex=rs.tabIndex=0; rt.title=rs.title=T.tap; rt.setAttribute("aria-label",T.timer+". "+T.tap); rs.setAttribute("aria-label",T.stop+". "+T.tap);
var h1=btn("","\u25CF",function(){S.tone=(S.tone+1)%TONE.length; paint()}), h2=btn("","123",function(){S.look=(S.look+1)%LOOK.length; paint()}), h3=btn("",".00",function(){S.dec=(S.dec+1)%4; paint()}), h4=btn("","\u21BA",function(){treset(); sreset()});
h1.title=T.color; h2.title=T.look; h3.title=T.dig; h4.title=T.reset; [h1,h2,h3,h4].forEach(function(b){b.setAttribute("aria-label",b.title)}); H.append(h1,h2,h3,h4); W.append(rc,rt,rs,M,H);
var pip=null, gen=0, off=0, fl=1, lens="", ac=null;
function mono(){return performance.now()} function now(){return performance.timeOrigin+performance.now()}
/* timer and stopwatch */
var tm={run:false,left:S.set*1000,end:0,rang:false}, sw={run:false,acc:0,at:0};
function tleft(){return tm.run?tm.end-mono():tm.left}
function ttap(){wake(); if(tm.run&&tleft()<=0){treset(); return} if(tm.run){tm.left=tleft(); tm.run=false}else{tm.end=mono()+tm.left; tm.run=true; tm.rang=false} ui()}
function treset(){tm.run=false; tm.rang=false; tm.left=S.set*1000; ui()}
function stap(){wake(); if(sw.run){sw.acc+=mono()-sw.at; sw.run=false}else{sw.at=mono(); sw.run=true} ui()}
function sreset(){sw.run=false; sw.acc=0; ui()}
rt.onclick=ttap; rs.onclick=stap; [rt,rs].forEach(function(r){r.addEventListener("keydown",function(e){if(e.key===" "||e.key==="Enter"){e.preventDefault(); r.click()}})});
function wake(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}else if(ac.state==="suspended") ac.resume()}
function beep(at,f,d){if(!S.snd||!ac) return; var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at; o.frequency.value=f; g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.35,t+.01); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t+d+.02)}
function num(v,d){try{return v.toLocaleString(L,{minimumFractionDigits:d,maximumFractionDigits:d})}catch(e){return v.toFixed(d)}}
function p2(n){return (n<10?"0":"")+n}
function fr(ms,d){return d?"."+("00"+Math.floor(ms%1000)).slice(-3).slice(0,d):""}
function dur(ms,d){var x=d?ms:Math.ceil(ms/1000-1e-9)*1000, z=Math.floor(x/1000), h=Math.floor(z/3600), m=Math.floor(z%3600/60); return (h?h+":"+p2(m):p2(m))+":"+p2(z%60)+fr(x,d)}
function durUp(ms,d){var z=Math.floor(ms/1000), h=Math.floor(z/3600), m=Math.floor(z%3600/60); return (h?h+":"+p2(m):p2(m))+":"+p2(z%60)+fr(ms,d)}
var apf=null, pre=false; try{apf=new Intl.DateTimeFormat(L,{hour:"numeric",hour12:true}); pre=apf.formatToParts(new Date()).filter(function(p){return p.type!=="literal"})[0].type==="dayPeriod"}catch(e){}
W.classList.toggle("pre",pre);
function apt(d){if(!apf) return d.getHours()<12?"AM":"PM"; var p=apf.formatToParts(d).filter(function(x){return x.type==="dayPeriod"})[0]; return p?p.value:""}
function put(e,x){if(e.textContent!==x) e.textContent=x}
function frame(g){ if(g!==gen) return;
  if(S.c){var n=now()+off, d=new Date(n), h=d.getHours(); put(dc,(S.h12?(h%12||12):p2(h))+":"+p2(d.getMinutes())+":"+p2(d.getSeconds())+fr(d.getMilliseconds(),S.dec)); put(ap,S.h12?apt(d):"")}
  if(S.t){var l=tleft(), ov=tm.run&&l<=0; put(dt,ov?"+"+durUp(-l,0):dur(Math.max(0,l),S.dec)); rt.classList.toggle("over",ov); rt.classList.toggle("off",!tm.run&&tm.left<S.set*1000); if(ov&&!tm.rang){tm.rang=true; [0,.25,.5,1.2,1.45,1.7].forEach(function(a){beep(a,a===.5||a===1.7?1320:880,.16)}); ui()}}
  if(S.s){var z=sw.acc+(sw.run?mono()-sw.at:0); put(ds,durUp(z,S.dec||2)); rs.classList.toggle("off",!sw.run&&z>0)}
  var le=[dc,ap,dt,ds].map(function(e){return e.textContent.length}).join(); if(fl||le!==lens){lens=le; fl=0; fit()}
  title(); if(g!==gen) return; var w=pip||window, d1=delay(); if(d1<16) w.requestAnimationFrame(function(){frame(g)}); else w.setTimeout(function(){frame(g)},d1)}
/* digits below the second need every frame. Seconds only: sleep until the next change, so a clock left open all day costs next to nothing */
function delay(){if((S.dec&&(S.c||(S.t&&tm.run)))||(S.s&&sw.run)) return 0; var d=1000; if(S.c) d=Math.min(d,1001-((now()+off)%1000)); if(S.t&&tm.run){var l=tleft(); d=Math.min(d,l>0?((l%1000)||1000)+1:1001-((-l)%1000))} return Math.max(16,d)}
var up=false; function kick(){if(up) frame(++gen)}
function fit(){var rows=[[rc,dc,ap,S.c],[rt,dt,null,S.t],[rs,ds,null,S.s]].filter(function(x){return x[3]}), w=W.clientWidth*.94, h=(W.clientHeight-6)/rows.length; if(!w||!h) return;
  var k=rows.map(function(x){M.textContent=x[1].textContent.replace(/\d/g,"8"); var a=M.getBoundingClientRect().width/100; if(x[2]&&x[2].textContent){M.textContent=x[2].textContent; a+=M.getBoundingClientRect().width/100*.34+.34} return a}); M.textContent="";
  rows.forEach(function(x,i){x[0].style.fontSize=Math.max(12,Math.min(w/Math.max(k[i],rows.length>1?Math.max.apply(0,k)*.72:0),h*.94)).toFixed(1)+"px"})}
var t0=document.title, tl=""; function title(){var x=S.t&&tm.run?dur(Math.max(0,tleft()),0):S.s&&sw.run?durUp(sw.acc+mono()-sw.at,0):""; if(x!==tl){tl=x; document.title=x?x+" \u00b7 "+t0:t0}}
/* ---- page controls ---- */
var box=el("div","box"), gone=el("div","gone",T.on), big, no, row=el("div","g"), tp=el("div","g"), sp=el("div","g"), op=el("div","g"), co=el("div","g"), lo=el("div","g"), off1=el("p","o"); gone.hidden=true; off1.hidden=phone; off1.setAttribute("aria-live","polite");
var ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M20 11V6.5A2.5 2.5 0 0 0 17.500 4h-11A2.500 2.500 0 0 0 4 6.500v9A2.500 2.500 0 0 0 6.500 18H10"/><rect x="12.500" y="13" width="8.500" height="7" rx="1.800" fill="currentColor"/></svg>';
function tog(k){return function(){S[k]=S[k]?0:1; if(!(S.c||S.t||S.s)) S[k]=1; paint()}}
var bc=btn("b",T.clock,tog("c"),1), bt=btn("b",T.timer,tog("t"),0), bs=btn("b",T.stop,tog("s"),0); row.append(bc,bt,bs);
var inp=el("input"); inp.type="number"; inp.min=0; inp.max=999; inp.step="any"; inp.inputMode="decimal"; inp.value=+(S.set/60).toFixed(2); var lb=el("label"); lb.append(inp,T.min); inp.addEventListener("input",function(){var v=parseFloat(inp.value); if(v>0&&v<1000){S.set=Math.round(v*60); save(); treset()}});
var go=btn("b",T.start,ttap), tr=btn("b",T.reset,treset); [5,10,25,50].forEach(function(n){tp.append(btn("b",String(n),function(){S.set=n*60; inp.value=n; save(); treset()}))}); tp.append(lb,go,tr); tp.prepend(el("span","n",T.timer));
var sg=btn("b",T.start,stap), sr=btn("b",T.reset,sreset); sp.append(el("span","n",T.stop),sg,sr);
var db=[T.sec,num(.1,1),num(.01,2),num(.001,3)].map(function(x,i){return btn("b",x,function(){S.dec=i; paint()},0)}), bh=btn("b",T.h12,tog2("h12"),0), bn=btn("b",T.snd,tog2("snd"),0); function tog2(k){return function(){S[k]=S[k]?0:1; if(k==="snd"&&S.snd){wake(); beep(0,880,.12)} paint()}} db.forEach(function(b){op.append(b)}); op.append(bh,bn);
var cb=TONE.map(function(c,i){var b=btn("sw","8",function(){S.tone=i; paint()},0); b.style.background=c[0]; b.style.color=c[1]; b.setAttribute("aria-label",T.color+" "+(i+1)); co.append(b); return b});
var kb=LOOK.map(function(n,i){var b=btn("b lk lk"+i,"12:34",function(){S.look=i; paint()},0); b.setAttribute("aria-label",T.look+" "+(i+1)); lo.append(b); return b});
box.append(W); R.append(box,gone);
if(can){big=btn("big","",float); big.innerHTML=ic; big.append(el("span","",T.float)); R.append(big)}
else{no=el("p","no",phone?T.nophone:T.nosup); R.append(no); if(andr){var a=el("a","big"); a.href=T.url; a.append(el("span","",T.app)); R.append(a)}}
R.append(row,tp,sp,el("hr"),op,co,lo,off1);
function ui(){go.textContent=tm.run&&tleft()>0?T.pause:T.start; sg.textContent=sw.run?T.pause:T.start; fl=1; kick()}
function pr(b,v){b.setAttribute("aria-pressed",v?"true":"false")}
function paint(){save(); W.className="fcw l"+S.look+(pre?" pre":""); W.style.background=TONE[S.tone][0]; W.style.color=TONE[S.tone][1]; if(pip) pip.document.body.style.background=TONE[S.tone][0];
  rc.hidden=!S.c; rt.hidden=!S.t; rs.hidden=!S.s; tp.hidden=!S.t; sp.hidden=!S.s; pr(bc,S.c); pr(bt,S.t); pr(bs,S.s); db.forEach(function(b,i){pr(b,S.dec===i)}); pr(bh,S.h12); pr(bn,S.snd); cb.forEach(function(b,i){pr(b,S.tone===i)}); kb.forEach(function(b,i){pr(b,S.look===i)}); h4.hidden=!(S.t||S.s); h4.style.display=h4.hidden?"none":"";
  var n=S.c+S.t+S.s; box.style.height=(n===1?132:n*92+14)+"px"; ui()}
if(document.fonts&&document.fonts.addEventListener) document.fonts.addEventListener("loadingdone",function(){fl=1; kick()});
window.addEventListener("resize",function(){fl=1; kick()});
async function float(){ wake(); if(pip){pip.close(); return}
  var n=S.c+S.t+S.s, z=SZ[n], p; try{p=await documentPictureInPicture.requestWindow({width:z?z[0]:n>1?330:400,height:z?z[1]:n>1?n*84+16:120})}catch(e){off1.textContent=T.nosup; return}
  pip=p; var d=p.document, s=d.createElement("style"); d.documentElement.lang=L; d.title=T.clock; s.textContent=FONT+WCSS+"html,body{margin:0;height:100%;overflow:hidden}"; d.head.append(s); d.body.append(W); box.hidden=true; gone.hidden=false; big.lastChild.textContent=T.back; paint();
  p.addEventListener("resize",function(){SZ[S.c+S.t+S.s]=[p.innerWidth,p.innerHeight]; try{localStorage.setItem("fc1s",JSON.stringify(SZ))}catch(e){} fl=1; kick()}); if(d.fonts&&d.fonts.addEventListener) d.fonts.addEventListener("loadingdone",function(){fl=1; kick()});
  p.addEventListener("pagehide",function(){box.append(W); pip=null; box.hidden=false; gone.hidden=true; big.lastChild.textContent=T.float; paint(); frame(++gen)});
  frame(++gen)}
/* ---- the page's own server stamps every answer with its clock, in whole seconds. Asking around the moment the second turns narrows it down ---- */
async function measure(){ off1.textContent=T.ck; var lo=-1e12,hi=1e12,n=0,bad=0,drift=Date.now()-now();
  while(n<16&&bad<4&&hi-lo>24){ var wait=0; if(n>1){var s=(now()+(lo+hi)/2)%1000; wait=(1000-s)%1000; if(wait<12) wait+=1000; wait-=9} await new Promise(function(r){setTimeout(r,Math.max(n?25:0,wait))});
    var a=now(),r; try{r=await fetch("/robots.txt?ck="+(n===0?0:1),{method:"HEAD",cache:"no-store"})}catch(e){bad++; continue} var b=now(), h=r.headers.get("date"); if(!h||b-a>1500){bad++; continue}
    var D=Date.parse(h), l=D-b, u=D+1000-a; if(l>hi||u<lo){lo=-1e12; hi=1e12; bad++} lo=Math.max(lo,l); hi=Math.min(hi,u); n++ }
  if(hi-lo>1500){off=drift; off1.textContent=""; return} off=(lo+hi)/2; var e=Math.max(.01,(hi-lo)/2000), dv=(kick(),(Date.now()-now()-off)/1000), A=Math.abs(dv), b0=el("b","",A<.05?T.same:(dv>0?T.fast:T.slow).replace("{s}",num(A,A<10?2:0))); off1.textContent=""; off1.append(b0," "+T.err.replace("{e}",num(e,2)))}
var qb=document.getElementById("fcq"); if(qb&&!phone){var qi=el("img"); qi.src="/assets/fl/qr.svg"; qi.width=qi.height=132; qi.alt="Google Play"; qi.loading="lazy"; qi.style.cssText="border-radius:14px;border:1px solid #0002"; qb.append(qi)}
paint(); up=true; frame(++gen); measure(); setInterval(function(){if(!document.hidden) measure()},1200000);
})();
