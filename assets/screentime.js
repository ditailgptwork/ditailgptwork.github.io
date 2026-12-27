(function(){
var L=document.documentElement.lang.slice(0,2), T={
ko:{q:"하루에 폰을 얼마나 보나요",hm:"{h}시간 {m}분",h0:"{h}시간",m0:"{m}분",year:"1년이면",days:"{d}일",daysub:"밤낮없이 꼬박 센 날짜예요",aw:"깨어 있는 시간의 {p}%",awsub:"하루 16시간 깨어 있다고 보고",ten:"10년이면 {y}",yr:"{y}년",mo:"{m}달",cmpm:"한국 평균보다 하루 {t} 길어요",cmpl:"한국 평균보다 하루 {t} 짧아요",cmpe:"한국 평균과 같아요",cmps:"평균 2시간 5분 (2025년 조사, 13세 이상)",cut:"하루 30분만 줄이면 1년에 {d}일이 돌아와요",s:["아직 배고픈 하마","한창 먹는 중인 하마","배가 터질 것 같은 하마"],share:"내 결과 보내기",txt:"내 폰은 1년에 {d}일을 먹어요. 네 폰은?",copied:"복사했어요"},
en:{q:"How long are you on your phone each day?",hm:"{h} h {m} min",h0:"{h} h",m0:"{m} min",year:"In a year that is",days:"{d} days",daysub:"counted as full 24-hour days",aw:"{p}% of your waking hours",awsub:"if you are awake 16 hours a day",ten:"In 10 years: {y}",yr:"{y} yr",mo:"{m} mo",cut:"Cut 30 minutes a day and you get {d} days back each year",s:["A hippo still waiting for its meal","A hippo in the middle of its meal","A hippo that cannot eat another bite"],share:"Send my result",txt:"My phone eats {d} days a year. How about yours?",copied:"Copied"},
ja:{q:"1日にスマホを見る時間は？",hm:"{h}時間{m}分",h0:"{h}時間",m0:"{m}分",year:"1年にすると",days:"{d}日",daysub:"24時間まるごとで数えた日数",aw:"起きている時間の{p}%",awsub:"1日16時間起きているとして",ten:"10年で{y}",yr:"{y}年",mo:"{m}か月",cut:"1日30分減らすと、1年で{d}日戻ってきます",s:["まだおなかがすいているカバ","食べている最中のカバ","もう食べられないカバ"],share:"結果を送る",txt:"わたしのスマホは1年に{d}日も食べてた。あなたのは？",copied:"コピーしました"}
}[L]; var R=document.getElementById("st"); if(!T||!R) return;
var css=document.createElement("style"); css.textContent=
"#st{background:#c6f432;color:#1b1033;border-radius:24px;margin:16px 0 8px;overflow:hidden;display:grid;grid-template-columns:1fr}"+
"#st .p{padding:22px 20px 0}#st .a{align-self:end;line-height:0;margin-top:-14px}#st .a img{width:100%;height:auto;display:block;max-width:430px;margin:0 auto}"+
"#st label{font-weight:700;display:block}#st .v{font-size:2rem;font-weight:800;line-height:1.1;margin:.1em 0 .1em;font-variant-numeric:tabular-nums}"+
"#st input[type=range]{width:100%;height:44px;margin:0;accent-color:#5b2bd6;cursor:pointer}"+
"#st .y{margin:.4em 0 0;font-weight:700}#st .n{font-size:clamp(3.4rem,18vw,5.8rem);font-weight:900;letter-spacing:-.03em;line-height:1;margin:.02em 0;font-variant-numeric:tabular-nums}"+
"#st .z{font-size:.88rem;opacity:.75;margin:.1em 0 0}#st .q{background:#1b1033;color:#fff;padding:8px 20px 20px}#st ul{list-style:none;padding:0;margin:0}#st li{border-bottom:1px solid #ffffff26;padding:11px 0;font-weight:700}#st li small{display:block;font-weight:400;opacity:.7}"+
"#st button{font:inherit;font-weight:800;border:0;border-radius:999px;background:#c6f432;color:#1b1033;padding:12px 22px;min-height:48px;margin-top:16px;cursor:pointer}"+
"@media(min-width:700px){#st{grid-template-columns:1fr 1fr}#st .p{padding:28px 10px 28px 28px;align-self:center}#st .q{grid-column:1/-1;padding:10px 28px 24px}#st ul{display:grid;grid-template-columns:1fr 1fr;column-gap:28px}#st .a{margin-top:0}}";
document.head.appendChild(css);
R.innerHTML='<div class="p"><label for="sti"></label><div class="v"></div><input id="sti" type="range" min="0" max="960" step="5"><p class="y"></p><div class="n" aria-live="polite"></div><p class="z"></p></div><div class="a"><img alt="" width="760" height="652"></div><div class="q"><ul></ul><button type="button"></button></div>';
var q=function(s){return R.querySelector(s)}, i=q("input"), img=q("img"), M=/[?&]m=(\d{1,4})/.exec(location.search), KO=125;
q("label").textContent=T.q; q(".y").textContent=T.year; q(".z").textContent=T.daysub; q("button").textContent=T.share;
i.value=M?Math.min(960,+M[1]):180;
function hm(m){m=Math.round(m); var h=Math.floor(m/60),n=m%60; return (h&&n?T.hm:h?T.h0:T.m0).replace("{h}",h).replace("{m}",n)}
function f1(x){return x<10?(Math.round(x*10)/10).toString():Math.round(x).toString()}
function draw(){
  var m=+i.value, d=m*365/1440, ds=f1(d); q(".v").textContent=hm(m); i.setAttribute("aria-valuetext",hm(m)); q(".n").textContent=T.days.replace("{d}",ds);
  var li=[[T.aw.replace("{p}",Math.round(m/960*100)),T.awsub]], mo=Math.round(d*10/30.4), y=Math.floor(mo/12), r=mo%12; li.push([T.ten.replace("{y}",(y?T.yr.replace("{y}",y):"")+(y&&r?" ":"")+(r||!y?T.mo.replace("{m}",r):"")),""]);
  if(T.cmpm) li.push([m===KO?T.cmpe:(m>KO?T.cmpm:T.cmpl).replace("{t}",hm(Math.abs(m-KO))),T.cmps]); if(m>=30) li.push([T.cut.replace("{d}",f1(30*365/1440)),""]);
  var U=q("ul"); U.innerHTML=""; li.forEach(function(x){var e=document.createElement("li"); e.textContent=x[0]; if(x[1]){var s=document.createElement("small"); s.textContent=x[1]; e.appendChild(s)} U.appendChild(e)});
  var k=m<90?0:m<240?1:2, src="/assets/hippo-"+"sml"[k]+".webp"; if(img.getAttribute("src")!==src){img.src=src; img.alt=T.s[k]}
}
i.addEventListener("input",draw); draw(); ["m","l","s"].forEach(function(k){new Image().src="/assets/hippo-"+k+".webp"});
q("button").onclick=function(){var b=this,u=location.origin+location.pathname+"?m="+i.value,x=T.txt.replace("{d}",f1(i.value*365/1440)); if(navigator.share&&/Android|iPhone|iPad/.test(navigator.userAgent)) navigator.share({text:x,url:u}).catch(function(){}); else if(navigator.clipboard) navigator.clipboard.writeText(x+" "+u).then(function(){b.textContent=T.copied; setTimeout(function(){b.textContent=T.share},1500)})};
})();
