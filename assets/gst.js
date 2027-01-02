/* Game server clocks: the time on the server, the countdown to the daily reset and the same moment on your clock. Ditail Labs, 2027-01 */
(function(){
var R=document.getElementById("gs"); if(!R) return;
var T=JSON.parse(R.getAttribute("data-t")), G=JSON.parse(R.getAttribute("data-g")), ONE=R.hasAttribute("data-one"), L=document.documentElement.lang||"en", ua=navigator.userAgent, andr=/Android/.test(ua), phone=andr||/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1), can="documentPictureInPicture" in window&&!phone;
var CSS="#gs{background:#0f1424;color:#fff;border-radius:24px;padding:16px;margin:16px 0 8px}#gs *{box-sizing:border-box}#gs [hidden]{display:none!important}"+
"#gs .q{display:flex;align-items:center;gap:10px;background:#1b223b;border-radius:16px;padding:0 14px;margin-bottom:14px}#gs .q svg{width:20px;height:20px;flex:none;opacity:.7}#gs .q input{all:unset;flex:1;min-width:0;height:50px;font:500 1.02rem/1.2 system-ui,sans-serif;color:#fff}#gs .q input::placeholder{color:#aab3cb}#gs .q:focus-within{outline:3px solid #7cc4ff}"+
"#gs .l{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:12px}#gs.one .l{display:block}"+
"#gs .c{background:#1b223b;border-radius:20px;padding:14px 14px 12px;display:flex;flex-direction:column;gap:10px;position:relative;scroll-margin-top:16px}#gs .c.hit{outline:3px solid #ffc93c}"+
"#gs .h{display:flex;align-items:center;gap:10px;min-height:44px}#gs .t{width:44px;height:44px;border-radius:14px;flex:none;display:grid;place-items:center;font:800 1rem/1 system-ui,sans-serif;letter-spacing:-.02em;color:#fff}#gs h3{margin:0;font-size:1.02rem;line-height:1.25;flex:1;min-width:0;overflow-wrap:anywhere}"+
"#gs .p{all:unset;box-sizing:border-box;width:44px;height:44px;display:grid;place-items:center;cursor:pointer;border-radius:12px;flex:none;color:#aab3cb}#gs .p svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round}#gs .p[aria-pressed=true]{color:#ffc93c}#gs .p[aria-pressed=true] svg{fill:currentColor}"+
"#gs .s{display:flex;flex-wrap:wrap;gap:5px}#gs .s button{font:600 .8rem/1 system-ui,sans-serif;border:0;border-radius:999px;min-height:36px;padding:0 9px;background:#2a3354;color:#dfe5f6;cursor:pointer}#gs .s button[aria-pressed=true]{background:#fff;color:#14182a}"+
"#gs .k{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 12px}#gs .k b{font:800 2.55rem/1.05 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.02em}#gs .k span{font-size:.92rem;color:#c4cce0}"+
"#gs .b{height:7px;border-radius:7px;background:#0f1424;overflow:hidden}#gs .b i{display:block;height:100%;width:0;border-radius:7px}"+
"#gs .r{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 7px;font-size:.88rem;color:#c4cce0}#gs .r b{font-size:1.1rem;font-variant-numeric:tabular-nums;color:#fff}#gs .r em{font-style:normal;margin-inline-start:auto;color:#ffd76a;font-weight:600}#gs .w{font-size:.86rem;color:#aab3cb;margin-top:-6px}#gs .a{margin:14px 0 0;text-align:center}#gs .a a{color:#ffd76a;font-weight:700}"+
"#gs .f{display:flex;gap:8px;margin-top:auto}#gs .f button,#gs .f a{flex:1;font:700 .95rem/1.2 system-ui,sans-serif;border:0;border-radius:14px;min-height:46px;padding:10px 12px;background:#ffc93c;color:#14182a;cursor:pointer;text-decoration:none;display:flex;align-items:center;justify-content:center;text-align:center}"+
"#gs .x{display:grid;grid-template-columns:1fr 1fr;gap:8px}#gs .x label{font-size:.86rem;color:#c4cce0;display:flex;flex-direction:column;gap:4px}#gs select{font:600 1rem/1.2 system-ui,sans-serif;border:0;border-radius:12px;min-height:46px;padding:0 10px;background:#2a3354;color:#fff;width:100%}"+
"#gs .o{text-align:center;margin:14px 0 2px;font-size:.92rem;color:#c4cce0}#gs .o b{color:#ffd76a}#gs .n{text-align:center;color:#c4cce0;margin:6px 0 14px}#gs button:focus-visible,#gs a:focus-visible,#gs select:focus-visible{outline:3px solid #7cc4ff;outline-offset:2px}"+
"#gs.one .k b{font-size:clamp(3.2rem,17vw,5.4rem)}#gs.one .c{padding:20px 16px 16px;gap:14px}#gs.one .r{font-size:1rem}#gs.one .r b{font-size:1.5rem}#gs.one .w{font-size:.95rem}@media (min-width:640px){#gs{padding:20px}#gs.one .f{justify-content:center}#gs.one .f>*{flex:0 1 320px}}";
var st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st); R.classList.toggle("one",ONE);
function el(t,c,x){var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e}
function put(e,x){if(e.textContent!==x) e.textContent=x}
function p2(n){return (n<10?"0":"")+n}
var S={pin:[],z:{},off:0,hr:0}; try{var sv=JSON.parse(localStorage.getItem("gs1")||"{}"); if(Array.isArray(sv.pin)) S.pin=sv.pin.filter(function(x){return typeof x==="string"}).slice(0,40); if(sv.z&&typeof sv.z==="object") S.z=sv.z; if(typeof sv.off==="number"&&Math.abs(sv.off)<=840) S.off=sv.off; if(typeof sv.hr==="number"&&sv.hr>=-1&&sv.hr<24) S.hr=sv.hr}catch(e){}
function save(){try{localStorage.setItem("gs1",JSON.stringify(S))}catch(e){}}
var off=0, pip=null, pc=null, gen=0;
function now(){return performance.timeOrigin+performance.now()}
var mine=-new Date().getTimezoneOffset();
function guess(z){ var w=mine<=-120?"America":mine<=270?"Europe":"Asia"; for(var i=0;i<z.length;i++) if(z[i][0]===w) return i; return 0 }
function utc(m){var a=Math.abs(m),h=Math.floor(a/60),q=a%60; return "UTC"+(m<0?"\u2212":m>0?"+":"\u00b1")+h+(q?":"+p2(q):"")}
var fd=new Intl.DateTimeFormat(L,{weekday:"short",month:"short",day:"numeric",timeZone:"UTC"}), fh=new Intl.DateTimeFormat(L,{hour:"numeric",minute:"2-digit"}), fw=new Intl.DateTimeFormat(L,{weekday:"short",hour:"numeric",minute:"2-digit"});
function unit(n,u){try{return new Intl.NumberFormat(L,{style:"unit",unit:u,unitDisplay:"long",maximumFractionDigits:2}).format(n).replace(/^(ja|ko)/.test(L)?/\s/g:/$^/,"")}catch(e){return n+" "+u}}
function cd(ms){var z=Math.ceil(ms/1000-1e-6), h=Math.floor(z/3600); return p2(h)+":"+p2(Math.floor(z%3600/60))+":"+p2(z%60)}
function nextDay(n,m,hr){var s=n+m*6e4, d=Math.floor(s/864e5)*864e5+hr*36e5; if(d<=s) d+=864e5; return d-m*6e4}
function nextWeek(n,m,w){var s=n+m*6e4, d=Math.floor(s/864e5)*864e5, k=new Date(d).getUTCDay(), t=d+((w[0]-k+7)%7)*864e5+w[1]*36e5; if(t<=s) t+=7*864e5; return t-m*6e4}
function gap(m){var d=m-mine; if(!d) return T.same2; return (d>0?T.ahead:T.behind).replace("{h}",unit(Math.abs(d)/60,"hour"))}
var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.400 2.900 1.100-6.100L3.200 9.600l6.100-.8z"/></svg>', GLASS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg>';
var list=el("div","l"), cards=[], PIP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11V6.500A2.500 2.500 0 0 0 17.500 4h-11A2.500 2.500 0 0 0 4 6.500v9A2.500 2.500 0 0 0 6.500 18H10"/><rect x="12.500" y="13" width="8.500" height="7" rx="1.800" fill="currentColor"/></svg>';
function make(g){
  var c=el("section","c"), h=el("div","h"), t=el("span","t",g.s), nm=el("h3","",g.n), k=el("div","k"), kb=el("b"), ks=el("span"), b=el("div","b"), bi=el("i"), r=el("div","r"), rl=el("span","",T.left), rb=el("b"), rm=el("em"), w=el("div","w"), f=el("div","f"), bg="linear-gradient(135deg,"+g.c[0]+","+g.c[1]+")", o={g:g,el:c,i:0};
  c.id=g.id; t.style.background=bi.style.background=bg; t.setAttribute("aria-hidden","true"); kb.setAttribute("role","timer"); kb.setAttribute("aria-label",g.n); k.append(kb,ks); b.append(bi); r.append(rl,rb,rm); h.append(t,nm);
  if(!ONE&&!g.my){var p=el("button","p"); p.type="button"; p.innerHTML=STAR; o.star=function(){var v=S.pin.indexOf(g.id)>=0; p.setAttribute("aria-pressed",v?"true":"false"); p.setAttribute("aria-label",(v?T.unpin:T.pin)+": "+g.n); p.title=v?T.unpin:T.pin}; p.onclick=function(){var i=S.pin.indexOf(g.id); if(i<0) S.pin.push(g.id); else S.pin.splice(i,1); save(); o.star(); order()}; o.star(); if(can){var fi=el("button","p"); fi.type="button"; fi.innerHTML=PIP; fi.title=T.float; fi.setAttribute("aria-label",T.float+": "+g.n); fi.onclick=function(){float(o,null)}; h.append(fi)} h.append(p)}
  c.append(h);
  if(g.z.length>1){var v0=S.z[g.id]; o.i=typeof v0==="number"&&g.z[v0]?v0:guess(g.z); var s=el("div","s"); s.setAttribute("role","group"); g.z.forEach(function(z,i){var q=el("button","",z[0]); q.type="button"; q.onclick=function(){o.i=i; S.z[g.id]=i; save(); mark(); draw(o)}; s.append(q)}); var mark=function(){[].forEach.call(s.children,function(q,i){q.setAttribute("aria-pressed",i===o.i?"true":"false")})}; mark(); c.append(s)}
  if(g.my){var x=el("div","x"), l1=el("label","",T.offl), l2=el("label","",T.hr), s1=el("select"), s2=el("select"); for(var m=-720;m<=840;m+=30){if(m%60&&[-570,-210,210,270,330,390,570,630].indexOf(m)<0) continue; var op=el("option","",utc(m)); op.value=m; if(m===S.off) op.selected=true; s1.append(op)} var n0=el("option","",T.nore); n0.value=-1; s2.append(n0); for(var i=0;i<24;i++){var oq=el("option","",p2(i)+":00"); oq.value=i; if(i===S.hr) oq.selected=true; s2.append(oq)} s1.onchange=s2.onchange=function(){S.off=+s1.value; S.hr=+s2.value; g.z=[["",S.off]]; g.r=S.hr; save(); draw(o)}; l1.append(s1); l2.append(s2); x.append(l1,l2); c.append(x)}
  c.append(k,b,r,w);
  if(!ONE); else if(can){var fb=el("button","",T.float); fb.type="button"; fb.onclick=function(){float(o,fb)}; o.fb=fb; f.append(fb)} else if(andr||!phone){var a=el("a","",T.app); a.href=T.url.replace("{id}",g.id); a.rel="noopener"; f.append(a)}
  if(f.children.length) c.append(f);
  o.kb=kb; o.ks=ks; o.bi=bi; o.r=r; o.rb=rb; o.rm=rm; o.w=w; o.b=b; return o }
function draw(o){ var g=o.g, m=g.z[o.i][1], n=now()+off, d=new Date(n+m*6e4); o.t=p2(d.getUTCHours())+":"+p2(d.getUTCMinutes())+":"+p2(d.getUTCSeconds()); put(o.kb,o.t); put(o.ks,fd.format(d)+" \u00b7 "+utc(m)+" \u00b7 "+gap(m));
  var has=g.r>=0; o.b.hidden=o.r.hidden=!has; o.left=""; if(has){var e=nextDay(n,m,g.r), x=new Date(e); o.left=cd(e-n); put(o.rb,o.left); put(o.rm,T.mine.replace("{t}",fh.format(x))); o.bi.style.width=((1-(e-n)/864e5)*100).toFixed(2)+"%"}
  if(g.w){var y=nextWeek(n,m,g.w), u=y-n, q=Math.floor(u/864e5); put(o.w,T.week.replace("{d}",q?unit(q,"day"):cd(u))+" \u00b7 "+fw.format(new Date(y)))} else o.w.hidden=true;
  if(pc===o) paint() }
function order(){ var a=cards.slice().sort(function(x,y){var i=S.pin.indexOf(x.g.id), j=S.pin.indexOf(y.g.id); return (i<0?99:i)-(j<0?99:j)||x.n-y.n}); a.forEach(function(o){list.append(o.el)}) }
/* one small window above the others (Document Picture-in-Picture) */
var W=null; function paint(){ if(!W) return; var z=pc.g.z[pc.i][0]; put(W.a,pc.g.n.split(":")[0]+(z?" \u00b7 "+z:"")); put(W.b,pc.t); put(W.c,pc.left?T.left+" "+pc.left:utc(pc.g.z[pc.i][1])) }
async function float(o,b){ if(pip&&pc===o){pip.close(); return} if(pip) pip.close(); var p; try{p=await documentPictureInPicture.requestWindow({width:330,height:150})}catch(e){return}
  pip=p; pc=o; var d=p.document, s=d.createElement("style"), v=d.createElement("div"); d.documentElement.lang=L; d.title=o.g.n; s.textContent="html,body{margin:0;height:100%;overflow:hidden}body{background:linear-gradient(135deg,"+o.g.c[0]+","+o.g.c[1]+");color:#fff;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}div{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1vh;text-align:center;white-space:nowrap}b{font-weight:800;font-size:min(22vw,50vh);line-height:1;font-variant-numeric:tabular-nums;letter-spacing:-.02em}i,u{font-style:normal;text-decoration:none;font-weight:700;font-size:min(6.400vw,15vh);line-height:1.2;max-width:96vw;overflow:hidden;text-overflow:ellipsis}u{font-variant-numeric:tabular-nums;background:#0003;padding:.1em .6em;border-radius:99px}";
  W={a:d.createElement("i"),b:d.createElement("b"),c:d.createElement("u")}; v.append(W.a,W.b,W.c); d.head.append(s); d.body.append(v); if(b) b.textContent=T.back; draw(o); tick(++gen);
  p.addEventListener("pagehide",function(){if(pip!==p) return; pip=null; pc=null; W=null; if(b) b.textContent=T.float; tick(++gen)}) }
function tick(g){ if(g!==gen) return; if(!document.hidden) cards.forEach(draw); else if(pc) draw(pc); if(g!==gen) return; (pip||window).setTimeout(function(){tick(g)},1002-((now()+off)%1000)) }
document.addEventListener("visibilitychange",function(){if(!document.hidden) tick(++gen)});
/* the page's own server stamps every answer with its clock, in whole seconds. Asking around the moment the second turns narrows it down */
var o1=el("p","o"); o1.setAttribute("aria-live","polite");
async function measure(){ put(o1,T.ck); var lo=-1e12,hi=1e12,n=0,bad=0,drift=Date.now()-now();
  while(n<14&&bad<4&&hi-lo>40){ var wait=0; if(n>1){var s=(now()+(lo+hi)/2)%1000; wait=(1000-s)%1000; if(wait<12) wait+=1000; wait-=9} await new Promise(function(r){setTimeout(r,Math.max(n?25:0,wait))});
    var a=now(),r; try{r=await fetch("/robots.txt?ck="+(n===0?0:1),{method:"HEAD",cache:"no-store"})}catch(e){bad++; continue} var b=now(), h=r.headers.get("date"); if(!h||b-a>1500){bad++; continue}
    var D=Date.parse(h), l=D-b, u=D+1000-a; if(l>hi||u<lo){lo=-1e12; hi=1e12; bad++} lo=Math.max(lo,l); hi=Math.min(hi,u); n++ }
  if(hi-lo>1500){off=drift; o1.textContent=""; return} off=(lo+hi)/2; var dv=(Date.now()-now()-off)/1000, A=Math.abs(dv); o1.textContent=""; o1.append(el("b","",A<.3?T.same:(dv>0?T.fast:T.slow).replace("{s}",A.toLocaleString(L,{maximumFractionDigits:A<10?1:0})))); tick(++gen) }
var none=el("p","n",T.noth); none.hidden=true;
if(!ONE){ var q=el("label","q"), inp=el("input"); q.innerHTML=GLASS; inp.type="search"; inp.placeholder=T.find; inp.setAttribute("aria-label",T.find); inp.autocomplete="off"; q.append(inp); R.append(q,none);
  inp.addEventListener("input",function(){var v=inp.value.trim().toLowerCase().replace(/\s+/g," "), k=0; cards.forEach(function(o){var hit=!v||o.g.my||(o.g.n+" "+o.g.e+" "+o.g.a+" "+o.g.id).toLowerCase().indexOf(v)>=0; o.el.hidden=!hit; if(hit&&!o.g.my) k++}); none.hidden=!!k}) }
R.append(list); if(!ONE&&andr){var ap=el("p","a"), al=el("a","",T.app); al.href=T.url.replace("{id}","list"); al.rel="noopener"; ap.append(al); R.append(ap)} R.append(o1); if(!ONE) G.push({id:"my-game",n:T.other,e:"",a:"",s:"+",c:["#4b5575","#2a3354"],z:[["",S.off]],r:S.hr,w:null,my:1});
cards=G.map(function(g,i){var o=make(g); o.n=i; return o}); order(); tick(++gen);
function jump(){var h=location.hash.slice(1), o=!ONE&&cards.filter(function(x){return x.g.id===h})[0]; if(!o) return; o.el.classList.add("hit"); o.el.scrollIntoView({block:"center"}); setTimeout(function(){o.el.classList.remove("hit")},2600)}
jump(); window.addEventListener("hashchange",jump); measure(); setInterval(function(){if(!document.hidden) measure()},1800000);
})();
