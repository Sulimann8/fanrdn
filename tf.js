/* فن ردن — قسم التفصيل (الثوب، المقاسات، التصميم، الفاتورة) */
(function(){
const B='tf/',W=1024,HH=1536,FULL=[0,0,W,HH],NS='http://www.w3.org/2000/svg';
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
// الأشكال
const COL=[['ms','قلاب مسكر'],['rs','قلاب رسمي'],['mn','رقبة صيني'],['bd','رقبة عادي']];
const PLK=[['tz','مثلث سحاب'],['sz','مربع سحاب'],['th','مثلث مخفي'],['sh','مربع مخفي'],['tv','مثلث باين'],['sv','مربع باين']];
const PKT=[['hd','مخفي'],['rd','دائري'],['ch','مشطوف'],['sq','مربع']];
const CUF=[['fr','كبك فرنسي'],['cr','كبك رسمي'],['pl','سادة']];
const DEF={collar:'',placket:'',pocket:'',cuff:'',pen:'n'};
const PEN=[['n','بدون جيب قلم'],['y','مع جيب قلم']];
const penIc=v=>'<svg viewBox="0 0 80 60" class="penic"><path d="M18 14h44v34a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z" fill="#fff" stroke="#444" stroke-width="2.4"/><path d="M18 22h44" stroke="#444" stroke-width="1.6" stroke-dasharray="3 3"/>'+(v==='y'?'<rect x="26" y="2" width="8" height="30" rx="3" fill="#c9962f" stroke="#444" stroke-width="1.6"/><path d="M34 6h3v10" fill="none" stroke="#444" stroke-width="1.6"/><path d="M44 14v34" stroke="#444" stroke-width="1.6"/>':'')+'</svg>';
const VR={collar:[395,0,234,160],placket:[455,112,110,460],pocket:[528,176,180,198]};
const HAVE={collar_rs:1,collar_ms:1,collar_mn:1,placket_sv:1,placket_tv:1,placket_th:1,pocket_rd:1,pocket_ch:1,pocket_hd:1,cuff_fr:1,cuff_cr:1};
const CR=[[215,460,180,180],[770,580,180,165]],ARMZ=[150,400,300,300];
const SLV=[600,60,330,720],CUFB=[680,610,240,190],NECK=[370,0,280,190],PLB=[380,50,260,500],PKB=[500,150,240,240];
const DS=[['collar','الرقبة',COL,NECK],['placket','الجبزور',PLK,PLB],['pocket','الجيب',PKT,PKB],['cuff','الكبك',CUF,CUFB]];
const icon=(k,t)=>t?'<img src="'+B+'ic/'+k+'_'+t+'.png" alt="">':'<span class="noic">—</span>';
const dName=(k,v)=>k==='pen'?(v==='y'?'مع جيب قلم':'بدون جيب قلم'):((DS.find(x=>x[0]===k)||[])[2]||[]).find(x=>x[0]===v)?.[1]||'بدون';
// المقاسات
const M=[
 {g:'الطول'},
 {k:'lf',n:'الطول الأمام',l:[420,100,420,1490],z:FULL,h:'من أعلى الكتف جنب الرقبة لين آخر الثوب'},
 {k:'lb',n:'الطول الخلف',b:1,l:[505,78,505,1496],z:FULL,h:'من تحت الرقبة من ورا لين آخر الثوب'},
 {k:'sh',n:'الكتف',b:1,l:[300,125,720,125],z:[250,30,520,220],h:'من طرف الكتف للطرف الثاني'},
 {g:'اليد'},
 {k:'sl',n:'طول اليد',l:[738,112,866,730],z:SLV,h:'من طرف الكتف لين آخر الكبك'},
 {k:'ua',n:'تحت الإبط',l:[700,322,762,304],z:[610,200,260,200],h:'دوران اليد من تحت الإبط'},
 {k:'mh',n:'منتصف اليد',l:[722,520,803,520],z:[620,400,280,240],h:'دوران اليد في نصها'},
 {k:'rh',n:'رأس اليد السادة',l:[804,694,815,740],z:CUFB,h:'من خط الصفطة لين آخر الكم من قدام'},
 {k:'cw',n:'عرض صفطة اليد السادة',l:[792,690,794,740],z:CUFB,h:'عرض الشريط اللي في آخر اليد'},
 {k:'cf',n:'مقاس الكبك',l:[260,501,311,549],z:ARMZ,arm:1,cuff:'fr',h:'دوران الكبك عند طرفه'},
 {g:'الوسع'},
 {k:'ch',n:'وسع الصدر',l:[300,275,716,275],z:[240,160,540,240],h:'عرض الصدر عند نص الجيب'},
 {k:'wd',n:'الوسع',l:[305,720,716,720],z:[240,600,540,240],h:'وسع الثوب في الوسط'},
 {k:'hp',n:'وسع الورك',l:[301,860,727,860],z:[240,740,540,240],h:'وسع الثوب عند الورك'},
 {k:'hm',n:'دوران تحت',e:[505,1488,240,14],z:[220,1340,600,196],h:'دوران آخر الثوب من تحت'},
 {k:'kf',n:'الكفة',l:[640,1446,640,1492],z:[220,1340,600,196],h:'ارتفاع الكفة (الثنية اللي في آخر الثوب من تحت)'},
 {g:'الرقبة والقلابي'},
 {k:'nk',n:'وسع الرقبة',e:[509,70,76,22],z:NECK,h:'محيط الرقبة'},
 {k:'cfh',n:'ارتفاع القلابي من الأمام',l:[521,80,552,137],z:NECK,h:'طول القلابي من قدام (موازي للسان القلابي)',col:'ms'},
 {k:'cbh',n:'ارتفاع القلابي من الخلف',b:1,l:[505,26,505,76],z:NECK,h:'طول القلابي من ورا'},
 {k:'nh',n:'ارتفاع الرقبة سادة',l:[516,53,516,101],z:NECK,h:'ارتفاع الرقبة السادة من قدام',col:'bd'},
 {g:'الجبزور والجيب'},
 {k:'pl',n:'طول الجبزور',l:[478,102,478,516],z:PLB,h:'طول فتحة الصدر'},
 {k:'pw',n:'جيب الأمام العرض',l:[568,196,676,196],z:PKB,h:'عرض جيب الصدر'},
 {k:'pln',n:'جيب الأمام الطول',l:[556,206,556,346],z:PKB,h:'طول جيب الصدر'},
];
const MK=M.filter(m=>!m.g);
const zOf=l=>{const x0=Math.min(l[0],l[2]),x1=Math.max(l[0],l[2]),y0=Math.min(l[1],l[3]),y1=Math.max(l[1],l[3]),w=Math.max(300,x1-x0+280),h=Math.max(260,y1-y0+260),cx=(x0+x1)/2,cy=(y0+y1)/2;return[Math.round(cx-w/2),Math.round(cy-h/2),Math.round(w),Math.round(h)]};
function effM(){const C=(window.tfCfg&&window.tfCfg())||{},ov=C.ov||{},ord=C.ord||{},gs=[];let g=null;
 M.forEach(m=>{if(m.g){g={g:m.g,f:[]};gs.push(g);return}const o=ov[m.k]||{};g.f.push(Object.assign({},m,o.n?{n:o.n}:{},o.h?{h:o.h}:{},o.on===false?{on:false}:{}))});
 (C.add||[]).forEach(a=>{if(!a||!a.k||!a.n)return;const t=gs.find(x=>x.g===a.g)||gs[gs.length-1],l=Array.isArray(a.l)&&a.l.length===4?a.l.map(Number):null;t.f.push({k:a.k,n:a.n,h:a.h||'',b:a.b?1:0,l,z:l?zOf(l):FULL,cu:1,on:a.on!==false})});
 gs.forEach(t=>{const o=ord[t.g];if(Array.isArray(o))t.f.sort((a,b)=>{const i=o.indexOf(a.k),j=o.indexOf(b.k);return(i<0?999:i)-(j<0?999:j)})});return gs}
const visM=()=>{const out=[];effM().forEach(t=>{const f=t.f.filter(x=>x.on!==false);if(f.length){out.push({g:t.g});f.forEach(x=>out.push(x))}});return out};
const visMK=()=>visM().filter(m=>!m.g);
const SNM={new:'طلب جديد',work:'في المعمل',ready:'جاهز',done:'تم التسليم'};
// باركود Code 128-B
const C128='212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'.split(' ');
function bar128(txt,h){txt=String(txt).replace(/[^\x20-\x7e]/g,'');const cs=[104];for(const ch of txt)cs.push(ch.charCodeAt(0)-32);let sum=104;cs.slice(1).forEach((c,i)=>sum+=c*(i+1));cs.push(sum%103,106);let x=10,r='';cs.forEach(c=>{const p=C128[c];for(let i=0;i<p.length;i++){const w=+p[i];if(i%2===0)r+='<rect x="'+x+'" y="0" width="'+w+'" height="'+h+'"/>';x+=w}});return '<svg class="bc" viewBox="0 0 '+(x+10)+' '+h+'" preserveAspectRatio="none" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><g fill="#000">'+r+'</g></svg>'}
const FABS=[['ياباني',200],['صيني',180],['قماش العميل',100]];
// القماش محفوظ بالياردة من أول، والعرض كله بالمتر
const YDM=0.9144,mtr=y=>+y>0?Math.round(+y*YDM*100)/100:'',toYd=m=>+m>0?String(Math.round(+m/YDM*10000)/10000):'';
const svTx=o=>(o.sv||[]).map(v=>v.n+(v.x>=0&&(o.items||[]).length>1?' (ثوب '+(v.x+1)+')':'')).join('، ');
const ydTx=(it,T)=>!T?'—':mtr(T)+' متر'+(it.length===1&&+it[0].q>1?' (الثوب '+mtr(it[0].yd)+')':'');
const autoYd=lf=>lf?Math.round((lf*2+25)/91.44*4)/4:'';
const R=n=>Number(n||0).toLocaleString('en')+' \u20C1';
const newItem=d=>({sv:[],tt:'',fid:'',fab:'',price:'',q:1,yd:'',ydEd:false,tn:'',cu:'',nt:'',d:Object.assign({},DEF,d||{})});

/* ============ الفاتورة (مشتركة) ============ */
const IF={lf:[[960,110,960,1490],[960,1050]],sl:[[742,110,942,684],[905,330]],ua:[[700,305,776,270],[790,215]],mh:[[755,500,830,432],[875,470]],rh:[[880,660,890,712],[935,640]],cw:[[856,654,876,714],[960,760]],cf:[[260,503,311,551],[220,470]],
 ch:[[300,275,716,275],[400,275]],wd:[[306,720,712,720],[505,720]],hp:[[302,860,726,860],[505,860]],hm:[[298,1490,742,1490],[520,1440]],kf:[[640,1448,640,1492],[700,1400]],nk:[[438,72,580,72],[365,72]],cfh:[[521,82,552,139],[640,120]],nh:[[516,55,516,103],[392,140]],pl:[[478,102,478,516],[420,460]],pw:[[566,196,670,196],[618,160]],pln:[[553,210,553,346],[505,280]]};
const IB={lb:[[505,78,505,1496],[505,900]],cbh:[[505,26,505,76],[600,40]],sh:[[300,125,720,125],[505,170]]};
let IW=null,curO=null,curMode='draw';const CAN=k=>!window.tfCan||window.tfCan(k);
function invEl(){if(IW)return IW;IW=document.createElement('div');IW.className='tf-invwrap';IW.setAttribute('aria-hidden','true');
 IW.innerHTML='<div class="tf-invbar"><button type="button" data-a="p">طباعة / PDF</button><button type="button" data-a="t">حراري</button><button type="button" data-a="m">⇄ شكل الورقة</button><button type="button" data-a="w">واتساب العميل</button><button type="button" data-a="x">✕ إغلاق</button></div><div class="tf-invscroll"><div class="tf-inv"></div></div>';
 document.body.appendChild(IW);
 IW.querySelector('.tf-invbar').onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
  if(a==='x')IW.classList.remove('on');
  if(a==='t'&&curO&&window.tfThermalOpen){IW.classList.remove('on');window.tfThermalOpen(curO)}
  if(a==='m'&&curO){curMode=curMode==='list'?'draw':'list';showInv(curO,true,curMode)}
  if(a==='p'){document.body.classList.add('tf-printing');const off=()=>{document.body.classList.remove('tf-printing');removeEventListener('afterprint',off)};addEventListener('afterprint',off);window.print();setTimeout(off,1500)}
  if(a==='w'&&curO){const o=curO,paid=paidOf(o);let p=String(o.p||'').replace(/\D/g,'');if(p.startsWith('05'))p='966'+p.slice(1);
   const t=window.tfMsgFn?window.tfMsgFn('new',o):'طلب '+o.no;if(window.tfWaOpen)window.tfWaOpen(o.p,t,'new');else open('https://wa.me/'+p+'?text='+encodeURIComponent(t),'_blank')}};
 addEventListener('resize',()=>{if(IW.classList.contains('on'))fit()});return IW}
const paidOf=o=>(o.pays||[]).reduce((s,x)=>s+(+x.a||0),0),qOf=o=>(o.items||[]).reduce((s,x)=>s+(+x.q||0),0);
function fit(){IW.querySelector('.tf-inv').style.zoom=Math.min(1,(innerWidth-20)/794)}
function showInv(o,a4,md){if(!a4&&window.tfThermal&&window.tfThermal(o))return;invEl();curO=o;curMode=md||o.mode||'draw';{const tb=IW.querySelector('[data-a="t"]');if(tb)tb.style.display=window.tfThermalOpen?'':'none';const wb=IW.querySelector('[data-a="w"]');if(wb)wb.style.display=CAN('w_inv')?'':'none'}
 const box=IW.querySelector('.tf-inv');box.classList.toggle('lst',curMode==='list');box.innerHTML=curMode==='list'?invList(o):invDraw(o);
 box.classList.toggle('many',(o.items||[]).length>1);box.style.setProperty('--ih',((o.items||[]).length>1?Math.max(58,92-9*Math.min(o.items.length,5)):92)+'mm');IW.classList.add('on');IW.querySelector('.tf-invscroll').scrollTop=0;fit()}
const SHOP=()=>window.tfShop?window.tfShop(curO):{name:'فن ردن للخياطة الرجالية',phone:'0553377309',logo:'',letter:''};
const phF=p=>String(p||'').replace(/^0(5\d{8})$/,'+966$1');
const tfVatAmt=o=>window.tfVat&&tfVat().on?Math.round((o.total||0)*tfVat().rate/(100+tfVat().rate)*100)/100:0;
const qrOf=o=>window.tfQR?window.tfQR(o):'';
// الرسمة: نفس خطوط شاشة التفصيل بالضبط
function marks(list,m,K){const boxes=[];let out='';
 list.forEach(f=>{const v=String(m[f.k]||'');if(!v||(!f.l&&!f.e))return;let a,b;if(f.l){a=[f.l[0],f.l[1]];b=[f.l[2],f.l[3]]}
  const horiz=!!f.e||Math.abs(b[1]-a[1])<Math.abs(b[0]-a[0]),tp=f.e?[f.e[0],f.e[1]+(f.k==='hm'?-40:42)]:[(a[0]+b[0])/2,(a[1]+b[1])/2],t=v+' سم',w=Math.max(60,t.length*12.5+26)*K,h=28*K,off=horiz?[0,-22*K]:[38*K,0];
  let cx=tp[0]+off[0],cy=tp[1]+off[1];const hit=(x,y)=>boxes.some(q=>Math.abs(q[0]-x)<(q[2]+w)/2+3*K&&Math.abs(q[1]-y)<(q[3]+h)/2+2*K);
  for(let n=1;n<14&&hit(cx,cy);n++){const d=Math.ceil(n/2)*(h+4*K)*(n%2?1:-1);cx=tp[0]+off[0]+(horiz?0:0);cy=tp[1]+off[1]+d}boxes.push([cx,cy,w,h]);
  out+='<g class="mk">'+(f.e?'<ellipse class="ln" cx="'+f.e[0]+'" cy="'+f.e[1]+'" rx="'+f.e[2]+'" ry="'+f.e[3]+'" stroke-width="'+2.8*K+'"/>':'<line class="ln" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke-width="'+2.8*K+'"/><circle class="dt" cx="'+a[0]+'" cy="'+a[1]+'" r="'+4*K+'"/><circle class="dt" cx="'+b[0]+'" cy="'+b[1]+'" r="'+4*K+'"/>')+
   '<g transform="translate('+cx+' '+cy+')"><rect x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="'+h/2+'"/><text font-size="'+14*K+'">'+esc(t)+'</text></g></g>'});return out}
// الشكل القديم: خط وردي منقّط ومربع أبيض — والرقم جنب خطه بالضبط
function oldMarks(L){const boxes=[],len=x=>Math.hypot(x.l[2]-x.l[0],x.l[3]-x.l[1]);let ln='',lb='';
 [...L].sort((a,b)=>len(a)-len(b)).forEach(x=>{const[x1,y1,x2,y2]=x.l,v=String(x.v||''),w=Math.max(92,v.length*22+40),h=52,horiz=Math.abs(y2-y1)<Math.abs(x2-x1),G=12;let best=null;
  ln+='<path class="dl" data-k="'+x.k+'" d="M'+x1+','+y1+' L'+x2+','+y2+'"/>';
  const free=(cx,cy)=>cx-w/2>=2&&cx+w/2<=1022&&cy-h/2>=2&&cy+h/2<=1534&&!boxes.some(q=>Math.abs(q[0]-cx)<(q[2]+w)/2+6&&Math.abs(q[1]-cy)<(q[3]+h)/2+6);
  for(const t of[.5,.4,.6,.3,.7,.2,.8,.12,.88]){const px=x1+(x2-x1)*t,py=y1+(y2-y1)*t,C=horiz?[[px,py-h/2-G],[px,py+h/2+G]]:[[px+w/2+G,py],[px-w/2-G,py]];for(const[cx,cy]of C)if(free(cx,cy)){best=[cx,cy];break}if(best)break}
  if(!best)best=horiz?[(x1+x2)/2,(y1+y2)/2-h/2-G]:[(x1+x2)/2+w/2+G,(y1+y2)/2];boxes.push([best[0],best[1],w,h]);
  lb+='<g class="lb" data-k="'+x.k+'"><rect x="'+(best[0]-w/2)+'" y="'+(best[1]-h/2)+'" width="'+w+'" height="'+h+'" rx="14"/><text x="'+best[0]+'" y="'+(best[1]+2)+'">'+esc(v)+'</text></g>'});
 return ln+lb}
function invHead(o){const SH=SHOP(),dt=String(o.t||'').slice(0,10).replace(/-/g,'/'),dl=o.due?o.due.replace(/-/g,'/'):'—';
 return '<div class="ih"><div class="br">'+(SH.logo?'<img src="'+String(SH.logo).replace(/"/g,'')+'" alt="">':'')+'<div><b>'+esc(SH.name)+'</b><small dir="ltr">'+esc(phF(SH.phone))+'</small>'+(SH.vat?'<small>الرقم الضريبي: '+esc(SH.vat)+'</small>':'')+(SH.cr?'<small>السجل التجاري: '+esc(SH.cr)+'</small>':'')+(SH.addr?'<small>'+esc(SH.addr)+'</small>':'')+'</div></div><div class="no">'+(o.st!=='done'?'<span class="ivt">أمر تفصيل — ليست فاتورة ضريبية</span>':SH.vat&&tfVatAmt(o)?'<span class="ivt">فاتورة ضريبية مبسطة — تسليم</span>':'')+'<b>'+esc(o.no)+'</b><small>تاريخ الطلب: '+dt+'</small><small>تاريخ التسليم: '+dl+'</small></div></div>'}
function tfPic(m,d0,VM,vb,vb2){
 const uid='iv'+Math.random().toString(36).slice(2,6),OFF={collar:2,placket:1,pocket:3};let defs='<defs><filter id="'+uid+'f"><feGaussianBlur stdDeviation="7"/></filter>',pp='';
 const mk=(id,x,y,w,h,top)=>'<mask id="'+id+'" maskUnits="userSpaceOnUse" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"><rect x="'+(x+12)+'" y="'+(y+(top?0:12))+'" width="'+(w-24)+'" height="'+(h-(top?12:24))+'" fill="#fff" filter="url(#'+uid+'f)"/></mask>';
 ['collar','placket','pocket'].forEach(k=>{const t=d0[k];if(!HAVE[k+'_'+t])return;const [x,y0,w,h]=VR[k],y=y0+OFF[k];defs+=mk(uid+k,x,y,w,h,!y0);pp+='<image href="'+B+'v/'+k+'_'+t+'.jpg" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" mask="url(#'+uid+k+')"/>'});
 if(HAVE['cuff_'+d0.cuff])CR.forEach(([x,y,w,h],i)=>{defs+=mk(uid+'c'+i,x,y,w,h,0);pp+='<image href="'+B+'v/cuff_'+d0.cuff+'_'+i+'.jpg" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" mask="url(#'+uid+'c'+i+')"/>'});
 defs+='</defs>';
 const lnOf=(f,MAP)=>MAP[f.k]?MAP[f.k][0]:(f.cu&&f.l?f.l:null),FR=VM.filter(f=>!f.b).map(f=>({k:f.k,l:lnOf(f,IF),v:m[f.k]||''})).filter(x=>x.l),BK=VM.filter(f=>f.b).map(f=>({k:f.k,l:lnOf(f,IB),v:m[f.k]||''})).filter(x=>x.l);
 const front='<svg viewBox="'+(vb||'0 0 1024 1536')+'">'+defs+'<image href="'+B+'front-arm.jpg" width="1024" height="1536"/>'+pp+oldMarks(FR)+'</svg>';
 const back='<svg viewBox="0 0 1024 1536"><image href="'+B+'back.jpg" width="1024" height="1536"/>'+oldMarks(BK)+'</svg>';
 return{front,back}}
function invDraw(o){const m=o.m||{},it=o.items||[],d0=Object.assign({},DEF,(it[0]||{}).d||{}),dt=String(o.t||'').slice(0,10).replace(/-/g,'/'),dl=o.due?o.due.replace(/-/g,'/'):'—',paid=paidOf(o),tot=o.total||0,q=qOf(o),tl=o.tailor||'لم يتم تحديد المعمل',VM=visMK(),K=2.4;
 const fabs=[...new Set(it.map(x=>x.fab).filter(Boolean))].join('، ')||'—',ydT=it.reduce((s,x)=>s+(+x.yd||0)*(+x.q||0),0),tn=[...new Set(it.map(x=>x.tn).filter(Boolean))].join('، '),cu=[...new Set(it.map(x=>x.cu).filter(Boolean))].join('، ');
 const{front,back}=tfPic(m,d0,VM);
 const ds='<div class="ds">'+DS.map(([k,t])=>'<div><small>'+t+'</small>'+icon(k,d0[k])+dName(k,d0[k])+'</div>').join('')+'<div><small>جيب القلم</small>'+(d0.pen==='y'?'مع جيب قلم':'— بدون')+'</div></div>';
 const all='<div class="it2">'+VM.map((x,i)=>'<div><span>'+(i+1)+'. '+esc(x.n)+':</span> <b>'+esc(m[x.k]||'—')+'</b></div>').join('')+'</div>';
 const its=it.length>1?'<table class="its"><tr><th>#</th><th>العدد</th><th>النوع</th><th>القماش</th><th>الخياط</th><th>القصّاص</th><th>الرقبة</th><th>الجبزور</th><th>الجيب</th><th>جيب القلم</th><th>الكبك</th><th>السعر</th></tr>'+it.map((x,i)=>{const d=Object.assign({},DEF,x.d||{});return '<tr><td>'+(i+1)+'</td><td>'+x.q+'</td><td>'+esc(x.tt||'—')+'</td><td>'+esc(x.fab||'—')+'</td><td>'+esc(x.tn||'—')+'</td><td>'+esc(x.cu||'—')+'</td>'+['collar','placket','pocket','pen','cuff'].map(k=>'<td>'+dName(k,d[k])+'</td>').join('')+'<td>'+R(x.price)+'</td></tr>'}).join('')+'</table>':'';
 const g=rows=>'<div class="g">'+rows.map(([a,b])=>'<div><span>'+a+'</span><b>'+esc(b)+'</b></div>').join('')+'</div>';
 const dsg=it.length>1?'حسب الجدول':null,vt=tfVatAmt(o),qr=qrOf(o);
 return invHead(o)+
 '<div class="ib"><div class="bx"><h5>تفاصيل العميل</h5><div><span>الاسم</span><b>'+esc(o.n)+'</b></div><div><span>الجوال</span><b dir="ltr">'+esc(o.p)+'</b></div><div><span>تاريخ الطلب</span><b>'+dt+'</b></div>'+(o.un?'<div><span>الموظف</span><b>'+esc(o.un)+'</b></div>':'')+'</div>'+
 '<div class="bx"><h5>ملخص مالي</h5><div><span>الكمية</span><b>'+q+'</b></div>'+(o.ds?'<div><span>قبل الخصم</span><b>'+R(o.sub||tot+o.ds)+'</b></div><div><span>الخصم'+(o.cp?' ('+esc(o.cp)+')':'')+'</span><b>−'+R(o.ds)+'</b></div>':'')+(vt?'<div><span>المجموع بدون ضريبة</span><b>'+R(Math.round((tot-vt)*100)/100)+'</b></div><div><span>ضريبة '+tfVat().rate+'%</span><b>'+R(vt)+'</b></div><div><span><b>الإجمالي شامل الضريبة</b></span><b>'+R(tot)+'</b></div>':'<div><span>الإجمالي</span><b>'+R(tot)+'</b></div>')+'<div><span>المدفوع</span><b>'+R(paid)+'</b></div><div><span>المتبقي</span><b style="color:'+(tot-paid>0?'#b3261e':'#1e7a52')+'">'+R(Math.max(0,tot-paid))+'</b></div></div>'+
 '<div class="bx"><h5>تفاصيل الطلب</h5><div><span>المعمل</span><b>'+esc(tl)+'</b></div>'+(tn?'<div><span>الخياط</span><b>'+esc(tn)+'</b></div>':'')+(cu?'<div><span>القصّاص</span><b>'+esc(cu)+'</b></div>':'')+(it.length===1&&it[0].tt?'<div><span>نوع التفصيل</span><b>'+esc(it[0].tt)+'</b></div>':'')+'<div><span>نوع القماش</span><b>'+esc(fabs)+'</b></div><div><span>كمية القماش</span><b>'+ydTx(it,ydT)+'</b></div>'+(svTx(o)?'<div><span>خدمات أخرى</span><b>'+esc(svTx(o))+'</b></div>':'')+'</div>'+(qr?'<div class="bx qrb">'+qr+'<small>رمز هيئة الزكاة</small></div>':'')+'</div>'+
 its+'<div class="im"><h5>القياسات</h5><div class="ig">'+front+back+ds+'</div>'+all+'</div>'+
 '<div class="inote"><b>ملاحظات:</b>'+esc(o.note||'')+it.filter(x=>x.nt).map((x,i)=>' — ثوب '+(it.indexOf(x)+1)+': '+esc(x.nt)).join('')+'</div>'+
 '<div class="slip"><h6>المعمل</h6>'+g([['رقم الطلب',o.no],['المعمل',tl],['الخياط',tn||'—'],['تاريخ التسليم',dl],['العميل',o.n],['الكمية',q],['الرقبة',dsg||dName('collar',d0.collar)],['الجبزور',dsg||dName('placket',d0.placket)],['الكبك',dsg||dName('cuff',d0.cuff)],['جيب القلم',dsg||dName('pen',d0.pen||'n')]].concat(svTx(o)?[['خدمات أخرى',svTx(o)]]:[]))+'</div>'+
 '<div class="slip"><h6>القصّاص</h6>'+g([['رقم الطلب',o.no],['القصّاص',cu||'—'],['العميل',o.n],['تاريخ التسليم',dl],['الكمية',q],['نوع القماش',fabs],['كمية القماش',ydTx(it,ydT)],['الطول الأمام',m.lf||'—'],['الطول الخلف',m.lb||'—']].concat(svTx(o)?[['خدمات أخرى',svTx(o)]]:[]))+'</div>'}
// الورقة الثانية: خانات بس (مثل نموذج المحل)
function invList(o){const m=o.m||{},it=o.items||[],paid=paidOf(o),tot=o.total||0,q=qOf(o),VM=visMK(),vt=tfVatAmt(o),ds=+o.ds||0,sub0=+o.sub||(tot+ds),dt=String(o.t||'').slice(0,10).split('-').reverse().join('-'),dl=o.due?String(o.due).split('-').reverse().join('-'):'—',st=SNM[o.st||'new']||SNM.new,qr=qrOf(o);
 const cell=(l,v)=>'<div class="lc"><span>'+l+'</span><b>'+v+'</b></div>';
 const money=[['المبلغ',R(sub0)],['الإجمالي قبل الخصم',R(sub0)],['مجموع الخصم',R(ds)],['الضريبة (VAT)',R(vt)],['الإجمالي النهائي',R(tot)],['المدفوع',R(paid)],['المتبقي',R(Math.max(0,tot-paid))]];
 const thobe=(x,i)=>{const d=Object.assign({},DEF,x.d||{});return '<table class="lt"><tr><th>الثوب</th><th>الخياط</th><th>قصّاص</th><th>القماش (متر)</th><th>عدد الثياب</th><th>اسم القماش</th><th>الموديل</th><th>نوع التفاصيل</th><th>ملاحظات</th></tr><tr><td><b>'+(i+1)+'</b></td><td>'+esc(x.tn||'—')+'</td><td>'+esc(x.cu||'—')+'</td><td>'+(+x.yd?mtr((+x.yd)*(+x.q||1))+(+x.q>1?'<br><small>الثوب '+mtr(x.yd)+'</small>':''):'—')+'</td><td>'+(x.q||1)+'</td><td>'+esc(x.fab||'—')+'</td><td>'+esc(d.collar?dName('collar',d.collar):'—')+'</td><td>'+esc(x.tt||'—')+'</td><td>'+(sv=>(sv?'<b>'+esc(sv)+'</b>'+(x.nt||(i===0&&o.note)?'<br>':''):'')+esc(x.nt||(i===0?o.note:'')||(sv?'':'—')))((o.sv||[]).filter(v=>v.x===i||(i===0&&v.x<0)).map(v=>v.n).join('، '))+'</td></tr></table>'+
  '<div class="ld">'+[['الياقة','collar'],['الجيب','pocket'],['الصدر','placket'],['الكم','cuff']].map(([t,k])=>'<div><small>'+t+'</small>'+icon(k,d[k])+'<b>'+dName(k,d[k])+'</b></div>').join('')+'<div><small>جيب القلم</small>'+penIc(d.pen||'n')+'<b>'+(d.pen==='y'?'نعم':'لا')+'</b></div></div>'};
 return '<div class="lh"><div><div><b>العميل:</b> '+esc(o.n)+'</div><div><b>الهاتف:</b> <span dir="ltr">'+esc(o.p)+'</span></div></div><div class="lm">'+(o.un?'الموظف: '+esc(o.un):'')+'</div><div><div><b>تاريخ التفصيل:</b> '+dt+'</div><div><b>تاريخ الاستلام:</b> '+dl+'</div></div></div>'+
 '<div class="lr"><div><b>رقم الفاتورة</b> <span dir="ltr">'+esc(o.no)+'</span></div><div><b>عدد الثياب</b> '+q+'</div><div><b>الحالة</b> <span class="lbdg">'+st+'</span></div></div>'+
 '<div class="lmoney">'+money.map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')+'</div>'+
 '<div class="lg">'+VM.map(f=>cell(esc(f.n),esc(m[f.k]||'0'))).join('')+'</div>'+
 it.map(thobe).join('')+
 '<div class="lf"><div><b>تاريخ الطلب</b> <span dir="ltr">'+dt+'</span></div><div><b>رقم الفاتورة</b> <span dir="ltr">'+esc(o.no)+'</span></div><div class="lbc"><b>باركود التجهيز</b>'+bar128(o.no,40)+'</div>'+(qr?'<div class="lqr">'+qr+'</div>':'')+'<div><b>عدد الثياب</b> <span class="lbx">'+q+'</span></div></div>'}

/* ============ الواجهة ============ */
const LI=k=>'<i data-lucide="'+k+'"></i>',ICO=()=>{if(window.lucide)lucide.createIcons()};
function make(A){
const root=document.createElement('div');root.className='tf';root.dataset.st='c';
root.innerHTML='<div class="tf-wrap"><section class="tf-stage glass" aria-label="الثوب"><div class="tf-sh"><h3>ثوب <b class="tf-cname">العميل</b></h3><button class="tf-turn" type="button">↻ لفّ الثوب</button></div>'+
 '<div class="tf-persp"><div class="tf-card"><div class="tf-face tf-ff"><svg class="tf-svF" preserveAspectRatio="xMidYMid meet"></svg></div><div class="tf-face tf-fb"><svg class="tf-svB" preserveAspectRatio="xMidYMid meet"></svg></div></div><span class="tf-side">من قدام</span><div class="tf-pick"></div></div>'+
 '<div class="tf-hint">اضغط على أي مقاس، والثوب يقرّب على مكانه</div></section>'+
 '<section class="tf-form glass"><div class="seg tf-mmode" data-i="mmode"><button type="button" data-v="draw">مع الرسمة</button><button type="button" data-v="list">خانات بس</button></div><nav class="tf-steps"><button type="button" data-p="c" class="on"><b>1</b><span>العميل</span></button><button type="button" data-p="m"><b>2</b><span>المقاسات</span></button><button type="button" data-p="d"><b>3</b><span>الثياب</span></button><button type="button" data-p="s"><b>4</b><span>الموعد</span></button></nav>'+
 '<div class="tf-pane on" data-p="c"><div class="f"><div class="row2"><div><label>رقم جوال العميل</label><input class="in" data-i="cp" inputmode="numeric" maxlength="10" dir="ltr"></div><div><label>اسم العميل</label><input class="in" data-i="cn"></div></div><div data-i="cprev"></div></div><div class="tf-nav"><button type="button" class="btn" data-go="m">التالي: المقاسات ←</button></div></div>'+
 '<div class="tf-pane" data-p="m"><div class="tf-tabs" data-i="mtabs"></div><div data-i="meas"></div><div class="tf-nav"><button type="button" class="btn ghost" data-go="c">→ رجوع</button><button type="button" class="btn" data-go="d">التالي: الثياب ←</button></div></div>'+
 '<div class="tf-pane" data-p="d"><div class="tf-tabs" data-i="itabs"></div><div class="f"><div data-i="ttrow"><label>نوع التفصيل</label><div class="seg" data-i="tt"></div></div><div><label>نوع القماش</label><div class="tf-fr"><button type="button" class="tf-fsb" data-i="fsb" aria-expanded="false"></button><button type="button" class="tf-own" data-i="own" aria-pressed="false">قماش العميل</button></div><div class="tf-fsp" data-i="fsp" hidden><input class="in" data-i="fsq" type="search" placeholder="ابحث عن قماش" autocomplete="off"><div class="tf-fsl" data-i="fab"></div></div></div><div class="tf-qpm"><div><label>العدد</label><div class="step"><button type="button" data-q="-1">−</button><span data-i="iq">1</span><button type="button" data-q="1">+</button></div></div><div><label>السعر للثوب</label><input class="in" data-i="ipr" inputmode="decimal" dir="ltr" placeholder="0"></div><div><label>القماش للثوب (متر)</label><input class="in" data-i="iyd" inputmode="decimal" dir="ltr" placeholder="0"></div></div><small class="tf-ydh" data-i="ydh"></small><div data-i="svw" hidden><label>خدمات أخرى</label><div class="tf-svs" data-i="svi"></div></div><div class="row2" style="display:none"><div><label>الخياط</label><input class="in" data-i="itn" list="tf-tn"><datalist id="tf-tn"></datalist></div><div><label>القصّاص</label><input class="in" data-i="icu" list="tf-cu"><datalist id="tf-cu"></datalist></div></div><div><label>ملاحظة على هالثوب (اختياري)</label><input class="in" data-i="int"></div></div><div class="tf-lbl" style="margin-top:16px">التصميم</div><div class="tf-tabs" data-i="dtabs"></div><div data-i="design"></div><div class="tf-nav"><button type="button" class="btn ghost" data-go="m">→ رجوع</button><button type="button" class="btn" data-go="s">التالي: الموعد ←</button></div></div>'+
 '<div class="tf-pane" data-p="s"><div data-i="mini"></div><div class="f"><div><label>موعد التسليم</label><div class="tf-due" data-i="due"><button type="button" data-n="5">5 أيام</button><button type="button" data-n="7">أسبوع</button><button type="button" data-n="14">أسبوعين</button><button type="button" data-n="30">شهر</button><input class="in" data-i="cd" type="date" dir="ltr" aria-label="موعد التسليم"></div></div><div data-i="svow" hidden><label>خدمات على الطلب كامل</label><div class="tf-svs" data-i="svo"></div></div><div><label>المعمل</label><select class="in" data-i="tl"></select></div><div class="tf-mlb">المعلم: <b data-i="mlb">—</b> <small>(تلقائي من حسابك)</small></div><div><label>ملاحظات</label><textarea class="in" data-i="nt"></textarea></div></div><details class="tf-sumd" data-i="sumd"><summary>كل المقاسات والتصميم</summary><div data-i="sum"></div></details><div data-i="msg" style="margin-top:12px"></div><div class="tf-nav"><button type="button" class="btn ghost" data-go="d">→ رجوع</button><button type="button" class="btn" data-i="topay">التالي: الدفع ←</button></div></div>'+
 '</section></div>';
// ===== صفحة الدفع (آخر شي): تفتح فوق الصفحة
const PW=document.createElement('div');PW.className='tf-pay';PW.hidden=true;PW.setAttribute('role','dialog');PW.setAttribute('aria-modal','true');PW.setAttribute('aria-label','الدفع');
PW.innerHTML='<div class="pyb"><div class="pyh"><div><b>الدفع</b><small data-i="pyn"></small></div><button type="button" data-i="pyx" aria-label="رجوع">'+LI('x')+'</button></div><div class="pyc"><div class="pyt"><div><small>الإجمالي</small><b data-i="pyT">0</b></div><div class="g"><small>المدفوع</small><b data-i="pyP">0</b></div><div class="r" data-i="pyRb"><small>الباقي</small><b data-i="pyR">0</b></div></div><div data-i="pydl"></div><div><div class="pyl">كم دفع الحين؟</div><div class="pyg" data-i="pay"></div></div><details class="pyd" data-i="pyd"><summary>'+LI('ticket-percent')+'<span>خصم أو كوبون</span><small>اختياري</small>'+LI('chevron-down')+'</summary><div class="pydi"><div data-i="cpw"><label>كوبون</label><input class="in" data-i="cpn" dir="ltr" autocomplete="off" style="text-transform:uppercase"></div><div data-i="mdw" class="pymd"><div><label>خصم نسبة %</label><input class="in" data-i="mdp" inputmode="decimal" dir="ltr" placeholder="0"></div><div><label>خصم مبلغ</label><input class="in" data-i="mda" inputmode="decimal" dir="ltr" placeholder="0"></div></div></div></details><div data-i="lpb"></div><div data-i="pymsg"></div></div><div class="pyf"><button type="button" class="btn ghost" data-i="pyb2">رجوع</button><button type="button" class="btn" data-i="save">حفظ الطلب</button></div></div>';
document.body.appendChild(PW);
const SH=document.createElement('div');SH.className='tf-sheet';SH.hidden=true;SH.innerHTML='<div class="shb"><div class="shh"><b>نوع القماش</b><button type="button" aria-label="رجوع">'+LI('x')+'</button></div></div>';document.body.appendChild(SH);SH.addEventListener('click',e=>{if(e.target===SH||e.target.closest('.shh button'))fabOpen(false)});
const $=k=>root.querySelector('[data-i="'+k+'"]')||PW.querySelector('[data-i="'+k+'"]')||SH.querySelector('[data-i="'+k+'"]'),qa=s=>[...root.querySelectorAll(s)];
const svF=root.querySelector('.tf-svF'),svB=root.querySelector('.tf-svB'),card=root.querySelector('.tf-card'),side=root.querySelector('.tf-side'),hint=root.querySelector('.tf-hint'),pick=root.querySelector('.tf-pick'),DEFH=hint.innerHTML;
const fid=Math.random().toString(36).slice(2,6);
svF.innerHTML='<defs><filter id="fm'+fid+'"><feGaussianBlur stdDeviation="7"/></filter>'+Object.entries(Object.assign({},VR,{cuff0:CR[0],cuff1:CR[1]})).map(([k,[x,y,w,h]])=>'<mask id="m'+fid+k+'" maskUnits="userSpaceOnUse" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"><rect x="'+(x+12)+'" y="'+(y+(y?12:0))+'" width="'+(w-24)+'" height="'+(h-12-(y?12:0))+'" fill="#fff" filter="url(#fm'+fid+')"/></mask>').join('')+'</defs><image href="'+B+'front.jpg" width="1024" height="1536"/><image class="aimg" href="'+B+'front-arm.jpg" width="1024" height="1536" style="opacity:0;transition:opacity .6s"/><g class="patches"></g><g class="cpatches" style="opacity:0;transition:opacity .6s"></g><g class="marks"></g>';
svB.innerHTML='<image href="'+B+'back.jpg" width="1024" height="1536"/><g class="marks"></g>';
const gP=svF.querySelector('.patches'),gC=svF.querySelector('.cpatches');
// الحالة
let IT=[newItem()],ci=0,ST=IT[0].d;
let armOn=false;
function arm(on){if(on===armOn)return;armOn=on;svF.querySelector('.aimg').style.opacity=on?1:0;gC.style.opacity=on?1:0;gP.style.opacity=on?0:1}
function cuffVariant(t){[...gC.children].forEach(o=>{o.style.opacity=0;setTimeout(()=>o.remove(),600)});
 if(!HAVE['cuff_'+t])return;CR.forEach(([x,y,w,h],i)=>{const im=el('image',{x,y,width:w,height:h,mask:'url(#m'+fid+'cuff'+i+')',preserveAspectRatio:'none',style:'opacity:0;transition:opacity .6s'});im.setAttribute('href',B+'v/cuff_'+t+'_'+i+'.jpg');gC.append(im);setTimeout(()=>im.style.opacity=1,350)})}
function variant(k,t){if(k==='cuff')return cuffVariant(t);[...gP.querySelectorAll('[data-k='+k+']')].forEach(o=>{o.style.opacity=0;setTimeout(()=>o.remove(),600)});
 if(!VR[k]||!HAVE[k+'_'+t])return;const [x,y,w,h]=VR[k];
 const im=el('image',{'data-k':k,x,y,width:w,height:h,mask:'url(#m'+fid+k+')',preserveAspectRatio:'none',style:'opacity:0;transition:opacity .6s'});im.setAttribute('href',B+'v/'+k+'_'+t+'.jpg');gP.append(im);setTimeout(()=>im.style.opacity=1,350)}
// علامات المقاسات
const MM=visM(),MKL=MM.filter(m=>!m.g);
const G={};let html='',n=0,gi=-1;
MM.forEach(m=>{if(m.g){gi++;html+=(html?'</div></div>':'')+'<div class="tf-grp'+(gi?'':' on')+'" data-g="'+gi+'"><div class="tf-g">';return}
 n++;html+='<div class="tf-fld" data-k="'+m.k+'"><label>'+n+'. '+esc(m.n)+(m.b?'<span class="b">من ورا</span>':'')+'</label><input inputmode="decimal" placeholder="0" dir="ltr"><span class="u">سم</span></div>';
 const sv=m.b?svB:svF,g=el('g',{class:'mg'});let a,b;
 if(m.l){a=[m.l[0],m.l[1]];b=[m.l[2],m.l[3]]}
 if(m.e)g.append(el('ellipse',{class:'ln',cx:m.e[0],cy:m.e[1],rx:m.e[2],ry:m.e[3],pathLength:1,'stroke-dasharray':'1 1'}));
 else if(m.l)g.append(el('line',{class:'ln',x1:a[0],y1:a[1],x2:b[0],y2:b[1],pathLength:1,'stroke-dasharray':'1 1'}),el('circle',{class:'dt',cx:a[0],cy:a[1]}),el('circle',{class:'dt',cx:b[0],cy:b[1]}));
 const tp=m.e?[m.e[0],m.e[1]+(m.k==='hm'?-40:42)]:m.l?[(a[0]+b[0])/2,(a[1]+b[1])/2]:[-999,-999];
 const tg=el('g',{class:'tg'}),r=el('rect',{}),tx=el('text',{});tx.textContent='—';tg.append(r,tx);g.append(tg);
 sv.querySelector('.marks').append(g);G[m.k]={m,g,tg,r,tx,tp,horiz:!!m.e||!m.l||Math.abs(b[1]-a[1])<Math.abs(b[0]-a[0])}});
$('meas').innerHTML=html+'</div></div>';
$('design').innerHTML=DS.map(([k,t,L],i)=>'<div class="tf-grp'+(i?'':' on')+'" data-g="'+k+'"><div class="tf-opts">'+L.map(([v,nm])=>'<button type="button" class="tf-op" data-d="'+k+'" data-v="'+v+'">'+icon(k,v)+'<span>'+nm+'</span></button>').join('')+'</div>'+(k==='pocket'?'<div class="tf-lbl" style="margin-top:14px">جيب القلم</div><div class="tf-opts">'+PEN.map(([v,nm])=>'<button type="button" class="tf-op" data-d="pen" data-v="'+v+'">'+penIc(v)+'<span>'+nm+'</span></button>').join('')+'</div>':'')+'</div>').join('');
// الحركة
let cur=FULL.slice(),anim=0,isBack=false,advT=0;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function scale(){const s=svF.getBoundingClientRect();if(!s.width)return;const k=Math.max(cur[2]/s.width,cur[3]/s.height);
 for(const id in G){const o=G[id],w=Math.max(60,o.tx.textContent.length*12.5+26)*k,h=28*k;o.r.setAttribute('x',-w/2);o.r.setAttribute('y',-h/2);o.r.setAttribute('width',w);o.r.setAttribute('height',h);o.r.setAttribute('rx',h/2);o.tx.setAttribute('font-size',14*k);
  const off=o.horiz?[0,-22*k]:[38*k,0];o.tg.setAttribute('transform','translate('+(o.tp[0]+off[0])+' '+(o.tp[1]+off[1])+')');
  o.g.querySelectorAll('.dt').forEach(d=>d.setAttribute('r',4*k));o.g.querySelector('.ln').setAttribute('stroke-width',2.8*k)}}
function go(to,ms=900){cancelAnimationFrame(anim);const from=cur.slice(),t0=performance.now();
 const f=nn=>{const p=Math.min(1,(nn-t0)/ms),e=ease(p);cur=from.map((v,j)=>v+(to[j]-v)*e);const vb=cur.join(' ');svF.setAttribute('viewBox',vb);svB.setAttribute('viewBox',vb);scale();if(p<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)}
function face(back){if(back===isBack)return false;isBack=back;card.classList.toggle('back',back);side.textContent=back?'من ورا':'من قدام';return true}
let shownCol=null,shownCuff=null;
function showCol(t){if(t===shownCol)return;shownCol=t;variant('collar',t)}
function showCuff(t){if(t===shownCuff)return;shownCuff=t;cuffVariant(t)}
function focusM(o){arm(!!o.m.arm);showCuff(o.m.cuff||ST.cuff);showCol(o.m.col||ST.collar);pick.classList.remove('on');for(const id in G)G[id].g.classList.remove('on');requestAnimationFrame(()=>{try{void o.g.getBBox()}catch(e){}o.g.classList.add('on')});
 if(face(!!o.m.b)){go(FULL,450);setTimeout(()=>go(o.m.z,800),520)}else go(o.m.z);
 hint.innerHTML='<b>'+esc(o.m.n)+':</b> '+esc(o.m.h||'')}
function rest(){showCol(ST.collar);showCuff(ST.cuff);arm(false);pick.classList.remove('on');for(const id in G)G[id].g.classList.remove('on');go(FULL,850);hint.innerHTML=DEFH}
const mIn=k=>root.querySelector('.tf-fld[data-k="'+k+'"] input'),fv=k=>(mIn(k)||{}).value||'';
function setM(k,v){const i=mIn(k);if(!i)return;i.value=v||'';const o=G[k];o.tx.textContent=i.value?i.value+' سم':'—';i.closest('.tf-fld').classList.toggle('ok',!!i.value)}
let bt=0;
qa('.tf-fld').forEach(f=>{const o=G[f.dataset.k],inp=f.querySelector('input');
 f.addEventListener('click',()=>inp.focus());
 inp.addEventListener('focus',()=>{clearTimeout(bt);qa('.tf-fld').forEach(x=>x.classList.toggle('on',x===f));focusM(o)});
 inp.addEventListener('input',()=>{inp.value=inp.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g,'.').replace(/[^\d.]/g,'');o.tx.textContent=inp.value?inp.value+' سم':'—';f.classList.toggle('ok',!!inp.value);scale();if(f.dataset.k==='lf')ydAll()});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const all=qa('.tf-fld input'),j=all.indexOf(inp);if(all[j+1]){showMG(all[j+1].closest('.tf-grp').dataset.g);all[j+1].focus()}else inp.blur()}});
 inp.addEventListener('blur',()=>{f.classList.remove('on');bt=setTimeout(()=>{if(!root.querySelector('.tf-fld input:focus'))rest()},150)})});
// التصميم
function drawOps(){qa('.tf-op').forEach(b=>b.classList.toggle('on',ST[b.dataset.d]===b.dataset.v))}
function pickShow(k){const d=DS.find(x=>x[0]===k);pick.innerHTML=icon(k,ST[k])+'<span>'+d[1]+': '+dName(k,ST[k])+'</span>';pick.classList.add('on')}
$('design').addEventListener('click',e=>{const b=e.target.closest('.tf-op');if(!b)return;const k=b.dataset.d,v=b.dataset.v;ST[k]=v;drawOps();if(k==='pen'){pick.innerHTML=penIc(v)+'<span>'+dName(k,v)+'</span>';pick.classList.add('on');hint.innerHTML='<b>جيب القلم:</b> '+dName(k,v);itabs();return}
 for(const id in G)G[id].g.classList.remove('on');const d=DS.find(x=>x[0]===k);const flipped=face(false);
 arm(k==='cuff');const target=k==='cuff'?ARMZ:d[3];if(flipped){go(FULL,450);setTimeout(()=>go(target,800),520)}else go(target);
 variant(k,v);if(k==='collar')shownCol=v;if(k==='cuff')shownCuff=v;pickShow(k);hint.innerHTML='<b>'+d[1]+':</b> '+dName(k,v);clearTimeout(bt);itabs();
 const nx=DS[DS.findIndex(x=>x[0]===k)+1];clearTimeout(advT);if(nx&&k!=='pocket')advT=setTimeout(()=>{const o=dt.querySelector('button.on');if(root.dataset.st==='d'&&o&&o.dataset.g===k)showDG(nx[0])},900)});
root.querySelector('.tf-turn').onclick=()=>{arm(false);rest();face(!isBack)};
svF.setAttribute('viewBox',FULL.join(' '));svB.setAttribute('viewBox',FULL.join(' '));
// التبويبات
const GN=MM.filter(m=>m.g).map(m=>m.g),mt=$('mtabs'),dt=$('dtabs');
mt.innerHTML=GN.map((g,i)=>'<button type="button" data-g="'+i+'" class="'+(i?'':'on')+'">'+g+' <small></small></button>').join('');
dt.innerHTML=DS.map(([k,t],i)=>'<button type="button" data-g="'+k+'" class="'+(i?'':'on')+'">'+t+'</button>').join('');
function counts(){mt.querySelectorAll('button').forEach((b,i)=>{const all=qa('[data-i="meas"] .tf-grp[data-g="'+i+'"] input'),ok=all.filter(x=>x.value).length;b.querySelector('small').textContent=ok+'/'+all.length;b.classList.toggle('full',ok===all.length)});
 const st=qa('.tf-steps button');st[0].classList.toggle('ok',okC());st[1].classList.toggle('ok',qa('[data-i="meas"] input').every(x=>x.value));st[2].classList.toggle('ok',IT.every(x=>x.fab&&+x.price>0))}
function showMG(g){mt.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.g===String(g)));qa('[data-i="meas"] .tf-grp').forEach(x=>x.classList.toggle('on',x.dataset.g===String(g)))}
function showDG(k){dt.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.g===k));qa('[data-i="design"] .tf-grp').forEach(x=>x.classList.toggle('on',x.dataset.g===k));
 const d=DS.find(x=>x[0]===k);for(const id in G)G[id].g.classList.remove('on');face(false);arm(k==='cuff');go(k==='cuff'?ARMZ:d[3]);pickShow(k)}
mt.onclick=e=>{const b=e.target.closest('button');if(!b)return;showMG(b.dataset.g);const f=root.querySelector('[data-i="meas"] .tf-grp.on input');if(f)f.focus()};
dt.onclick=e=>{const b=e.target.closest('button');if(b)showDG(b.dataset.g)};
// الثياب (أكثر من ثوب)
function itabs(){$('itabs').innerHTML=IT.map((x,i)=>'<button type="button" data-t="'+i+'" class="'+(i===ci?'on':'')+'">ثوب '+(i+1)+(x.q>1?' <small>×'+x.q+'</small>':'')+(x.tt?' <small>'+esc(x.tt)+'</small>':'')+(x.fab?' <small>'+esc(x.fab)+'</small>':'')+'</button>').join('')+'<button type="button" class="add" data-t="+">＋ ثوب بتصميم ثاني</button>'+(IT.length>1?'<button type="button" class="add" data-t="-" style="color:var(--coral)">حذف ثوب '+(ci+1)+'</button>':'')}
const CF='قماش العميل';let FL=[],OWP=100;function fabChips(){FL=A.fabrics?A.fabrics():[];const L=(FL.length?FL.map(f=>({id:f.id,n:f.name,p:f.tp,s:(Math.round(f.q*100)/100)+(f.unit==='y'?' ياردة':' متر'),lo:f.qy<=0})):FABS.map(([n,p])=>({id:'',n,p}))).filter(f=>String(f.n).trim()!==CF);OWP=A.ownP?A.ownP():100;
 $('fab').innerHTML=L.map(f=>'<button type="button" data-fid="'+esc(f.id)+'" data-f="'+esc(f.n)+'" data-p="'+f.p+'"'+'><b>'+esc(f.n)+'</b>'+(f.s?'<small'+(f.lo?' class="lo"':'')+'>'+(f.lo?'خلص':'باقي '+f.s)+'</small>':'<small></small>')+'<span>'+(+f.p>0?R(f.p):'')+'</span></button>').join('')+'<p class="sample" data-i="fsn" hidden>ما فيه قماش بهالاسم</p>';fabLbl()}
function fabLbl(){const x=IT[ci],ow=x.fab===CF,b=[...$('fab').querySelectorAll('button')].find(y=>y.dataset.f===x.fab&&y.dataset.fid===(x.fid||'')),sm=b&&b.querySelector('small');$('own').classList.toggle('on',ow);$('own').setAttribute('aria-pressed',ow?'true':'false');$('fsb').innerHTML=(x.fab&&!ow?'<b>'+esc(x.fab)+'</b><small>'+(sm?sm.textContent:'')+'</small>':'<span>اختر القماش</span>')+'<i aria-hidden="true"></i>';$('fsb').classList.toggle('on',!!x.fab&&!ow)}
function fabOpen(v){const p=$('fsp');if(v&&innerWidth<=820){SH.firstChild.appendChild(p);SH.hidden=false;document.documentElement.classList.add('tf-lock');ICO()}else if(!v&&p.closest('.tf-sheet')){$('fsb').parentNode.after(p);SH.hidden=true;document.documentElement.classList.remove('tf-lock')}p.hidden=!v;$('fsb').setAttribute('aria-expanded',v?'true':'false');if(v){$('fsq').value='';fabFind();$('fsq').style.display=$('fab').querySelectorAll('button').length>6?'':'none'}}
function fabFind(){const q=$('fsq').value.trim();let n=0;$('fab').querySelectorAll('button').forEach(b=>{const h=!!q&&!b.dataset.f.includes(q);b.hidden=h;if(!h)n++});const e=$('fsn');if(e)e.hidden=n>0}
function ydHint(){const x=IT[ci],m=mtr(x.yd);$('ydh').textContent=!m?'الأمتار تنحسب لحالها من الطول، وتقدر تكتبها':(x.ydEd?'':'محسوبة من الطول. ')+(x.q>1?'المجموع '+Math.round(m*x.q*100)/100+' متر (العدد '+x.q+')':'')}
function fabWarn(){const need={};IT.forEach(x=>{if(x.fid&&+x.yd>0)need[x.fid]=(need[x.fid]||0)+(+x.yd)*x.q});return FL.filter(f=>need[f.id]>f.qy+1e-9).map(f=>f.name)}
let OSV=[];const SVA=()=>A.svcs?A.svcs():[],svL=()=>{if(EDIT)return EDIT.sv||[];const M=SVA(),f=(id,by)=>M.find(y=>y.id===id&&y.by===by),L=[];IT.forEach((x,i)=>(x.sv||[]).forEach(id=>{const v=f(id,'q');if(v)L.push({i:v.id,n:v.n,a:v.a,q:x.q,x:i})}));OSV.forEach(id=>{const v=f(id,'o');if(v)L.push({i:v.id,n:v.n,a:v.a,q:1,x:-1})});return L},svT=()=>r2c(svL().reduce((a,v)=>a+(+v.a||0)*(+v.q||1),0));
function svChips(){const M=SVA(),row=(w,el,by,on)=>{const L=EDIT?(EDIT.sv||[]).filter(v=>by==='q'?v.x===ci:v.x<0).map(v=>({id:v.i,n:v.n,a:v.a})):M.filter(v=>v.by===by);$(w).hidden=!L.length;$(el).innerHTML=L.map(v=>{const o=!!EDIT||on.includes(v.id);return '<button type="button" data-s="'+esc(v.id)+'" class="'+(o?'on':'')+'" aria-pressed="'+(o?'true':'false')+'"'+(EDIT?' disabled':'')+'><b>'+esc(v.n)+'</b><small>+'+v.a+' \u20C1</small></button>'}).join('')};row('svw','svi','q',(IT[ci].sv||[]));row('svow','svo','o',OSV)}
let TL=[];function ttChips(){TL=A.types?A.types():[];if(!EDIT){const df=(TL.find(t=>t.df)||{}).n||'';let ch=false;IT.forEach(x=>{if(!x.ttEd&&x.tt!==df){x.tt=df;ch=true}});if(ch)itabs()}$('ttrow').style.display=TL.length?'':'none';$('tt').innerHTML=TL.map(t=>'<button type="button" data-t="'+esc(t.n)+'">'+esc(t.n)+(t.ex?'<small style="display:block;font-size:12px;font-weight:400;opacity:.75">+'+t.ex+' \u20C1</small>':'')+'</button>').join('');qa('[data-i="tt"] button').forEach(b=>{b.classList.toggle('on',b.dataset.t===IT[ci].tt);b.disabled=!!EDIT})}
const exOf=x=>((TL.find(t=>t.n===x.tt)||{}).ex||0),unitOf=x=>(+x.price||0)+exOf(x);
function drawItem(){const x=IT[ci];ST=x.d;drawOps();fabChips();ttChips();svChips();
 qa('[data-i="fab"] button').forEach(b=>b.classList.toggle('on',b.dataset.f===x.fab&&b.dataset.fid===(x.fid||'')));$('iq').textContent=x.q;$('ipr').value=x.price;$('iyd').value=mtr(x.yd);$('iyd').readOnly=$('fsb').disabled=$('own').disabled=!!EDIT;$('iyd').style.opacity=EDIT?'.6':'';ydHint();fabOpen(false);$('itn').value=x.tn||'';$('icu').value=x.cu||'';$('int').value=x.nt||'';
 ['collar','placket','pocket'].forEach(k=>variant(k,ST[k]));shownCol=ST.collar;shownCuff=null;if(armOn){shownCuff=ST.cuff;cuffVariant(ST.cuff)}itabs();counts()}
$('itabs').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const t=b.dataset.t;
 if(t==='+'){const c=IT[ci];IT.push(Object.assign(newItem(c.d),{tt:c.tt,ttEd:c.ttEd,fid:c.fid,fab:c.fab,price:c.price,yd:c.yd,ydEd:c.ydEd,tn:c.tn,cu:c.cu}));ci=IT.length-1;A.toast('انضاف ثوب '+(ci+1)+' — اختر تصميمه وقماشه')}
 else if(t==='-'){if(IT.length<2)return;IT.splice(ci,1);ci=Math.max(0,ci-1)}else ci=+t;drawItem()};
$('svi').onclick=e=>{const b=e.target.closest('button');if(!b||EDIT)return;const x=IT[ci],k=b.dataset.s;x.sv=(x.sv||[]).includes(k)?x.sv.filter(y=>y!==k):(x.sv||[]).concat(k);svChips();counts();check()};
$('svo').onclick=e=>{const b=e.target.closest('button');if(!b||EDIT)return;const k=b.dataset.s;OSV=OSV.includes(k)?OSV.filter(y=>y!==k):OSV.concat(k);svChips();summary()};
$('tt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=IT[ci];x.tt=x.tt===b.dataset.t?'':b.dataset.t;x.ttEd=true;ttChips();itabs()};
$('fab').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=IT[ci];x.fab=b.dataset.f;x.fid=b.dataset.fid||'';if(!x.prEd){x.price=b.dataset.p;$('ipr').value=x.price}$('fab').querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===b));fabLbl();fabOpen(false);itabs();counts()};
$('fsb').onclick=()=>fabOpen($('fsp').hidden);$('own').onclick=()=>{const x=IT[ci];if(x.fab===CF)return;x.fab=CF;x.fid='';if(!x.prEd){x.price=String(OWP);$('ipr').value=x.price}$('fab').querySelectorAll('button').forEach(y=>y.classList.remove('on'));fabLbl();fabOpen(false);itabs();counts()};$('fsq').addEventListener('input',e=>{e.stopPropagation();fabFind()});root.addEventListener('click',e=>{if(!$('fsp').hidden&&!e.target.closest('[data-i="fsp"],[data-i="fsb"]'))fabOpen(false)});
root.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const x=IT[ci];x.q=Math.max(1,x.q+(+b.dataset.q));$('iq').textContent=x.q;ydHint();itabs()});
$('ipr').addEventListener('input',e=>{const x=IT[ci];x.price=e.target.value.replace(/[^\d.]/g,'');x.prEd=!!x.price;counts()});
$('iyd').addEventListener('input',e=>{const x=IT[ci];e.target.value=e.target.value.replace(/[^\d.]/g,'');x.yd=toYd(e.target.value);x.ydEd=!!x.yd;if(!x.yd)x.yd=autoYd(parseFloat(fv('lf')));ydHint()});
[['itn','tn'],['icu','cu'],['int','nt']].forEach(([i,k])=>$(i).addEventListener('input',e=>{IT[ci][k]=e.target.value}));
function ydAll(){const v=autoYd(parseFloat(fv('lf')));IT.forEach(x=>{if(!x.ydEd)x.yd=v});$('iyd').value=mtr(IT[ci].yd);ydHint()}
// العميل
const okP=()=>/^05\d{8}$/.test($('cp').value),okC=()=>okP()&&!!$('cn').value.trim();
const dueOn=()=>{const v=$('cd').value;$('due').querySelectorAll('[data-n]').forEach(b=>b.classList.toggle('on',!!v&&v===dayAfter(+b.dataset.n)))},dayAfter=n=>{const d=window.frNow?frNow():new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
$('due').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;$('cd').value=dayAfter(+b.dataset.n);$('cd').dispatchEvent(new Event('input',{bubbles:true}));$('cd').dispatchEvent(new Event('change',{bubbles:true}));dueOn();check()});$('cd').addEventListener('change',()=>{dueOn();if(root.dataset.st==='s')summary()});
let prevO=null;
function prevBox(){const p=$('cp').value;prevO=okP()?A.prev(p):null;
 $('cprev').innerHTML=prevO?'<div class="tf-prev">عنده مقاس سابق بتاريخ '+String(prevO.t).slice(0,10).replace(/-/g,'/')+'<div class="tf-prevb"><button type="button" class="btn" data-fill="2">نفس آخر طلب (العدد '+(prevO.items||[]).reduce((a,x)=>a+(+x.q||0),0)+')</button><button type="button" class="btn ghost" data-fill="1">عبّي المقاسات</button></div></div>':(okP()?'<div class="who new" style="margin-top:10px">ما له مقاس سابق</div>':'')}
$('cp').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'');if(okP()&&!$('cn').value.trim()){const nm=A.name(e.target.value);if(nm){$('cn').value=nm;nameUpd()}}prevBox();counts()});
const nameUpd=()=>root.querySelector('.tf-cname').textContent=$('cn').value||'العميل';
$('cn').addEventListener('input',()=>{nameUpd();counts()});$('cd').addEventListener('input',counts);
$('cprev').addEventListener('click',e=>{if(!e.target.closest('[data-fill]')||!prevO)return;const quick=e.target.closest('[data-fill]').dataset.fill==='2';fill(prevO);freshPr();A.toast(quick?'تعبّى مثل آخر طلب — حط الموعد والعربون':'تعبّت المقاسات والتصميم من آخر طلب — عدّل اللي تغيّر');step(quick?'s':'m')});
// الطلب المنسوخ ياخذ سعر القماش اليوم، والقماش الموقّف ينشال عشان يختار غيره
function freshPr(){IT.forEach(x=>{const f=FL.find(y=>y.id===x.fid);if(x.fid&&!f){x.fid='';x.fab='';x.price='';x.prEd=false}else if(f&&+f.tp>0){x.price=String(f.tp);x.prEd=false}});drawItem()}
function fill(o){MKL.forEach(x=>setM(x.k,(o.m||{})[x.k]));const it=o.items||[];if(it.length){OSV=[];IT=it.map((x,xi)=>Object.assign(newItem(x.d),{sv:(o.sv||[]).filter(v=>v.x===xi).map(v=>v.i),tt:x.tt||'',ttEd:!!x.tt,fid:x.fid||'',fab:x.fab||'',price:String((+x.price||0)-(+x.ex||0)||''),q:+x.q||1,yd:String(x.yd||''),ydEd:!!x.yd,prEd:!!x.price,tn:x.tn||'',cu:x.cu||''}));ci=0}if(!$('cn').value.trim()&&o.n){$('cn').value=o.n;nameUpd()}if(o.tailor)labsFill(o.tailor||'');drawItem();scale()}
// الملخص والحفظ
let usePts=false;const sub=()=>IT.reduce((s,x)=>s+unitOf(x)*x.q,0),units=()=>IT.flatMap(x=>Array(x.q).fill(unitOf(x))),DD=()=>{let d=A.disc?A.disc(units(),$('cpn').value):{sub:sub(),ds:0,total:sub()};{const sv=svT();if(sv>0)d=Object.assign({},d,{sub:r2c(d.sub+sv),total:r2c(d.total+sv),sv})}{const pc=Math.min(100,+$('mdp').value||0),am=+$('mda').value||0,md=CAN('t_disc')?Math.min(d.total,r2c(pc>0?d.total*pc/100:am)):0;if(md>0)d=Object.assign({},d,{ds:r2c(d.ds+md),total:r2c(d.total-md),md,mdp:pc>0?pc:0})}const P=usePts&&A.pts&&okP()?A.pts($('cp').value):null;if(P&&P.on&&P.need>0&&P.val>0){const k=Math.min(Math.floor(P.bal/P.need),Math.floor(d.total/P.val));if(k>0)return Object.assign({},d,{ds:Math.round((d.ds+k*P.val)*100)/100,total:Math.round((d.total-k*P.val)*100)/100,lp:k*P.need,lv:k*P.val})}return d},total=()=>DD().total,r2c=n=>Math.round((+n||0)*100)/100;
function summary(){const v=id=>esc($(id).value);$('mini').innerHTML='<div class="tf-mini"><b>'+(v('cn')||'—')+'</b><span dir="ltr">'+(v('cp')||'—')+'</span>'+IT.map((x,i)=>'<div>'+(esc(x.fab)||'بدون قماش')+' × '+x.q+' <b>'+R(unitOf(x)*x.q)+'</b></div>').join('')+svL().map(v=>'<div>'+esc(v.n)+(v.q>1?' × '+v.q:'')+' <b>'+R(v.a*v.q)+'</b></div>').join('')+'</div>';let h='<div class="tf-box"><h4>العميل</h4><div class="r"><div class="it'+(v('cn')?'':' no')+'"><span>الاسم</span><b>'+(v('cn')||'—')+'</b></div><div class="it'+(v('cp')?'':' no')+'"><span>الجوال</span><b dir="ltr">'+(v('cp')||'—')+'</b></div><div class="it'+(v('cd')?'':' no')+'"><span>التسليم</span><b>'+(v('cd')||'—')+'</b></div><div class="it"><span>عدد الثياب</span><b>'+IT.reduce((s,x)=>s+x.q,0)+'</b></div></div></div>';
 let open=false;MM.forEach(m=>{if(m.g){if(open)h+='</div></div>';h+='<div class="tf-box"><h4>'+m.g+'</h4><div class="r">';open=true;return}const x=fv(m.k);h+='<div class="it'+(x?'':' no')+'"><span>'+esc(m.n)+'</span><b>'+(esc(x)||'—')+'</b></div>'});h+='</div></div>';
 IT.forEach((x,i)=>{h+='<div class="tf-box"><h4>ثوب '+(i+1)+(x.tt?' ('+esc(x.tt)+')':'')+' — '+(esc(x.fab)||'بدون قماش')+' × '+x.q+' — '+R(unitOf(x)*x.q)+'</h4><div class="tf-dsum">'+DS.map(([k,t])=>'<div>'+icon(k,x.d[k])+t+': '+dName(k,x.d[k])+'</div>').join('')+'<div>'+penIc(x.d.pen||'n')+dName('pen',x.d.pen||'n')+'</div>'+(x.tn||x.cu?'<div>'+esc([x.tn&&'الخياط: '+x.tn,x.cu&&'القصّاص: '+x.cu].filter(Boolean).join(' · '))+'</div>':'')+svL().filter(v=>v.x===i).map(v=>'<div>'+esc(v.n)+' (+'+R(v.a*v.q)+')</div>').join('')+(x.nt?'<div>'+esc(x.nt)+'</div>':'')+'</div></div>'});
 h+='<div data-i="dsum"></div>';$('sum').innerHTML=h;check()}
function lpBox(){const el=$('lpb');if(!el)return;const P=A.pts&&okP()?A.pts($('cp').value):null;if(!P||!P.on){el.innerHTML='';usePts=false;return}const can=P.need>0&&P.bal>=P.need&&(typeof CAN!=='function'||CAN('t_pts'));if(!can)usePts=false;el.innerHTML='<div class="tf-box" style="margin-top:10px"><div class="it"><span>نقاط العميل</span><b>'+P.bal+' نقطة</b></div>'+(can?'<label class="tck" style="margin-top:6px"><input type="checkbox" data-lpu'+(usePts?' checked':'')+'> استخدم النقاط ('+P.need+' نقطة = '+R(P.val)+' خصم)</label>':(P.bal<P.need?'<small style="color:var(--mute)">يحتاج '+P.need+' نقطة عشان يقدر يخصم</small>':''))+'</div>'}
const nf=n=>r2c(n).toLocaleString('en');
function dsum(){lpBox();const D=DD(),el=$('dsum');$('pyT').textContent=nf(D.total);const h=(D.ds||D.cp||D.sv?'<div class="tf-box">'+(D.sv?'<div class="it"><span>الثياب</span><b>'+R(r2c(D.sub-D.sv))+'</b></div><div class="it"><span>خدمات أخرى</span><b>+'+R(D.sv)+'</b></div>':'<div class="it"><span>المبلغ</span><b>'+R(D.sub)+'</b></div>')+(D.of?'<div class="it" style="color:var(--mint)"><span>'+esc(D.of.n)+'</span><b>−'+R(D.of.d)+'</b></div>':'')+(D.cp?(D.cp.err?'<div class="it" style="color:var(--coral)"><span>'+esc(D.cp.err)+'</span></div>':'<div class="it" style="color:var(--mint)"><span>كوبون '+esc(D.cp.code)+'</span><b>−'+R(D.cp.d)+'</b></div>'):'')+(D.md?'<div class="it" style="color:var(--mint)"><span>خصم يدوي'+(D.mdp?' '+D.mdp+'%':'')+'</span><b>−'+R(D.md)+'</b></div>':'')+(D.lv?'<div class="it" style="color:var(--mint)"><span>نقاط ('+D.lp+')</span><b>−'+R(D.lv)+'</b></div>':'')+'</div>':'')+'<div class="tf-tot"><span>الإجمالي</span><span>'+R(D.total)+'</span></div>';$('pydl').innerHTML=D.ds||D.sv||(D.cp&&D.cp.err)?h.replace(/<div class="tf-tot">[\s\S]*$/,''):'';if(el)el.innerHTML=h}
$('cpn').addEventListener('input',()=>{dsum();check()});
$('lpb').addEventListener('change',e=>{if(!e.target.matches('[data-lpu]'))return;usePts=e.target.checked;dsum();check()});
const PM={};
const pmL=()=>{const L=A.pays?A.pays():A.PAY.map((n,i)=>({i,n,k:i?'bank':'cash'}));return L};
const pmIc=x=>x.k==='cash'?'banknote':x.k==='bnpl'?'wallet':/تحويل/.test(x.n)?'landmark':'credit-card';
const paidNow=()=>r2c(pmL().reduce((a,x)=>a+(+PM[x.i]||0),0));
function payRows(){$('pay').innerHTML=pmL().map(x=>'<label class="pym" data-m="'+x.i+'"><span class="n">'+LI(pmIc(x))+'<span>'+esc(x.n)+'</span></span><span class="v"><input class="in" data-pm="'+x.i+'" inputmode="decimal" dir="ltr" placeholder="0" autocomplete="off" value="'+(PM[x.i]||'')+'" aria-label="'+esc(x.n)+'"><button type="button" data-rest="'+x.i+'">الباقي</button></span></label>').join('');ICO()}
function check(){dsum();const t=total(),pd=paidNow(),miss=[];if(!okP())miss.push('جوال العميل');if(!$('cn').value.trim())miss.push('الاسم');if(!$('cd').value)miss.push('موعد التسليم');if(!fv('lf'))miss.push('الطول الأمام');IT.forEach((x,i)=>{if(!x.fab)miss.push('قماش ثوب '+(i+1));if(!(+x.price>0))miss.push('سعر ثوب '+(i+1))});
 if(EDIT&&IT.length!==(EDIT.items||[]).length)miss.push('عدد الثياب لازم يبقى '+(EDIT.items||[]).length+' (لزيادة ثوب سوّ طلب جديد)');let m='';if(miss.length)m='<div class="result warn">ناقص: '+miss.join('، ')+'</div>';else{const e=qa('[data-i="meas"] input').filter(x=>!x.value).length;if(e)m='<div class="result ok">فيه '+e+' مقاس فاضي</div>';const fw=EDIT?[]:fabWarn();if(fw.length)m+='<div class="result warn" style="margin-top:8px">القماش ما يكفي في المخزون: '+fw.map(esc).join('، ')+' — تقدر تحفظ عادي</div>'}
 $('msg').innerHTML=m;$('topay').disabled=!!miss.length;
 $('pyP').textContent=nf(pd);$('pyR').textContent=nf(Math.max(0,t-pd));$('pyRb').classList.toggle('z',t-pd<=0.004);qa2('[data-m]').forEach(e=>e.classList.toggle('on',+PM[e.dataset.m]>0));
 const over=pd>t+0.004,dep=!EDIT&&!CAN('t_nodep')&&!(pd>0);$('pymsg').innerHTML=over?'<div class="result bad">المدفوع أكثر من الإجمالي</div>':dep?'<div class="result warn">اكتب العربون عشان تحفظ</div>':'';
 $('save').disabled=!!miss.length||over||dep;return EDIT?!miss.length:!$('save').disabled}
const qa2=s=>[...PW.querySelectorAll(s)];
const num=e=>{const v=e.target.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d.]/g,'');if(v!==e.target.value)e.target.value=v;return v};
$('pay').addEventListener('input',e=>{const k=e.target.dataset.pm;if(k==null)return;PM[k]=num(e);check()});
$('pay').addEventListener('click',e=>{const b=e.target.closest('[data-rest]');if(!b)return;e.preventDefault();const k=b.dataset.rest,o=r2c(paidNow()-(+PM[k]||0)),v=r2c(total()-o);PM[k]=v>0?String(v):'';PW.querySelector('[data-pm="'+k+'"]').value=PM[k];check()});
$('mdp').addEventListener('input',e=>{num(e);if(+e.target.value>100)e.target.value='100';$('mda').value='';check()});$('mda').addEventListener('input',e=>{num(e);$('mdp').value='';check()});
function payOpen(){$('pyn').innerHTML='<span>'+esc($('cn').value.trim())+'</span> · <span>العدد '+IT.reduce((a,x)=>a+x.q,0)+'</span>';const cp=CAN('t_cp'),md=CAN('t_disc');$('cpw').hidden=!cp;$('mdw').hidden=!md;$('pyd').hidden=!cp&&!md;payRows();check();PW.hidden=false;document.documentElement.classList.add('tf-lock');ICO();if(innerWidth>820){const i=PW.querySelector('[data-pm]');if(i)i.focus()}}
function payClose(){PW.hidden=true;document.documentElement.classList.remove('tf-lock')}
$('pyx').onclick=$('pyb2').onclick=()=>{if(!saving)payClose()};addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!SH.hidden||!$('fsp').hidden)fabOpen(false);else if(!PW.hidden&&!saving)payClose()});addEventListener('hashchange',()=>{payClose();if(!SH.hidden)fabOpen(false)});
function step(p){root.dataset.st=p;qa('.tf-steps button').forEach(b=>b.classList.toggle('on',b.dataset.p===p));qa('.tf-pane').forEach(x=>x.classList.toggle('on',x.dataset.p===p));
 if(p==='d'){drawItem();showDG(dt.querySelector('button.on').dataset.g)}else{arm(false);rest()}
 if(p==='s'){svChips();summary();dueOn();payClose();$('sumd').open=innerWidth>820}else requestAnimationFrame(scale);
 if(innerWidth<=820)root.querySelector('.tf-form').scrollIntoView({behavior:'smooth',block:'start'});counts()}
root.querySelector('.tf-steps').onclick=e=>{const b=e.target.closest('button');if(b)step(b.dataset.p)};
root.querySelector('.tf-form').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)step(b.dataset.go)});
root.querySelector('.tf-form').addEventListener('input',counts);
let EDIT=null;
const edHide=()=>[$('tl').closest('div')];
function edUI(on){edHide().forEach(e=>e.style.display=on?'none':'');let b=root.querySelector('.tf-edb');if(on&&!b){b=document.createElement('div');b.className='tf-edb';root.querySelector('.tf-form').prepend(b)}if(b){if(on)b.innerHTML='<b>تعديل الطلب '+esc(String(EDIT.no).replace('INV-',''))+'</b> — تقدر تعدّل المقاسات والتصميم والخياط والموعد والملاحظات. الأسعار والأقمشة والخدمات والعربون ما تتغير.';else b.remove()}$('topay').textContent=on?'حفظ التعديل ✓':'التالي: الدفع ←'}
function edit(o){reset();EDIT=o;$('cp').value=o.p||'';$('cn').value=o.n||'';nameUpd();$('cd').value=o.due||'';$('nt').value=o.note||'';fill(o);if(typeof setMode==='function')setMode(o.mode==='list'?'list':'draw');edUI(true);prevBox();step('m');check()}
function reset(){if(EDIT){EDIT=null;edUI(false)}usePts=false;qa('.tf-form input,.tf-form textarea').forEach(i=>i.value='');MKL.forEach(x=>setM(x.k,''));Object.keys(PM).forEach(k=>delete PM[k]);PW.querySelectorAll('input').forEach(i=>{if(i.type!=='checkbox')i.value=''});$('pyd').open=false;payClose();OSV=[];IT=[newItem()];ci=0;ST=IT[0].d;$('cprev').innerHTML='';nameUpd();showMG(0);labsFill('');step('c')}
let saving=false;
$('topay').onclick=()=>{if(saving||$('topay').disabled)return;if(EDIT)doSave();else payOpen()};$('save').onclick=()=>doSave();
function doSave(){if(saving||!check())return;const pds=pmL().filter(x=>+PM[x.i]>0).map(x=>({a:r2c(PM[x.i]),pay:x.i})),pd=paidNow(),t=total(),m={};MKL.forEach(x=>{const v=fv(x.k);if(v)m[x.k]=v});
 if(EDIT){const E=EDIT,patch={m,tailor:$('tl').value.trim(),due:$('cd').value,note:$('nt').value.trim(),mode:MODE,items:(E.items||[]).map((x,i)=>{const y=IT[i]||{};return Object.assign({},x,{tn:(y.tn||'').trim(),cu:(y.cu||'').trim(),nt:(y.nt||'').trim(),d:Object.assign({},y.d)})})};if($('cn').value.trim())patch.n=$('cn').value.trim();saving=true;$('topay').disabled=true;$('topay').textContent='يحفظ…';Promise.resolve(A.update(E,patch)).then(()=>{saving=false;reset()}).catch(()=>{saving=false;$('topay').textContent='حفظ التعديل ✓';check();A.toast('ما انحفظ — تأكد من الإنترنت','bad')});return}
 const o={p:$('cp').value,n:$('cn').value.trim(),due:$('cd').value,m,items:IT.map(x=>({tt:x.tt||'',ex:exOf(x),fid:x.fid||'',fab:x.fab,price:unitOf(x),q:x.q,yd:+x.yd||0,tn:(x.tn||'').trim(),cu:(x.cu||'').trim(),nt:(x.nt||'').trim(),d:Object.assign({},x.d)})),mode:MODE,total:t,sub:DD().sub,ds:DD().ds,sv:svL(),svt:svT(),of:(DD().of||{}).n||'',cp:DD().cp&&!DD().cp.err?DD().cp.code:'',od:(DD().of||{}).d||0,oid:(DD().of||{}).id||'',cd:DD().cp&&!DD().cp.err?DD().cp.d:0,lp:DD().lp||0,lv:DD().lv||0,md:DD().md||0,mdp:DD().mdp||0,pd,pds,pay:pds.length?pds[0].pay:0,tailor:$('tl').value.trim(),note:$('nt').value.trim()};
 saving=true;$('save').disabled=true;$('save').textContent='يحفظ…';
 A.save(o).then(saved=>{saving=false;$('save').textContent='حفظ الطلب';reset();if(CAN('t_print'))showInv(saved);A.toast('انحفظ طلب التفصيل '+saved.no)}).catch(()=>{saving=false;$('save').textContent='حفظ الطلب';check();A.toast('ما انحفظ — تأكد من الإنترنت','bad')})}
// مع الرسمة / خانات بس
let MODE='draw';try{MODE=localStorage.getItem('tf-mmode')==='list'?'list':'draw'}catch(e){}
function setMode(v){MODE=v;root.classList.toggle('tf-nodraw',v==='list');qa('[data-i="mmode"] button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));try{localStorage.setItem('tf-mmode',v)}catch(e){}if(v==='draw')requestAnimationFrame(scale)}
$('mmode').onclick=e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.v)};setMode(MODE);
// الربط
addEventListener('resize',()=>{if(root.isConnected)scale()});
itabs();counts();
function perm(){const pr=$('ipr');pr.readOnly=!CAN('t_price');pr.style.opacity=CAN('t_price')?'':'.6';pr.title=CAN('t_price')?'':'ما عندك صلاحية تغيير السعر';
 {const w=$('tl').closest('div');if(!CAN('t_shop')){$('tl').value='';w.hidden=true}else w.hidden=false}if(!CAN('t_cp'))$('cpn').value='';if(!CAN('t_disc')){$('mdp').value='';$('mda').value=''}if(!PW.hidden){payRows();check()}
 if(root.querySelector('.tf-pane[data-p="s"].on'))summary()}
function labsFill(v){const L=A.tailors?A.tailors():[],el=$('tl');if(!el)return;const cur=v!=null?v:el.value;el.innerHTML='<option value="">'+(L.length?'— ما حددت —':'— سجّل المعمل من الإعدادات —')+'</option>'+L.map(t=>'<option value="'+esc(t)+'">'+esc(t)+'</option>').join('')+(cur&&!L.includes(cur)?'<option value="'+esc(cur)+'">'+esc(cur)+'</option>':'');el.value=cur||L[0]||'';const w=$('mlb');if(w)w.textContent=(EDIT&&EDIT.un)||(A.who&&A.who())||'—'}
return{el:root,attach(){perm();labsFill();if(root.dataset.st==='d')ttChips();if(root.dataset.st==='d'||root.dataset.st==='s'){svChips();if(root.dataset.st==='s')summary()}if(A.people){root.querySelector('#tf-tn').innerHTML=A.people('tn').map(t=>'<option value="'+esc(t)+'">').join('');root.querySelector('#tf-cu').innerHTML=A.people('cu').map(t=>'<option value="'+esc(t)+'">').join('')}scale();requestAnimationFrame(scale)},closePay:payClose,busy:()=>!!EDIT||qa('.tf-form input,.tf-form textarea').some(i=>i.value),reset,edit,editing:()=>!!EDIT}}
// ثوب العميل: الرسمة وعليها مقاساته (صفحة العميل)
function thobeCard(o,i){i=i||0;const it=o.items||[],m=o.m||{},d0=Object.assign({},DEF,(it[i]||{}).d||{}),VM=visMK(),P=tfPic(m,d0,VM,'150 0 874 1536','75 0 874 1536'),L=VM.filter(f=>m[f.k]);
 return '<div class="cth" data-v="f" data-o="'+esc(o.id||o.no)+'">'+(it.length>1?'<div class="ctht">'+it.map((x,j)=>'<button type="button" data-ci="'+j+'" class="'+(j===i?'on':'')+'">ثوب '+(j+1)+(x.fab?' <small>'+esc(x.fab)+'</small>':'')+'</button>').join('')+'</div>':'')+
 '<div class="cthg"><div class="cthp"><div class="cths"><button type="button" data-cv="f" class="on">قدام</button><button type="button" data-cv="b">ورا</button></div><div class="cthc"><span>اضغط أي مقاس ويبان لك مكانه على الثوب.</span><b></b></div><div class="cthv f">'+P.front+'</div><div class="cthv b">'+P.back+'</div></div>'+
 '<div class="cthr"><div class="cthd">'+DS.map(([k,n])=>'<div>'+icon(k,d0[k])+'<small>'+n+'</small><b>'+dName(k,d0[k])+'</b></div>').join('')+'</div><div class="cthl">'+L.map(f=>'<button type="button" data-mk="'+f.k+'" data-b="'+(f.b?1:0)+'"><span>'+esc(f.n)+'</span><b dir="ltr">'+esc(m[f.k])+'</b></button>').join('')+'</div></div></div></div>'}
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.cth');if(!c)return;const v=e.target.closest('[data-cv]'),k=e.target.closest('[data-mk]')||e.target.closest('.lb[data-k]'),n=e.target.closest('[data-ci]');
 const show=x=>{c.dataset.v=x;c.querySelectorAll('[data-cv]').forEach(b=>b.classList.toggle('on',b.dataset.cv===x))};
 if(v)return show(v.dataset.cv);
 if(n){const o=window.tfFindO&&window.tfFindO(c.dataset.o);if(o)c.outerHTML=thobeCard(o,+n.dataset.ci);return}
 if(k){const id=k.dataset.mk||k.dataset.k,off=c.dataset.k===id;c.dataset.k=off?'':id;c.classList.toggle('pick',!off);c.querySelectorAll('.dl,.lb').forEach(x=>x.classList.toggle('hot',!off&&x.dataset.k===id));c.querySelectorAll('[data-mk]').forEach(x=>x.classList.toggle('on',!off&&x.dataset.mk===id));const b=c.querySelector('[data-mk="'+id+'"]');const h=c.querySelector('.cthc');h.classList.toggle('on',!off&&!!b);h.querySelector('b').textContent=!off&&b?b.querySelector('span').textContent+': '+b.querySelector('b').textContent:'';if(!off&&b){show(b.dataset.b==='1'?'b':'f');const p=c.querySelector('.cthv.'+c.dataset.v),r=p.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.45)c.querySelector('.cthp').scrollIntoView({behavior:'smooth',block:'start'})}}});
window.TF={thobe:thobeCard,make,showInv,DS,dName,effM,base:M,zOf};Object.defineProperty(window.TF,'M',{get:visMK});
})();
