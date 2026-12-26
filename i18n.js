/* فن ردن — تبديل اللغة (عربي / English). الواجهة بس: الفواتير ورسائل الواتساب ورابط التتبّع تبقى عربي */
(function(){
var L='ar';try{L=localStorage.getItem('fr-lang')||'ar'}catch(e){}
window.FR_LANG=L;
window.frSetLang=function(l){try{localStorage.setItem('fr-lang',l)}catch(e){}location.reload()};
window.frLangMenu=function(b){var o=document.getElementById('lngm');if(o){o.remove();return}var r=b.getBoundingClientRect(),m=document.createElement('div');m.id='lngm';m.setAttribute('data-noi18n','');
 m.style.cssText='position:fixed;z-index:9999;top:'+(r.bottom+6)+'px;'+(r.left<innerWidth/2?'left:'+Math.max(8,r.left)+'px':'right:'+Math.max(8,innerWidth-r.right)+'px')+';background:var(--glass2,#fff);color:var(--ink,#111);border:1px solid var(--edge,#ddd);border-radius:14px;padding:6px;box-shadow:0 10px 30px rgba(0,0,0,.18);display:flex;flex-direction:column;gap:2px;min-width:140px';
 [['ar','العربية'],['en','English'],['ur','اردو']].forEach(function(x){var e=document.createElement('button');e.type='button';e.textContent=(x[0]===L?'✓ ':'')+x[1];e.style.cssText='all:unset;cursor:pointer;padding:9px 12px;border-radius:10px;font:700 14px system-ui,Tahoma,sans-serif;text-align:start;'+(x[0]===L?'background:var(--goldbg,#f1f1f3)':'');e.onclick=function(){if(x[0]!==L)frSetLang(x[0]);else m.remove()};m.appendChild(e)});
 document.body.appendChild(m);setTimeout(function(){document.addEventListener('click',function c(ev){if(!m.contains(ev.target)&&ev.target!==b){m.remove();document.removeEventListener('click',c,true)}},true)},0)};
if(L!=='en'&&L!=='ur')return;
var UR=L==='ur';
var H=document.documentElement;if(UR){H.setAttribute('lang','ur');H.classList.add('ur')}else{H.setAttribute('dir','ltr');H.setAttribute('lang','en');H.classList.add('en')}
var v=(document.currentScript&&document.currentScript.src.split('?')[1])||'';
document.write(UR?'<script src="ur.js'+(v?'?'+v:'')+'"><\/script><script src="guide.ur.js'+(v?'?'+v:'')+'"><\/script>':'<script src="en.js'+(v?'?'+v:'')+'"><\/script><script src="guide.en.js'+(v?'?'+v:'')+'"><\/script>');
var AR=/[\u0600-\u06FF]/,M=null,RX=null,
SKIP='script,style,textarea,[data-noi18n],.ivdoc,.tf-inv,code,.tmp,#mpv,.tmv',
LT='\\u0621-\\u064A\\u066E-\\u06D3',
EXTRA=UR?[[/(\d) ?ص(?![\u0600-\u06FF])/g,'$1 صبح'],[/(\d) ?م(?![\u0600-\u06FF])/g,'$1 شام'],[/(^| )و(?=\d)/g,'$1اور ']]:[[/(\d) ?ص(?![\u0621-\u064A])/g,'$1 AM'],[/(\d) ?م(?![\u0621-\u064A])/g,'$1 PM'],[/(^| )و(?=\d)/g,'$1and '],[/،/g,','],[/؟/g,'?'],[/؛/g,';']],
PRE=[[/لـ(?=[\u0621-\u064A])/g,'لـ '],[/بـ(?=[\u0621-\u064A])/g,'بـ ']];
if(L==='ur')PRE=PRE.concat([[/قبل (\d+) (يوم|أيام)/g,'$1 دن پہلے'],[/قبل (\d+) شهور/g,'$1 مہینے پہلے'],[/بعد (\d+) (يوم|أيام)/g,'$1 دن بعد'],[/متأخر (\d+) (يوم|أيام)/g,'$1 دن تاخیر'],[/جاهز من (\d+) (يوم|أيام)/g,'$1 دن سے تیار'],[/من (\d+) (يوم|أيام)/g,'$1 دن سے'],[/(\d+) (يوم|أيام)/g,'$1 دن'],[/يعرض (\S+) من (\d+)/g,'$1 از $2'],[/كل ~(\d+) يوم/g,'ہر ~$1 دن'],[/زارنا (\d+) مرة/g,'$1 بار آیا'],[/عميل من (\S+) (\d{4})/g,'$1 $2 سے گاہک']]);
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function init(){if(M)return true;var D=UR?window.FR_UR:window.FR_EN;if(!D)return false;M=D;var K=Object.keys(D).filter(function(k){return k.length>=2&&D[k]}).sort(function(a,b){return b.length-a.length});
 RX=new RegExp('(?<!['+LT+'])('+K.map(esc).join('|')+')(?!['+LT+'])','g');return true}
var SW=/[←→]/,DN=new WeakMap();function sw(t){return !UR&&SW.test(t)?t.replace(/[←→]/g,function(c){return c==='←'?'→':'←'}):t}
var ARX=/[ةىيكه]/;function tr1(t){var s=t.trim();if(M[s])return t.replace(s,M[s]);t=t.replace(/^(\s*)مالك(?=\s*(·|$))/,'$1'+(UR?'مالک':'Owner'));var o=t;for(var i=0;i<PRE.length;i++)o=o.replace(PRE[i][0],PRE[i][1]);o=o.replace(RX,function(m){return M[m]||m});if(UR&&o!==t&&ARX.test(o))return t;return o}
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
