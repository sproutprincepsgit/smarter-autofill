/* Copyright (c) 2026 sproutprincepsgit. All rights reserved. Proprietary: see LICENSE.txt / github.com/sproutprincepsgit/smarter-autofill */
/* Your Evening Back: scenes, render, engine. Globals are shared with sound.js. */
/* ================= data ================= */
const APP_V='0.6.6';   // 16 Dec: screens follow SMARTER 0.6.6
const WARDS=[['8/1','#8E3B6A','#F5E6EE'],['8/2','#B64F89','#F5E6EE'],['9/1','#3F4B9E','#E5E7F5'],['LR','#9B3F5C','#F6E7EC']];   // 16 Dec: SMARTER 0.6.6 ward chips
const BEDS=[
 {id:'a',w:'8/1',bed:'03',name:'คุณ ก. สมมุติ',dx:'Post-partum haemorrhage',icd:'O72.1',grp:'Pregnancy, childbirth and the puerperium',day:3,adm:'29 Nov',be:'29/11/2569',hn:'004417-21',typed:'pph',dup:1},
 {id:'b',w:'8/1',bed:'07',name:'คุณ ข. ตัวอย่าง',dx:'Hyperemesis gravidarum',icd:'O21.0',grp:'Pregnancy, childbirth and the puerperium',day:2,adm:'30 Nov',be:'30/11/2569',hn:'019352-66',typed:'hg'},
 {id:'c',w:'8/2',bed:'02',name:'คุณ ค. ทดลอง',dx:'Myoma uteri',icd:'D25.9',grp:'Neoplasm',day:4,adm:'28 Nov',be:'28/11/2569',hn:'007760-12',typed:'myoma',dup:1},
 {id:'d',w:'8/2',bed:'06',name:'คุณ ง. นามสมมุติ',dx:'Pelvic inflammatory disease',icd:'N73.9',grp:'Diseases of the genitourinary system',day:1,adm:'1 Dec',be:'01/12/2569',hn:'021148-03',typed:'pid'},
 {id:'e',w:'9/1',bed:'05',name:'คุณ จ. สาธิต',dx:'Ovarian cyst',icd:'',icd2:'N83.2',grp:'Diseases of the genitourinary system',day:5,adm:'27 Nov',be:'27/11/2569',hn:'015583-47',typed:'ov cyst'},
 {id:'f',w:'9/1',bed:'09',name:'คุณ ฉ. จำลอง',dx:'PPROM',icd:'O42.9',grp:'Pregnancy, childbirth and the puerperium',day:2,adm:'30 Nov',be:'30/11/2569',hn:'023901-88',typed:'pprom'},
 {id:'g',w:'LR',bed:'04',name:'คุณ ช. ใหม่สมมุติ',dx:'',icd:'',grp:'Pregnancy, childbirth and the puerperium',day:1,adm:'1 Dec',be:'01/12/2569',hn:'012833-69',typed:'pe',lr:1}];
const OPD=[{id:'o1',name:'คุณ ซ. สมมุติ',dx:'Gestational diabetes mellitus',icd:'O24.4',hn:'021774-69',t:'09:15',typed:'gdm'},{id:'o2',name:'คุณ ฌ. ตัวอย่าง',dx:'Threatened abortion',icd:'O20.0',hn:'030215-69',t:'09:40',typed:'ta'}];
const DXO={pe1:['Pre-eclampsia','O14.9','OB'],pe2:['Pulmonary embolism','I26.9','Med'],pe3:['Pleural effusion','J90','Med']};
const FILL=['b','d','e','f','g','o1','o2'];      // 7 to fill; a and c are already in SMART
const ALL9=['a','b','c','d','e','f','g','o1','o2'];
const SF=[['course','รายวิชา:','*'],['ps','วันที่เริ่มปฏิบัติ:',''],['pe','วันที่สิ้นสุดปฏิบัติ:',''],['cs','วันที่เริ่มดูแล :',''],['ce','วันที่สิ้นสุดการดูแล:',''],['place','สถานปฏิบัติงาน:','*'],['type','ประเภทผู้ป่วย:','*'],['hn','HN No.:','*'],['set','Clinical setting:',''],['grp','กลุ่มโรค:','*'],['cat','Category:',''],['cx','Complexity of case:',''],['dx','การวินิจฉัย:','*'],['icd','ICD-10:','*'],['det','รายละเอียด/ข้อมูล:','*'],['tea','อาจารย์ที่ปรึกษา:',''],['log','เก็บ log book',''],['epa','ต้องการรับการประเมิน EPA จากอาจารย์','']];
// Fictional course codes, places and teachers (the real lists stay off the demo)
const COURSES=['ตย501::ประสบการณ์ทางคลินิก (ตัวอย่าง)','ตย502::อายุรศาสตร์ (ตัวอย่าง)','ตย503::กุมารเวชศาสตร์ (ตัวอย่าง)','ตย504::ศัลยศาสตร์ (ตัวอย่าง)','ตย505::นิติเวชศาสตร์ (ตัวอย่าง)','ตย506::สูติศาสตร์และนรีเวชวิทยา (ตัวอย่าง)','ตย507::วิสัญญีวิทยา (ตัวอย่าง)'];
const PLACES=['โรงพยาบาลตัวอย่าง','ศูนย์การแพทย์ตัวอย่าง','คลินิกชุมชนตัวอย่าง'],TYPES=['ผู้ป่วยใน','ผู้ป่วยนอก'],SETS=['Medicine','Surgery','Pediatrics','OB GYN','Orthopedics'],CXS=['Simple','Average','Complex'],TEACH=['อ.กานดา (demo)','อ.วิชัย (demo)','อ.สมศรี (demo)'];
const GRPS=['Infectious and parasitic diseases','Neoplasm','Diseases of blood & blood forming organs and disorders','Endocrine, nutritional and metabolic disorders','Mental and behavioral disorders','Disorders of nervous system','Pregnancy, childbirth and the puerperium'];
const CATS=['RS CVS','Gastro','Neuro','Pain','Psychy','Other'];
const DDL={course:COURSES,place:PLACES,type:TYPES,set:SETS,grp:GRPS,cat:CATS,cx:CXS,tea:TEACH};
function bedOf(s,id){const o=OPD.find(x=>x.id===id);if(o)return{...o,w:'OPD',opd:1,grp:'Pregnancy, childbirth and the puerperium',be:'01/12/2569'};const b={...BEDS.find(x=>x.id===id)};
 if(b.lr){const d=DXO[s.lrPick||'pe1'];b.dx=d[0];b.icd=d[1];if(d[2]==='Med')b.grp=d[0].startsWith('Pul')?'Diseases of the circulatory system':'Diseases of the respiratory system'}
 if(b.id==='e'&&s.dc>=2)b.icd=b.icd2;return b}
function vals(s,id){const b=bedOf(s,id);return{course:COURSES[5],ps:'18/11/2569',pe:'15/12/2569',cs:b.be,ce:b.opd?b.be:(id==='e'&&s.dc>=3?'01/12/2569':''),place:PLACES[0],type:b.opd?'ผู้ป่วยนอก':'ผู้ป่วยใน',hn:b.hn,set:'OB GYN',grp:b.grp,cat:'Other',cx:'Average',dx:b.dx,icd:b.icd||'',det:b.opd?'OPD '+b.t:'Day '+b.day+' on the ward',tea:b.opd?TEACH[1]:TEACH[0],log:'✓',epa:''}}
const SRC={course:'This rotation, set once for the group',ps:'This rotation dates',pe:'This rotation dates',cs:'Admitted date on the bed row',ce:'Discharge or date seen',place:'This rotation',type:'Patient type on the case',hn:'HN typed on the number pad',set:'This rotation',grp:'Filled in for SMART: กลุ่มโรค',cat:'Filled in for SMART: Category',cx:'Filled in for SMART: Complexity',dx:'Diagnosis you picked',icd:'ICD-10 that came with it',det:'Notes on the case (never the name)',tea:'Your teacher, or the OPD teacher of that day',log:'Always ticked',epa:'Left for you'};

/* ================= captions (EN / ไทย) ================= */
const T={
 c1:['Two students. One shared ward list.','สองคนดูวอร์ดเดียวกัน ใช้รายชื่อคนไข้ชุดเดียว'],
 c1s:['All patients in this film are made up.','คนไข้ทุกคนในเดโมนี้เป็นข้อมูลสมมุติ'],
 c2:['No notebook. No stickers. Write it once, at the bedside.','ไม่ต้องจดใส่สมุด ไม่ต้องเก็บสติกเกอร์ ลงเคสครั้งเดียวตั้งแต่ข้างเตียง'],
 c2a:['The old way: write it down now, type it up later.','แบบเดิม จดไว้ก่อน แล้วค่อยกลับมาพิมพ์ทีหลัง'],
 c2b:['PE means three things. Tap the one you mean.','PE ย่อได้สามโรค แตะโรคที่หมายถึง'],
 c2c:['ICD-10 and SMART\'s own fields fill themselves.','ICD-10 กับช่องที่ SMART ต้องใช้ ขึ้นมาให้เอง'],
 c3:['OPD in seconds, between patients.','ลงเคส OPD ได้ในไม่กี่วินาที ระหว่างรอคนไข้คนถัดไป'],
 c3a:['Everyone who saw the patient logs it to their own SMART.','ทุกคนที่ตรวจคนไข้คนนี้ ได้เคสไปลง SMART ของตัวเอง'],
 c3b:['The next case keeps today\'s OPD teacher.','เคสต่อไปจำอาจารย์ OPD ของวันนี้ไว้ให้'],
 c4:['D/C checks what SMART will ask for.','กด D/C แล้วแอปเช็กให้ว่าข้อมูลที่ SMART ต้องใช้ครบหรือยัง'],
 c4s:['Each of you logs under your own teacher, even on a shared bed.','ดูเตียงเดียวกัน แต่แต่ละคนลงชื่ออาจารย์ที่ปรึกษาของตัวเอง'],
 c5:['One case, by hand, on the phone.','กรอกเองหนึ่งเคส บนมือถือ'],
 c5a:['The page was built for a desktop.','หน้าเว็บนี้ทำมาให้ใช้บนคอมพิวเตอร์'],
 c5b:['18 boxes. Every one, every case.','18 ช่อง ต้องกรอกทุกช่อง ทุกเคส'],
 c5c:['Pick the course first.','เริ่มจากเลือกรายวิชา'],
 c5d:['Four dates. Thai years.','วันที่สี่ช่อง ใช้ปี พ.ศ.'],
 c5e:['Lists that don\'t fit the screen. One at a time.','รายการยาวเกินจอ ต้องเลือกทีละช่อง'],
 c5f:['A number field with a letter keyboard.','ช่องที่ต้องใส่ตัวเลข แต่แป้นที่ขึ้นมาเป็นตัวอักษร'],
 c5g:['Then type the diagnosis, ICD-10 and details again.','แล้วต้องพิมพ์การวินิจฉัย ICD-10 และรายละเอียดเองอีกรอบ'],
 c5z:['Saved. That was one case. You have nine.','บันทึกแล้ว นี่แค่เคสเดียว วันนี้มีทั้งหมดเก้าเคส'],
 c5y:['','' ],
 c5ff:['Sped up ×4: four dates, long lists, a number on a letter keyboard, the diagnosis typed again.','เร่ง ×4: วันที่สี่ช่อง รายการยาว ตัวเลขบนแป้นตัวอักษร พิมพ์การวินิจฉัยซ้ำ'],
 c6:['Same phone. No keyboard.','มือถือเครื่องเดิม แต่ไม่ต้องพิมพ์สักตัว'],
 c6a:['Tap Log all to SMART.','แตะ Log all to SMART'],
 c6b:['Already in SMART: never saved twice.','เคสที่มีใน SMART แล้ว จะไม่ถูกบันทึกซ้ำ'],
 c6c:['HN, diagnosis, dates. Never the name.','ส่งแค่ HN การวินิจฉัย และวันที่ ไม่ส่งชื่อคนไข้'],
 c6d:['One at a time: it fills a case, you check it and press บันทึก.','ทีละเคส: ระบบกรอกให้ คุณตรวจแล้วกด บันทึก เอง'],
 next:['Next','ต่อไป'],
 r2T:['Seven cases, side by side','เจ็ดเคส เทียบกันตรงนี้'],r2H:['SMART by hand','กรอก SMART เอง'],r2A:['With SMARTER','ใช้ SMARTER'],taps2:['taps','ครั้งที่แตะ'],
 caseOf:['Case {n} of 7','เคสที่ {n} จาก 7'],done2:['Done','เสร็จแล้ว'],toGo:['≈ {t} to go','เหลืออีก ≈ {t}'],chk:['checked','ตรวจแล้ว'],
 youRun:['Your own run','เวลาจริงของคุณ'],filmRun:['Timed in this film','จับเวลาจากในหนังนี้'],
 eveT:['Tonight','คืนนี้'],eveH:['By hand till','กรอกเองถึง'],eveA:['SMARTER till','SMARTER ถึง'],ev0:['Eat','กินข้าว'],ev1:['Call home','โทรหาที่บ้าน'],ev2:['Rest','พักผ่อน'],ev3:['Plan tomorrow','วางแผนพรุ่งนี้'],
 eveBack:['+{t} min','+{t} นาที'],eveDo:['Dinner · a call home · tomorrow\'s case','กินข้าว · โทรหาที่บ้าน · อ่านเคสพรุ่งนี้'],
 eveRot:['A rotation (~25 cases): by hand ≈ {h}, SMARTER ≈ {a}','ทั้ง rotation (~25 เคส): กรอกเอง ≈ {h} ใช้ SMARTER ≈ {a}'],yt:['Your turn','ลองทำเอง'],showMe:['Show me','ดูวิธีทำ'],mDone:['Done!','เรียบร้อย'],xray:['Privacy X-Ray','Privacy X-Ray'],
 mis1:['Type <b>pe</b>, then pick the one you mean.','พิมพ์ <b>pe</b> แล้วเลือกโรคที่หมายถึง'],
 mis2:['Discharge bed 05: tap the bed → <b>D/C</b> → <b>Fill them in</b> → <b>Discharge</b>.','D/C เตียง 05 แตะเตียง → <b>D/C</b> → <b>Fill them in</b> → <b>Discharge</b>'],
 mis3:['Turn on <b>Privacy X-Ray</b> (top of the page).','เปิด <b>Privacy X-Ray</b> (ปุ่มด้านบนของหน้า)'],
 mis4:['<b>Log all</b> → <b>One at a time</b> → <b>บันทึก</b> on each case → <b>Back to SMARTER</b>.','กด <b>Log all</b> → <b>One at a time</b> → <b>บันทึก</b> ทีละเคส → <b>Back to SMARTER</b>'],
 c6x:['Red never leaves your phone. Green is what SMART gets.','สีแดงไม่ออกไปจากมือถือ สีเขียวคือสิ่งที่ส่งเข้า SMART'],
 xrN:['Name: stays in SMARTER','ชื่อคนไข้: อยู่ใน SMARTER เท่านั้น'],xrG:['Goes to SMART','ส่งเข้า SMART'],hTap:['Tap','แตะ'],hKey:['Tap the keyboard','แตะแป้นพิมพ์'],auto:['Autoplay','เล่นอัตโนมัติ'],tryMode:['Let me try','ลองทำเอง'],sndTip:['Tap for sound','แตะเพื่อเปิดเสียง'],
 c7:['Today\'s shift, added up.','สรุปเวรวันนี้'],
 c7b:['',''],c7c:['',''],
 c7s:['At least a minute a case by hand. A few taps with SMARTER.','กรอกเองเคสละนาทีขึ้นไป ใช้ SMARTER แตะไม่กี่ครั้ง'],
 c4a:['First, tap the bed. D/C is in its card.','ก่อนอื่น แตะที่เตียง ปุ่ม D/C อยู่ในการ์ดของเตียง'],dcCall:['Tap a bed: D/C is in its card','แตะเตียง ปุ่ม D/C อยู่ในการ์ด'],
 e1:['Write each case once.','ลงแต่ละเคสแค่ครั้งเดียว'],e2:['SMARTER fills in SMART. You check and save.','SMARTER กรอก SMART ให้ คุณแค่ตรวจแล้วบันทึก'],
 hH:['ONE CASE, BY HAND','กรอกเอง 1 เคส'],hA:['SEVEN CASES, SMARTER','ใช้ SMARTER 7 เคส'],
 taps:['Taps','แตะ'],kbs:['Keyboard switches','สลับแป้นพิมพ์'],zs:['Zooms / scrolls','ซูม / เลื่อนจอ'],tm:['Time','เวลาที่ใช้'],
 rH:['Your evening, back','ได้เวลาตอนเย็นคืนมา'],rSub:['Today\'s shift, added up','สรุปเวรวันนี้'],lRh:['By hand · 9 cases','กรอกเอง · 9 เคส'],lRa:['With SMARTER · 9 cases','ใช้ SMARTER · 9 เคส'],
 lL1:['Duplicates avoided today','เคสซ้ำที่ไม่ต้องลงวันนี้'],lL2:['Typing avoided today','เวลาพิมพ์ที่ประหยัดได้วันนี้'],lL3:['A rotation (about 25 cases)','ทั้ง rotation (ประมาณ 25 เคส)'],lL4:['A year (8 rotations)','ทั้งปี (8 rotation)'],
 asm:['',''],taps3:['taps','ครั้ง'],
 open:['Open SMARTER (SWU accounts)','เปิด SMARTER (บัญชี SWU)'],tryIt:['Try it yourself','ลองใช้เอง'],replay:['Replay the shift','ดูเวรนี้อีกครั้ง'],badge:['Demo · fictional patients','เดโม · คนไข้สมมุติ'],badgeS:['SMART shown as a recreation · fictional patients','SMART ในเดโมเป็นภาพจำลอง · คนไข้สมมุติ']};
let LANG=0;const tr=k=>k?(T[k]?T[k][LANG]:k):'';

/* ================= state ================= */
function init(){return{app:'home',zoom:null,cap:'',capS:'',loc:0,
 splash:0,tab:'p',reveal:0,lr:0,fresh:'',bY:'',oY:0,note:0,logbar:0,inSmart:0,dc:0,opdN:0,fabHi:0,
 sh:{on:0,kind:'ipd',ward:'',bed:'',an:'',name:'',hn:'',hnOk:0,foc:'',dx:'',sug:0,pick:'',team:[],teach:'',teachKept:0,y:'',save:0,np:0,id:'',date:'',ical:0,icald:0},
 kb:0,acc:0,
 sp:'list',sx:0,sz:0,fy:'top',dd:'',cal:'',cald:0,calm:0,sv5:0,foc:'',hv:{},kbHi:'',
 ap:{on:0,st:'',flag:0,gone:0,run:0,chk:0,toast:0,act:-1,f:[0,0,0,0,0,0,0],done:0,saved:0,back:0,pv:0,tags:0},
 xray:0,rc:0,cnt:0,hc:{taps:0,kbs:0,zs:0},ac:{taps:0,kbs:0,zs:0},frozen:0,rcpt:0,end:0,ntext:'',stk:0,callout:''}}

/* ================= chapters ================= */
const B=(at,fn,fx)=>[at,fn,fx];
let TYPED={};
// Typed fields. o.key names the field; in Let me try the first beat becomes a gate that waits for the phone's own keyboard,
// and every beat of the field shows what the viewer typed instead of the scripted text.
const typ=(at,ms,txt,fn,o)=>[...txt].map((c,i)=>{const b=B(at+(i+1)*ms,s=>fn(s,o&&TYPED[o.key]!=null?TYPED[o.key]:txt.slice(0,i+1)),()=>{if(!(o&&TYPED[o.key]!=null)){au.key();kpress(c)}});b.ch=c;
 if(o){b.tk=o.key;if(i===0&&o.gate!==false){b.tk0=1;b.tf=Object.assign({def:txt},o)}}return b});
const niceD=v=>{const m=String(v).match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?(+m[3])+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m[2]-1]+' '+m[1]:v};
const TV=(k,d)=>TYPED[k]!=null&&TYPED[k]!==''?TYPED[k]:d;
const fmtHN=(v,d)=>{const x=String(v||'').replace(/\D/g,'');if(x.length<6)return d;const p=x.padStart(8,'0').slice(-8);return p.slice(0,6)+'-'+p.slice(6)};
const KBO=b=>{b.kbonly=1;return b};   // drawn-keyboard step (e.g. switching to 123): Autoplay only
const KG=a=>a;
const KGA=a=>a;   // one tap per key   // tap mode: wait for a tap on the keyboard before typing
const M=(b,k)=>{b[k]=1;return b};
let UPICK='';
const NOTE='LR 4\nG2P1 GA 36 wk\nBP 160/105 ?PE, GDM\nHN 1283369 · AN ?\n→ type into SMART later';
const pickDx=(s,o)=>{o=UPICK||o;if(o.startsWith('pe'))s.lrPick=o;s.sh.pick=o;s.sh.sug=0;s.sh.foc='';s.kb=0;s.acc=0};
const H=(s,k,n=1)=>{s.hc[k]+=n};
const fillB=t0=>{const o=[];let t=t0;FILL.forEach((id,i)=>{const st=i===0?60:18;
 o.push(B(t,s=>{s.ap.act=i;s.ap.chk=0;s.ap.st='Case '+(i+1)+' of 7: filling in…'}));for(let k=1;k<=18;k++)o.push(B(t+k*st,s=>{s.ap.f[i]=k}));
 if(i===0){o.push(B(t+9*st,()=>{},()=>stag('grp')),B(t+16*st,()=>{},()=>stag('tea')))}
 t+=18*st+150;o.push(B(t,s=>{s.ap.chk=1;s.ap.st='Case '+(i+1)+' of 7 filled. Check it, then press บันทึก.'}));
 t+=i===0?1600:700;o.push(B(t,s=>{s.ap.saved=i+1;s.ac.taps++;s.ap.chk=0;s.ap.toast=i+1},()=>rip('#sSave')));t+=i===0?500:260});return o};
const CH=[
 {name:'Rounds',t:[7,0],loc:'WARD 8/1',dur:12000,beats:[
  B(0,s=>{s.app='home';s.cap='';s.capS=''}),
  B(1700,s=>{},()=>rip('#hIcon')),
  B(2000,s=>{s.app='smr';s.splash=1;s.zoom=null}),
  B(2600,s=>s.splash=2,()=>au.thud()),
  B(3900,s=>{s.splash=3;s.cap='c1'}),
  B(4100,s=>s.reveal=1),B(4700,s=>s.reveal=2),B(5300,s=>s.reveal=3),
  B(6400,s=>s.capS='c1s'),B(8000,s=>s.bY='w_9/1'),B(10200,s=>s.bY='')]},
 {name:'New admission',t:[8,0],loc:'LR',dur:22600,beats:[
  B(0,s=>{s.app='notes';s.splash=3;s.reveal=3;s.bY='';s.kb=1;s.stk=1;s.cap='c2';s.capS='c2a'}),
  ...typ(300,34,NOTE,(s,v)=>s.ntext=v),
  B(3900,s=>{s.kb=0}),
  B(4800,s=>{s.stk=2;s.app='smr';s.capS=''}),
  B(5300,s=>s.fabHi=1,()=>rip('#fab')),
  B(5600,s=>{s.sh.on=1;s.sh.kind='ipd';s.sh.id='g'}),
  B(6200,s=>s.sh.ward='LR',()=>rip('#eWard [data-w="LR"]')),
  B(6800,s=>{s.sh.foc='bed';s.sh.np=1},()=>rip('#eBed')),
  ...typ(7000,140,'04',(s,v)=>s.sh.bed=v,{key:'bed',kind:'num',lab:['Bed number','เลขเตียง']}),
  B(8500,s=>{s.sh.foc='name';s.sh.np=0;s.kb=3},()=>rip('#eName')),
  ...typ(8700,60,'คุณ ช. ใหม่สมมุติ',(s,v)=>s.sh.name=v,{key:'name1',kind:'text',lab:['Case label (any made-up name)','ชื่อเรียกเคส (ชื่อสมมุติ)']}),
  B(9900,s=>{s.kb=0;s.sh.foc='hn';s.sh.np=1;s.sh.y='fHN';s.zoom=['#eHN',1.3]},()=>rip('#eHN')),
  ...typ(10050,110,'1283369',(s,v)=>s.sh.hn=v,{key:'hn1',kind:'num',lab:['HN','HN']}),
  B(11000,s=>{s.sh.hn=fmtHN(TYPED.hn1,'012833-69');s.sh.hnOk=1;s.sh.np=0;s.zoom=null}),
  B(11500,s=>{s.sh.foc='date';s.sh.ical=1},()=>rip('#eDate')),
  (b=>{b.kbonly=1;b.tk='date';b.tk0=1;b.tf={key:'date',kind:'date',def:'2026-12-01',lab:['Admitted: pick a date','วันที่ admit: เลือกวันที่']};return b})(B(12400,s=>{s.sh.date=TYPED.date?niceD(TYPED.date):'1 Dec 2026';s.sh.icald=1},()=>rip('#ical [data-d="1"]'))),
  B(12800,s=>{s.sh.ical=0;s.sh.foc=''}),
  M(B(13350,s=>{s.sh.y='pDx';s.sh.foc='dx';s.kb=1},()=>rip('#eDx')),'m1'),
  ...KGA(typ(13600,260,'pe',(s,v)=>s.sh.dx=v,{key:'dx1',kind:'text',want:'pe',lab:['Diagnosis: type pe','การวินิจฉัย: พิมพ์ pe']})),
  B(14150,s=>{s.sh.sug=1;s.capS='c2b';s.zoom=['#eSug',1.25]}),
  M(B(16700,s=>{if(!s.sh.pick)pickDx(s,'pe1')},()=>rip('#eSug button')),'m1e'),
  B(16900,s=>{s.zoom=null;s.capS='c2c'}),
  B(18000,s=>{s.sh.y='pWho';s.sh.team=['ต้น','มายด์']}),
  B(19300,s=>s.sh.save=1,()=>rip('#eSave')),
  B(19700,s=>{s.sh.on=0;s.lr=1;s.fresh='g';s.bY='w_LR'}),
  B(21800,s=>s.fresh='')]},
 {name:'OPD',t:[9,15],loc:'OPD',dur:21500,slow:1.3,beats:[
  B(0,s=>{s.app='smr';s.lr=1;s.stk=2;s.tab='p';s.cap='c3';s.capS=''}),
  B(700,s=>{s.tab='o'},()=>rip('#tO')),
  B(1500,s=>{},()=>rip('#fab')),
  B(1800,s=>{s.sh={...init().sh,on:1,kind:'opd',id:'o1',team:['ต้น']}}),
  B(2500,s=>{s.sh.foc='name';s.kb=3},()=>rip('#eName')),
  ...typ(2700,60,'คุณ ซ. สมมุติ',(s,v)=>s.sh.name=v,{key:'name2',kind:'text',lab:['Case label (any made-up name)','ชื่อเรียกเคส (ชื่อสมมุติ)']}),
  B(3800,s=>{s.kb=0;s.sh.foc='hn';s.sh.np=1;s.sh.y='fHN'},()=>rip('#eHN')),
  ...typ(3950,90,'02177469',(s,v)=>s.sh.hn=v,{key:'hn2',kind:'num',lab:['HN','HN']}),
  B(4900,s=>{s.sh.hn=fmtHN(TYPED.hn2,'021774-69');s.sh.hnOk=1;s.sh.np=0;s.sh.foc=''}),
  B(5300,s=>{s.sh.y='pDx';s.sh.foc='dx';s.kb=1},()=>rip('#eDx')),
  ...typ(5500,150,'gdm',(s,v)=>s.sh.dx=v,{key:'dx2',kind:'text',want:'gdm',lab:['Diagnosis: type gdm','การวินิจฉัย: พิมพ์ gdm']}),
  B(6100,s=>{s.sh.sug=1}),
  B(7000,s=>{if(!s.sh.pick)s.sh.pick='gdm';s.sh.sug=0;s.sh.foc='';s.kb=0},()=>rip('#eSug button')),
  B(7700,s=>{s.sh.y='pWho';s.sh.teach='อ.วิชัย (demo)'}),
  B(8600,s=>{if(!s.sh.team.includes('มายด์'))s.sh.team=['ต้น','มายด์'];s.capS='c3a'},()=>rip('#eTeam [data-p="มายด์"]')),
  B(10000,s=>s.sh.save=1,()=>rip('#eSave')),
  B(10300,s=>{s.sh.on=0;s.opdN=1}),
  B(11000,s=>{},()=>rip('#fab')),
  B(11300,s=>{s.sh={...init().sh,on:1,kind:'opd',id:'o2',team:['ต้น','มายด์'],teach:'อ.วิชัย (demo)',teachKept:1};s.capS='c3b'}),
  B(12000,s=>{s.sh.foc='name';s.kb=3},()=>rip('#eName')),
  ...typ(12200,55,'คุณ ฌ. ตัวอย่าง',(s,v)=>s.sh.name=v,{key:'name3',kind:'text',lab:['Case label (any made-up name)','ชื่อเรียกเคส (ชื่อสมมุติ)']}),
  B(13300,s=>{s.kb=0;s.sh.foc='hn';s.sh.np=1;s.sh.y='fHN'},()=>rip('#eHN')),
  ...typ(13450,80,'03021569',(s,v)=>s.sh.hn=v,{key:'hn3',kind:'num',lab:['HN','HN']}),
  B(14300,s=>{s.sh.hn=fmtHN(TYPED.hn3,'030215-69');s.sh.hnOk=1;s.sh.np=0;s.sh.foc=''}),
  B(14700,s=>{s.sh.y='pDx';s.sh.foc='dx';s.kb=1},()=>rip('#eDx')),
  ...typ(14900,160,'ta',(s,v)=>s.sh.dx=v,{key:'dx3',kind:'text',want:'ta',lab:['Diagnosis: type ta','การวินิจฉัย: พิมพ์ ta']}),
  B(15400,s=>{s.sh.sug=1}),
  B(16300,s=>{if(!s.sh.pick)s.sh.pick='ta';s.sh.sug=0;s.sh.foc='';s.kb=0},()=>rip('#eSug button')),
  B(17000,s=>{s.sh.y='pWho'}),
  B(18800,s=>s.sh.save=1,()=>rip('#eSave')),
  B(19100,s=>{s.sh.on=0;s.opdN=2})]},
 {name:'Discharge',t:[16,30],loc:'WARD 9/1',dur:13400,beats:[
  B(0,s=>{s.app='smr';s.tab='o';s.opdN=2;s.lr=1;s.stk=2;s.cap='c4';s.capS='c4a'}),
  B(700,s=>{s.tab='p';s.bY='w_9/1'},()=>rip('#tP')),
  B(1300,s=>{s.zoom=['#b_e',1.45];s.callout='#b_e .bedopen'}),
  M(B(3000,s=>{},()=>rip('#b_e .bedopen')),'m2'),
  B(3200,s=>{s.callout='';s.zoom=null;s.pop=1}),
  B(4200,s=>{},()=>rip('#pop .dcb')),
  B(4400,s=>{s.pop=0;s.dc=1;s.capS=''}),
  B(4700,s=>{s.bY='b_e'}),
  B(7200,s=>{if(s.dc<2)s.dc=2},()=>rip('#b_e .warn button')),
  B(7600,s=>s.capS='c4s'),
  M(B(10200,s=>{},()=>rip('#b_e .acts .go')),'m2e'),B(10500,s=>s.dc=3),B(11100,s=>{s.bY='w_9/1'})]},
 {name:'SMART by hand',t:[20,0],loc:'HOME',dur:47000,beats:[
  B(0,s=>{s.app='saf';s.dc=3;s.sp='list';s.sx=0;s.cnt=1;s.cap='c5';s.capS='c5a'}),
  B(1400,s=>{s.sx=1;H(s,'zs')}),B(2800,s=>{s.sx=0;H(s,'zs')}),
  B(3600,s=>{s.zoom=['#sAdd',1.9];H(s,'zs')}),
  B(4800,s=>H(s,'taps'),()=>rip('#sAdd')),
  B(5100,s=>{s.zoom=null;s.sp='form';s.fy='top';s.capS='c5b'}),
  B(6000,s=>{s.fy='end';H(s,'zs')}),B(7800,s=>{s.fy='top';H(s,'zs')}),
  // course: a dropdown wider than the phone
  B(9000,s=>{s.capS='c5c';s.foc='course';s.dd='course';H(s,'taps');s.zoom=['#f_course label',1.18]},()=>rip('#f_course .bx')),
  B(10600,s=>{s.hv.course=COURSES[5];s.dd='';s.foc='';H(s,'taps');s.zoom=null},()=>rip('#dd_course .o5')),
  // four dates: keyboard and a tiny calendar at once; the first one is last month
  B(11400,s=>{s.capS='c5d';s.fy='ps';s.foc='ps';s.cal='ps';s.kb=1;s.acc=1;H(s,'taps')},()=>rip('#f_ps .bx')),
  B(12300,s=>{s.calm=1;H(s,'taps')},()=>rip('#cal_ps .t span')),
  B(13100,s=>{s.hv.ps='18/11/2569';s.cal='';s.calm=0;H(s,'taps')},()=>rip('#cal_ps .m11 [data-d="18"]')),
  M(B(13600,s=>{}),'ff0'),
  B(13700,s=>{s.foc='pe';s.cal='pe';H(s,'taps')},()=>rip('#f_pe .bx')),
  B(14500,s=>{s.hv.pe='15/12/2569';s.cal='';H(s,'taps')},()=>rip('#cal_pe .m12 [data-d="15"]')),
  B(15100,s=>{s.fy='cs';s.foc='cs';s.cal='cs';H(s,'taps');H(s,'zs')},()=>rip('#f_cs .bx')),
  B(15900,s=>{s.hv.cs='01/12/2569';s.cal='';H(s,'taps')},()=>rip('#cal_cs .m12 [data-d="1"]')),
  B(16500,s=>{s.foc='ce';s.cal='ce';H(s,'taps')},()=>rip('#f_ce .bx')),
  B(17300,s=>{s.hv.ce='01/12/2569';s.cal='';H(s,'taps')},()=>rip('#cal_ce .m12 [data-d="1"]')),
  B(17800,s=>{s.kb=0;s.acc=0;s.foc=''}),
  // place, patient type
  B(18400,s=>{s.capS='c5e';s.fy='place';s.foc='place';s.dd='place';H(s,'taps');H(s,'zs')},()=>rip('#f_place .bx')),
  B(19300,s=>{s.hv.place=PLACES[0];s.dd='';s.foc='';H(s,'taps')},()=>rip('#dd_place .o0')),
  B(19900,s=>{s.foc='type';s.dd='type';H(s,'taps')},()=>rip('#f_type .bx')),
  B(20800,s=>{s.hv.type=TYPES[0];s.dd='';s.foc='';H(s,'taps')},()=>rip('#dd_type .o0')),
  // HN: a number on a letter keyboard
  B(21500,s=>{s.capS='c5f';s.fy='hn';s.foc='hn';s.kb=1;s.acc=1;s.kbHi='123';H(s,'taps');H(s,'zs')},()=>rip('#f_hn .bx')),
  KBO(B(22700,s=>{s.kb=2;s.kbHi='';H(s,'kbs');H(s,'taps')},()=>rip('#kr4 [data-k]'))),
  ...KG(typ(23000,150,'1283369',(s,v)=>{s.hv.hn=v;H(s,'taps')},{key:'s_hn',kind:'smart',lab:['SMART · HN (its box opens the letter keyboard)','SMART · HN (ช่องนี้ขึ้นแป้นตัวอักษร)']})),
  B(24400,s=>{s.kb=0;s.acc=0;s.foc=''}),
  // setting, disease group, category, complexity: one at a time
  B(25000,s=>{s.fy='set';s.foc='set';s.dd='set';H(s,'taps');H(s,'zs')},()=>rip('#f_set .bx')),
  B(25900,s=>{s.hv.set=SETS[3];s.dd='';s.foc='';H(s,'taps')},()=>rip('#dd_set .o3')),
  B(26600,s=>{s.fy='grp';s.foc='grp';s.dd='grp';H(s,'taps');H(s,'zs')},()=>rip('#f_grp .bx')),
  B(27700,s=>{s.hv.grp=GRPS[6];s.dd='';s.foc='';H(s,'taps')},()=>rip('#dd_grp .o6')),
  B(28400,s=>{s.foc='cat';s.dd='cat';H(s,'taps')},()=>rip('#f_cat .bx')),
  B(29300,s=>{s.hv.cat=CATS[5];s.dd='';s.foc='';H(s,'taps')},()=>rip('#dd_cat .o5')),
  B(30000,s=>{s.fy='cx';s.foc='cx';s.dd='cx';H(s,'taps');H(s,'zs')},()=>rip('#f_cx .bx')),
  B(30900,s=>{s.hv.cx=CXS[1];s.dd='';s.foc='';H(s,'taps')},()=>rip('#dd_cx .o1')),
  // diagnosis, ICD-10, details: typed again
  B(31600,s=>{s.capS='c5g';s.fy='dx';s.foc='dx';s.kb=1;s.acc=1;H(s,'taps');H(s,'zs')},()=>rip('#f_dx .bx')),
  ...KG(typ(31900,85,'Pre-eclampsia',(s,v)=>{s.hv.dx=v;H(s,'taps')},{key:'s_dx',kind:'smart',lab:['SMART · Diagnosis, typed again','SMART · การวินิจฉัย พิมพ์ซ้ำอีกรอบ']})),
  B(33400,s=>{s.foc='icd';H(s,'taps')},()=>rip('#f_icd .bx')),
  ...KG(typ(33600,150,'O',(s,v)=>{s.hv.icd=v;H(s,'taps')},{key:'s_icd',kind:'smart',def:'O14.9',lab:['SMART · ICD-10','SMART · ICD-10']})),
  KBO(B(34100,s=>{s.kb=2;H(s,'kbs');H(s,'taps')},()=>rip('#kr4 [data-k]'))),
  ...typ(34300,150,'14.9',(s,v)=>{s.hv.icd=TYPED.s_icd!=null?v:'O'+v;H(s,'taps')},{key:'s_icd',gate:false}),
  B(35200,s=>{s.foc='det';s.kb=1;s.fy='det';H(s,'taps');H(s,'kbs')},()=>rip('#f_det .bx')),
  ...KG(typ(35500,70,'LR, admitted today',(s,v)=>{s.hv.det=v;H(s,'taps')},{key:'s_det',kind:'smart',lab:['SMART · Details','SMART · รายละเอียด']})),
  B(36900,s=>{s.kb=0;s.acc=0;s.foc=''}),
  // teacher, the log tick, Save
  B(37400,s=>{s.fy='tea';s.foc='tea';s.dd='tea';H(s,'taps');H(s,'zs')},()=>rip('#f_tea .bx')),
  B(38300,s=>{s.hv.tea=TEACH[0];s.dd='';s.foc='';H(s,'taps')},()=>rip('#dd_tea .o0')),
  B(39000,s=>{s.hv.log='✓';H(s,'taps')},()=>rip('#f_log .cb')),
  M(B(39600,s=>{}),'ff1'),
  B(39700,s=>{s.fy='save';H(s,'zs')}),
  B(40800,s=>{s.sv5=1;H(s,'taps')},()=>rip('#sSave')),
  M(B(42200,s=>{setC5z();s.frozen=1;s.cap='c5z';s.capS='c5y'}),'fz')]},
 {name:'Log all to SMART',t:[20,5],loc:'HOME',dur:29600,beats:[
  B(0,s=>{s.frozen=0;s.sv5=0;s.app='smr';s.tab='p';s.bY='';s.logbar=1;s.cnt=2;s.cap='c6';s.capS='c6a';s.sp='form';s.hv={};s.fy='top';s.xray=0}),
  M(M(B(1500,s=>{s.xray=1;s.capS='c6x'},()=>xpulse()),'xg'),'m3'),
  M(M(B(4200,s=>{if(!s.ap.tap){s.ap.tap=1;s.ac.taps++}},()=>{if(!pkDone){pkDone=1;rip('#logBtn',1);au.whoosh()}}),'aA'),'m4'),
  B(4800,s=>{s.app='saf';s.ap.on=1;s.ap.st='From SMARTER: 9 entries in the list.';s.capS=''}),
  B(5700,s=>s.ap.st="Checking SMART's own list…"),
  B(6600,s=>{s.ap.flag=1;s.ap.st='2 are already in SMART (same HN + start date)';s.capS='c6b'}),
  B(7500,s=>{s.ap.gone=1;s.ap.pv=1;s.ap.st='7 cases: 7 ready. Press One at a time.';s.capS='c6c'}),
  B(9800,s=>{s.ap.run=1;s.ap.tags=1;s.ac.taps++;s.capS='c6d'},()=>rip('#apOne')),
  ...fillB(10300),
  B(22700,s=>{s.ap.done=1;s.ap.back=1;s.ap.st='7 saved in SMART. You checked each one.';s.ap.chk=0;s.fy='top'}),
  M(M(B(23800,s=>{s.ac.taps++},()=>rip('#apBack')),'aB'),'m4e'),
  B(24100,s=>{s.app='smr';s.inSmart=1;s.logbar=2;s.ap.on=0}),
  B(26700,s=>{s.tab='o'},()=>rip('#tO'))]},
 {name:'Home',t:[21,5],loc:'HOME',dur:29000,beats:[
  B(0,s=>{setC7(metrics());s.xray=0;s.app='smr';s.tab='p';s.inSmart=1;s.logbar=2;s.cnt=0;s.rcpt=0;s.rc=1;s.cap='c7';s.capS='c7s'}),
  B(10400,s=>{s.rc=2;s.cap='c7b';s.capS='c7c'},()=>au.chime(1)),
  B(21000,s=>{s.rc=0;s.app='lock';s.cap='';s.capS=''}),
  B(22300,s=>s.end=1),B(24800,s=>s.end=2)]}];
CH.forEach(c=>{c.slow=(c.slow||1)*1.25;c.beats.forEach(b=>{if(b[2]&&/rip\(/.test(b[2].toString()))b[3]='tap'});c.beats.forEach(b=>b[0]=Math.round(b[0]*c.slow));c.dur=Math.round(c.dur*c.slow);c.beats.sort((a,b)=>a[0]-b[0])});
const mk=(c,k)=>(CH[c].beats.find(b=>b[k])||[0])[0];
const FF0=mk(4,'ff0'),FF1=mk(4,'ff1'),FFX=4,handEnd=mk(4,'fz'),autoA=mk(5,'aA'),autoB=mk(5,'aB');

/* ================= build static DOM ================= */
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DC_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/></svg>';
$('#wards').innerHTML=WARDS.map(([w,col,tint])=>`<section class="ward" id="w_${w}" style="--wcol:${col};--wtint:${tint}"><h2><b class="wn">${w==='LR'?'LR':'WARD '+w}</b><span class="wc"></span></h2>`+BEDS.filter(b=>b.w===w).map(b=>`<div class="bed done" id="b_${b.id}"><span class="no">${b.bed}</span><div class="bedopen"><span class="pt"><span class="nm"><b>${esc(b.name)}</b><span class="you">You + <mark class="ptn">มายด์</mark></span></span><span class="dx"></span><span class="meta"><span class="xg"><span class="dayn">Day ${b.day}</span> (${b.adm})</span><span class="xg">HN ${b.hn}</span></span></span><span class="side"></span><span class="pill rdy" aria-label="Ready for SMART">✓</span></div>`+(b.id==='e'?`<div class="confirm" id="dcBox"><p><b>Discharge bed 05?</b> คุณ จ. moves to Discharged.</p><ul class="chk" id="chk"></ul><div class="warn" id="dcWarn">2 things SMART will ask for are missing.<button>Fill them in</button></div><div class="tline" id="tline">Everything SMART needs is here. Your teacher: อ.กานดา · มายด์ logs this case under their own teacher.</div><div class="when"><span class="on">Today, 1 Dec</span><span>Yesterday</span><span class="dt">dd/mm/yyyy</span></div><div class="acts"><span class="keep">Keep on ward</span><span class="go">Discharge</span></div></div>`:'')+`</div>`).join('')+`</section>`).join('');
$('#opd').innerHTML=OPD.map(o=>`<div class="lrow hid" id="l_${o.id}"><span class="lm"><b class="lx">${o.dx} <code>${o.icd}</code></b><span class="lt"><b>${esc(o.name)}</b> · HN ${o.hn} · ${o.t} · You + <mark class="ptn">มายด์</mark> · อ.วิชัย</span></span><span class="side"></span><span class="pill rdy" aria-label="Ready for SMART">✓</span></div>`).join('');
$('#sgrid').innerHTML='<div class="h"><span style="color:#2E9E68" id="sAdd">+ เพิ่ม</span><u>รายวิชา</u><u>วันที่เริ่ม ปฏิบัติ</u></div>'+Array.from({length:9},(_,i)=>`<div class="rw"><span><span class="ed">✎ แก้ไข</span><span class="dl">🗑 ลบ</span></span><span>${COURSES[5]}</span><span>${String(2+i).padStart(2,'0')}/11/2569</span></div>`).join('');
const calG=m=>{const n=m===11?30:31,pre=m===11?[]:[29,30],post=m===11?[1,2,3,4,5]:[1,2];return pre.map(d=>`<span class="x">${d}</span>`).join('')+Array.from({length:n},(_,i)=>`<span data-d="${i+1}">${i+1}</span>`).join('')+post.map(d=>`<span class="x">${d}</span>`).join('')};
$('#sfb').innerHTML=SF.map(([k,l,r])=>k==='log'||k==='epa'?`<div class="sf ck" id="f_${k}"><div class="bx"><span class="cb"></span><span>${l}</span></div></div>`:`<div class="sf" id="f_${k}"><label>${l} <i>${r}</i></label><div class="bx"><span class="val"></span></div>`+(DDL[k]?`<div class="sdd" id="dd_${k}">${DDL[k].map((c,i)=>`<div class="o${i}">${c}</div>`).join('')}</div>`:/^(ps|pe|cs|ce)$/.test(k)?`<div class="scal" id="cal_${k}"><div class="t"><span>«</span><span class="mt">ธันวาคม 2569</span><span>»</span></div><div class="g">${['อา','จ','อ','พ','พฤ','ศ','ส'].map(d=>`<span>${d}</span>`).join('')}</div><div class="g m12">${calG(12)}</div><div class="g m11">${calG(11)}</div></div>`:'')+`</div>`).join('');
$('#apLs').innerHTML=ALL9.map(id=>{const b=bedOf(init(),id);return `<span class="k" data-id="${id}">${b.w==='OPD'?'OPD '+b.t:b.w+'-'+b.bed}</span>`}).join('');
const STK=[{r:'-4deg',hn:'012833-69',an:'A1742469',nm:'นาง ช. ใหม่สมมุติ',ag:'31 ปี',w:'LR',d:'01/12/2569'},{r:'3deg',hn:'012833-69',an:'A1742469',nm:'นาง ช. ใหม่สมมุติ',ag:'31 ปี',w:'LR',d:'01/12/2569'}];
const bars=n=>{let h='',x=7;for(let i=0;i<n;i++){x=(x*31+11)%97;h+=`<i style="width:${1+x%3}px;margin-right:${1+(x>>2)%3}px"></i>`}return h};
$('#stk').innerHTML=STK.map(t=>`<div class="st" style="--r:${t.r}"><div class="r1"><span>HN ${t.hn}</span><span>AN ${t.an}</span></div><div>${t.nm}</div><div style="display:flex;justify-content:space-between;font-size:13px"><span>อายุ ${t.ag} · หญิง</span><span>Ward ${t.w} · ${t.d}</span></div><div class="bc">${bars(64)}</div></div>`).join('');
const KROWS=[['qwertyuiop','asdfghjkl','⇧zxcvbnm⌫'],['1234567890','-/:;()฿&@"','#+=.,?!\'⌫'],['ๅ/-ภถุึคตจขช','ๆไำพะัีรนยบล','ฟหกดเ้่าสวง','⇧ผปแอิืทมใฝ⌫']];
function kbHTML(m){const tok=r=>r.startsWith('#+=')?['#+=',...r.slice(3)]:[...r];const row=r=>tok(r).map(c=>`<span class="${/^[⇧⌫#]/.test(c)?'g':''}"${/^[⇧⌫#]/.test(c)?'':` data-c="${esc(c)}"`}>${c}</span>`).join('');
 const bot=`<span class="g" data-k="123">${m===1?'ABC':'123'}</span><span class="g">${m===2?'🌐':'☺'}</span><span class="sp" data-c=" ">${m===2?'เว้นวรรค':'space'}</span><span class="go">${m===2?'ไป':'→'}</span>`;
 const rows=KROWS[m].map(row);return m===2?[...rows,bot]:['',...rows,bot]}
function kpress(c){const k=String(c).toLowerCase();const e=S.sh.np&&S.app==='smr'?$$('#npad span').find(x=>x.firstChild&&x.firstChild.textContent===k):$$('#kb [data-c]').find(x=>x.dataset.c===k);if(!e)return;e.classList.add('pr');setTimeout(()=>e.classList.remove('pr'),160)}
$('#dots').innerHTML=CH.map((c,i)=>`<button class="dot" data-i="${i}" style="left:${i/CH.length*100}%" aria-label="Chapter ${i+1}: ${c.name}" title="${c.name}"><span class="dl">${String(c.t[0]).padStart(2,'0')}:${String(c.t[1]).padStart(2,'0')}</span></button>`).join('');

/* ================= render ================= */
const tx=(e,t)=>{if(e&&e.textContent!==t)e.textContent=t};
const hx=(e,h)=>{if(e&&e._h!==h){e._h=h;e.innerHTML=h}};
const cl=(e,c,on)=>e&&e.classList.toggle(c,!!on);
let kbMode=-1;
function render(){const s=S,sh=s.sh;
 const bd=document.body;cl(bd,'tipoff',ci>0||s.end);cl($('#race2'),'on',s.rc===1);cl($('#eve'),'on',s.rc===2);cl(bd,'rc2-on',!!s.rc);cl(bd,'frozen',s.frozen);cl(bd,'rc-on',s.rcpt);cl(bd,'xray',s.xray&&s.app==='smr');cl($('#xray'),'on',s.xray);$('#xray').setAttribute('aria-pressed',!!s.xray);
 // layers
 const lay={home:'#home',notes:'#notes',smr:'#smr',saf:'#saf',lock:'#lock'};
 Object.entries(lay).forEach(([k,q])=>{const e=$(q);const on=s.app===k;e.classList.toggle('off',!on&&k!=='saf');e.classList.toggle('offr',!on&&k==='saf')});
 cl($('#sbar'),'light',s.app==='lock');tx($('#badge'),tr(s.app==='saf'?'badgeS':'badge'));
 const nt2=s.ntext||'',nl=nt2.indexOf('\n');hx($('#ntext'),nl<0?`<b class="${nt2?'cur':''}">${esc(nt2)}</b>`:`<b>${esc(nt2.slice(0,nl))}</b><span class="cur">${esc(nt2.slice(nl+1))}</span>`);
 const stk=$('#stk');cl(stk,'on',s.stk===1);cl(stk,'gone',s.stk===2);
 const SK=[0,1,2,3,4,4,5][ci];$$('.sk').forEach((e,i)=>cl(e,'on',i===SK));cl($('#stars'),'on',SK>=4);cl(document.body,'dark',SK>=4&&!s.end);
 const sun=$('#sun'),SP=[[8,62],[18,30],[46,8],[80,34],[84,10],[84,10],[78,8]][ci];sun.style.left=SP[0]+'%';sun.style.top=SP[1]+'%';cl(sun,'moon',SK>=4);
 // splash
 const sp=$('#splash');cl(sp,'st',s.splash>=2);cl(sp,'gone',s.splash>=3||s.splash===0);
 // board
 $$('.ward').forEach((w,i)=>{const id=w.id.slice(2);const lr=id==='LR';cl(w,'shown',lr?s.lr:i<s.reveal);cl(w,'gone',lr&&!s.lr);
  const n=BEDS.filter(b=>b.w===id&&!(b.id==='e'&&s.dc>=4)).length;tx(w.querySelector('.wc'),n+(n>1?' patients':' patient'))});
 BEDS.forEach(b=>{const e=$('#b_'+b.id),d=bedOf(s,b.id);hx(e.querySelector('.dx'),esc(d.dx)+(d.icd?' <code>'+d.icd+'</code>':''));
  cl(e,'fresh',s.fresh===b.id);cl(e,'leaving',b.id==='e'&&s.dc>=3);
  const side=e.querySelector('.side'),pill=e.querySelector('.pill');const done=s.inSmart&&!(b.id==='e');
  hx(side,done?'<span class="ok">✓ In SMART</span>':(b.id==='e'&&s.dc>=3?'Home 1 Dec':''));pill.style.display=done?'none':''});
 cl($('#dcBox'),'on',s.dc>=1&&s.dc<3);
 {const pe=bedOf(s,'e');cl($('#pop'),'on',!!s.pop&&s.app==='smr');hx($('#popDx'),esc(pe.dx)+(pe.icd?' <code>'+pe.icd+'</code>':' <span class="miss">ICD-10 missing</span>'))}
 const ck=[[1,'Diagnosis: Ovarian cyst'],[s.dc>=2,s.dc>=2?'ICD-10: N83.2':'ICD-10 missing'],[1,'HN 015583-47'],[s.dc>=2,s.dc>=2?'Your teacher: อ.กานดา':'Your teacher not set (under your initial, top right)'],[1,'Admitted 27 Nov'],[1,'Procedures: none logged for this HN']];
 hx($('#chk'),ck.map(([y,t])=>`<li class="${y?'y':'n'}"><span>${y?'✓':'!'}</span><span>${t}</span></li>`).join(''));
 $('#dcWarn').style.display=s.dc>=2?'none':'';cl($('#tline'),'on',s.dc>=2);
 const lb=$('#logBar');cl(lb,'on',s.logbar>0);cl(lb,'ok',s.logbar===2);
 hx($('#lbT'),s.logbar===2?'All 9 cases are in SMART ✓':'<b>9</b> not in SMART yet · <b>9</b> ready');$('#logBtn').style.display=s.logbar===2?'none':'';
 $('#bScroll').style.display=s.tab==='p'?'':'none';$('#oScroll').style.display=s.tab==='o'?'':'none';
 cl($('#tP'),'on',s.tab==='p');cl($('#tO'),'on',s.tab==='o');
 OPD.forEach((o,i)=>{const e=$('#l_'+o.id);cl(e,'hid',i>=s.opdN);hx(e.querySelector('.side'),s.inSmart?'<span class="ok">✓ In SMART</span>':'');e.querySelector('.pill').style.display=s.inSmart?'none':''});
 $('#oEmpty').style.display=s.opdN?'none':'';
 scrollTo('#bScroll',s.bY);
 // sheet
 const ed=$('#edit');cl(ed,'on',sh.on);
 const opd=sh.kind==='opd';tx($('#eT').firstChild,opd?'New OPD case':'New patient');tx($('#fabT'),s.tab==='o'?'New OPD case':'New patient');tx($('#eS'),opd?'HN, the day you saw them, then the diagnosis':'Fill in the bed and case label, then the diagnosis');
 $$('#eType span').forEach((e,i)=>cl(e,'on',opd?i===1:i===0));
 $('#fWard').classList.toggle('hid',opd);$('#fBedRow').style.display=opd?'none':'';$('#fTeach').classList.toggle('hid',!opd);
 $$('#eWard span').forEach(e=>cl(e,'on',e.dataset.w===sh.ward));
 const inp=(q,v,foc,ok)=>{const e=$(q);tx(e.querySelector('.val'),v);cl(e,'foc',foc);cl(e,'v-ok',ok)};
 inp('#eBed',sh.bed,sh.foc==='bed',!!sh.bed&&sh.foc!=='bed');inp('#eName',sh.name,sh.foc==='name',!!sh.name&&sh.foc!=='name');
 tx($('#fDateL'),opd?'Date seen':'Admitted');const dv=sh.date||(opd&&sh.on?'1 Dec 2026':'');inp('#eDate',dv,sh.foc==='date',!!dv);cl($('#eDate'),'empty',!dv);
 const ic=$('#ical');cl(ic,'on',sh.ical&&sh.on&&s.app==='smr');$$('#ical [data-d="1"]').forEach(e=>cl(e,'sel',sh.icald));if(sh.ical){const t=$('#eDate'),sc=$('#scr');if(t){const r=t.getBoundingClientRect(),d=sc.getBoundingClientRect(),q=realK();ic.style.top=Math.min(470,(r.bottom-d.top)/q+8)+'px'}}inp('#eHN',sh.hn,sh.foc==='hn',sh.hnOk);
 tx($('#eHNm'),sh.hnOk?'Looks right · zeros added':'');
 const pk=sh.pick,d=pk?(DXO[pk]||(pk==='gdm'?['Gestational diabetes mellitus','O24.4','OB']:['Threatened abortion','O20.0','OB'])):null;
 inp('#eDx',d?d[0]+(pk.startsWith('pe')?' (PE)':''):sh.dx,sh.foc==='dx',!!d);inp('#eIcd',d?d[1]:'',0,!!d);
 const sg=$('#eSug');cl(sg,'on',sh.sug);
 hx(sg,sh.kind==='opd'?(sh.id==='o2'?`<button data-o="ta" class="sel"><b>O20.0</b>Threatened abortion<i class="spec">OB</i></button>`:`<button data-o="gdm" class="sel"><b>O24.4</b>Gestational diabetes mellitus<i class="spec">OB</i></button>`):Object.entries(DXO).map(([k,v],i)=>`<button data-o="${k}" class="${i===0?'sel':''}"><b>${v[1]}</b>${v[0]}<i class="spec">${v[2]}</i></button>`).join(''));
 const tiles=d?[d[2]==='Med'?(d[0].startsWith('Pul')?'Circulatory':'Respiratory'):'Pregnancy, childbirth…','Other','Average']:['–','–','–'];
 ['#af1','#af2','#af3'].forEach((q,i)=>{const e=$(q);cl(e,'fill',!!d);tx(e.querySelector('b'),tiles[i])});
 inp('#eTeach',sh.teach,0,!!sh.teach);tx($('#eTeachH'),sh.teachKept?'Same teacher as your last OPD case today':'');
 $$('#eTeam span').forEach(e=>cl(e,'on',sh.team.includes(e.dataset.p)));
 tx($('#eTeamH'),opd&&sh.team.length>1?'Each person logs it to their own SMART.':'');
 cl($('#eSave'),'go',1);
 scrollTo('#eScroll',sh.y?'#'+sh.y:'');
 cl($('#npad'),'on',sh.np&&s.app==='smr');
 // keyboard
 const m=s.kb===2?1:s.kb===3?2:0;if(m!==kbMode){kbMode=m;const h=kbHTML(m);['#kr0','#kr1','#kr2','#kr3','#kr4'].forEach((q,i)=>$(q).innerHTML=h[i]);cl($('#kb'),'th',m===2)}
 cl($('#kb'),'on',s.kb>0);cl($('#acc'),'on',s.acc&&s.kb>0);
 $$('#kr4 [data-k]').forEach(e=>cl(e,'hl',s.kbHi==='123'));
 // Safari / SMART
 $('#spage').style.transform=`translateX(${s.sx?-230:0}px)`;
 cl($('#sform'),'on',s.sp==='form'&&s.app==='saf'||s.sp==='form'&&s.ap.on);
 const auto=s.ap.on||s.ap.done,ai=s.ap.act,aid=ai>=0?FILL[ai]:null,av=aid?vals(s,aid):null,an=ai>=0?s.ap.f[ai]:0;
 SF.forEach(([k],i)=>{const f=$('#f_'+k),bx=f.querySelector('.bx');
  if(k==='log'||k==='epa'){const on=auto?(k==='log'&&i<an):(k==='log'&&!!s.hv.log);cl(f.querySelector('.cb'),'on',on);tx(f.querySelector('.cb'),on?'✓':'');return}
  const v=auto?(i<an?av[k]:''):(s.hv[k]||'');const vEl=bx.querySelector('.val');
  if(vEl.textContent!==v){vEl.textContent=v;if(auto&&v&&playing&&!RM){bx.classList.remove('fl');void bx.offsetWidth;bx.classList.add('fl')}}
  cl(bx,'af1',auto&&!!v);cl(bx,'foc',s.foc===k&&!auto)});
 Object.keys(DDL).forEach(k=>{cl($('#dd_'+k),'on',s.dd===k);$$('#dd_'+k+' div').forEach(e=>cl(e,'s',!!s.hv[k]&&e.textContent===s.hv[k]))});
 ['ps','pe','cs','ce'].forEach(k=>{const c=$('#cal_'+k);cl(c,'on',s.cal===k);const nov=k==='ps'&&s.calm;cl(c,'nov',nov);tx(c.querySelector('.mt'),nov?'พฤศจิกายน 2569':'ธันวาคม 2569');const v=(s.hv[k]||'').split('/');$$('#cal_'+k+' [data-d]').forEach(e=>cl(e,'s',v.length===3&&e.dataset.d===String(+v[0])&&e.parentNode.classList.contains('m'+(+v[1]))))});
 cl($('#sToast'),'on',s.app==='saf'&&(s.sv5||(s.ap.toast&&s.ap.act===s.ap.toast-1&&!s.ap.chk&&!s.ap.done)));
 const fyT=s.fy==='end'?-1500:s.fy==='top'?0:s.fy==='save'?-Math.max(0,$('#sSave').offsetTop-320):-Math.max(0,($('#f_'+s.fy)||{offsetTop:0}).offsetTop-60);
 const autoY=auto&&ai>=0&&!s.ap.done?(s.ap.chk?-Math.max(0,$('#sSave').offsetTop-300):-Math.max(0,Math.min(an,16)*92-120)):(s.ap.done?0:null);
 $('#sfin').style.transform=`translateY(${autoY!=null&&auto?autoY:fyT}px)`;
 // autofill panel
 cl($('#apn'),'on',s.ap.on&&s.app==='saf');cl($('#apn'),'min',!!s.ap.chk);cl($('#sSave'),'ask',!!s.ap.chk&&s.app==='saf');$('#afb').style.opacity=s.ap.on?0:(s.app==='saf'&&s.cnt===2?1:0);
 tx($('#apSt'),s.ap.st);cl($('#apPv'),'on',s.ap.pv);cl($('#apBack'),'on',s.ap.back);cl($('#apOne'),'go',s.ap.gone&&!s.ap.run);
 $$('#apLs .k').forEach(e=>{const id=e.dataset.id,fi=FILL.indexOf(id),dup=fi<0;cl(e,'dup',dup&&s.ap.flag);cl(e,'gone',dup&&s.ap.gone);
  cl(e,'act',fi===ai&&!s.ap.done&&s.ap.gone);cl(e,'dn',fi>=0&&(s.ap.done||s.ap.f[fi]>=18));cl(e,'sv',fi>=0&&fi<s.ap.saved)});
 // receipt, end
 cl($('#rcpt'),'on',s.rcpt);cl($('#rcpt'),'go',s.rcpt>=1);['#rl1','#rl2','#rl3','#rl4'].forEach((q,i)=>cl($(q),'on',s.rcpt>=i+2));cl($('#asm'),'on',s.rcpt>=6);tx($('#vRa'),S.ac.taps+' '+tr('taps3'));
 const co=$('#callout');cl(co,'on',!!s.callout&&s.app==='smr');if(s.callout){const t=$(s.callout),sc=$('#scr');if(t){const r=t.getBoundingClientRect(),d=sc.getBoundingClientRect(),q=realK();co.style.left=((r.right-d.left)/q+12)+'px';co.style.top=((r.top-d.top)/q-6)+'px';tx(co,tr('dcCall'))}}
 if(LIVE){if(s.app!==pApp)au.whoosh();const fs=s.ap.f.reduce((a,b)=>a+b,0);if(fs>pF)au.note(fs);if(s.ap.saved>pS)au.chime()}pApp=s.app;pF=s.ap.f.reduce((a,b)=>a+b,0);pS=s.ap.saved;const en=$('#end');cl(en,'on',s.end>0);cl(en,'s1',s.end>=1);cl(en,'s2',s.end>=2);
 // counters
 cl($('#cnts'),'off',!s.cnt);cl($('#cA'),'off',s.cnt<2);
 setCap();camera();au.mode()}
function scrollTo(q,target){const sc=$(q);let y=0;if(target){const t=document.getElementById(target[0]==='#'?target.slice(1):target);if(t){let o=t.offsetTop,p=t.offsetParent;while(p&&p!==sc){o+=p.offsetTop;p=p.offsetParent}y=Math.max(0,o-8)}}
 const v=`translateY(${-y}px)`;if(sc.style.transform!==v)sc.style.transform=v}
function cntDL(c,t){return[['taps',c.taps],['kbs',c.kbs],['zs',c.zs],['tm',fmtT(t)]].map(([k,v])=>`<dt>${tr(k)}</dt><dd>${v}</dd>`).join('')}
const fmtT=ms=>{const s=Math.round(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function updCounters(){const ht=ci<4?0:ci===4?Math.min(el,handEnd):handEnd;const at=ci<5?0:ci===5?Math.max(0,Math.min(el,autoB)-autoA):autoB-autoA;
 hx($('#dH'),cntDL(S.hc,ht));hx($('#dA'),cntDL(S.ac,at))}

/* captions */
let capL=null,capS=null;
let LIVE=false,pApp='home',pF=0,pS=0;
function setCap(){const ffc=MODE!=='tap'&&ci===4&&el>=FF0&&el<FF1;const line=tr(S.cap),small=ffc?tr('c5ff'):tr(S.capS);
 if(line!==capL){const el=$('#capL'),old=capL||'',keep=old&&line.startsWith(old)?old.split(' ').length:0;capL=line;const w=line?line.split(' '):[];
  el.innerHTML=w.map((x,i)=>`<span class="w${i<keep||RM?' on':''}">${esc(x)}</span>`).join(' ');
  if(!RM)w.forEach((x,i)=>{if(i>=keep)setTimeout(()=>{const sp=el.children[i];if(sp)sp.classList.add('on')},40+(i-keep)*90)})}
 if(small!==capS){const el=$('#capS');capS=small;el.classList.add('h');setTimeout(()=>{if(capS===small){el.textContent=small;el.classList.remove('h')}},RM?0:200)}}
function setLang(){['hH','hA','rH','rSub','lRh','lRa','lL1','lL2','lL3','lL4','asm','e1','e2','badge'].forEach(k=>tx($('#'+k),tr(k)));tx($('#openApp'),tr('open'));tx($('#tryIt'),tr('tryIt'));tx($('#replay'),tr('replay'));tx($('#mode'),tr(MODE==='auto'?'tryMode':'auto'));$('#snd').dataset.tip='🔈 '+tr('sndTip');tx($('#xray'),tr('xray'));tx($('#xrN'),tr('xrN'));tx($('#xrG'),tr('xrG'));tx($('#showMe'),tr('showMe'));misUI(1);
 tx($('#lang'),LANG?'EN':'ไทย');document.documentElement.lang=LANG?'th':'en';capL=null;capS=null;calc();updCounters();if(S)render()}

/* camera */
let curK=1;
const realK=()=>{try{return new DOMMatrix(getComputedStyle($('#dev')).transform).a||curK}catch(e){return curK}};
function camera(){const st=$('#stage'),W=st.clientWidth,Hh=st.clientHeight,dev=$('#dev');const pad=W<500?8:24;
 const f=Math.min((W-pad*2)/414,(Hh-pad*2)/868,1.15);let k=1,x=207,y=434;
 if(S.zoom&&!RM){const t=$(S.zoom[0]);if(t){const r=t.getBoundingClientRect(),d=dev.getBoundingClientRect(),q=realK();x=(r.left+r.width/2-d.left)/q;y=(r.top+r.height/2-d.top)/q;k=S.zoom[1]}}
 if(W<600)k=1+(k-1)*.45;const K=f*k;let tx=W/2-x*K,ty=Hh/2-y*K;
 if(k===1){tx=(W-414*f)/2;ty=(Hh-868*f)/2}
 const v=`translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${K.toFixed(4)})`;if(dev.style.transform!==v){dev.style.transform=v;curK=K}
 const bx=(W-414*f)/2,by=(Hh-868*f)/2,roomR=W-(bx+414*f);const sx=roomR>330*f+30?bx+414*f+24:Math.max(8,W-330*f-8),sy=by+868*f*(roomR>330*f+30?.2:.52);$('#stk').style.transform=`translate(${sx}px,${sy}px) scale(${f})`}

/* effects */
let pkDone=0;
function rip(q,big){let t=$(q);if(tapEl&&tapEl.isConnected)t=tapEl;tapEl=null;const scr=$('#scr');if(!t||RM)return;const r=t.getBoundingClientRect(),d=scr.getBoundingClientRect();const e=document.createElement('span');e.className='rip'+(big?' big':'');const fg=document.createElement('span');fg.className='tap';t.classList.add('tapped');setTimeout(()=>t.classList.remove('tapped'),1300);
 const kk=realK();e.style.left=(r.left+r.width/2-d.left)/kk+'px';e.style.top=(r.top+r.height/2-d.top)/kk+'px';fg.style.left=e.style.left;fg.style.top=e.style.top;scr.appendChild(fg);setTimeout(()=>fg.remove(),1300);setTimeout(()=>{scr.appendChild(e);setTimeout(()=>e.remove(),1100);au.pop()},420)}
function stag(k){if(!S.ap.tags)return;const f=$('#f_'+k);if(!f)return;const b=bedOf(S,FILL[S.ap.act]);const sv=$('#sview');const r=f.getBoundingClientRect(),d=sv.getBoundingClientRect();
 const e=document.createElement('div');e.className='stag';const nm=b.w==='OPD'?'OPD '+b.t:b.w+'-'+b.bed;
 e.innerHTML=`<b>${nm}</b> · ${esc(SRC[k])}`+(k==='grp'||k==='dx'||k==='icd'?`<br>You typed “${esc(b.typed)}” → ${esc(b.dx)}`:'');
 e.style.top=Math.min(560,Math.max(4,(r.bottom-d.top)/realK()+4))+'px';sv.appendChild(e);setTimeout(()=>e.remove(),2700);au.chime()}
function roll(){}

function calc(){}

/* ================= engine ================= */
const LEAD=550;let fq=0;
// Tap mode: every finger-tap in the film becomes a gate that waits for you; so does each keyboard burst in scene 5 and Next at the end of a scene.
CH.forEach((c,i)=>{c.gates=[];c.beats.forEach(b=>{if(b[3]==='tap'&&!b.kbonly){const m=b[2].toString().match(/rip\((['"])(.+?)\1/);if(m)c.gates.push({t:b[0]-LEAD,sel:m[2],k:'tap'})}if(b.tk0)c.gates.push(Object.assign({t:b[0]-(b.tf.kind==='date'?LEAD:90),k:'type'},b.tf));if(b.xg)c.gates.push({t:b[0]-LEAD,sel:'#xray',k:'x'})});
 if(i<CH.length-1)c.gates.push({t:c.dur-1,sel:'#nextPill',k:'next'});c.gates.sort((a,b)=>a.t-b.t)});
let MODE='auto',wait=null,gi=0,miss=0,tapEl=null,showTo=-1;
// Your-turn missions: from the gate of the beat marked mN to the gate of the beat marked mNe (or the same beat)
const MIS=[[1,'m1','m1e'],[3,'m2','m2e'],[5,'m3','m3'],[5,'m4','m4e']].map(([c,a,b],n)=>{const G=CH[c].gates,ta=CH[c].beats.find(x=>x[a])[0],tb=CH[c].beats.find(x=>x[b])[0];
 const i0=G.findIndex(g=>g.t>=ta-LEAD-1),i1=G.findIndex(g=>g.t>=tb-LEAD-1);return{c,n,i0,i1,k:'mis'+(n+1)}});
let misOk=-1,misOkAt=0;
function misNow(){return MIS.find(m=>m.c===ci&&gi>=m.i0&&gi<=m.i1)}
function misUI(force){const m=MODE==='tap'?misNow():null,box=$('#mis');const okShow=misOk>=0&&performance.now()-misOkAt<2200&&MIS[misOk].c===ci;
 const cur=m||(okShow?MIS[misOk]:null);cl(box,'on',!!cur);if(!cur)return;const ok=!m&&okShow;cl(box,'ok',ok);
 const key=(ok?'ok':'')+cur.k+LANG;if(!force&&box._k===key)return;box._k=key;
 tx($('#misN'),(ok?'✓ '+tr('mDone'):tr('yt'))+' · '+(cur.n+1)+'/4');$('#misT').innerHTML=tr(cur.k);$('#showMe').disabled=showTo>=0}
function xpulse(){au.pop()}
const hhmm=t=>String(t[0]).padStart(2,'0')+':'+String(t[1]).padStart(2,'0');
function hint(){const h=$('#hint'),np=$('#nextPill'),g=wait;cl($('#xray'),'pulse',g&&g.k==='x');misUI();cl(np,'on',g&&g.k==='next');if(g&&g.k==='next')tx(np,tr('next')+' · '+hhmm(CH[ci+1].t)+'  ›');
 if(!g||g.k==='next'||g.k==='x'||g.k==='type'){cl(h,'on',0);return}
 const t=g.k==='key'?($$('#kb [data-c]').find(x=>x.dataset.c===String(g.ch).toLowerCase())||$('#kb')):$(g.sel);
 if(!t||!t.getClientRects().length){cl(h,'on',0);return}
 const r=t.getBoundingClientRect(),d=$('#scr').getBoundingClientRect(),q=realK(),x=(r.left+r.width/2-d.left)/q,y=(r.top+r.height/2-d.top)/q;
 h.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;cl(h,'on',1);cl(h,'low',y<170);cl(h,'l',x>300);cl(h,'r',x<90);tx(h.querySelector('b'),g.k==='key'?tr('hTap')+' “'+(g.ch===' '?'space':g.ch)+'”':tr('hTap'))}
function release(el){const g=wait;if(!g)return;wait=null;gi++;miss=0;const mm=MIS.find(m=>m.c===ci&&m.i1===gi-1);if(mm){misOk=MIS.indexOf(mm);misOkAt=performance.now();au.chime(1)}
 if(g.k==='next'){hint();go(ci+1);return}
 if(g.sel==='#logBtn')REAL.a0=performance.now();if(g.sel==='#apBack'&&REAL.a0){REAL.AM=performance.now()-REAL.a0;REAL.AT=S.ac.taps+1}
 if(g.k==='tap'){const g2=CH[ci].gates[gi];if(g2&&g2.k==='type'&&g2.t-el<2600)openType(g2,1)}
 if(g.k==='tap'&&el){tapEl=el;if(g.sel==='#eSug button'&&ci===1){const o=el.closest('button');UPICK=o&&o.dataset.o||''}}
 hint()}
let S=init(),ci=0,el=0,ap=0,playing=false,ended=false,last=performance.now();
function stateAt(c,t){const s=init();for(let i=0;i<c;i++)CH[i].beats.forEach(b=>b[1](s));let n=0;for(const b of CH[c].beats){if(b[0]<=t){b[1](s);n++}else break}return[s,n]}
function go(i,t=0){i=Math.max(0,Math.min(CH.length-1,i));if(i<=1&&t===0)UPICK='';[S,ap]=stateAt(i,t);ci=i;el=t;fq=CH[i].beats.filter(b=>b[0]-LEAD<=t).length;ended=false;pkDone=i===5&&t>autoA?1:0;wait=null;miss=0;showTo=-1;closeType();CH[i].gates.forEach(g=>g.done=0);if(i<=1&&t===0)TYPED={};if(i===4&&t===0){REAL.h0=0;REAL.HM=0}if(i===5&&t===0){REAL.AM=0;REAL.a0=0}gi=CH[i].gates.filter(g=>g.t<t).length;
 if(RM&&playing){CH[i].beats.forEach(b=>{if(b[0]>t)b[1](S)});ap=CH[i].beats.length}
 render();updUI();hint()}
const hm=(h,m,sx=0)=>h*3600+m*60+sx;
function updUI(){const fr=Math.min(1,el/CH[ci].dur),g=(ci+fr)/CH.length;$('#tf').style.width=g*100+'%';
 $$('.dot').forEach((d,i)=>{cl(d,'past',i<ci);cl(d,'cur',i===ci)});
 const a=hm(...CH[ci].t),b=ci<CH.length-1?Math.min(hm(...CH[ci+1].t),a+(ci===4?240:1200)):a+60;const sec=a+(b-a)*fr;const h=Math.floor(sec/3600),m=Math.floor(sec/60)%60;
 const hhmm=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');tx($('#sbt'),hhmm);
 tx($('#eb'),hhmm+(CH[ci].loc?' · '+CH[ci].loc:''));if(S.cnt)updCounters()}
function frame(now){const dt=Math.min(100,now-last);last=now;
 if(MODE==='tap'){if(ci===4&&!REAL.h0)REAL.h0=performance.now();if(ci===4&&S.frozen&&!REAL.HM){REAL.HM=performance.now()-REAL.h0;REAL.HT=S.hc.taps}}
 const ffOn=MODE!=='tap'&&ci===4&&el>=FF0&&el<FF1;cl(document.body,'ff',ffOn);
 if(playing){let nt=el+dt*(ffOn?FFX:1);if(wait)nt=el;else if(MODE==='tap'){const g=CH[ci].gates[gi];if(g&&nt>=g.t&&g.k==='type'&&g.done){g.done=0;gi++}else if(g&&nt>=g.t){if(g.k==='type'&&!(showTo>=0&&gi<=showTo)&&!typing)openType(g);if(showTo>=0&&gi<=showTo){gi++;const mm=MIS.find(m=>m.c===ci&&m.i1===gi-1);if(mm){misOk=MIS.indexOf(mm);misOkAt=performance.now();showTo=-1;au.chime(1)}}else{nt=Math.max(el,g.t-.5);wait=g;miss=0}}}el=nt;const bs=CH[ci].beats;let ch=false;while(fq<bs.length&&bs[fq][0]-LEAD<=el){const b=bs[fq++];if(b[3]==='tap'&&b[2]&&!RM)b[2]()}while(ap<bs.length&&bs[ap][0]<=el){const b=bs[ap++];b[1](S);if(b[2]&&b[3]!=='tap')b[2]();ch=true}
  if(ch){LIVE=true;render();LIVE=false}
  if(el>=CH[ci].dur){if(ci<CH.length-1)go(ci+1);else{el=CH[ci].dur;playing=false;ended=true;setPP();render()}}}
 if(wait)hint();else misUI();updUI();drawRace();au.beat(now);requestAnimationFrame(frame)}
function setPP(){cl($('#pp'),'on',playing);$('#pp').setAttribute('aria-label',playing?'Pause':'Play')}

/* ================= input ================= */
$('#pp').addEventListener('click',()=>{if(ended){ended=false;playing=true;go(0)}else playing=!playing;setPP()});
$('#snd').addEventListener('click',()=>au.toggle());
// Tap mode: taps on the phone go to the waiting gate only (the film stays in step)
$('#scr').addEventListener('click',e=>{if(MODE!=='tap')return;e.stopPropagation();e.preventDefault();const g=wait;if(!g)return;
 const near=q=>{const t=$(q);if(!t)return null;const r=t.getBoundingClientRect(),p=22*realK();return e.clientX>r.left-p&&e.clientX<r.right+p&&e.clientY>r.top-p&&e.clientY<r.bottom+p?t:null};
 const hk=()=>{const k=e.target.closest('#kb [data-c],#npad span');if(!k)return null;const want=String(g.ch).toLowerCase();const got=k.dataset.c!=null?k.dataset.c:(k.firstChild&&k.firstChild.textContent);return got===want||!$$('#kb [data-c]').some(x=>x.dataset.c===want)?k:null};
 if(g.k==='type'){openType(g,1);return}
 const hit=g.k==='key'?hk():g.k==='next'?e.target:g.k==='x'?null:(e.target.closest(g.sel)||near(g.sel));
 if(hit||miss>=2){release(hit&&g.k==='tap'?hit:null);return}
 miss++;const h=$('#hint');h.classList.remove('nudge');void h.offsetWidth;h.classList.add('nudge')},true);


let c5zIn=0;function setC5z(){if(c5zIn)return;c5zIn=1;const A=stateAt(4,handEnd-1)[0];c5zIn=0;const t=Math.round(handEnd/1000);
 T.c5z=[`${A.hc.taps} taps and ${t} seconds. For one case.`,`แตะ ${A.hc.taps} ครั้ง ${t} วินาที แค่เคสเดียว`];
 T.c5y=['Today you have nine. Every rotation, every night.','วันนี้มีเก้าเคส ทุก rotation ทุกคืน']}
// ---- scene 7: the same seven cases, on two clocks; then tonight's clock ----
let REAL={};
const mmss=ms=>{const s=Math.round(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function metrics(){
 if(REAL.HM&&REAL.AM)return{HM:REAL.HM,HT:REAL.HT,AM:REAL.AM,AT:REAL.AT,you:1};
 const A=stateAt(4,handEnd)[0],Bq=stateAt(5,CH[5].dur)[0];return{HM:handEnd,HT:A.hc.taps,AM:autoB-autoA,AT:Bq.ac.taps,you:0}}
const NB=25;  // the night before the logbook is due
function setC7(m){const h=mmss(7*m.HM),a=mmss(m.AM),ht=7*m.HT,back=Math.round(NB*(m.HM-m.AM/7)/60000);
 T.c7=[`7 cases. By hand ${h} and ${ht} taps. SMARTER ${a} and ${m.AT} taps.`,`7 เคส กรอกเอง ${h} แตะ ${ht} ครั้ง ใช้ SMARTER ${a} แตะ ${m.AT} ครั้ง`];
 T.c7s=m.you?['Your own times from this run. You still check each case before it is saved.','เวลาจริงของคุณในรอบนี้ และยังต้องตรวจทีละเคสก่อนบันทึก']:['Timed in this film. You still check each case before it is saved.','จับเวลาจากในหนังนี้ และยังต้องตรวจทีละเคสก่อนบันทึก'];
 T.c7b=[`${back} minutes back tonight. To eat, call home, rest, plan tomorrow.`,`ได้เวลาคืน ${back} นาทีในคืนนี้ ไว้กินข้าว โทรหาที่บ้าน พักผ่อน วางแผนพรุ่งนี้`];
 T.c7c=[`The night before the logbook is due: about ${NB} cases.`,`คืนก่อนส่ง logbook: ประมาณ ${NB} เคส`];
 MET=m}
let MET=null;const fill=(k,o)=>tr(k).replace(/\{(\w+)\}/g,(_,x)=>o[x]);
const clockAt=sec=>{const t=20*3600+Math.round(sec);return String(Math.floor(t/3600)).padStart(2,'0')+':'+String(Math.floor(t/60)%60).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
const pol=(r,deg)=>[100+r*Math.sin(deg*Math.PI/180),100-r*Math.cos(deg*Math.PI/180)];
function wedge(a0,a1,r){if(a1-a0<=.05)return '';if(a1-a0>=359.9)a1=a0+359.9;const p=pol(r,a0),q=pol(r,a1);return `M100 100 L${p[0]} ${p[1]} A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${q[0]} ${q[1]} Z`}
function hand(id,deg,len){const p=pol(len,deg),e=$(id);if(e){e.setAttribute('x2',p[0]);e.setAttribute('y2',p[1])}}
function setClock(k,sec,dialMin){const m=sec/60;hand('#'+k+'m',m/dialMin*360,62);hand('#'+k+'s',(sec%60)*6,78);$('#'+k+'w').setAttribute('d',wedge(0,Math.min(360,m/dialMin*360),88))}
const RACE_MS=10400*1.25;
function drawRace(){if(ci!==6||!S.rc||!MET)return;const m=MET;
 tx($('#r2T'),tr('r2T'));tx($('#r2S'),tr(m.you?'youRun':'filmRun'));tx($('#r2hT'),tr('r2H'));tx($('#r2aT'),tr('r2A'));
 $$('.r2tl').forEach(e=>tx(e,tr('taps2')));
 if(S.rc===1){const p=Math.min(1,el/RACE_MS),H=7*m.HM,A0=m.AM*1.15;
  // real time until SMARTER is done, then the by-hand side is fast-forwarded to its end
  const tau=p<.5?p/.5*A0:A0+(p-.5)/.5*(H-A0);
  const hc=Math.min(7,Math.floor(tau/m.HM)+1),hf=tau>=H?1:(tau%m.HM)/m.HM;
  setClock('kh',tau/1000,10);tx($('#r2hC'),clockAt(tau/1000));
  tx($('#r2hCase'),tau>=H?tr('done2')+' · '+mmss(H):fill('caseOf',{n:hc}));tx($('#r2hN'),String(Math.round(Math.min(tau,H)/m.HM*m.HT)));
  $$('#r2hF i').forEach((e,k)=>cl(e,'on',k<Math.floor(hf*18)));cl($('#r2hK'),'on',Math.floor(el/180)%2===0);
  cl($('#r2ff'),'on',p>=.5&&tau<H);
  const at=Math.min(tau,m.AM),fr=at/m.AM;setClock('ka',at/1000,10);tx($('#r2aC'),clockAt(at/1000));
  const nOk=Math.max(0,Math.min(7,Math.floor((fr-.1)/.8*7+.0001)));
  $$('#r2aL .qrw').forEach((e,k)=>{cl(e,'ok',k<nOk);cl(e,'now',k===nOk&&fr<1&&fr>.05)});
  tx($('#r2aN'),String(fr>=1?m.AT:fr<.03?0:Math.min(m.AT-1,2+nOk)));
  cl($('#r2aD'),'on',fr>=1);tx($('#r2aD'),tr('done2')+' · '+mmss(m.AM));tx($('#r2aChk'),tr('chk'))}
 if(S.rc===2){const H=NB*m.HM,A=NB*m.AM/7,dial=H/60000>55?120:60,t=(el-RACE_MS)/1000;
  const ease=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
  const ph=ease(t/2.6),pa=ease((t-2.8)/1.2),pg=ease((t-4.2)/1.4);
  const degH=H/60000/dial*360,degA=A/60000/dial*360;
  $('#tnH').setAttribute('d',wedge(0,degH*ph,88));$('#tnA').setAttribute('d',wedge(0,degA*pa,88));
  $('#tnG').setAttribute('d',wedge(degA,degA+(degH-degA)*pg,88));cl($('#tnH'),'dim',pg>0);
  const cur=t<2.8?H*ph:A*pa;hand('#tnm',cur/60000/dial*360,64);hand('#tnhh',(20+cur/3600000)%12*30,44);
  tx($('#tnT'),tr('eveT'));tx($('#tnClk'),clockAt(cur/1000).slice(0,5));
  tx($('#tnLh'),tr('eveH')+' '+clockAt(H/1000).slice(0,5));tx($('#tnLa'),tr('eveA')+' '+clockAt(A/1000).slice(0,5));
  const back=Math.round((H-A)/60000);tx($('#tnBk'),fill('eveBack',{t:back}));cl($('#tnBk'),'on',pg>.3);cl($('#tnClk'),'off',pg>.3);
  $$('#tnI .ic').forEach((e,k)=>{const d=degA+(degH-degA)*(k+.5)/4,pq=pol(112,d);e.style.left=(pq[0]/2)+'%';e.style.top=(pq[1]/2)+'%';cl(e,'on',t>4.6+k*.7)});
  $$('#tnI .ic b').forEach((e,k)=>tx(e,tr('ev'+k)))}}
// ---- Let me try: the typing bar (the phone's own keyboard; the drawn one is for Autoplay) ----
let typing=null;
function openType(g,force){if(MODE!=='tap')return;const bar=$('#typebar'),inp=$('#tbIn');
 if(typing!==g){typing=g;inp.type=g.kind==='date'?'date':'text';inp.inputMode=g.kind==='num'?'numeric':g.kind==='date'?'none':'text';
  inp.setAttribute('enterkeyhint','done');inp.autocapitalize='off';inp.autocomplete='off';inp.spellcheck=false;
  inp.value=g.kind==='date'?(TYPED.date||g.def):'';inp.placeholder=g.kind==='date'?'':(g.want||g.def);inp.lang=/name/.test(g.key)?'th':'en';
  tx($('#tbL'),g.lab[LANG]);tx($('#tbW'),g.want?'':(LANG?'ปล่อยว่างได้ ใช้ค่าตัวอย่าง':'Leave it empty to use the example'));cl($('#tbW'),'bad',0)}
 cl(bar,'on',1);cl(document.body,'typing',1);placeBar();try{inp.focus({preventScroll:true});if(g.kind==='date'&&inp.showPicker&&force)inp.showPicker()}catch(e){}}
function closeType(hard){typing=null;cl($('#typebar'),'on',0);cl(document.body,'typing',0);const i=$('#tbIn');if(i&&document.activeElement===i)i.blur()}
function liveType(){const g=typing;if(!g)return;const v=$('#tbIn').value;if(g.kind==='date')return;
 // show it in the demo as it is typed
 const set={bed:s=>s.sh.bed=v,an:s=>s.sh.an=v,name1:s=>s.sh.name=v,name2:s=>s.sh.name=v,name3:s=>s.sh.name=v,hn1:s=>s.sh.hn=v,hn2:s=>s.sh.hn=v,hn3:s=>s.sh.hn=v,
  dx1:s=>s.sh.dx=v,dx2:s=>s.sh.dx=v,dx3:s=>s.sh.dx=v,s_hn:s=>s.hv.hn=v,s_dx:s=>s.hv.dx=v,s_icd:s=>s.hv.icd=v,s_det:s=>s.hv.det=v}[g.key];
 if(set){set(S);if(/^s_/.test(g.key))S.hc.taps++;render()}au.key()}
function doneType(){const g=typing;if(!g)return;let v=$('#tbIn').value.trim();
 if(g.want&&v.toLowerCase()!==g.want){const w=$('#tbW');tx(w,(LANG?'ต้องพิมพ์ ':'Type ')+g.want);cl(w,'bad',1);w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake');return}
 TYPED[g.key]=v===''?g.def:v;closeType();
 if(wait===g)release(null);else g.done=1}
function placeBar(){const bar=$('#typebar');if(!bar.classList.contains('on'))return;const vv=window.visualViewport;
 if(vv&&matchMedia('(pointer:coarse)').matches){bar.style.top=(vv.offsetTop+vv.height-bar.offsetHeight-6)+'px';bar.style.bottom='auto'}else{bar.style.top='';bar.style.bottom=''}}
if(window.visualViewport){visualViewport.addEventListener('resize',placeBar);visualViewport.addEventListener('scroll',placeBar)}
$('#tbIn').addEventListener('input',liveType);
$('#tbIn').addEventListener('change',()=>{if(typing&&typing.kind==='date')doneType()});
$('#tbIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doneType()}e.stopPropagation()});
$('#tbDone').addEventListener('click',doneType);

$('#xray').addEventListener('click',()=>{if(MODE==='tap'&&wait&&wait.k==='x'){release(null);return}S.xray=S.xray?0:1;render()});
$('#showMe').addEventListener('click',()=>{const m=misNow();if(!m)return;showTo=m.i1;if(!playing){playing=true;setPP()}if(wait)release(null);misUI(1)});
$('#mode').addEventListener('click',()=>{MODE=MODE==='tap'?'auto':'tap';const on=MODE==='tap';cl(document.body,'tapmode',on);if(!on)closeType(1);cl($('#mode'),'on',on);$('#mode').setAttribute('aria-pressed',on);tx($('#mode'),tr(on?'auto':'tryMode'));
 if(!on){if(wait)release(null);if(!playing&&!ended){playing=true;setPP()}}else gi=CH[ci].gates.filter(g=>g.t<el).length;hint()});
$('#lang').addEventListener('click',()=>{LANG=1-LANG;setLang()});
$('#dots').addEventListener('click',e=>{const d=e.target.closest('.dot');if(!d)return;e.stopPropagation();if(ended){ended=false;playing=true;setPP()}go(+d.dataset.i)});
function scrub(g){g=Math.max(0,Math.min(.9999,g));const i=Math.floor(g*CH.length);go(i,(g*CH.length-i)*CH[i].dur)}
let drag=null;
$('#track').addEventListener('pointerdown',e=>{if(e.target.closest('.dot'))return;const r=$('#track').getBoundingClientRect();drag={was:playing,m:'t',r};playing=false;e.target.setPointerCapture?.(e.pointerId);scrub((e.clientX-r.left)/r.width)});
addEventListener('pointermove',e=>{if(!drag)return;if(drag.m==='t')scrub((e.clientX-drag.r.left)/drag.r.width);else scrub(drag.g+(e.clientX-drag.x)/innerWidth*.6)});
addEventListener('pointerup',()=>{if(drag){playing=drag.was;drag=null;setPP()}});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(MODE==='tap'&&wait&&(e.code==='Space'||e.key==='Enter')){e.preventDefault();release(null);return}if(e.code==='Space'){e.preventDefault();$('#pp').click()}else if(e.key==='ArrowRight')go(ci+1);else if(e.key==='ArrowLeft')go(el>1500?ci:ci-1)});
$('#eSug').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||ci!==1||!S.sh.sug)return;pickDx(S,b.dataset.o);au.chime();render()});
$('#eTeam').addEventListener('click',e=>{const b=e.target.closest('span');if(!b||ci!==2||!S.sh.on)return;const p=b.dataset.p,t=S.sh.team;S.sh.team=t.includes(p)?t.filter(x=>x!==p):t.concat(p);render()});
$('#logBtn').addEventListener('click',()=>{if(ci!==5||S.ap.tap)return;S.ap.tap=1;S.ac.taps++;pkDone=1;rip('#logBtn',1);au.whoosh();render()});
$('#b_e').addEventListener('click',e=>{if(ci!==3)return;if(e.target.closest('.warn button')&&S.dc<2){S.dc=2;au.chime();render()}});
$('#sfb').addEventListener('click',e=>{const f=e.target.closest('.sf');if(f&&ci===5&&S.ap.tags)stag(f.id.slice(2))});
$('#apLs').addEventListener('click',e=>{const k=e.target.closest('.k');if(!k||!S.ap.done)return;const fi=FILL.indexOf(k.dataset.id);if(fi>=0){S.ap.act=fi;render()}});
$('#replay').addEventListener('click',()=>{ended=false;playing=true;go(0);setPP()});
function fromHash(){const m=location.hash.match(/^#scene-([1-7])$/);return m?+m[1]-1:0}
addEventListener('hashchange',()=>{const i=fromHash();ended=false;playing=true;setPP();go(i)});
addEventListener('resize',()=>camera());

/* ================= start ================= */
calc();setLang();
const fl=['800 20px Montserrat','400 14px "IBM Plex Sans Thai"','600 14px "IBM Plex Sans Thai"','400 14px Sarabun'];let nd=0;
const ready=Promise.race([Promise.all(fl.map(f=>(document.fonts?document.fonts.load(f,'กข Ab'):Promise.resolve()).catch(()=>{}).then(()=>{nd++;$('#lbar').style.width=nd/fl.length*100+'%'}))),new Promise(r=>setTimeout(r,4500))]);
Promise.all([ready,new Promise(r=>setTimeout(r,800))]).then(()=>{$('#dev').style.transition='none';playing=true;go(fromHash());void $('#dev').offsetWidth;$('#dev').style.transition='';
 $('#load').classList.add('gone');setPP();last=performance.now();requestAnimationFrame(frame)});
