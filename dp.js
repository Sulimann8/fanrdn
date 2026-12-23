/* تقويم زجاجي سائل — DP.open({mode:'range'|'due'|'one',a,b,onPick(a,b),onClear}) */
(function(){
const LG=()=>window.FR_LANG==='en'?'en':window.FR_LANG==='ur'?'ur':'ar';
const TX={
 ar:{mn:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],dn:['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة'],
  days:n=>n===1?'يوم واحد':n===2?'يومين':n<=10?n+' أيام':n+' يوم',due:n=>n<0?'قبل '+(-n===1?'يوم':-n===2?'يومين':-n<=10?(-n)+' أيام':(-n)+' يوم'):n===0?'التسليم اليوم':n===1?'التسليم بكرة':n===2?'بعد يومين':n<=10?'بعد '+n+' أيام':'بعد '+n+' يوم',
  qr:['اليوم','أمس','آخر 7 أيام','الشهر كله'],qd:['بعد 5 أيام','بعد أسبوع','بعد أسبوعين','بعد شهر'],qo:['اليوم','أمس'],clr:'مسح',ok:'تطبيق',dueL:'التسليم',prv:'الشهر السابق',nxt:'الشهر الجاي'},
 en:{mn:['January','February','March','April','May','June','July','August','September','October','November','December'],dn:['Sat','Sun','Mon','Tue','Wed','Thu','Fri'],
  days:n=>n===1?'1 day':n+' days',due:n=>n<0?(-n)+(n===-1?' day ago':' days ago'):n===0?'Due today':n===1?'Due tomorrow':'In '+n+' days',
  qr:['Today','Yesterday','Last 7 days','This month'],qd:['In 5 days','In a week','In 2 weeks','In a month'],qo:['Today','Yesterday'],clr:'Clear',ok:'Apply',dueL:'Due',prv:'Previous month',nxt:'Next month'},
 ur:{mn:['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر'],dn:['ہفتہ','اتوار','پیر','منگل','بدھ','جمعرات','جمعہ'],
  days:n=>n+' دن',due:n=>n<0?(-n)+' دن پہلے':n===0?'آج ڈیلیوری':n===1?'کل ڈیلیوری':n+' دن بعد',
  qr:['آج','گزشتہ کل','آخری 7 دن','پورا مہینہ'],qd:['5 دن بعد','ایک ہفتے بعد','دو ہفتے بعد','ایک مہینے بعد'],qo:['آج','گزشتہ کل'],clr:'مٹائیں',ok:'لاگو کریں',dueL:'ڈیلیوری',prv:'پچھلا مہینہ',nxt:'اگلا مہینہ'}};
const CSS=`.dpo{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:90px 12px 16px;background:rgba(0,0,0,.38);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);opacity:0;transition:opacity .2s}
.dpo.on{opacity:1}.dpo *{box-sizing:border-box}
.dpw{position:relative;width:100%;max-width:400px;color:var(--dptx);transform:translateY(14px) scale(.97);transition:transform .32s cubic-bezier(.22,1,.36,1);font-family:inherit}
.dpo.on .dpw{transform:none}
.dpw canvas{position:absolute;left:-30px;top:-80px;width:calc(100% + 60px);height:calc(100% + 120px);pointer-events:none;z-index:0}
.dpb{position:absolute;left:50%;top:-37px;z-index:2;opacity:0;font-weight:800;font-size:15px;white-space:nowrap;pointer-events:none;will-change:transform,opacity;color:var(--dptx)}
.dpc{position:relative;z-index:1;padding:16px 16px 14px}
.dph{display:flex;align-items:center;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--dped);margin-bottom:8px}
.dph b{font-size:16.5px;flex:1;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}.dph .rg{color:var(--dpmu);font-weight:700;font-size:12.5px;white-space:nowrap}
.dpn{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;border:1px solid var(--dped);background:transparent;color:var(--dptx);cursor:pointer;padding:0}
.dpg{display:grid;grid-template-columns:repeat(7,1fr);row-gap:3px;position:relative}
.dpg .dpdn{text-align:center;color:var(--dpmu);font-size:11.5px;font-weight:700;padding:3px 0 5px}
.dpg .dpd{color:var(--dptx);position:relative;height:40px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15.5px;cursor:pointer;user-select:none;transition:color .2s}
.dpg .dpd.dpx{opacity:.25;pointer-events:none}.dpg .dpd.e0{pointer-events:none}
.dpg .dpd.dptd::after{content:"";position:absolute;bottom:4px;width:4px;height:4px;border-radius:50%;background:currentColor}
.dpg .dpd.dpin{color:var(--dpon)!important}
.dpq{display:flex;gap:6px;margin-top:12px;padding-top:10px;border-top:1px solid var(--dped)}
.dpq button{flex:1;min-width:0;border:1px solid var(--dped);background:transparent;color:var(--dptx);border-radius:11px;padding:8px 4px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dpq button.on{background:var(--dptx);color:var(--dpbg)}
.dpf{display:flex;gap:8px;margin-top:10px}
.dpf button{flex:1;border-radius:12px;padding:11px;font:inherit;font-weight:700;cursor:pointer;border:1px solid var(--dped);background:transparent;color:var(--dptx)}
.dpf .ok{background:var(--dptx);color:var(--dpbg);border-color:transparent}
.dpf .ok:disabled{opacity:.4}
.dpo[data-t=dark]{--dptx:#fafafa;--dpmu:#a1a1aa;--dped:rgba(255,255,255,.12);--dpbg:#09090b;--dpon:#09090b}
.dpo[data-t=light]{--dptx:#09090b;--dpmu:#71717a;--dped:rgba(0,0,0,.1);--dpbg:#fff;--dpon:#fafafa}
.fdbtn{display:flex;align-items:center;justify-content:space-between;gap:6px;cursor:pointer;text-align:start}`;
const FS=`precision highp float;uniform vec2 R;uniform float D,CR,A,K,FA,HS,SA,KA,KB,T;uniform vec4 CARD,BUD,KN;uniform vec4 PS[6],PB;uniform float SS2;uniform int N;uniform vec3 CF,PC,HI,LN,GC,RG;
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float cardS(vec2 p){float d=box(p-CARD.xy,CARD.zw,CR);if(A>.002)d=smin(d,box(p-BUD.xy,BUD.zw,BUD.w),K);return d;}
float pillS(vec2 p){float d=1e4;for(int i=0;i<6;i++){if(i>=N)break;vec4 s=PS[i];{vec2 c=vec2((s.x+s.y)*.5,s.z);float hw=(s.y-s.x)*.5+s.w;d=smin(d,box(p-c,vec2(hw,s.w),s.w),14.);}}return d;}
void over(inout vec4 o,vec3 c,float a){o.rgb=o.rgb*(1.-a)+c*a;o.a=o.a+a*(1.-o.a);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/D;float px=1./D;vec4 o=vec4(0.);
 float d=cardS(p);vec2 e=vec2(1.2,0.);vec2 n=normalize(vec2(cardS(p+e.xy)-d,cardS(p+e.yx)-d)+1e-5);
 float sh=cardS(p-vec2(0.,14.));float shadow=(1.-smoothstep(-px,px,-max(d,0.)+.001))*exp(-max(sh,0.)/22.)*SA;
 over(o,vec3(0.),shadow*(1.-smoothstep(-px,px,-d)));
 float fill=smoothstep(px,-px,d);
 float grad=clamp((p.y-(CARD.y-CARD.w-60.))/(CARD.w*2.+60.),0.,1.);
 vec3 cf=CF*(1.08-.12*grad);over(o,cf,fill*FA);
 vec2 L=normalize(vec2(-.4,-1.));float lit=dot(n,L);
 float rim=smoothstep(2.6,0.,abs(d+1.4))*max(lit,0.)*HS;over(o,HI,rim*fill);
 float line=smoothstep(1.4,.2,abs(d+.6));over(o,LN,line*fill*.9);
 float low=smoothstep(3.5,0.,abs(d+2.))*max(-lit,0.)*.25;over(o,GC,low*fill);
 vec2 gq=(p-vec2(BUD.x,CARD.y-CARD.w))/vec2(120.,30.);over(o,GC,exp(-dot(gq,gq))*.18*A*fill);
 /* pills */
 if(N>0&&p.x>PB.x&&p.x<PB.z&&p.y>PB.y&&p.y<PB.w){float dp=pillS(p);if(dp<30.){vec2 m=normalize(vec2(pillS(p+e.xy)-dp,pillS(p+e.yx)-dp)+1e-5);
  float pd=max(pillS(p-vec2(0.,3.)),0.);float psh=exp(-pd/3.5)*smoothstep(14.,0.,pd)*SS2*(1.-smoothstep(-px,px,-dp));over(o,vec3(0.),psh*fill);
  float pf=smoothstep(px,-px,dp);
  float in_=clamp(-dp/20.,0.,1.);vec3 pc=PC*(1.-.10*(1.-in_));
  float spec=smoothstep(3.,0.,abs(dp+2.2))*max(dot(m,L),0.);
  
  over(o,pc,pf);over(o,HI,spec*pf*.75);
  float bot=smoothstep(4.,0.,abs(dp+2.))*max(-dot(m,L),0.)*.35;over(o,RG*.6,bot*pf);}}
 /* knobs */
 float k1=abs(length(p-KN.xy)-15.)-1.1,k2=abs(length(p-KN.zw)-15.)-1.1;
 over(o,RG,smoothstep(px,-px,k1)*KA*.75);over(o,RG,smoothstep(px,-px,k2)*KB*.75);
 gl_FragColor=o;}`;
const PAL={dark:{CF:[.11,.11,.13],FA:.96,PC:[.98,.98,.98],HI:[1,1,1],LN:[.3,.3,.34],GC:[.85,.85,.9],RG:[.09,.09,.11],HS:.45,SA:.55,PSH:.22},light:{CF:[1,1,1],FA:.98,PC:[.094,.094,.106],HI:[1,1,1],LN:[.86,.86,.88],GC:[.55,.55,.6],RG:[.98,.98,.98],HS:.9,SA:.16,PSH:.07}};
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),pd=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]):null};
const key=d=>d.getFullYear()*10000+d.getMonth()*100+d.getDate(),lerp=(a,b,t)=>a+(b-a)*t;
const svgR='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',svgL='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>';
let st=null;
function open(o){if(st)close();if(!document.getElementById('dpcss')){const c=document.createElement('style');c.id='dpcss';c.textContent=CSS;document.head.appendChild(c)}
 const L=TX[LG()],rtl=LG()!=='en',th=(document.documentElement.dataset.theme||'dark')==='light'?'light':'dark';
 const T0=window.frNow?window.frNow():new Date();T0.setHours(0,0,0,0);
 const S={mode:o.mode||'one',s:pd(o.a),e:pd(o.b||o.a),o,L,T0};if(S.mode!=='range'&&S.s)S.e=new Date(S.s);
 const ref=S.s||T0;S.Y=ref.getFullYear();S.M=ref.getMonth();
 const ov=document.createElement('div');ov.className='dpo';ov.dataset.t=th;ov.setAttribute('translate','no');
 const q=S.mode==='range'?L.qr:S.mode==='due'?L.qd:L.qo;
 ov.innerHTML='<div class="dpw" dir="'+(rtl?'rtl':'ltr')+'"><canvas></canvas><div class="dpb"></div><div class="dpc"><div class="dph"><button type="button" class="dpn" data-n="-1" aria-label="'+L.prv+'">'+(rtl?svgR:svgL)+'</button><b></b><span class="rg"></span><button type="button" class="dpn" data-n="1" aria-label="'+L.nxt+'">'+(rtl?svgL:svgR)+'</button></div><div class="dpg"></div><div class="dpq">'+q.map((t,i)=>'<button type="button" data-q="'+i+'">'+t+'</button>').join('')+'</div><div class="dpf"><button type="button" class="cl">'+L.clr+'</button><button type="button" class="ok">'+L.ok+'</button></div></div></div>';
 document.body.appendChild(ov);S.ov=ov;S.w=ov.firstChild;S.cv=S.w.querySelector('canvas');S.bd=S.w.querySelector('.dpb');S.g=S.w.querySelector('.dpg');st=S;
 requestAnimationFrame(()=>ov.classList.add('on'));
 ov.addEventListener('pointerdown',e=>{if(e.target===ov)S.bgdown=true});ov.addEventListener('click',e=>{if(e.target===ov&&S.bgdown)close();S.bgdown=false});
 ov.querySelectorAll('.dpn').forEach(b=>b.onclick=()=>{S.M+=+b.dataset.n;if(S.M<0){S.M=11;S.Y--}if(S.M>11){S.M=0;S.Y++}draw()});
 ov.querySelectorAll('.dpq button').forEach(b=>b.onclick=()=>{const i=+b.dataset.q,t=new Date(T0);
  if(S.mode==='range'){if(i===0){S.s=new Date(t);S.e=new Date(t)}if(i===1){S.s=new Date(+t-864e5);S.e=new Date(S.s)}if(i===2){S.s=new Date(+t-6*864e5);S.e=new Date(t)}if(i===3){S.s=new Date(S.Y,S.M,1);S.e=new Date(S.Y,S.M+1,0)}}
  else if(S.mode==='due'){S.s=i===3?new Date(t.getFullYear(),t.getMonth()+1,t.getDate()):new Date(+t+[5,7,14][i]*864e5);S.e=new Date(S.s)}
  else{S.s=i===0?new Date(t):new Date(+t-864e5);S.e=new Date(S.s)}
  if(S.mode!=='range'||i!==3){S.Y=S.e.getFullYear();S.M=S.e.getMonth()}draw();ov.querySelectorAll('.dpq button').forEach(x=>x.classList.toggle('on',x===b))});
 ov.querySelector('.cl').onclick=()=>{close();o.onClear&&o.onClear()};
 ov.querySelector('.ok').onclick=()=>{if(!S.s)return;const a=iso(S.s),b=iso(S.e||S.s);close();o.onPick&&o.onPick(a,b)};
 S.kd=e=>{if(e.key==='Escape')close()};addEventListener('keydown',S.kd);S.rs=()=>kick(S);addEventListener('resize',S.rs);
 initGL(S);draw()}
function close(){const S=st;if(!S)return;st=null;S.dead=true;removeEventListener('keydown',S.kd);removeEventListener('resize',S.rs);S.ov.classList.remove('on');setTimeout(()=>S.ov.remove(),220)}
function draw(){const S=st;if(!S)return;const L=S.L,g=S.g;g.innerHTML='';L.dn.forEach(n=>{const x=document.createElement('div');x.className='dpdn';x.textContent=n;g.appendChild(x)});
 const f=new Date(S.Y,S.M,1),off=(f.getDay()+1)%7,n=new Date(S.Y,S.M+1,0).getDate();
 for(let i=0;i<off;i++){const x=document.createElement('div');x.className='dpd e0';g.appendChild(x)}
 const lo=S.s?key(S.s):0,hi=S.s?key(S.e||S.s):0;
 for(let d=1;d<=n;d++){const dt=new Date(S.Y,S.M,d),k=key(dt),x=document.createElement('div');x.className='dpd';x.textContent=d;
  if(k===key(S.T0))x.classList.add('dptd');if(S.mode==='due'&&k<key(S.T0))x.classList.add('dpx');if(S.s&&k>=lo&&k<=hi)x.classList.add('dpin');
  x.onclick=()=>pick(dt);g.appendChild(x)}
 S.w.querySelector('.dph b').textContent=L.mn[S.M]+' '+S.Y;
 const fm=d=>d.getDate()+' '+(LG()==='en'?L.mn[d.getMonth()].slice(0,3):L.mn[d.getMonth()]);
 S.w.querySelector('.rg').textContent=!S.s?'':S.mode==='range'?(S.pend?fm(S.s)+' – ؟':fm(S.s)+' – '+fm(S.e)):(S.mode==='due'?L.dueL+' ':'')+fm(S.s)+(S.s.getFullYear()!==S.Y?' '+S.s.getFullYear():'');
 S.w.querySelector('.ok').disabled=!S.s||S.pend;
 let tx='';if(S.s&&!S.pend){if(S.mode==='range')tx=L.days(Math.round((S.e-S.s)/864e5)+1);else if(S.mode==='due')tx=L.due(Math.round((S.s-S.T0)/864e5))}
 if(tx){S.bd.textContent=tx;S.BW.t=tx.length*8.5+56}S.BA.t=tx?1:0;targets(S);kick(S)}
function pick(dt){const S=st;if(S.mode!=='range'){S.s=new Date(dt);S.e=new Date(dt)}else if(!S.s||!S.pend){S.s=new Date(dt);S.e=new Date(dt);S.pend=true}else{if(key(dt)<key(S.s)){S.e=S.s;S.s=new Date(dt)}else S.e=new Date(dt);S.pend=false}
 S.ov.querySelectorAll('.dpq button').forEach(x=>x.classList.remove('on'));draw()}
/* GL */
const sp=(x,k,c)=>({x,v:0,t:x,k,c}),step=(o,dt)=>{o.v+=((o.t-o.x)*o.k-o.v*o.c)*dt;o.x+=o.v*dt};
function initGL(S){S.SS=sp(0,190,17);S.EE=sp(0,240,18);S.BA=sp(0,95,11.5);S.BW=sp(110,160,18);S.K1=sp(0,200,20);S.K2=sp(0,200,20);S.first=true;S.full=true;
 const gl=S.cv.getContext('webgl',{premultipliedAlpha:true,antialias:false,alpha:true,preserveDrawingBuffer:true});S.gl=gl;if(!gl)return;
 try{const sh=(t,src)=>{const x=gl.createShader(t);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const vl=gl.getAttribLocation(pr,'v');gl.enableVertexAttribArray(vl);gl.vertexAttribPointer(vl,2,gl.FLOAT,false,0,0);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);S.U={};'SS2 R D CR A K FA HS SA KA KB T CARD BUD KN PS PB N CF PC HI LN GC RG'.split(' ').forEach(k=>S.U[k]=gl.getUniformLocation(pr,k))}catch(e){console.log('DP',e);S.gl=null}
 if(!S.gl){S.w.querySelector('.dpc').style.cssText+='background:var(--dpbg);border:1px solid var(--dped);border-radius:24px'}}
function targets(S){let a=null,b=null;if(S.s){const n=new Date(S.Y,S.M+1,0).getDate(),off=(new Date(S.Y,S.M,1).getDay()+1)%7,lo=key(S.s),hi=key(S.e||S.s),mk=S.Y*10000+S.M*100;
  if(hi>=mk+1&&lo<=mk+n){a=lo<mk+1?off:off+S.s.getDate()-1;b=hi>mk+n?off+n-1:off+(S.e||S.s).getDate()-1}}
 if(a===null){S.K1.t=0;S.K2.t=0;S.SS.t=S.SS.x;S.EE.t=S.SS.x-1;return}
 S.SS.t=a;S.EE.t=b;S.K1.t=(S.s.getMonth()===S.M&&S.s.getFullYear()===S.Y)?1:0;S.K2.t=(S.mode==='range'&&!S.pend&&S.e&&S.e.getMonth()===S.M&&S.e.getFullYear()===S.Y)?1:0;
 if(S.first){S.SS.x=a;S.EE.x=b;S.first=false}}
function kick(S){S.full=true;if(!S.run&&S.gl){S.run=true;S.lt=0;requestAnimationFrame(t=>frame(S,t))}}
function frame(S,now){if(S.dead){S.run=false;return}const dt=Math.min(.033,((now-S.lt)||16)/1000);S.lt=now;const sps=[S.SS,S.EE,S.BA,S.BW,S.K1,S.K2];sps.forEach(o=>step(o,dt));
 const gl=S.gl,cv=S.cv,U=S.U,dpr=Math.min(1.25,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);S.full=true}
 gl.viewport(0,0,cv.width,cv.height);
 const c=S.g.querySelectorAll('.dpd'),cr=cv.getBoundingClientRect(),wr=S.w.getBoundingClientRect();if(c.length<8){S.run=false;return}
 const r0=c[0].getBoundingClientRect(),r1=c[1].getBoundingClientRect(),r7=c[7].getBoundingClientRect(),G={ox:r0.left-cr.left,oy:r0.top-cr.top,cw:r0.left-r1.left,ch:r0.height,rp:r7.top-r0.top,w:r0.width};
 const P=PAL[S.ov.dataset.t],cx=W/2,cy=80+wr.height/2,hw=wr.width/2,hh=wr.height/2;
 const a=Math.max(0,S.BA.x),sv=Math.max(-1,Math.min(1,S.BA.v/6)),bw=S.BW.x/2*(1-.12*Math.abs(sv)),bh=lerp(14,22,Math.min(1,a))*(1+.18*Math.abs(sv)),by=lerp(cy-hh+12,cy-hh-26,a);
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.D,dpr);gl.uniform1f(U.CR,26);gl.uniform1f(U.A,a);gl.uniform1f(U.K,lerp(34,20,Math.min(1,a)));gl.uniform1f(U.T,0);
 gl.uniform4f(U.CARD,cx,cy,hw,hh);gl.uniform4f(U.BUD,cx,by,bw*lerp(.6,1,Math.min(1,a)),bh);
 const segs=new Float32Array(24);let n=0,curP=null;const s0=S.SS.x,e0=S.EE.x,cx_=i=>G.ox-i*G.cw+G.w/2;
 if(e0>=s0-.05)for(let r=0;r<6;r++){const A_=Math.max(s0,r*7),B_=Math.min(e0,r*7+6);if(B_>=A_-.5){const Bq=Math.max(B_,A_),xa=cx_(A_-r*7),xb=cx_(Bq-r*7),y=G.oy+r*G.rp+G.ch/2;segs.set([Math.min(xa,xb),Math.max(xa,xb),y,G.ch/2-1],n*4);n++}}
 gl.uniform4fv(U.PS,segs);gl.uniform1i(U.N,n);
 const uni=(A,B)=>!A?B:!B?A:[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[2],B[2]),Math.max(A[3],B[3])];
 {let x0=1e4,y0=1e4,x1=-1e4,y1=-1e4;for(let i=0;i<n;i++){x0=Math.min(x0,segs[i*4]-segs[i*4+3]);x1=Math.max(x1,segs[i*4+1]+segs[i*4+3]);y0=Math.min(y0,segs[i*4+2]-segs[i*4+3]);y1=Math.max(y1,segs[i*4+2]+segs[i*4+3])}gl.uniform4f(U.PB,x0-30,y0-30,x1+30,y1+30);if(n)curP=[x0-24,y0-24,x1+24,y1+24]}
 const kx=v=>cx_(((v%7)+7)%7),ky=v=>G.oy+Math.floor(v/7+.0001)*G.rp+G.ch/2,kn=[kx(S.SS.x),ky(S.SS.x),kx(S.EE.x),ky(S.EE.x)];
 gl.uniform4f(U.KN,kn[0],kn[1],kn[2],kn[3]);gl.uniform1f(U.KA,Math.max(0,Math.min(1,S.K1.x)));gl.uniform1f(U.KB,Math.max(0,Math.min(1,S.K2.x)));
 ['CF','PC','HI','LN','GC','RG'].forEach(k=>gl.uniform3fv(U[k],P[k]));gl.uniform1f(U.FA,P.FA);gl.uniform1f(U.HS,P.HS);gl.uniform1f(U.SA,P.SA);gl.uniform1f(U.SS2,P.PSH);
 const kb=(x,y)=>[x-22,y-22,x+22,y+22];curP=uni(uni(curP,kb(kn[0],kn[1])),kb(kn[2],kn[3]));const curB=[cx-bw-50,by-bh-40,cx+bw+50,cy-hh+50];
 const R=S.full?[0,0,W,H]:uni(uni(S.pB,curB),uni(S.pP,curP));S.pB=curB;S.pP=curP;S.full=false;
 const X0=Math.max(0,Math.floor(R[0]*dpr)),Y1=Math.min(cv.height,Math.ceil(R[3]*dpr)),X1=Math.min(cv.width,Math.ceil(R[2]*dpr)),Y0=Math.max(0,Math.floor(R[1]*dpr));
 gl.enable(gl.SCISSOR_TEST);gl.scissor(X0,cv.height-Y1,Math.max(0,X1-X0),Math.max(0,Y1-Y0));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);
 const op=Math.max(0,Math.min(1,(a-.25)*1.6)),scl=.7+.3*Math.min(1,a);S.bd.style.opacity=op;S.bd.style.transform='translate3d(-50%,'+(by-80-11+37)+'px,0) scale('+scl+')';
 if(sps.some(o=>Math.abs(o.v)>.002||Math.abs(o.t-o.x)>.002))requestAnimationFrame(t=>frame(S,t));else S.run=false}
/* أي خانة تاريخ بالموقع تفتح التقويم */
const DUE='[data-i="cd"],#rwd,#nd';
function hook(e){const i=e.target.closest&&e.target.closest('input[type="date"]');if(!i||i.disabled||i.readOnly||i.dataset.native)return;e.preventDefault();e.stopPropagation();if(e.type!=='click')return;
 open({mode:i.matches(DUE)?'due':'one',a:i.value,onPick:a=>{i.value=a;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))},onClear:()=>{i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}})}
['pointerdown','mousedown','click'].forEach(t=>document.addEventListener(t,hook,true));
document.addEventListener('keydown',e=>{const i=e.target.closest&&e.target.closest('input[type="date"]');if(i&&(e.key==='Enter'||e.key===' ')&&!i.disabled){e.preventDefault();i.click()}},true);
window.DP={open,close};
})();
