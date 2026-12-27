(function(){
var L=document.documentElement.lang.slice(0,2);
var T={
ko:{ck:"재는 중",ok:"이 기기 시계는 {s}초 {d}",fast:"빨라요",slow:"느려요",same:"이 기기 시계는 거의 정확해요 (0.05초 안)",err:"오차 ±{e}초",re:"다시 재기",fail:"지금은 못 쟀어요. 기기 시계를 그대로 보여 주고 있어요.",target:"열리는 시각",left:"{h}시간 {m}분 {s}초 남았어요",left2:"{m}분 {s}초 남았어요",left3:"{s}초 남았어요",go:"지금이에요",past:"{s}초 지났어요",snd:"마지막 3초 소리",full:"크게 보기",ms:"밀리초",link:"이 카운트다운 링크 복사",copied:"복사했어요",clear:"지우기",share:"{t}에 열려요. 같이 보고 눌러요"},
en:{ck:"Measuring",ok:"This device is {s} s {d}",fast:"fast",slow:"slow",same:"This device is right on time (within 0.05 s)",err:"margin ±{e} s",re:"Measure again",fail:"Could not measure right now. Showing the clock of this device.",target:"Opens at",left:"{h} h {m} min {s} s left",left2:"{m} min {s} s left",left3:"{s} s left",go:"Now",past:"{s} s ago",snd:"Beep for the last 3 seconds",full:"Full screen",ms:"Milliseconds",link:"Copy a link to this countdown",copied:"Copied",clear:"Clear",share:"Opens at {t}. Watch the same clock"},
ja:{ck:"計測中",ok:"この端末の時計は{s}秒{d}",fast:"進んでいます",slow:"遅れています",same:"この端末の時計はほぼ正確です（0.05秒以内）",err:"誤差 ±{e}秒",re:"もう一度はかる",fail:"いまは計測できませんでした。端末の時計をそのまま表示しています。",target:"開始時刻",left:"あと{h}時間{m}分{s}秒",left2:"あと{m}分{s}秒",left3:"あと{s}秒",go:"いま",past:"{s}秒過ぎました",snd:"最後の3秒を音で知らせる",full:"大きく表示",ms:"ミリ秒",link:"このカウントダウンのリンクをコピー",copied:"コピーしました",clear:"消す",share:"{t}に開始。同じ時計で待とう"}
}[L]||null; if(!T) return;
var R=document.getElementById("ck"); if(!R) return;
var css=document.createElement("style"); css.textContent=
"#ck{background:#0f1424;color:#fff;border-radius:24px;padding:26px 18px 20px;text-align:center;margin:16px 0 8px;position:relative}"+
"#ck .d{font-size:.95rem;opacity:.75;margin:0}"+
"#ck .t{font-variant-numeric:tabular-nums;font-feature-settings:'tnum';font-weight:800;letter-spacing:-.02em;line-height:1.05;font-size:clamp(3rem,15.5vw,7.4rem);margin:.06em 0 .02em;white-space:nowrap}"+
"#ck .t small{font-size:.42em;opacity:.7;font-weight:700;margin-inline-start:.08em}"+
"#ck .o{margin:.2em 0 0;font-size:1rem}#ck .o b{color:#ffd54a}#ck .o b,#ck .o span,#ck .o button{white-space:nowrap}#ck .o span{opacity:.65;font-size:.88rem;margin-inline-start:.5em}"+
"#ck .r{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:16px 0 0}"+
"#ck button,#ck label.b{font:inherit;font-size:.95rem;border:0;border-radius:999px;padding:11px 16px;min-height:44px;background:#242b44;color:#fff;cursor:pointer;display:inline-flex;align-items:center;gap:8px}"+
"#ck [hidden]{display:none!important}"+
"#ck button[aria-pressed=true]{background:#ffd54a;color:#14182a;font-weight:700}"+
"#ck .g{margin:18px auto 0;max-width:460px;background:#1a2036;border-radius:18px;padding:14px}"+
"#ck .g .h{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap}"+
"#ck input[type=time]{font:inherit;font-size:1.25rem;font-weight:700;border:0;border-radius:12px;padding:9px 12px;background:#fff;color:#14182a;min-height:46px}"+
"#ck .l{font-size:1.35rem;font-weight:800;margin:.6em 0 .1em;font-variant-numeric:tabular-nums;min-height:1.4em}"+
"#ck.hot{background:#b3261e}#ck.hot .g{background:#8c1d18}#ck.now{background:#1f7a3f}#ck.now .g{background:#155c2f}"+
"#ck:fullscreen{border-radius:0;display:flex;flex-direction:column;justify-content:center}#ck:fullscreen .t{font-size:min(21vw,46vh)}";
document.head.appendChild(css);
R.innerHTML='<p class="d"></p><div class="t" role="timer" aria-live="off">--:--:--<small></small></div><p class="o" aria-live="polite"></p><div class="g"><div class="h"><label for="ckt"></label><input id="ckt" type="time" step="1"><button type="button" class="x" hidden></button></div><div class="l"></div></div><div class="r"><button type="button" class="m"></button><button type="button" class="s"></button><button type="button" class="f"></button><button type="button" class="k" hidden></button></div>';
var q=function(s){return R.querySelector(s)}, D=q(".d"),t=q(".t"),O=q(".o"),inp=q("#ckt"),lf=q(".l"),bm=q(".m"),bs=q(".s"),bf=q(".f"),bk=q(".k"),bx=q(".x");
R.querySelector("label").textContent=T.target; bm.textContent=T.ms; bs.textContent=T.snd; bf.textContent=T.full; bk.textContent=T.link; bx.textContent=T.clear;
var off=0,ms=true,snd=true,target=null,ac=null,last=-9,meas=0;
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
if(store.get("ck_ms")==="0") ms=false; if(store.get("ck_s")==="0") snd=false;
function pr(b,v){b.setAttribute("aria-pressed",v?"true":"false")} pr(bm,ms); pr(bs,snd);
/* the page's own server stamps every answer with its clock, one second at a time. Asking around the moment the second turns narrows it down */
function now(){return performance.timeOrigin+performance.now()}
async function measure(){
  var id=++meas; O.textContent=T.ck+"…"; var lo=-1e12,hi=1e12,n=0,bad=0,drift=Date.now()-now();
  while(n<16&&bad<4&&hi-lo>24){
    var wait=0; if(n>1){var mid=(lo+hi)/2, s=(now()+mid)%1000; wait=(1000-s)%1000; if(wait<12) wait+=1000; wait-=9}
    await new Promise(function(r){setTimeout(r,Math.max(n?25:0,wait))}); if(id!==meas) return;
    var a=now(),r; try{r=await fetch("/robots.txt?ck="+(n===0?0:1),{method:"HEAD",cache:"no-store"})}catch(e){bad++;continue}
    var b=now(), h=r.headers.get("date"); if(!h){bad++;continue}
    var S=Date.parse(h); if(b-a>1500){bad++;continue}
    var l=S-b, u=S+1000-a; if(l>hi||u<lo){lo=-1e12;hi=1e12;bad++} lo=Math.max(lo,l); hi=Math.min(hi,u); n++;
  }
  if(id!==meas) return;
  if(hi-lo>1500){off=drift; O.innerHTML=""; O.append(T.fail); btn(); return}
  off=(lo+hi)/2; var e=Math.max(.01,(hi-lo)/2000), dv=(Date.now()-now()-off)/1000, A=Math.abs(dv), b0=document.createElement("b"), sp=document.createElement("span");
  b0.textContent=A<.05?T.same:T.ok.replace("{s}",A<10?A.toFixed(2):A.toFixed(0)).replace("{d}",dv>0?T.fast:T.slow); sp.textContent=T.err.replace("{e}",e.toFixed(2)); O.innerHTML=""; O.append(b0,sp); btn();
}
function btn(){var b=document.createElement("button"); b.type="button"; b.textContent=T.re; b.style.cssText="margin-inline-start:10px;padding:6px 12px;min-height:34px;font-size:.85rem"; b.onclick=measure; O.append(b)}
function p2(n){return (n<10?"0":"")+n}
function beep(f,d){ if(!snd||!ac) return; var o=ac.createOscillator(),g=ac.createGain(); o.frequency.value=f; g.gain.setValueAtTime(.0001,ac.currentTime); g.gain.exponentialRampToValueAtTime(.35,ac.currentTime+.01); g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime+d+.02)}
function wake(){ if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}} else if(ac.state==="suspended") ac.resume(); if(navigator.wakeLock&&!wake.l) navigator.wakeLock.request("screen").then(function(l){wake.l=l; l.addEventListener("release",function(){wake.l=null})}).catch(function(){}) }
document.addEventListener("pointerdown",wake); document.addEventListener("visibilitychange",function(){if(!document.hidden&&target!==null) wake()});
function setTarget(v,save){ var m=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(v||""); if(!m){target=null; lf.textContent=""; bk.hidden=bx.hidden=true; R.className=""; return}
  target=[+m[1],+m[2],+(m[3]||0)]; bk.hidden=bx.hidden=false; last=-9; if(save) store.set("ck_t",v) }
inp.addEventListener("input",function(){setTarget(inp.value,true)}); bx.onclick=function(){inp.value=""; setTarget(""); store.set("ck_t","")};
bm.onclick=function(){ms=!ms; pr(bm,ms); store.set("ck_ms",ms?"1":"0")}; bs.onclick=function(){snd=!snd; pr(bs,snd); store.set("ck_s",snd?"1":"0"); wake(); if(snd) beep(880,.12)};
bf.onclick=function(){document.fullscreenElement?document.exitFullscreen():(R.requestFullscreen&&R.requestFullscreen()); wake()};
bk.onclick=function(){ var u=location.origin+location.pathname+"?t="+inp.value, x=T.share.replace("{t}",inp.value); if(navigator.share&&/Android|iPhone|iPad/.test(navigator.userAgent)) navigator.share({text:x,url:u}).catch(function(){}); else if(navigator.clipboard) navigator.clipboard.writeText(u).then(function(){bk.textContent=T.copied; setTimeout(function(){bk.textContent=T.link},1500)}) };
var q0=/[?&]t=([0-9:%A-Fa-f]+)/.exec(location.search), t0=q0?decodeURIComponent(q0[1]):store.get("ck_t"); if(t0&&/^\d{1,2}:\d{2}(:\d{2})?$/.test(t0)){inp.value=t0; setTarget(t0)}
var df=new Intl.DateTimeFormat(document.documentElement.lang,{year:"numeric",month:"long",day:"numeric",weekday:"long"}), tz=""; try{tz=new Intl.DateTimeFormat(document.documentElement.lang,{timeZoneName:"long"}).formatToParts(new Date()).filter(function(p){return p.type==="timeZoneName"})[0].value}catch(e){}
var ld="";
function draw(){
  var n=now()+off, d=new Date(n), s=p2(d.getHours())+":"+p2(d.getMinutes())+":"+p2(d.getSeconds());
  t.firstChild.nodeValue=s; t.lastChild.textContent=ms?"."+("00"+d.getMilliseconds()).slice(-3):"";
  var dd=df.format(d)+(tz?" · "+tz:""); if(dd!==ld){D.textContent=dd; ld=dd}
  if(target){ var g=new Date(n); g.setHours(target[0],target[1],target[2],0); var df2=g-n; if(df2<-3600000) df2+=86400000;
    var c=""; if(df2<=-10000) lf.textContent=T.past.replace("{s}",Math.floor(-df2/1000)); else if(df2<=0){lf.textContent=T.go; c="now"} else {var z=Math.ceil(df2/1000),H=Math.floor(z/3600),M=Math.floor(z%3600/60); lf.textContent=(H?T.left:M?T.left2:T.left3).replace("{h}",H).replace("{m}",M).replace("{s}",z%60); if(z<=10) c="hot"; if(z!==last&&z<=3) beep(880,.1)}
    var zz=df2>0?Math.ceil(df2/1000):0; if(zz!==last){ if(zz===0&&last===1) beep(1320,.45); last=zz } if(R.className!==c) R.className=c }
  requestAnimationFrame(draw)
}
measure(); draw(); setInterval(function(){if(!document.hidden) measure()},600000);
})();
