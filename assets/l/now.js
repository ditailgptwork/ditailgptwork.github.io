(function(){var c=document.querySelector('[data-now]');if(!c)return;var h=c.querySelector('i');function p(n){return(n<10?'0':'')+n}
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function t(){var d=new Date;c.firstChild.nodeValue=d.getHours()+':'+p(d.getMinutes())+':'+p(d.getSeconds());h.textContent='.'+p(Math.floor(d.getMilliseconds()/10));if(!document.hidden&&!still)requestAnimationFrame(t);else setTimeout(t,still?1000:500)}t()})();
