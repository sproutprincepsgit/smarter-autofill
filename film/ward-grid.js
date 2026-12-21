// 19 Dec 2026 · Reconstructed phone worksheet. All rows invented for this study.
// Shared by the homepage and the After Rounds opening.
function wardGrid(ctx,progress,film){
 const paper='#fff',ink='#1b262b',grey='#52636a',green='#187652',red='#ac4e3d',border='#d4dada',blue='#1768d4';
 const r=(x,y,w,h,co,radius=0)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,radius);ctx.fillStyle=co;ctx.fill()};
 const txt=(s,x,y,sz,col=ink,weight=480,align='center',max=1000)=>{
  ctx.font=weight+' '+sz+'px -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif';
  ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=col;ctx.fillText(s,x,y,max)
 };
 function stroke(path,col=grey,width=1.8){ctx.strokeStyle=col;ctx.lineWidth=width;ctx.lineCap=ctx.lineJoin='round';ctx.stroke(new Path2D(path))}
 const headers=['Ward','Bed','Patient Name','HN','Admission','Discharge','Status','Owner','Diagnosis'];
 const widths=[84,82,150,123,134,132,105,131,190];
 const beds=film?['03','07','08','11','16','18','21','25','27','33']:['03','07','09','11','12','14','15','17','20','24'];
 const sampleNames=['Somsri K.','Malee T.','Ratree S.','Case D','Nong A.','Case F','Case G','Case H','Case I','Case J'];
 const owners=film?['You','You','Pim','Ton','You + Mai','Pim','Fon','Mai','Ton','Fon']:['You + Ploy','You','You','Ton','You','Mai','Ton','Ploy','Mai','Ton'];
 const dx=[film?'Preterm labour':'Pre-eclampsia','GDM','Placenta previa','PROM','','GDM','PROM','Preterm labour','GDM','ANC'];
 const active=progress<.5?1:7;
 const selY=169+4*45;
 ctx.save();r(0,0,390,780,paper);
 // Sheet chrome and column references.
 stroke('M24 15L14 25L24 35M14 25H34');
 txt('Ward list',51,26,19,ink,650,'left');
 stroke('M205 24L211 18M205 24L211 30M205 24H218Q226 24 226 32M264 24L258 18M264 24L258 30M264 24H251Q243 24 243 32');
 stroke('M290 15H310V30H299L293 35V30H290Z');
 for(let k=0;k<3;k++)r(349+k*8,23,4,4,ink,2);
 r(0,50,390,1,border);r(0,51,390,31,'#f5f7f7');
 r(36,82,158,32,red,7);r(36,100,158,14,red);
 txt('ตารางรวมเคส',104,98,15,paper,600);stroke('M166 96L170 100L174 96',paper);
 ctx.save();ctx.beginPath();ctx.rect(36,50,354,630);ctx.clip();ctx.translate(36-Math.round(727*progress),0);
 let x=0;let left=0;
 widths.forEach((w,i)=>{
  const selected=active===i;
  if(selected)left=x;
  r(x,51,w,31,selected?'#c9dfff':'#f5f7f7');txt(String.fromCharCode(65+i),x+w/2,67,15,selected?blue:grey,selected?730:510);
  r(x,113,w,56,red);txt(headers[i],x+w/2-4,141,16,paper,640,'center',w-22);
  stroke('M'+(x+w-15)+' 140l3 3 3 -3','#fff',1.5);
  for(let j=0;j<11;j++){
   let y=169+j*45,bed=beds[j];
   r(x,y,w,45,j%2?'#fbf3ef':paper);
   if(bed){
    const value=[film?'10/2':'8/1',bed,film?'Case '+String.fromCharCode(65+[0,1,3,4,2,5,6,7,8,9][j]):sampleNames[j],(film?'0000':'0001')+bed+'-26',(j===4?17:13+j%4)+'/12/26','',j===4?'New':'Active',owners[j],dx[j]][i];
    if(selected&&j===4)r(x,y,w,45,'#e9f2ff');
    if(i===6)r(x+11,y+9,w-22,27,j===4?'#ffe6b2':'#dbefe5',14);
    txt(value,x+w/2,y+23,17,i===6?(j===4?'#805000':green):ink,j===4&&selected?710:470,'center',w-14);
   }
   r(x,y,w,.8,border)
  }
  r(x,51,.7,31,border);r(x,168,.8,506,border);
  x+=w;
 });
 ctx.strokeStyle=blue;ctx.lineWidth=2.4;ctx.strokeRect(left+1,selY+1,widths[active]-2,43);
 for(const [a,b] of [[left+1,selY+1],[left+widths[active]-1,selY+44]]){r(a-6,b-6,12,12,paper,6);r(a-4.5,b-4.5,9,9,blue,5)}
 ctx.restore();
 r(0,51,36,624,'#f2f5f5');r(0,selY,36,45,'#c9dfff');
 for(let j=0;j<12;j++){let y=j===0?113:169+(j-1)*45;r(0,y,36,1,border);txt(j+1,18,y+(j?23:28),14,j===5?blue:grey,j===5?710:450)}
 r(35,51,1,623,border);
 r(0,671,390,4,'#eef1f3');r(36+239*progress,671,115,4,'#9aa5b2',3);
 r(0,675,390,105,'#fafbfb');r(0,678,390,1,border);
 txt(active===1?'B6':'H6',31,700,16,blue,620);r(61,687,1,27,border);
 txt('ƒx',86,699,19,grey,510);
 txt(active===1?beds[4]:owners[4],112,700,17,ink,480,'left');
 r(0,721,390,1,border);stroke('M20 740H39M20 746H39M20 752H39');
 r(56,722,175,48,'#e5f2eb',4);txt('ตารางรวมเคส',135,747,16,green,650);stroke('M205 745l4 4 4 -4',green);
 stroke('M350 745h19M359.5 735.5v19',green,2.4);
 ctx.restore()
}
