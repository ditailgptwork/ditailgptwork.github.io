/* Indoor humidity. The sums run in this page; the weather comes from our own hourly files. Nothing is sent anywhere. */
(function(){'use strict';
var root=document.getElementById('ih'); if(!root||root.getAttribute('data-on')) return; root.setAttribute('data-on','1');
var T=JSON.parse(root.getAttribute('data-t')),L=T.l,EM=root.hasAttribute('data-embed'),A='/assets/ih/',FEED='/honest-air-data/v2/c/',Q=new URLSearchParams(location.search),KEY='ih1',NOW=function(){return Date.now()};
var css=
'@font-face{font-family:"ED Num";src:url(/assets/ed/ednum.woff2) format("woff2");font-display:block}'+
'#ih{margin:16px 0 26px;line-height:1.4}#ih *{box-sizing:border-box}#ih button,#ih input,#ih select{font:inherit;color:inherit;margin:0}#ih button{border:0;background:none;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation}#ih :focus-visible{outline:3px solid #1f6feb;outline-offset:2px}#ih [hidden]{display:none!important}#ih .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}'+
'#ih .pk{display:flex;gap:8px;margin:0 0 10px}#ih .pk label{flex:1;min-width:0}#ih .pk select{width:100%;height:46px;border-radius:14px;border:1.5px solid var(--line);background:var(--card) url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'8\' fill=\'none\' stroke=\'%238a93a0\' stroke-width=\'2.4\' stroke-linecap=\'round\'%3E%3Cpath d=\'M1.5 1.5 6 6l4.5-4.5\'/%3E%3C/svg%3E") no-repeat right 10px center;appearance:none;-webkit-appearance:none;padding:0 27px 0 12px;font-size:15px;font-weight:700;text-overflow:ellipsis}#ih .pk select option{color:#1b1f23;background:#fff}#ih .un{flex:none;width:58px;height:46px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);font-weight:800}'+
/* 장면 */
'#ih .sc{position:relative;isolation:isolate;overflow:hidden;border-radius:32px;height:648px;color:#17203a;background:#ffc53d}'+
'#ih .w0,#ih .w1,#ih .w2{position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .5s}#ih .w0{background:linear-gradient(180deg,#ffb27a,#ff8d5e)}#ih .w1{background:linear-gradient(180deg,#ffd664,#ffbd2b)}#ih .w2{background:linear-gradient(180deg,#8fdcd6,#4fb9c0)}#ih .sc.dry .w0,#ih .sc.ok .w1,#ih .sc.damp .w2{opacity:1}'+
'#ih .wi{position:absolute;left:14px;right:14px;top:14px;height:322px;border:10px solid #fff;border-radius:28px;overflow:hidden;background:#cfe7f6;box-shadow:0 10px 26px -12px rgba(40,20,0,.45),inset 0 0 0 1px rgba(23,32,58,.12)}'+
'#ih .vw{position:absolute;inset:0;background:center bottom/cover no-repeat;transition:background-image .4s}#ih .wi canvas{position:absolute;inset:0;width:100%;height:100%}'+
'#ih .fg{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,.95) 85%);opacity:0;transition:opacity .4s;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}'+
'#ih .mu{position:absolute;left:50%;top:0;bottom:0;width:10px;margin-left:-5px;background:#fff;box-shadow:0 0 0 1px rgba(23,32,58,.07)}'+
'#ih .pa{position:absolute;top:14px;width:calc(50% - 5px);padding:0 14px;z-index:2;text-shadow:0 1px 10px rgba(255,255,255,.65)}#ih .pa.a{inset-inline-start:0}#ih .pa.b{inset-inline-end:0}#ih .nt .pa{color:#fff;text-shadow:0 2px 12px rgba(10,16,50,.6)}#ih .pa span{display:block;font-weight:700;font-size:14.5px;line-height:1.25}#ih .pa b{display:flex;align-items:flex-start;font:800 58px/1 "ED Num",system-ui,sans-serif;letter-spacing:-.04em;margin-top:5px;white-space:nowrap}#ih .pa b i{font:800 24px/1 system-ui,sans-serif;font-style:normal;margin:5px 0 0 3px;letter-spacing:0}#ih .pa em{display:inline-flex;align-items:center;gap:5px;font-style:normal;font-weight:800;font-size:19px;margin-top:3px}#ih .pa em svg{width:14px;height:17px;fill:#1f7ae0}#ih .nt .pa em svg{fill:#8fd0ff}'+
'#ih .si{position:absolute;left:4px;right:4px;top:334px;height:16px;border-radius:9px;background:#fff;box-shadow:0 8px 14px -8px rgba(40,20,0,.5)}'+
'#ih .wh{position:absolute;width:206px;right:-2px;bottom:106px;aspect-ratio:600/507;z-index:3;filter:drop-shadow(0 12px 10px rgba(30,20,20,.2))}[dir=rtl] #ih .wh{right:auto;left:-2px}#ih .wh img{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .3s;transform-origin:50% 92%}#ih .sc.dry .i0,#ih .sc.ok .i1,#ih .sc.damp .i2{opacity:1;animation:ihb 3.6s ease-in-out infinite}@keyframes ihb{0%,100%{transform:none}50%{transform:scale(1.015,.985)}}#ih .ms{position:absolute;left:-8%;top:-78%;width:110%;height:115%;pointer-events:none}'+
'#ih .rm{position:absolute;inset-inline-start:22px;top:366px;z-index:4;width:54%}#ih .rm span{display:block;font-weight:800;font-size:16.5px}#ih .rm b{display:flex;align-items:flex-start;font:800 88px/1 "ED Num",system-ui,sans-serif;letter-spacing:-.05em;margin:6px 0 2px -3px;white-space:nowrap}#ih .rm b i{font:800 28px/1 system-ui,sans-serif;font-style:normal;letter-spacing:0;margin:10px 0 0 4px}#ih i.pb{margin:12px 6px 0 0!important}#ih .pa i.pb{margin:5px 3px 0 0!important}#ih .rm em{display:block;font-style:normal;font-weight:700;font-size:15px;line-height:1.3}#ih .rm em span{font:inherit;white-space:nowrap}#ih .rm button{font-weight:800;font-size:14.5px;text-decoration:underline;text-underline-offset:3px;min-height:36px;text-align:start;max-width:138px;line-height:1.25}'+
'#ih .sl{position:absolute;left:20px;right:20px;bottom:18px;z-index:5}#ih .tr{position:relative;height:18px;margin:0 17px;border-radius:9px;display:flex;overflow:visible;box-shadow:0 0 0 3px #fff,0 6px 14px -4px rgba(40,20,0,.45)}#ih .tr i{display:block;height:100%}#ih .tr i:first-child{background:#f0693a;border-radius:9px 0 0 9px}#ih .tr i:nth-child(2){background:#2fae66}#ih .tr i:nth-child(3){background:#2f7de6;border-radius:0 9px 9px 0;flex:1}#ih .tr u{position:absolute;top:-15px;width:0;text-decoration:none}#ih .tr u:before{content:"";position:absolute;left:-1.5px;top:11px;width:3px;height:26px;background:#17203a;border-radius:2px}#ih .tr u svg{position:absolute;left:-7px;top:-7px;width:14px;height:17px;fill:#17203a}'+
'#ih .sl input{position:absolute;left:0;right:0;top:-13px;width:100%;height:44px;background:none;appearance:none;-webkit-appearance:none;cursor:grab;touch-action:pan-y}#ih .sl input::-webkit-slider-runnable-track{background:none;height:44px}#ih .sl input::-moz-range-track{background:none}#ih .sl input::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;margin-top:5px;border-radius:50%;background:#17203a;border:4px solid #fff;box-shadow:0 4px 12px rgba(20,10,0,.4)}#ih .sl input::-moz-range-thumb{width:26px;height:26px;border-radius:50%;background:#17203a;border:4px solid #fff;box-shadow:0 4px 12px rgba(20,10,0,.4)}'+
'#ih .zl{position:relative;height:19px;margin:9px 17px 0;font-size:13.5px;font-weight:800}#ih .zl span{position:absolute;transform:translateX(-50%);white-space:nowrap}'+
'#ih .hp{font-size:14px;color:var(--mut);margin:10px 4px 0}'+
/* 조절 */
'#ih .ct{display:grid;gap:10px;margin-top:14px}#ih .rw{display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--card);border-radius:20px;padding:9px 10px 9px 16px;min-height:62px}[dir=rtl] #ih .rw{padding:9px 16px 9px 10px}#ih .rw>span{font-weight:700;font-size:15px;line-height:1.25;flex:1 1 0;min-width:0;overflow-wrap:anywhere;hyphens:auto}#ih .rw.co>span{flex:none}#ih .st{display:flex;align-items:center;gap:4px;flex:none}#ih .st button{width:44px;height:44px;border-radius:14px;background:var(--bg);box-shadow:inset 0 0 0 1.5px var(--line);font-size:22px;font-weight:700;line-height:1}#ih .st b{min-width:62px;text-align:center;font-size:20px;font-weight:800;font-variant-numeric:tabular-nums}#ih .sg{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}#ih .sg button{min-height:44px;padding:0 13px;border-radius:14px;font-weight:700;font-size:14.5px;box-shadow:inset 0 0 0 1.5px var(--line);background:var(--bg);white-space:nowrap}#ih .sg button[aria-pressed=true]{background:#17203a;color:#fff;box-shadow:none}@media (prefers-color-scheme:dark){#ih .sg button[aria-pressed=true]{background:#e8eaed;color:#17203a}}#ih .rw.co{flex-direction:column;align-items:stretch;padding:12px}#ih .rw.co .sg{justify-content:stretch}#ih .rw.co .sg button{flex:1 1 auto}#ih .pa b.l3{font-size:46px}'+
'#ih .an{display:grid;gap:12px;margin-top:14px;grid-template-columns:1fr 1fr}#ih .cd{background:var(--card);border-radius:24px;padding:16px;min-width:0;position:relative}#ih .cd>span{display:block;font-weight:700;font-size:14.5px;color:var(--mut)}#ih .cd>b{display:block;font-size:22px;font-weight:800;line-height:1.18;margin-top:4px;letter-spacing:-.01em;text-wrap:balance;overflow-wrap:anywhere}#ih .cd>b.n{font:800 60px/1 "ED Num",system-ui,sans-serif;letter-spacing:-.04em;display:flex;align-items:flex-start;margin-top:8px}#ih .cd>b.n i{font:800 24px/1 system-ui,sans-serif;font-style:normal;letter-spacing:0;margin:6px 0 0 4px}#ih .cd p{margin:8px 0 0;font-size:14.5px;line-height:1.42}#ih .cd .fl{display:flex;align-items:center;gap:7px;font-weight:800;font-size:18px;margin-top:9px;font-variant-numeric:tabular-nums}#ih .cd .fl svg{width:22px;height:12px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}[dir=rtl] #ih .cd .fl svg{transform:scaleX(-1)}#ih .cd .mi{display:inline-block;margin-top:10px;padding:5px 11px;border-radius:999px;font-weight:800;font-size:13.5px;line-height:1.3;color:#fff;background:#1c8a4e}#ih .cd.v:before{content:"";position:absolute;inset-inline-start:0;top:18px;width:5px;height:42px;border-radius:0 4px 4px 0;background:#1c8a4e}#ih .cd.v.s:before,#ih .cd.v.s .mi{background:#b26000}#ih .cd.v.x:before{background:#c62f2f}#ih .cd.v.n:before{background:#8a93a0}'+
'#ih .cd.wa{grid-column:1/-1}#ih .cd.wa .sg{justify-content:flex-start;margin-top:12px}#ih .cd.wa .sg button{padding:0 14px}#ih .wa b small{font-size:17px;font-weight:700;color:var(--mut)}'+
'#ih .ac{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:14px;font-size:13.5px;color:var(--mut)}#ih .ac button{min-height:44px;padding:0 18px;border-radius:999px;background:var(--btn);color:var(--btnfg);font-weight:800;font-size:14.5px}#ih .ac a{color:var(--mut)}#ih details{font-size:12.5px;color:var(--mut);margin-top:8px}#ih summary{cursor:pointer;min-height:32px;font-weight:700}#ih details p{margin:4px 0;overflow-wrap:anywhere}'+
'@media (max-width:384px){#ih .wh{width:180px}#ih .rm b{font-size:76px}#ih .rm b i{font-size:24px;margin-top:8px}#ih .rm button{max-width:118px}}@media (max-width:349px){#ih .pa{padding:0 9px}#ih .pa b{font-size:44px}#ih .pa b.l3{font-size:36px}#ih .pa b i{font-size:19px}#ih .zl{font-size:12px}#ih .st b{min-width:50px}#ih .rm b{font-size:62px}#ih .rm b i{font-size:20px}#ih .wh{width:156px}#ih .rm{inset-inline-start:18px}#ih .rm em{font-size:14px}#ih .an{grid-template-columns:1fr}}'+
'@media (min-width:720px){#ih .sc{height:520px}#ih .wi{right:auto;width:calc(55% - 14px);height:452px;left:18px;top:18px}#ih .si{right:auto;left:8px;width:calc(55% + 6px);top:468px}#ih .rm{inset-inline-start:calc(55% + 34px);top:34px;width:40%}#ih .rm b{font-size:112px}#ih .pa b.l3{font-size:58px}#ih .rm b i{font-size:34px}#ih .wh{width:290px;right:18px;bottom:104px}[dir=rtl] #ih .wh{left:22px}#ih .sl{left:calc(55% + 26px);bottom:22px}[dir=rtl] #ih .wi{left:auto;right:18px}[dir=rtl] #ih .si{left:auto;right:8px}[dir=rtl] #ih .sl{left:20px;right:calc(55% + 26px)}#ih .pa b{font-size:72px}#ih .ct{grid-template-columns:minmax(0,2fr) minmax(0,3fr)}#ih .ct.man{grid-template-columns:repeat(3,minmax(0,1fr))}#ih .ct.man .rw:not(.co){flex-direction:column;align-items:flex-start;padding:12px 16px}#ih .ct.man .rw:not(.co)>span{flex:none}#ih .ct.man .rw.co{grid-column:1/-1}#ih .an{grid-template-columns:1fr 1fr 1fr}#ih .cd.wa{grid-column:auto}#ih .cd.wa .sg button{padding:0 11px}}'+
'@media (prefers-reduced-motion:reduce){#ih .wh img{animation:none!important}}'+
'#ih.em{margin:0}#ih.em .sc{border-radius:0}';
var DROP='<svg viewBox="0 0 14 17" aria-hidden="true"><path d="M7 .6c2.7 3.500 5.700 6.600 5.700 9.800A5.700 5.700 0 0 1 7 16.200a5.700 5.700 0 0 1-5.700-5.800C1.300 7.200 4.300 4.100 7 .6z"/></svg>',ARR='<svg viewBox="0 0 22 12" aria-hidden="true"><path d="M1.500 6h18M15 1.500 19.500 6 15 10.500"/></svg>';
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function f(s){var a=arguments;return s.replace(/\{(\d)\}/g,function(m,i){return a[+i+1]})}
/* 식: phys.py 와 같다 */
var FG={s:.25,d:.5,n:.7};
function es(t){return 6.112*Math.exp(17.62*t/(243.12+t))}
function gm(t){return 216.7/(273.15+t)}
function add(t){return t<5?[1,3]:t<20?[.5,2]:[0,1]}
function calc(s){var e=es(s.to)*s.ho/100,sat=es(s.ti),g=gm(s.ti),a=add(s.to),r={};
 r.swap=Math.min(100,100*e/sat);r.lo=Math.min(100,100*(e+a[0]/g)/sat);r.hi=Math.min(100,100*(e+a[1]/g)/sat);r.mid=(r.lo+r.hi)/2;
 function lim(to){return to>=s.ti?100:100*es(to+FG[s.f]*(s.ti-to))/sat}
 function dial(x){return Math.max(10,Math.min(T.cap||50,Math.floor((x-2)/5+1e-9)*5))}
 r.lim=lim(s.to);r.dial=dial(r.lim);if(s.tmin!=null&&s.tmin<s.to-1){r.lim2=lim(s.tmin);r.dial2=dial(r.lim2)}
 r.r=s.r!=null?s.r:Math.min(99,Math.round(r.mid));var need=(sat*r.dial/100-e)*g,v=.5*s.m2*2.4*24/1000;r.w=[Math.max(0,need-a[1])*v,Math.max(0,need-a[0])*v];return r}
/* 바깥 공기: 낫파인 앱의 「창문 열기」 규칙 */
var CUT=[.5,1,4/3,5/3,2.5,10/3,5];
function airOf(rec){var a=rec.air,m=rec.model,p=null,q=null,H=36e5,now=NOW();if(!a)return null;var i=m&&m.pm25?Math.round((Math.floor(now/H)*H-Date.parse(m.t0))/H):-1;
 if(a.src==='station'&&now-Date.parse(a.at)<=3*H){p=a.pm25;q=a.pm10}else if(m&&m.pm25&&m.pm25[i]!=null){p=m.pm25[i];q=(m.pm10||[])[i]}else{p=a.pm25;q=a.pm10}
 if(p==null&&q==null)return null;var x=Math.max((p||0)/15,(q||0)/45),g=0;while(g<7&&x>CUT[g])g++;return{p:p,g:g}}
function verdict(s,c){var z=T.z,r=c.r,w=c.swap,d=w-r,v,y;
 if(r>z[1]){if(d<=-6){v='o';y='out'}else if(d>=6){v='x';y='in'}else{v='n';y=''}}
 else if(r<z[0]){if(d>=6){v='o';y='add'}else if(d<=-3){v='s';y='dry'}else{v='n';y=''}}
 else if(w>=z[1]+5){v='s';y='in'}else if(w<=z[0]-8){v='s';y='dry'}else{v='o';y='fine'}
 if(s.air&&s.air.g>6){v='x';y='air'}else if(s.air&&s.air.g>2&&(v==='o'||v==='n')){v='s';y='air'}
 return{v:v,y:y}}
/* 단위 */
var S={cc:'',id:'',to:T.d[0],ho:T.d[1],ti:T.ti,r:null,f:'d',m2:20,u:'c',live:false};
try{var sv=JSON.parse(localStorage.getItem(KEY)||'{}');['f','m2','u'].forEach(function(k){if(sv[k])S[k]=sv[k]});if(sv.ti)S.ti0=sv.ti;if(!Q.get('c')&&sv.cc){S.cc=sv.cc;S.id=sv.id}}catch(e){sv={}}
if(!sv.u){var rg=(navigator.language||'').split('-').pop();if(rg==='US'&&L.slice(0,2)==='en')S.u='f'}
if(Q.get('u'))S.u=Q.get('u')==='f'?'f':'c';if(FG[Q.get('g')])S.f=Q.get('g');
if(Q.get('t')!=null&&Q.get('h')!=null&&isFinite(+Q.get('t'))&&isFinite(+Q.get('h'))){S.to=Math.max(-50,Math.min(50,+Q.get('t')));S.ho=Math.max(5,Math.min(100,+Q.get('h')));S.cc='';S.fix=1}else if(Q.get('c')){S.cc=Q.get('c').toUpperCase();S.id=Q.get('p')||''}
if(+Q.get('r')>=5&&+Q.get('r')<=95)S.r=+Q.get('r');
function save(){try{localStorage.setItem(KEY,JSON.stringify({cc:S.cc,id:S.id,f:S.f,m2:S.m2,u:S.u,ti:S.ti0}))}catch(e){}}
function deg(t){var v=Math.round(S.u==='f'?t*1.8+32:t);return(v===0?0:v)}
function dg(t){return String(deg(t)).replace('-','\u2212')+'\u00b0'}
function pc(n){return T.pb?'%'+n:n+(T.ps||'')+'%'}
function bigp(n){return T.pb?'<i class="pb">%</i>'+n:n+'<i>%</i>'}
/* 골격 */
root.innerHTML='';var stl=h('style');stl.textContent=css;document.head.appendChild(stl);if(EM)root.classList.add('em');
var pk=h('div','pk'),cS=h('select'),tS=h('select'),lb1=h('label',0,'<span class="vh">'+esc(T.cc)+'</span>'),lb2=h('label',0,'<span class="vh">'+esc(T.tw)+'</span>'),un=h('button','un');lb1.append(cS);lb2.append(tS);pk.append(lb1,lb2,un);un.type='button';un.setAttribute('aria-label','\u00b0C / \u00b0F');
var sc=h('div','sc'),wi=h('div','wi'),vw=h('div','vw'),c1=h('canvas'),fg=h('div','fg'),c2=h('canvas'),pa=h('div','pa a'),pb=h('div','pa b');wi.append(vw,c1,fg,c2,h('div','mu'),pa,pb);
var wh=h('div','wh'),ms=h('canvas','ms');wh.append(ms);['dry','ok','damp'].forEach(function(n,i){var im=h('img','i'+i);im.src=A+n+'.webp';im.alt='';im.width=600;im.height=507;im.decoding='async';wh.append(im)});
var rm=h('div','rm'),sl=h('div','sl'),tr=h('div','tr'),mk=h('u',0,DROP),rg0=h('input'),zl=h('div','zl');rg0.type='range';rg0.min=5;rg0.max=95;rg0.step=1;rg0.setAttribute('aria-label',T.rm+' %');
var zz=T.z;[zz[0]-5,zz[1]-zz[0],95-zz[1]].forEach(function(n){var i=h('i');i.style.width=n/90*100+'%';tr.append(i)});tr.append(mk);[[5,zz[0]],[zz[0],zz[1]],[zz[1],95]].forEach(function(a,i){var s=h('span',0,esc(T.zn[i]));s.style.left=((a[0]+a[1])/2-5)/90*100+'%';zl.append(s)});if(getComputedStyle(root).direction==='rtl')tr.style.direction=zl.style.direction=rg0.style.direction='ltr';
sl.append(tr,rg0,zl);sc.append(h('i','w0'),h('i','w1'),h('i','w2'),wi,h('div','si'),rm,wh,sl);
var hp=h('p','hp',esc(T.hp)),ct=h('div','ct'),an=h('div','an'),ac=h('div','ac'),det=h('details'),own=h('div','rw');
function stepper(name,get,set){var r=h('div','rw'),s=h('div','st'),m=h('button',0,'\u2212'),p=h('button',0,'+'),b=h('b');m.type=p.type='button';m.setAttribute('aria-label',name+' \u2212');p.setAttribute('aria-label',name+' +');r.append(h('span',0,esc(name)),s);s.append(m,b,p);
 function hold(btn,d){var t=0,k=0;function go(){set(d*(k++>9?5:1));t=setTimeout(go,k>1?110:420)}btn.addEventListener('pointerdown',function(e){e.preventDefault();btn.focus({preventScroll:true});k=0;go()});['pointerup','pointerleave','pointercancel'].forEach(function(n){btn.addEventListener(n,function(){clearTimeout(t)})});btn.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();set(d)}})}
 hold(m,-1);hold(p,1);r.up=function(){b.textContent=get()};return r}
function mv(k,lo,hi){return function(d){if(k!=='ho'&&S.u==='f'){var n=Math.round(S[k]*1.8+32)+d;S[k]=Math.max(lo,Math.min(hi,(n-32)/1.8))}else S[k]=Math.max(lo,Math.min(hi,Math.round(S[k])+d));if(k==='ti')S.ti0=S.ti;draw();save()}}
var r1=stepper(T.oT,function(){return dg(S.to)},mv('to',-50,50)),r2=stepper(T.oH,function(){return pc(Math.round(S.ho))},mv('ho',5,100)),r3=stepper(T.rt,function(){return dg(S.ti)},mv('ti',10,35));
var r4=h('div','rw co'),g4=h('div','sg');r4.append(h('span',0,esc(T.gl)),g4);['s','d','n'].forEach(function(k,i){var b=h('button',0,esc(T.g[i]));b.type='button';b.dataset.k=k;b.onclick=function(){S.f=k;draw();save()};g4.append(b)});ct.append(r1,r2,r3,r4);
var k1=h('div','cd v'),k2=h('div','cd'),k3=h('div','cd wa'),k3b=h('b'),k3p=h('p'),g3=h('div','sg');k3.append(h('span',0,esc(T.wa)),k3b,k3p,g3);an.append(k1,k2,k3);
var SZ=null;function sizes(){var ft=S.u==='f';if(SZ===ft)return;SZ=ft;g3.innerHTML='';(ft?[[100,9.3],[200,18.6],[300,27.9],[500,46.5],[1000,92.9]]:T.sz||[[10,10],[20,20],[30,30],[50,50],[80,80]]).forEach(function(a){var b=h('button',0,esc(a[2]||a[0]+(ft?' sq ft':' m\u00b2')));b.type='button';b.dataset.m=a[1];b.onclick=function(){S.m2=a[1];draw();save()};g3.append(b)});var v=[].slice.call(g3.children),n=v.reduce(function(p,b){return Math.abs(b.dataset.m-S.m2)<Math.abs(p.dataset.m-S.m2)?b:p});S.m2=+n.dataset.m}
var cp=h('button',0,esc(T.cp)),sp=h('span');cp.type='button';ac.append(cp,sp);det.append(h('summary',0,esc(T.da)),h('div'));
root.append(pk,sc);if(!EM)root.append(hp,ct,an,ac,det);
/* 그리기 */
var cur='';
function state(r){return r<T.z[0]?'dry':r>T.z[1]?'damp':'ok'}
function half(x){return Math.round(x*2)/2}
function num(x,d){return x.toLocaleString(L,{maximumFractionDigits:d,minimumFractionDigits:0})}
function night(){var t=NOW(),d=new Date(t),lat=S.lat,lon=S.lon;if(lat==null){var hh=d.getHours();return hh<7||hh>=18}
 var n=(t-Date.UTC(d.getUTCFullYear(),0,0))/864e5,de=-.4093*Math.cos(2*Math.PI/365*(n+10)),ha=((d.getUTCHours()+d.getUTCMinutes()/60+lon/15)-12)/12*Math.PI,k=Math.PI/180;return Math.sin(lat*k)*Math.sin(de)+Math.cos(lat*k)*Math.cos(de)*Math.cos(ha)<-.05}
function draw(){var c=calc(S),st=state(c.r),v=verdict(S,c);S.c=c;sizes();
 if(st!==cur){sc.classList.remove('dry','ok','damp');sc.classList.add(st);cur=st}
 var nt=night(),pic=A+(S.to<=3?'cold':S.to<=22?'mild':'hot')+(nt?'-n':'')+'.webp';if(vw.dataset.p!==pic){vw.dataset.p=pic;vw.style.backgroundImage='url('+pic+')'}wi.classList.toggle('nt',nt);
 pa.innerHTML='<span>'+esc(T.out)+'</span><b>'+String(deg(S.to))+'<i>\u00b0</i></b><em>'+DROP+pc(Math.round(S.ho))+'</em>';
 pb.innerHTML='<span>'+esc(f(Math.abs(S.to-S.ti)<1?T.eq:S.to<S.ti?T.wm:T.cl,dg(S.ti)))+'</span><b'+(c.swap>99.4?' class="l3"':'')+'>'+bigp(Math.round(c.swap))+'</b>';
 rm.innerHTML='<span>'+esc(T.rm)+'</span><b>'+bigp(c.r)+'</b>';if(S.r==null)rm.append(h('em',0,f(T.es,Math.round(c.lo),Math.min(99,Math.round(c.hi))).split('|').map(function(x){return'<span>'+esc(x)+'</span>'}).join('')));else{var bk=h('button',0,esc(T.re));bk.type='button';bk.onclick=function(){S.r=null;draw()};rm.append(bk)}
 rg0.value=c.r;rg0.setAttribute('aria-valuetext',pc(c.r)+' '+T.zn[st==='dry'?0:st==='ok'?1:2]);mk.hidden=c.lim>94;mk.style.left=(Math.max(5,c.lim)-5)/90*100+'%';
 fg.style.opacity=c.r>=c.lim-6?Math.min(.62,(c.r-c.lim+7)/30):0;WX.k=c.r>=c.lim?Math.min(1,.25+(c.r-c.lim)/28):0;WX.mist=st==='dry';kick();
 if(EM)return;
 r1.up();r2.up();r3.up();[].forEach.call(g4.children,function(b){b.setAttribute('aria-pressed',b.dataset.k===S.f)});[].forEach.call(g3.children,function(b){b.setAttribute('aria-pressed',+b.dataset.m===S.m2)});
 k1.className='cd v '+v.v;var y=v.y==='air'?f(T.y.air,Math.round(S.air.p==null?0:S.air.p)):v.y?T.y[v.y]:'';
 k1.innerHTML='<span>'+esc(T.wi)+'</span><b>'+esc(T.v[v.v])+'</b><div class="fl">'+pc(c.r)+ARR+pc(Math.round(c.swap))+'</div><p>'+esc(y)+'</p>'+(v.v==='o'||v.v==='s'?'<span class="mi">'+esc(S.to<10?T.t5:T.t10)+'</span>':'');
 var dh=c.r>T.z[1],need=c.r<T.z[0]||S.r!=null,x='';
 if(dh){x='<span>'+esc(T.de)+'</span><b class="n">'+bigp(T.dh)+'</b><p>'+esc(S.to<S.ti&&c.lim<96?f(T.sw,Math.round(c.lim)):T.dn)+'</p>'}
 else if(!need){x='<span>'+esc(T.hu)+'</span><b>'+esc(T.off)+'</b><p>'+esc(T.offs)+'</p>'+(c.lim<96?'<p>'+esc(f(T.sw,Math.round(c.lim)))+'</p>':'')}
 else{x='<span>'+esc(T.hu)+'</span><b class="n">'+bigp(c.dial)+'</b><p>'+esc(c.lim<96?f(T.sw,Math.round(c.lim)):T.nw)+'</p>'+(c.dial2!=null&&c.dial2<c.dial?'<p><strong>'+esc(f(T.tn,dg(S.tmin),c.dial2))+'</strong></p>':'')}
 k2.innerHTML=x;
 var w=c.w,q=S.u==='f'?3.785:1,lo=S.u==='f'?Math.round(w[0]/q*10)/10:half(w[0]),hi=S.u==='f'?Math.max(.1,Math.round(w[1]/q*10)/10):Math.max(.5,half(w[1]));k3.hidden=!need||dh||w[1]<.15;
 k3b.innerHTML=esc(f(S.u==='f'?T.ga:T.li,lo===hi?num(hi,1):lo?num(lo,1)+'\u2013'+num(hi,1):'\u2264 '+num(hi,1)));k3p.textContent=f(T.ws,c.dial);
 sp.innerHTML=S.live?esc(f(T.src,S.src,S.when)):''}
/* 눈·비·물방울·물안개 */
var WX={k:0,mist:false,snow:0,rain:0},R=(function(s){return function(){s=(s*16807)%2147483647;return s/2147483647}})(20261231),DR=[],FL=[],MI=[],on=true,raf=0,last=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
for(var i=0;i<150;i++)DR.push({x:R(),y:Math.pow(R(),.75),s:1.6+Math.pow(R(),2.6)*6.5,v:R()<.09?.006+R()*.012:0,p:R()});
for(i=0;i<70;i++)FL.push({x:R(),y:R(),s:1.200+R()*2.600,v:.05+R()*.07,w:R()*6.3});
function puff(l,r){var d=r()<.45;return{l:l,d:d,a:(r()-.5)*(d?1.500:1.150),v:.7+r()*.6,s:d?.9+r()*1.5:4+r()*6}}
function fit(c){var r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*d),q=Math.round(r.height*d);if(!w)return null;if(c.width!==w||c.height!==q){c.width=w;c.height=q}var x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,r.width,r.height);x.W=r.width;x.H=r.height;return x}
function paint(t){var dt=Math.min(.1,(t-last)/1000||0);last=t;
 var x=fit(c1);if(x&&(WX.snow||WX.rain)){if(WX.snow){x.fillStyle='rgba(255,255,255,.92)';FL.forEach(function(a){a.y+=a.v*dt*1.4;a.w+=dt;if(a.y>1.05){a.y=-.05;a.x=Math.random()}x.beginPath();x.arc((a.x+Math.sin(a.w)*.012)*x.W,a.y*x.H,a.s,0,7);x.fill()})}else{x.strokeStyle='rgba(70,110,170,.5)';x.lineWidth=1.600;x.lineCap='round';x.beginPath();FL.forEach(function(a){a.y+=(a.v*9)*dt;if(a.y>1.05){a.y=-.08;a.x=Math.random()}x.moveTo(a.x*x.W,a.y*x.H);x.lineTo(a.x*x.W-3,a.y*x.H+13)});x.stroke()}}
 x=fit(c2);if(x&&WX.k>0){var n=Math.round(DR.length*WX.k);for(var i=0;i<n;i++){var a=DR[i];if(a.v&&!still){a.p+=a.v*dt*6;if(a.p>1.300)a.p=0}var X=a.x*x.W,Y=(a.v?a.p:a.y)*x.H,s=a.s*(a.v?1.150:1);if(a.v){var g0=x.createLinearGradient(0,Y-70,0,Y);g0.addColorStop(0,'rgba(120,165,205,0)');g0.addColorStop(1,'rgba(120,165,205,.32)');x.fillStyle=g0;x.fillRect(X-s*.55,Y-70,s*1.1,70)}
  x.save();x.translate(X,Y);x.scale(1,a.v?1.350:1.080);var g=x.createRadialGradient(-s*.3,-s*.4,s*.1,0,0,s);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.45,'rgba(196,224,244,.75)');g.addColorStop(1,'rgba(74,128,178,.85)');x.fillStyle=g;x.beginPath();x.arc(0,0,s,0,7);x.fill();x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.arc(-s*.32,-s*.38,s*.24,0,7);x.fill();x.restore()}}
 x=fit(ms);if(x){if(WX.mist){for(var q0=0;q0<3&&MI.length<130&&!still;q0++)MI.push(puff(0,Math.random));if(still&&!MI.length)for(var j=0;j<90;j++)MI.push(puff(j/90,R))}
  var ox=x.W*.466,oy=x.H*.930;MI=MI.filter(function(p){return p.l<1&&(WX.mist||p.l>.06)});MI.forEach(function(p){if(!still)p.l+=dt*.42*p.v;var q=p.l,u=x.H*.86*(1-Math.pow(1-q,2)),X=ox+Math.sin(p.a)*u*.82,Y=oy-u*(1-.12*Math.abs(p.a)),s=p.s*(p.d?1:1+q*2.2),al=(p.d?1:.5)*Math.sin(Math.PI*Math.min(1,q*1.080+.03))*(1-q*.4);if(al<=0)return;if(p.d){x.fillStyle='rgba(255,255,255,'+al+')';x.beginPath();x.arc(X,Y,s,0,7);x.fill();return}var g=x.createRadialGradient(X,Y,0,X,Y,s);g.addColorStop(0,'rgba(255,255,255,'+al+')');g.addColorStop(.55,'rgba(238,248,255,'+al*.55+')');g.addColorStop(1,'rgba(238,248,255,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,s,0,7);x.fill()})}
 }
function active(){return WX.snow||WX.rain||WX.mist||MI.length||WX.k>0}
function loop(t){raf=0;if(!on)return;if(t-last>30||!last)paint(t);if(active()&&!still)raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&on)raf=requestAnimationFrame(loop)}
if('IntersectionObserver'in window)new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on)kick()}).observe(sc);addEventListener('resize',kick);
/* 동네 */
var IDX=null,LST={},GRP={};
function get(u){return fetch(u).then(function(r){if(!r.ok)throw r.status;return r.json()})}
function fillC(){cS.innerHTML='';cS.append(new Option(T.own,''));var dn;try{dn=new Intl.DisplayNames([L],{type:'region'})}catch(e){}Object.keys(IDX.c).map(function(k){return[k,dn?dn.of(k):k]}).sort(function(a,b){return a[1].localeCompare(b[1],L)}).forEach(function(a){cS.append(new Option(a[1],a[0]))});cS.value=S.cc}
function list(cc){return LST[cc]?Promise.resolve(LST[cc]):get(A+'p/'+cc+'.json').then(function(j){return LST[cc]=j})}
function useLocal(cc){return(T.lc||[]).indexOf(cc)>=0}
function fillT(cc,rows){tS.innerHTML='';var lo=useLocal(cc);rows.map(function(a){return[a[0],lo&&a[3]?a[3]:a[2]]}).sort(function(a,b){return a[1].localeCompare(b[1],L)}).forEach(function(a){tS.append(new Option(a[1],a[0]))});tS.value=S.id}
function manual(){S.cc='';S.id='';S.live=false;S.tmin=null;S.air=null;S.lat=S.lon=null;WX.snow=WX.rain=0;cS.value='';lb2.hidden=true;r1.hidden=r2.hidden=false;ct.classList.add('man');det.hidden=true}
function place(cc,id){S.cc=cc;return list(cc).then(function(rows){var a=rows.filter(function(x){return x[0]===id})[0]||rows[0];S.id=a[0];lb2.hidden=false;fillT(cc,rows);r1.hidden=r2.hidden=true;ct.classList.remove('man');var u=FEED+cc+'/'+a[1]+'.json';return(GRP[u]?Promise.resolve(GRP[u]):get(u).then(function(j){return GRP[u]=j})).then(function(j){var rec=j.cities.filter(function(c){return c.id===a[0]})[0],w=rec&&rec.wx;if(!w||w.temp==null||w.hum==null)throw 'nowx';
  S.to=w.temp;S.ho=w.hum;S.live=true;S.src=w.src;S.lat=rec.lat;S.lon=rec.lon;S.tmin=(rec.limits||[]).indexOf('forecast')>=0?null:w.tmin;S.air=airOf(rec);if(!S.ti0)S.ti=S.to>T.ti+2?Math.round(S.to):T.ti;var k=w.wmo;WX.snow=(k>=71&&k<=77)||k===85||k===86;WX.rain=!WX.snow&&k>=51&&k<=82;
  try{S.when=new Date(w.at).toLocaleTimeString(L,{hour:'2-digit',minute:'2-digit',timeZone:rec.tz})}catch(e){S.when=''}
  det.hidden=false;det.lastChild.innerHTML=(j.attr||[]).map(function(x){return'<p>'+esc(x)+'</p>'}).join('');draw();save();root.style.minHeight=0})})}
function fail(){sp.textContent=T.er;root.style.minHeight=0}
cS.onchange=function(){if(!cS.value){manual();draw();save()}else place(cS.value,'').catch(function(){manual();draw();fail()})};
tS.onchange=function(){place(S.cc,tS.value).catch(function(){var k=S.cc;manual();draw();fail()})};
un.onclick=function(){S.u=S.u==='f'?'c':'f';un.textContent=S.u==='f'?'\u00b0F':'\u00b0C';draw();save()};un.textContent=S.u==='f'?'\u00b0F':'\u00b0C';
rg0.addEventListener('input',function(){S.r=+rg0.value;draw()});
cp.onclick=function(){var q=new URLSearchParams();if(S.cc){q.set('c',S.cc);q.set('p',S.id)}else{q.set('t',Math.round(S.to*10)/10);q.set('h',Math.round(S.ho))}if(S.f!=='d')q.set('g',S.f);if(S.r!=null)q.set('r',S.r);var u=location.origin+location.pathname+'?'+q;function ok(){cp.textContent=T.cd;setTimeout(function(){cp.textContent=T.cp},1800)}
 if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,function(){prompt('',u)});else prompt('',u)};
if(!S.ti0)S.ti=T.ti;else S.ti=S.ti0;manual0();draw();
function manual0(){lb2.hidden=!S.cc;r1.hidden=r2.hidden=!!S.cc;ct.classList.toggle('man',!S.cc);det.hidden=true}
get(A+'idx.json?v=1').then(function(j){IDX=j;if(S.fix){fillC();manual();draw();root.style.minHeight=0;return}var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}if(!S.cc||!j.c[S.cc]){var a=j.z[z];if(a){S.cc=a[0];S.id=a[1]}else S.cc=''}fillC();if(!S.cc){manual();draw();root.style.minHeight=0;return}return place(S.cc,S.id).then(function(){cS.value=S.cc})}).catch(function(){if(IDX)cS.value='';manual();draw();fail()});
window.__ih={S:S,calc:calc,verdict:verdict};
})();
