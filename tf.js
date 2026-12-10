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
const DEF={collar:'bd',placket:'sh',pocket:'sq',cuff:'pl',pen:'n'};
const PEN=[['n','بدون جيب قلم'],['y','مع جيب قلم']];
const penIc=v=>'<svg viewBox="0 0 80 60" class="penic"><path d="M18 14h44v34a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z" fill="#fff" stroke="#444" stroke-width="2.4"/><path d="M18 22h44" stroke="#444" stroke-width="1.6" stroke-dasharray="3 3"/>'+(v==='y'?'<rect x="26" y="2" width="8" height="30" rx="3" fill="#c9962f" stroke="#444" stroke-width="1.6"/><path d="M34 6h3v10" fill="none" stroke="#444" stroke-width="1.6"/><path d="M44 14v34" stroke="#444" stroke-width="1.6"/>':'')+'</svg>';
const VR={collar:[395,0,234,160],placket:[455,112,110,460],pocket:[528,176,180,198]};
const HAVE={collar_rs:1,collar_ms:1,collar_mn:1,placket_sv:1,placket_tv:1,placket_th:1,pocket_rd:1,pocket_ch:1,pocket_hd:1,cuff_fr:1,cuff_cr:1};
const CR=[[215,460,180,180],[770,580,180,165]],ARMZ=[150,400,300,300];
const SLV=[600,60,330,720],CUFB=[680,610,240,190],NECK=[370,0,280,190],PLB=[380,50,260,500],PKB=[500,150,240,240];
const DS=[['collar','الرقبة',COL,NECK],['placket','الجبزور',PLK,PLB],['pocket','الجيب',PKT,PKB],['cuff','الكبك',CUF,CUFB]];
const icon=(k,t)=>'<img src="'+B+'ic/'+k+'_'+t+'.png" alt="">';
const dName=(k,v)=>k==='pen'?(v==='y'?'مع جيب قلم':'بدون جيب قلم'):((DS.find(x=>x[0]===k)||[])[2]||[]).find(x=>x[0]===v)?.[1]||'';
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
const FABS=[['ياباني',200],['صيني',180],['قماش العميل',100]];
const autoYd=lf=>lf?Math.round((lf*2+25)/91.44*4)/4:'';
const R=n=>Number(n||0).toLocaleString('en')+' ر.س';
const newItem=d=>({tt:'',fid:'',fab:'',price:'',q:1,yd:'',ydEd:false,d:Object.assign({},DEF,d||{})});

/* ============ الفاتورة (مشتركة) ============ */
const IF={lf:[[960,110,960,1490],[960,1050]],sl:[[742,110,942,684],[905,330]],ua:[[700,305,776,270],[790,215]],mh:[[755,500,830,432],[875,470]],rh:[[880,660,890,712],[935,640]],cw:[[856,654,876,714],[960,760]],cf:[[260,503,311,551],[220,470]],
 ch:[[300,275,716,275],[400,275]],wd:[[306,720,712,720],[505,720]],hp:[[302,860,726,860],[505,860]],hm:[[298,1490,742,1490],[520,1440]],kf:[[640,1448,640,1492],[700,1400]],nk:[[438,72,580,72],[365,72]],cfh:[[521,82,552,139],[640,120]],nh:[[516,55,516,103],[392,140]],pl:[[478,102,478,516],[420,460]],pw:[[566,196,670,196],[618,160]],pln:[[553,210,553,346],[505,280]]};
const IB={lb:[[505,78,505,1496],[505,900]],cbh:[[505,26,505,76],[600,40]],sh:[[300,125,720,125],[505,170]]};
let IW=null,curO=null;const CAN=k=>!window.tfCan||window.tfCan(k);
function invEl(){if(IW)return IW;IW=document.createElement('div');IW.className='tf-invwrap';IW.setAttribute('aria-hidden','true');
 IW.innerHTML='<div class="tf-invbar"><button type="button" data-a="p">🖨️ طباعة / PDF</button><button type="button" data-a="t">🧾 حراري</button><button type="button" data-a="w">واتساب العميل</button><button type="button" data-a="x">✕ إغلاق</button></div><div class="tf-invscroll"><div class="tf-inv"></div></div>';
 document.body.appendChild(IW);
 IW.querySelector('.tf-invbar').onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
  if(a==='x')IW.classList.remove('on');
  if(a==='t'&&curO&&window.tfThermalOpen){IW.classList.remove('on');window.tfThermalOpen(curO)}
  if(a==='p'){document.body.classList.add('tf-printing');const off=()=>{document.body.classList.remove('tf-printing');removeEventListener('afterprint',off)};addEventListener('afterprint',off);window.print();setTimeout(off,1500)}
  if(a==='w'&&curO){const o=curO,paid=paidOf(o);let p=String(o.p||'').replace(/\D/g,'');if(p.startsWith('05'))p='966'+p.slice(1);
   const t=window.tfMsgFn?window.tfMsgFn('new',o):'طلب '+o.no;open('https://wa.me/'+p+'?text='+encodeURIComponent(t),'_blank')}};
 addEventListener('resize',()=>{if(IW.classList.contains('on'))fit()});return IW}
const paidOf=o=>(o.pays||[]).reduce((s,x)=>s+(+x.a||0),0),qOf=o=>(o.items||[]).reduce((s,x)=>s+(+x.q||0),0);
function fit(){IW.querySelector('.tf-inv').style.zoom=Math.min(1,(innerWidth-20)/794)}
function showInv(o,a4){if(!a4&&window.tfThermal&&window.tfThermal(o))return;invEl();curO=o;{const tb=IW.querySelector('[data-a="t"]');if(tb)tb.style.display=window.tfThermalOpen?'':'none'}{const wb=IW.querySelector('[data-a="w"]');if(wb)wb.style.display=CAN('w_inv')?'':'none'}const m=o.m||{},it=o.items||[],d0=(it[0]||{}).d||DEF,dt=String(o.t||'').slice(0,10).replace(/-/g,'/'),dl=o.due?o.due.replace(/-/g,'/'):'—',paid=paidOf(o),tot=o.total||0,q=qOf(o),tl=o.tailor||'لم يتم تحديد المعمل';
 const fabs=[...new Set(it.map(x=>x.fab).filter(Boolean))].join('، ')||'—',ydT=it.reduce((s,x)=>s+(+x.yd||0)*(+x.q||0),0);
 const lbl=(k,map)=>{const [l,t]=map[k],v=esc(m[k]||''),w=Math.max(92,String(v).length*22+40);return '<path class="dl" d="M'+l[0]+','+l[1]+' L'+l[2]+','+l[3]+'"/><g class="lb"><rect x="'+(t[0]-w/2)+'" y="'+(t[1]-26)+'" width="'+w+'" height="52" rx="14"/><text x="'+t[0]+'" y="'+(t[1]+2)+'">'+v+'</text></g>'};
 const OFF={collar:2,placket:1,pocket:3},uid='iv'+Math.random().toString(36).slice(2,6);let defs='<defs><filter id="'+uid+'f"><feGaussianBlur stdDeviation="7"/></filter>',pp='';
 const mk=(id,x,y,w,h,top)=>'<mask id="'+id+'" maskUnits="userSpaceOnUse" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"><rect x="'+(x+12)+'" y="'+(y+(top?0:12))+'" width="'+(w-24)+'" height="'+(h-(top?12:24))+'" fill="#fff" filter="url(#'+uid+'f)"/></mask>';
 ['collar','placket','pocket'].forEach(k=>{const t=d0[k];if(!HAVE[k+'_'+t])return;const [x,y0,w,h]=VR[k],y=y0+OFF[k];defs+=mk(uid+k,x,y,w,h,!y0);pp+='<image href="'+B+'v/'+k+'_'+t+'.jpg" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" mask="url(#'+uid+k+')"/>'});
 if(HAVE['cuff_'+d0.cuff])CR.forEach(([x,y,w,h],i)=>{defs+=mk(uid+'c'+i,x,y,w,h,0);pp+='<image href="'+B+'v/cuff_'+d0.cuff+'_'+i+'.jpg" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" mask="url(#'+uid+'c'+i+')"/>'});
 defs+='</defs>';
 const front='<svg viewBox="0 0 1024 1536">'+defs+'<image href="'+B+'front-arm.jpg" width="1024" height="1536"/>'+pp+Object.keys(IF).map(k=>lbl(k,IF)).join('')+'</svg>';
 const back='<svg viewBox="0 0 1024 1536"><image href="'+B+'back.jpg" width="1024" height="1536"/>'+Object.keys(IB).map(k=>lbl(k,IB)).join('')+'</svg>';
 const ds='<div class="ds">'+DS.map(([k,t])=>'<div><small>'+t+'</small>'+icon(k,d0[k])+dName(k,d0[k])+'</div>').join('')+'<div><small>جيب القلم</small>'+(d0.pen==='y'?'✅ مع جيب قلم':'— بدون')+'</div></div>';
 const all='<div class="it2">'+MK.map((x,i)=>'<div><span>'+(i+1)+'. '+x.n+':</span> <b>'+esc(m[x.k]||'—')+'</b></div>').join('')+'</div>';
 const its=it.length>1?'<table class="its"><tr><th>#</th><th>العدد</th><th>النوع</th><th>القماش</th><th>الرقبة</th><th>الجبزور</th><th>الجيب</th><th>جيب القلم</th><th>الكبك</th><th>السعر</th></tr>'+it.map((x,i)=>'<tr><td>'+(i+1)+'</td><td>'+x.q+'</td><td>'+esc(x.tt||'—')+'</td><td>'+esc(x.fab||'—')+'</td>'+['collar','placket','pocket','pen','cuff'].map(k=>'<td>'+dName(k,x.d[k]||(k==='pen'?'n':''))+'</td>').join('')+'<td>'+R(x.price)+'</td></tr>').join('')+'</table>':'';
 const g=rows=>'<div class="g">'+rows.map(([a,b])=>'<div><span>'+a+'</span><b>'+esc(b)+'</b></div>').join('')+'</div>';
 const dsg=it.length>1?'حسب الجدول':null;
 const SH=window.tfShop?window.tfShop():{name:'فن ردن للخياطة الرجالية',phone:'0553377309',logo:B+'logo.png',letter:'ف'},php=String(SH.phone||'').replace(/^0(5\d{8})$/,'+966$1');
 IW.querySelector('.tf-inv').innerHTML='<div class="ih"><div class="br">'+(SH.logo?'<img src="'+String(SH.logo).replace(/"/g,'')+'" alt="">':'<span class="lgl">'+esc(SH.letter)+'</span>')+'<div><b>'+esc(SH.name)+'</b><small dir="ltr">'+esc(php)+'</small>'+(SH.vat?'<small>الرقم الضريبي: '+esc(SH.vat)+'</small>':'')+(SH.addr?'<small>'+esc(SH.addr)+'</small>':'')+'</div></div><div class="no"><b>'+esc(o.no)+'</b><small>تاريخ الطلب: '+dt+'</small><small>تاريخ التسليم: '+dl+'</small></div></div>'+
 '<div class="ib"><div class="bx"><h5>تفاصيل العميل</h5><div><span>الاسم</span><b>'+esc(o.n)+'</b></div><div><span>الجوال</span><b dir="ltr">'+esc(o.p)+'</b></div><div><span>تاريخ الطلب</span><b>'+dt+'</b></div></div>'+
 '<div class="bx"><h5>ملخص مالي</h5><div><span>الكمية</span><b>'+q+'</b></div>'+(o.ds?'<div><span>قبل الخصم</span><b>'+R(o.sub||tot+o.ds)+'</b></div><div><span>الخصم'+(o.cp?' ('+esc(o.cp)+')':'')+'</span><b>−'+R(o.ds)+'</b></div>':'')+'<div><span>الإجمالي</span><b>'+R(tot)+'</b></div>'+(window.tfVat&&tfVat().on?'<div><span>منها ضريبة '+tfVat().rate+'%</span><b>'+R(Math.round(tot*tfVat().rate/(100+tfVat().rate)*100)/100)+'</b></div>':'')+'<div><span>المدفوع</span><b>'+R(paid)+'</b></div><div><span>المتبقي</span><b style="color:'+(tot-paid>0?'#b3261e':'#1e7a52')+'">'+R(Math.max(0,tot-paid))+'</b></div></div>'+
 '<div class="bx"><h5>تفاصيل الطلب</h5><div><span>المعمل</span><b>'+esc(tl)+'</b></div>'+(it.length===1&&it[0].tt?'<div><span>نوع التفصيل</span><b>'+esc(it[0].tt)+'</b></div>':'')+'<div><span>نوع القماش</span><b>'+esc(fabs)+'</b></div><div><span>القماش المتوقع</span><b>'+(ydT?ydT+' ياردة':'—')+'</b></div></div></div>'+
 its+'<div class="im"><h5>القياسات</h5><div class="ig">'+front+back+ds+'</div>'+all+'</div>'+
 '<div class="inote"><b>ملاحظات:</b>'+esc(o.note||'')+'</div>'+
 '<div class="slip"><h6>المعمل</h6>'+g([['رقم الطلب',o.no],['المعمل',tl],['تاريخ التسليم',dl],['العميل',o.n],['الكمية',q],['الرقبة',dsg||dName('collar',d0.collar)],['الجبزور',dsg||dName('placket',d0.placket)],['الكبك',dsg||dName('cuff',d0.cuff)],['جيب القلم',dsg||dName('pen',d0.pen||'n')]])+'</div>'+
 '<div class="slip"><h6>القصّاص</h6>'+g([['رقم الطلب',o.no],['العميل',o.n],['تاريخ التسليم',dl],['الكمية',q],['نوع القماش',fabs],['القماش المتوقع',ydT?ydT+' ياردة':'—'],['الطول الأمام',m.lf||'—'],['الطول الخلف',m.lb||'—']])+'</div>';
 IW.querySelector('.tf-inv').classList.toggle('many',it.length>1);IW.querySelector('.tf-inv').style.setProperty('--ih',(it.length>1?Math.max(60,98-9*Math.min(it.length,5)):100)+'mm');IW.classList.add('on');IW.querySelector('.tf-invscroll').scrollTop=0;fit()}

/* ============ الواجهة ============ */
function make(A){
const root=document.createElement('div');root.className='tf';
root.innerHTML='<div class="tf-wrap"><section class="tf-stage glass" aria-label="الثوب"><div class="tf-sh"><h3>ثوب <b class="tf-cname">العميل</b></h3><button class="tf-turn" type="button">↻ لفّ الثوب</button></div>'+
 '<div class="tf-persp"><div class="tf-card"><div class="tf-face tf-ff"><svg class="tf-svF" preserveAspectRatio="xMidYMid meet"></svg></div><div class="tf-face tf-fb"><svg class="tf-svB" preserveAspectRatio="xMidYMid meet"></svg></div></div><span class="tf-side">من قدام</span><div class="tf-pick"></div></div>'+
 '<div class="tf-hint">اضغط على أي مقاس، والثوب يقرّب على مكانه</div></section>'+
 '<section class="tf-form glass"><nav class="tf-steps"><button type="button" data-p="c" class="on"><b>1</b><span>العميل</span></button><button type="button" data-p="m"><b>2</b><span>المقاسات</span></button><button type="button" data-p="d"><b>3</b><span>الثياب</span></button><button type="button" data-p="s"><b>4</b><span>الحفظ</span></button></nav>'+
 '<div class="tf-pane on" data-p="c"><div class="f"><div class="row2"><div><label>رقم جوال العميل</label><input class="in" data-i="cp" inputmode="numeric" maxlength="10" placeholder="05xxxxxxxx" dir="ltr"></div><div><label>اسم العميل</label><input class="in" data-i="cn" placeholder="الاسم"></div></div><div data-i="cprev"></div><div><label>موعد التسليم</label><input class="in" data-i="cd" type="date" dir="ltr" style="text-align:right"></div></div><div class="tf-nav"><button type="button" class="btn" data-go="m">التالي: المقاسات ←</button></div></div>'+
 '<div class="tf-pane" data-p="m"><div class="tf-tabs" data-i="mtabs"></div><div data-i="meas"></div><div class="tf-nav"><button type="button" class="btn ghost" data-go="c">→ رجوع</button><button type="button" class="btn" data-go="d">التالي: الثياب ←</button></div></div>'+
 '<div class="tf-pane" data-p="d"><div class="tf-tabs" data-i="itabs"></div><div class="f"><div data-i="ttrow"><label>نوع التفصيل</label><div class="seg" data-i="tt"></div></div><div><label>نوع القماش</label><div class="seg" data-i="fab"></div></div><div class="row2"><div><label>العدد</label><div class="step"><button type="button" data-q="-1">−</button><span data-i="iq">1</span><button type="button" data-q="1">+</button></div></div><div><label>السعر للثوب</label><input class="in" data-i="ipr" inputmode="decimal" dir="ltr" placeholder="0"></div></div><div><label>القماش المتوقع للثوب (ياردة)</label><input class="in" data-i="iyd" inputmode="decimal" dir="ltr" placeholder="يتحسب من الطول"></div></div><div class="tf-lbl" style="margin-top:16px">التصميم</div><div class="tf-tabs" data-i="dtabs"></div><div data-i="design"></div><div class="tf-nav"><button type="button" class="btn ghost" data-go="m">→ رجوع</button><button type="button" class="btn" data-go="s">التالي: الحفظ ←</button></div></div>'+
 '<div class="tf-pane" data-p="s"><div data-i="sum"></div><div class="f"><div class="row2"><div><label>المدفوع الحين (عربون)</label><input class="in" data-i="pd" inputmode="decimal" dir="ltr" placeholder="0"></div><div><label>المعمل (اختياري)</label><input class="in" data-i="tl" list="tf-tl" placeholder="اسم المعمل"><datalist id="tf-tl"></datalist></div></div><div><label>كوبون (اختياري)</label><input class="in" data-i="cpn" dir="ltr" placeholder="اكتب الكود" style="text-transform:uppercase"></div><div><label>طريقة الدفع</label><div class="seg" data-i="pay">'+A.PAY.map((t,i)=>'<button type="button" data-v="'+i+'" class="'+(i?'':'on')+'">'+t+'</button>').join('')+'</div></div><div><label>ملاحظات</label><textarea class="in" data-i="nt" placeholder="أي ملاحظة للخياط"></textarea></div></div><div data-i="msg" style="margin-top:12px"></div><div class="tf-nav"><button type="button" class="btn ghost" data-go="d">→ رجوع</button><button type="button" class="btn" data-i="save">حفظ الطلب ✓</button></div></div>'+
 '</section></div>';
const $=k=>root.querySelector('[data-i="'+k+'"]'),qa=s=>[...root.querySelectorAll(s)];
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
const G={};let html='',n=0,gi=-1;
M.forEach(m=>{if(m.g){gi++;html+=(html?'</div></div>':'')+'<div class="tf-grp'+(gi?'':' on')+'" data-g="'+gi+'"><div class="tf-g">';return}
 n++;html+='<div class="tf-fld" data-k="'+m.k+'"><label>'+n+'. '+m.n+(m.b?'<span class="b">من ورا</span>':'')+'</label><input inputmode="decimal" placeholder="0" dir="ltr"><span class="u">سم</span></div>';
 const sv=m.b?svB:svF,g=el('g',{class:'mg'});let a,b;
 if(m.l){a=[m.l[0],m.l[1]];b=[m.l[2],m.l[3]]}
 if(m.e)g.append(el('ellipse',{class:'ln',cx:m.e[0],cy:m.e[1],rx:m.e[2],ry:m.e[3],pathLength:1,'stroke-dasharray':'1 1'}));
 else g.append(el('line',{class:'ln',x1:a[0],y1:a[1],x2:b[0],y2:b[1],pathLength:1,'stroke-dasharray':'1 1'}),el('circle',{class:'dt',cx:a[0],cy:a[1]}),el('circle',{class:'dt',cx:b[0],cy:b[1]}));
 const tp=m.e?[m.e[0],m.e[1]+(m.k==='hm'?-40:42)]:[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const tg=el('g',{class:'tg'}),r=el('rect',{}),tx=el('text',{});tx.textContent='—';tg.append(r,tx);g.append(tg);
 sv.querySelector('.marks').append(g);G[m.k]={m,g,tg,r,tx,tp,horiz:!!m.e||Math.abs(b[1]-a[1])<Math.abs(b[0]-a[0])}});
$('meas').innerHTML=html+'</div></div>';
$('design').innerHTML=DS.map(([k,t,L],i)=>'<div class="tf-grp'+(i?'':' on')+'" data-g="'+k+'"><div class="tf-opts">'+L.map(([v,nm])=>'<button type="button" class="tf-op" data-d="'+k+'" data-v="'+v+'">'+icon(k,v)+'<span>'+nm+'</span></button>').join('')+'</div>'+(k==='pocket'?'<div class="tf-lbl" style="margin-top:14px">جيب القلم</div><div class="tf-opts">'+PEN.map(([v,nm])=>'<button type="button" class="tf-op" data-d="pen" data-v="'+v+'">'+penIc(v)+'<span>'+nm+'</span></button>').join('')+'</div>':'')+'</div>').join('');
// الحركة
let cur=FULL.slice(),anim=0,isBack=false;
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
 hint.innerHTML='<b>'+o.m.n+':</b> '+o.m.h}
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
$('design').addEventListener('click',e=>{const b=e.target.closest('.tf-op');if(!b)return;const k=b.dataset.d,v=b.dataset.v;ST[k]=v;drawOps();if(k==='pen'){pick.innerHTML=penIc(v)+'<span>'+dName('pen',v)+'</span>';pick.classList.add('on');hint.innerHTML='<b>جيب القلم:</b> '+dName('pen',v);itabs();return}
 for(const id in G)G[id].g.classList.remove('on');const d=DS.find(x=>x[0]===k);const flipped=face(false);
 arm(k==='cuff');const target=k==='cuff'?ARMZ:d[3];if(flipped){go(FULL,450);setTimeout(()=>go(target,800),520)}else go(target);
 variant(k,v);if(k==='collar')shownCol=v;if(k==='cuff')shownCuff=v;pickShow(k);hint.innerHTML='<b>'+d[1]+':</b> '+dName(k,v);clearTimeout(bt);itabs()});
root.querySelector('.tf-turn').onclick=()=>{arm(false);rest();face(!isBack)};
svF.setAttribute('viewBox',FULL.join(' '));svB.setAttribute('viewBox',FULL.join(' '));
// التبويبات
const GN=M.filter(m=>m.g).map(m=>m.g),mt=$('mtabs'),dt=$('dtabs');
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
let FL=[];function fabChips(){FL=A.fabrics?A.fabrics():[];const L=FL.length?FL.map(f=>({id:f.id,n:f.name,p:f.tp,s:(Math.round(f.q*100)/100)+(f.unit==='y'?' ياردة':' متر'),lo:f.qy<=0})):FABS.map(([n,p])=>({id:'',n,p}));L.push({id:'',n:'قماش العميل',p:100});
 $('fab').innerHTML=L.map(f=>'<button type="button" data-fid="'+esc(f.id)+'" data-f="'+esc(f.n)+'" data-p="'+f.p+'"'+(f.lo?' style="opacity:.55"':'')+'>'+esc(f.n)+(f.s?'<small style="display:block;font-size:11px;font-weight:400;opacity:.75">باقي '+f.s+'</small>':'')+'</button>').join('')}
function fabWarn(){const need={};IT.forEach(x=>{if(x.fid&&+x.yd>0)need[x.fid]=(need[x.fid]||0)+(+x.yd)*x.q});return FL.filter(f=>need[f.id]>f.qy+1e-9).map(f=>f.name)}
let TL=[];function ttChips(){TL=A.types?A.types():[];$('ttrow').style.display=TL.length?'':'none';$('tt').innerHTML=TL.map(t=>'<button type="button" data-t="'+esc(t.n)+'">'+esc(t.n)+(t.ex?'<small style="display:block;font-size:11px;font-weight:400;opacity:.75">+'+t.ex+' ر.س</small>':'')+'</button>').join('');qa('[data-i="tt"] button').forEach(b=>b.classList.toggle('on',b.dataset.t===IT[ci].tt))}
const exOf=x=>((TL.find(t=>t.n===x.tt)||{}).ex||0),unitOf=x=>(+x.price||0)+exOf(x);
function drawItem(){const x=IT[ci];ST=x.d;drawOps();fabChips();ttChips();
 qa('[data-i="fab"] button').forEach(b=>b.classList.toggle('on',b.dataset.f===x.fab&&b.dataset.fid===(x.fid||'')));$('iq').textContent=x.q;$('ipr').value=x.price;$('iyd').value=x.yd;
 ['collar','placket','pocket'].forEach(k=>variant(k,ST[k]));shownCol=ST.collar;shownCuff=null;if(armOn){shownCuff=ST.cuff;cuffVariant(ST.cuff)}itabs();counts()}
$('itabs').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const t=b.dataset.t;
 if(t==='+'){const c=IT[ci];IT.push(Object.assign(newItem(c.d),{tt:c.tt,fid:c.fid,fab:c.fab,price:c.price,yd:c.yd,ydEd:c.ydEd}));ci=IT.length-1;A.toast('انضاف ثوب '+(ci+1)+' — اختر تصميمه وقماشه')}
 else if(t==='-'){if(IT.length<2)return;IT.splice(ci,1);ci=Math.max(0,ci-1)}else ci=+t;drawItem()};
$('tt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=IT[ci];x.tt=x.tt===b.dataset.t?'':b.dataset.t;ttChips();itabs()};
$('fab').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=IT[ci];x.fab=b.dataset.f;x.fid=b.dataset.fid||'';if(!x.prEd){x.price=b.dataset.p;$('ipr').value=x.price}qa('[data-i="fab"] button').forEach(y=>y.classList.toggle('on',y===b));itabs();counts()};
root.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const x=IT[ci];x.q=Math.max(1,x.q+(+b.dataset.q));$('iq').textContent=x.q;itabs()});
$('ipr').addEventListener('input',e=>{const x=IT[ci];x.price=e.target.value.replace(/[^\d.]/g,'');x.prEd=!!x.price;counts()});
$('iyd').addEventListener('input',e=>{const x=IT[ci];x.yd=e.target.value.replace(/[^\d.]/g,'');x.ydEd=!!x.yd});
function ydAll(){const v=autoYd(parseFloat(fv('lf')));IT.forEach(x=>{if(!x.ydEd)x.yd=v});$('iyd').value=IT[ci].yd}
// العميل
const okP=()=>/^05\d{8}$/.test($('cp').value),okC=()=>okP()&&!!$('cn').value.trim()&&!!$('cd').value;
let prevO=null;
function prevBox(){const p=$('cp').value;prevO=okP()?A.prev(p):null;
 $('cprev').innerHTML=prevO?'<div class="tf-prev">📏 عنده مقاس سابق بتاريخ '+String(prevO.t).slice(0,10).replace(/-/g,'/')+'<button type="button" class="btn" data-fill="1">عبّي المقاسات</button></div>':(okP()?'<div class="who new" style="margin-top:10px">ما له مقاس سابق</div>':'')}
$('cp').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'');if(okP()&&!$('cn').value.trim()){const nm=A.name(e.target.value);if(nm){$('cn').value=nm;nameUpd()}}prevBox();counts()});
const nameUpd=()=>root.querySelector('.tf-cname').textContent=$('cn').value||'العميل';
$('cn').addEventListener('input',()=>{nameUpd();counts()});$('cd').addEventListener('input',counts);
$('cprev').addEventListener('click',e=>{if(!e.target.closest('[data-fill]')||!prevO)return;fill(prevO);A.toast('✅ تعبّت المقاسات والتصميم من آخر طلب — عدّل اللي تغيّر');step('m')});
function fill(o){MK.forEach(x=>setM(x.k,(o.m||{})[x.k]));const it=o.items||[];if(it.length){IT=it.map(x=>Object.assign(newItem(x.d),{tt:x.tt||'',fid:x.fid||'',fab:x.fab||'',price:String((+x.price||0)-(+x.ex||0)||''),q:+x.q||1,yd:String(x.yd||''),ydEd:!!x.yd,prEd:!!x.price}));ci=0}if(!$('cn').value.trim()&&o.n){$('cn').value=o.n;nameUpd()}if(o.tailor)$('tl').value=o.tailor;drawItem();scale()}
// الملخص والحفظ
const sub=()=>IT.reduce((s,x)=>s+unitOf(x)*x.q,0),units=()=>IT.flatMap(x=>Array(x.q).fill(unitOf(x))),DD=()=>A.disc?A.disc(units(),$('cpn').value):{sub:sub(),ds:0,total:sub()},total=()=>DD().total;
function summary(){const v=id=>esc($(id).value);let h='<div class="tf-box"><h4>العميل</h4><div class="r"><div class="it'+(v('cn')?'':' no')+'"><span>الاسم</span><b>'+(v('cn')||'—')+'</b></div><div class="it'+(v('cp')?'':' no')+'"><span>الجوال</span><b dir="ltr">'+(v('cp')||'—')+'</b></div><div class="it'+(v('cd')?'':' no')+'"><span>التسليم</span><b>'+(v('cd')||'—')+'</b></div><div class="it"><span>عدد الثياب</span><b>'+IT.reduce((s,x)=>s+x.q,0)+'</b></div></div></div>';
 let open=false;M.forEach(m=>{if(m.g){if(open)h+='</div></div>';h+='<div class="tf-box"><h4>'+m.g+'</h4><div class="r">';open=true;return}const x=fv(m.k);h+='<div class="it'+(x?'':' no')+'"><span>'+m.n+'</span><b>'+(esc(x)||'—')+'</b></div>'});h+='</div></div>';
 IT.forEach((x,i)=>{h+='<div class="tf-box"><h4>ثوب '+(i+1)+(x.tt?' ('+esc(x.tt)+')':'')+' — '+(esc(x.fab)||'بدون قماش')+' × '+x.q+' — '+R(unitOf(x)*x.q)+'</h4><div class="tf-dsum">'+DS.map(([k,t])=>'<div>'+icon(k,x.d[k])+t+': '+dName(k,x.d[k])+'</div>').join('')+'<div>'+penIc(x.d.pen||'n')+dName('pen',x.d.pen||'n')+'</div></div></div>'});
 h+='<div data-i="dsum"></div>';$('sum').innerHTML=h;check()}
function dsum(){const D=DD(),el=$('dsum');if(!el)return;el.innerHTML=(D.ds||D.cp?'<div class="tf-box"><div class="it"><span>المبلغ</span><b>'+R(D.sub)+'</b></div>'+(D.of?'<div class="it" style="color:var(--mint)"><span>🎁 '+esc(D.of.n)+'</span><b>−'+R(D.of.d)+'</b></div>':'')+(D.cp?(D.cp.err?'<div class="it" style="color:var(--coral)"><span>🏷️ '+esc(D.cp.err)+'</span></div>':'<div class="it" style="color:var(--mint)"><span>🏷️ كوبون '+esc(D.cp.code)+'</span><b>−'+R(D.cp.d)+'</b></div>'):'')+'</div>':'')+'<div class="tf-tot"><span>الإجمالي</span><span>'+R(D.total)+'</span></div>'}
$('cpn').addEventListener('input',()=>{dsum();check()});
function check(){dsum();const pd=+$('pd').value||0,t=total(),miss=[];if(!okP())miss.push('جوال العميل');if(!$('cn').value.trim())miss.push('الاسم');if(!$('cd').value)miss.push('موعد التسليم');if(!fv('lf'))miss.push('الطول الأمام');IT.forEach((x,i)=>{if(!x.fab)miss.push('قماش ثوب '+(i+1));if(!(+x.price>0))miss.push('سعر ثوب '+(i+1))});
 if(!CAN('t_nodep')&&!(pd>0))miss.push('العربون');let m='';if(miss.length)m='<div class="result warn">ناقص: '+miss.join('، ')+'</div>';else if(pd>t)m='<div class="result bad">المدفوع أكثر من الإجمالي</div>';else{const e=qa('[data-i="meas"] input').filter(x=>!x.value).length;m='<div class="result ok">الباقي على العميل: '+R(t-pd)+(e?' · فيه '+e+' مقاس فاضي':'')+'</div>';const fw=fabWarn();if(fw.length)m+='<div class="result warn" style="margin-top:8px">⚠️ القماش ما يكفي في المخزون: '+fw.map(esc).join('، ')+' — تقدر تحفظ عادي</div>'}
 $('msg').innerHTML=m;$('save').disabled=!!miss.length||pd>t;return !$('save').disabled}
$('pd').addEventListener('input',e=>{e.target.value=e.target.value.replace(/[^\d.]/g,'');check()});
$('pay').onclick=e=>{const b=e.target.closest('button');if(!b)return;qa('[data-i="pay"] button').forEach(x=>x.classList.toggle('on',x===b))};
function step(p){qa('.tf-steps button').forEach(b=>b.classList.toggle('on',b.dataset.p===p));qa('.tf-pane').forEach(x=>x.classList.toggle('on',x.dataset.p===p));
 if(p==='d'){drawItem();showDG(dt.querySelector('button.on').dataset.g)}else{arm(false);rest()}
 if(p==='s')summary();
 if(innerWidth<=820)root.querySelector('.tf-form').scrollIntoView({behavior:'smooth',block:'start'});counts()}
root.querySelector('.tf-steps').onclick=e=>{const b=e.target.closest('button');if(b)step(b.dataset.p)};
root.querySelector('.tf-form').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)step(b.dataset.go)});
root.querySelector('.tf-form').addEventListener('input',counts);
function reset(){qa('.tf-form input,.tf-form textarea').forEach(i=>i.value='');MK.forEach(x=>setM(x.k,''));IT=[newItem()];ci=0;ST=IT[0].d;$('cprev').innerHTML='';nameUpd();qa('[data-i="pay"] button').forEach((x,i)=>x.classList.toggle('on',!i));showMG(0);step('c')}
let saving=false;
$('save').onclick=()=>{if(saving||!check())return;const pd=+$('pd').value||0,t=total(),m={};MK.forEach(x=>{const v=fv(x.k);if(v)m[x.k]=v});
 const o={p:$('cp').value,n:$('cn').value.trim(),due:$('cd').value,m,items:IT.map(x=>({tt:x.tt||'',ex:exOf(x),fid:x.fid||'',fab:x.fab,price:unitOf(x),q:x.q,yd:+x.yd||0,d:Object.assign({},x.d)})),total:t,sub:DD().sub,ds:DD().ds,of:(DD().of||{}).n||'',cp:DD().cp&&!DD().cp.err?DD().cp.code:'',pd,pay:+(root.querySelector('[data-i="pay"] button.on')||{dataset:{v:0}}).dataset.v,tailor:$('tl').value.trim(),note:$('nt').value.trim()};
 saving=true;$('save').disabled=true;$('save').textContent='يحفظ…';
 A.save(o).then(saved=>{saving=false;$('save').textContent='حفظ الطلب ✓';reset();if(CAN('t_print'))showInv(saved);A.toast('تم ✅ طلب التفصيل '+saved.no)}).catch(()=>{saving=false;$('save').textContent='حفظ الطلب ✓';check();A.toast('ما انحفظ — تأكد من الإنترنت','bad')})};
// الربط
addEventListener('resize',()=>{if(root.isConnected)scale()});
itabs();counts();
function perm(){const pr=$('ipr');pr.readOnly=!CAN('t_price');pr.style.opacity=CAN('t_price')?'':'.6';pr.title=CAN('t_price')?'':'ما عندك صلاحية تغيير السعر';
 [['cpn','t_cp'],['tl','t_shop']].forEach(([k,p])=>{const el=$(k),w=el.closest('div');if(!CAN(p)){el.value='';w.hidden=true}else w.hidden=false});
 {const w=$('pay').parentElement;if(!CAN('s_pay')){qa('[data-i="pay"] button').forEach((x,i)=>x.classList.toggle('on',!i));w.hidden=true}else w.hidden=false}
 if(root.querySelector('.tf-pane[data-p="s"].on'))summary()}
return{el:root,attach(){perm();const dl=root.querySelector('#tf-tl');dl.innerHTML=A.tailors().map(t=>'<option value="'+esc(t)+'">').join('');scale();requestAnimationFrame(scale)},busy:()=>qa('.tf-form input,.tf-form textarea').some(i=>i.value),reset}}
window.TF={make,showInv,DS,dName,M:MK};
})();
