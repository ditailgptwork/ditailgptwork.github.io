(function(){
var L=document.documentElement.lang.slice(0,2), T={
ko:{q:"화질",t:"보는 시간",hm:"{h}시간 {m}분",h0:"{h}시간",m0:"{m}분",use:"쓰는 데이터",month:"매일 이만큼 보면 한 달에 {g}",have:"내 데이터로는 얼마나 볼까",gb:"GB",row:"{q}로 {t}",unit:"30일로 계산했어요"},
en:{q:"Quality",t:"Watching time",hm:"{h} h {m} min",h0:"{h} h",m0:"{m} min",use:"Data used",month:"Every day like this: {g} a month",have:"How long does my data last?",gb:"GB",row:"{q}: {t}",unit:"Counted as 30 days"},
ja:{q:"画質",t:"見る時間",hm:"{h}時間{m}分",h0:"{h}時間",m0:"{m}分",use:"使うデータ量",month:"毎日これだけ見ると、1か月で{g}",have:"手持ちのデータでどれだけ見られる？",gb:"GB",row:"{q}で{t}",unit:"30日で計算しています"}
}[L]; var R=document.getElementById("dc"); if(!T||!R) return;
var Q=[["360p",.7],["480p",1.1],["720p",2.5],["1080p",5],["4K",20]], q=2;
var css=document.createElement("style"); css.textContent=
"#dc{background:#0d3b33;color:#fff;border-radius:24px;padding:22px 20px;margin:16px 0 8px}#dc .r{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 14px}#dc .r button{font:inherit;font-weight:700;border:0;border-radius:999px;padding:10px 16px;min-height:44px;background:#1b5a4f;color:#fff;cursor:pointer}#dc .r button[aria-pressed=true]{background:#ffd54a;color:#14281f}"+
"#dc .k{font-weight:700;margin:0}#dc .v{font-size:1.5rem;font-weight:800;font-variant-numeric:tabular-nums}#dc input[type=range]{width:100%;height:44px;margin:0;accent-color:#ffd54a}"+
"#dc .n{font-size:clamp(3rem,16vw,5.4rem);font-weight:900;line-height:1;letter-spacing:-.03em;margin:.05em 0 .06em;font-variant-numeric:tabular-nums}#dc .z{opacity:.8;margin:0;font-size:.95rem}"+
"#dc .h{border-top:1px solid #ffffff2e;margin-top:18px;padding-top:16px}#dc input[type=number]{font:inherit;font-size:1.3rem;font-weight:800;width:5.2em;border:0;border-radius:12px;padding:8px 12px;min-height:46px;color:#14281f;background:#fff}#dc ul{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:6px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}#dc li{background:#1b5a4f;border-radius:12px;padding:10px 12px;font-weight:700;font-variant-numeric:tabular-nums}";
document.head.appendChild(css);
R.innerHTML='<p class="k a"></p><div class="r"></div><label class="k" for="dci"><span class="b"></span> <span class="v"></span></label><input id="dci" type="range" min="10" max="600" step="10" value="60"><p class="k c" style="margin-top:10px"></p><div class="n" aria-live="polite"></div><p class="z"></p><div class="h"><label class="k" for="dcg"></label><div style="display:flex;gap:10px;align-items:center;margin-top:8px"><input id="dcg" type="number" min="0.1" max="1000" step="0.1" value="1" inputmode="decimal"><b></b></div><ul></ul></div>';
var $=function(s){return R.querySelector(s)}; $(".a").textContent=T.q; $(".b").textContent=T.t; $(".c").textContent=T.use; $(".h label").textContent=T.have; $(".h b").textContent=T.gb;
var P=/[?&]q=(\d+p|4K)/i.exec(location.search), M=/[?&]m=(\d+)/.exec(location.search); if(P) Q.forEach(function(x,i){if(x[0].toLowerCase()===P[1].toLowerCase()) q=i}); if(M) $("#dci").value=M[1];
Q.forEach(function(x,i){var b=document.createElement("button"); b.type="button"; b.textContent=x[0]; b.onclick=function(){q=i; draw()}; $(".r").appendChild(b)});
function hm(m){m=Math.round(m); var h=Math.floor(m/60),n=m%60; return (h&&n?T.hm:h?T.h0:T.m0).replace("{h}",h.toLocaleString()).replace("{m}",n)}
function gb(mb){return mb<1000?Math.round(mb/10)*10+"MB":(mb<10000?(mb/1000).toFixed(1):Math.round(mb/1000).toLocaleString())+"GB"}
function draw(){ var m=+$("#dci").value, mb=Q[q][1]*m*60/8; [].forEach.call($(".r").children,function(b,i){b.setAttribute("aria-pressed",i===q?"true":"false")}); $(".v").textContent=hm(m); $(".n").textContent=gb(mb); $(".z").textContent=T.month.replace("{g}",gb(mb*30))+" · "+T.unit;
  var g=parseFloat($("#dcg").value)||0, u=$("ul"); u.innerHTML=""; Q.forEach(function(x){var li=document.createElement("li"); li.textContent=T.row.replace("{q}",x[0]).replace("{t}",hm(g*1000/(x[1]*60/8))); u.appendChild(li)}) }
R.addEventListener("input",draw); draw();
})();
