/* فن ردن — تبديل اللغة (عربي / English). الواجهة بس: الفواتير ورسائل الواتساب ورابط التتبّع تبقى عربي */
(function(){
var L='ar';try{L=localStorage.getItem('fr-lang')||'ar'}catch(e){}
window.FR_LANG=L;
window.frSetLang=function(l){try{localStorage.setItem('fr-lang',l)}catch(e){}location.reload()};
if(L!=='en')return;
var H=document.documentElement;H.setAttribute('dir','ltr');H.setAttribute('lang','en');H.classList.add('en');
var v=(document.currentScript&&document.currentScript.src.split('?')[1])||'';
document.write('<script src="en.js'+(v?'?'+v:'')+'"><\/script><script src="guide.en.js'+(v?'?'+v:'')+'"><\/script>');
var AR=/[\u0600-\u06FF]/,M=null,RX=null,
SKIP='script,style,textarea,[data-noi18n],.ivdoc,.tf-inv,code,.tmp,#mpv,.tmv',
LT='\\u0621-\\u064A\\u066E-\\u06D3',
EXTRA=[[/(\d) ?ص(?![\u0621-\u064A])/g,'$1 AM'],[/(\d) ?م(?![\u0621-\u064A])/g,'$1 PM'],[/،/g,','],[/؟/g,'?'],[/؛/g,';']],
PRE=[[/لـ(?=[\u0621-\u064A])/g,'لـ '],[/بـ(?=[\u0621-\u064A])/g,'بـ ']];
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function init(){if(M)return true;var D=window.FR_EN;if(!D)return false;M=D;var K=Object.keys(D).filter(function(k){return k.length>=2&&D[k]}).sort(function(a,b){return b.length-a.length});
 RX=new RegExp('(?<!['+LT+'])('+K.map(esc).join('|')+')(?!['+LT+'])','g');return true}
var SW=/[←→]/,DN=new WeakMap();function sw(t){return SW.test(t)?t.replace(/[←→]/g,function(c){return c==='←'?'→':'←'}):t}
function tr1(t){var s=t.trim();if(M[s])return t.replace(s,M[s]);var o=t;for(var i=0;i<PRE.length;i++)o=o.replace(PRE[i][0],PRE[i][1]);return o.replace(RX,function(m){return M[m]||m})}
function tr(t){if(!t)return t;if(!AR.test(t))return sw(t);
 var o=t.split(/(\{[^}]*\})/).map(function(p,i){return i%2?p:(AR.test(p)?tr1(p):p)}).join('');for(var i=0;i<EXTRA.length;i++)o=o.replace(EXTRA[i][0],EXTRA[i][1]);return sw(o)}
function setT(t){if(DN.get(t)===t.data)return;var n=tr(t.data);if(n!==t.data)t.data=n;DN.set(t,t.data)}
window.frT=function(t){return init()?tr(String(t)):t};
var AT=['placeholder','title','aria-label','alt'];
function skip(el){return el&&el.closest&&el.closest(SKIP)}
function walk(root){if(!init()||!root)return;if(root.nodeType===3){var p=root.parentElement;if(p&&!skip(p))setT(root);return}
 if(root.nodeType!==1||skip(root))return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),x,list=[];while(x=w.nextNode())list.push(x);
 list.forEach(function(t){if(!AR.test(t.data)&&!SW.test(t.data))return;var p=t.parentElement;if(!p||skip(p))return;setT(t)});
 var els=[root].concat([].slice.call(root.querySelectorAll('[placeholder],[title],[aria-label],[alt]')));
 els.forEach(function(e){if(e.closest&&e.closest(SKIP.replace('textarea,','')))return;AT.forEach(function(a){var val=e.getAttribute&&e.getAttribute(a);if(val&&AR.test(val)){var n=tr(val);if(n!==val)e.setAttribute(a,n)}})})}
function start(){if(!init()){setTimeout(start,30);return}walk(document.body);document.title=tr(document.title);
 new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='characterData'){var t=m.target;if((AR.test(t.data)||SW.test(t.data))&&!skip(t.parentElement))setT(t)}})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
