/* ---------- stages ----------
   Each stage has a far layer, a middle layer, a floor drawn in perspective every frame,
   and a foreground. They slide at different speeds as the camera moves. */
const stages={};
const ex=(skin,hair,top,pants,hs=0,tie)=>({id:'ex',skin,hair,top,sleeve:top,pants,shoe:'#2d2430',bulk:.95+(hs%2)*.08,hs,tie});
const EX=[ex('#f0c3a0','#6a3a24','#58a6e8','#3a3550',0,'#e8486a'),ex('#8a5636','#2a1a20','#ffd23f','#4a3f5f',1),ex('#e2ab84','#e8b53a','#e8486a','#30405f',3),ex('#b87a50','#1f1a24','#f4f0e6','#5a4a3a',0,'#12a5a0'),ex('#f2c9a8','#c23b32','#12a5a0','#3b3044',2),ex('#6f4430','#4a2230','#c79be8','#2f3a55',3),ex('#eab890','#8a8494','#8fcf7a','#4c4238',1),ex('#a5683f','#30508f','#ff8a5c','#34304a',2)];
// people and robots in the background: [who, x, what they do, walking speed]
// behind the middle layer (desks hide their legs) / in front of it
const CROWD=[
 {b:[[EX[0],130,'type'],[EX[1],410,'cheer'],[EX[5],700,'cheer'],[EX[3],985,'type']],f:[[EX[2],0,'walk',.9],[EX[6],700,'carry',-.7]]},
 {b:[],f:[[EX[2],150,'cheer'],[EX[4],300,'clap'],[EX[5],880,'cheer'],[EX[1],1060,'clap'],[EX[6],500,'walk',.6]]},
 {b:[],f:[[EX[4],430,'cheer'],[EX[7],560,'clap'],[EX[3],730,'cheer'],[EX[7],900,'walk',-.8]]},
 {b:[[EX[1],90,'type'],[EX[3],285,'cheer'],[EX[5],470,'type'],[EX[0],660,'cheer'],[EX[2],850,'type'],[EX[6],1045,'cheer']],f:[[EX[7],200,'walk',1]]},
 {b:[],f:[[BOTS[0],110,'clap'],[BOTS[2],330,'cheer'],[BOTS[7],850,'cheer'],[BOTS[1],1070,'clap'],[BOTS[3],600,'walk',.7]]},
 {b:[],f:[[EX[7],180,'cheer'],[EX[4],320,'clap'],[EX[6],960,'cheer'],[BOTS[2],500,'fly',1.6],[BOTS[2],1100,'fly',-1.1]]},
 {b:[[EX[2],720,'type'],[EX[5],880,'cheer']],f:[[EX[0],130,'cheer'],[EX[6],280,'clap'],[EX[1],500,'carry',.7],[EX[3],1080,'cheer']]},
 {b:[[EX[3],120,'type'],[EX[6],390,'cheer'],[EX[0],660,'type'],[EX[5],930,'cheer']],f:[[EX[1],300,'carry',1.3],[EX[4],900,'walk',-1.1]]},
 {b:[],f:[[EX[0],140,'clap'],[EX[2],250,'cheer'],[EX[3],370,'clap'],[EX[5],860,'cheer'],[EX[1],980,'clap'],[EX[7],1090,'cheer'],[BOTS[3],600,'walk',-.6]]}];
const FORE=['chair','easel','cone','chair','cable','vent','stool','papers','chair'];

function stage(i){if(stages[i])return stages[i];
 for(const k in stages)if(k!=0)delete stages[k]; // big bitmaps: keep the title's and the current one
 const mk=()=>{const e=document.createElement('canvas');e.width=ARENA*1.5;e.height=H*1.5;const q=e.getContext('2d');q.scale(1.5,1.5);return[e,q]};
 const[farE,farC]=mk(),[midE,midC]=mk();let c=farC,floor;const mid=()=>{c=midC};
 const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},Gr=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 const poly=(p,f)=>{path(c,p);c.closePath();c.fillStyle=f;c.fill()};
 let s=7+i*31;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const city=(y,f,lit,h)=>{for(let x=-10;x<ARENA;){const w=36+rnd()*60,k=h*(.4+rnd()*.7);R(x,y-k,w,k,f);if(lit)for(let a=8;a<w-10;a+=13)for(let b=10;b<k-8;b+=16)if(rnd()<.4)R(x+a,y-k+b,6,8,lit);x+=w+rnd()*8}};
 // a box with a lit top and a shaded side, so furniture has some depth
 const block=(x,y,w,h,f,top,d=16)=>{R(x,y,w,h,f);poly([[x,y],[x+d,y-d*.7],[x+w+d,y-d*.7],[x+w,y]],top);poly([[x+w,y],[x+w+d,y-d*.7],[x+w+d,y+h-d*.3],[x+w,y+h]],'#2b103059')};
 if(i==0||i==8){const n=i==8;R(0,0,ARENA,400,Gr(40,380,...(n?['#28306e','#a0588f']:['#ff8a4a','#ffd77a'])));disc(c,820,220,74,n?'#e8dcff':'#fff0b8',0);city(380,n?'#5b4a86':'#f08a5a',0,170);city(388,n?'#352a5c':'#c4566a','#ffd77a',130);
  mid();const w=n?'#3b4470':'#7b2f4f';R(0,0,ARENA,56,w);for(let x=0;x<ARENA;x+=200){R(x,50,13,340,w);R(x+13,50,6,340,'#2b103040');R(x+50,30,110,14,'#fff0b8')}R(0,205,ARENA,8,w);
  if(n){for(let x=30;x<ARENA;x+=300){block(x,250,96,150,'#7a82a0','#a9b0cc');for(let k=0;k<3;k++){R(x+8,260+k*46,80,38,'#939bb8');R(x+36,276+k*46,24,6,'#ffd23f')}}R(470,84,260,84,'#fff6e6');text(c,'HIRING',600,120,30,'#d8232f');text(c,'(not you)',600,150,20,INK,'center',0)}
  else{for(let x=20;x<ARENA;x+=290){block(x,322,220,78,'#3f8f92','#69bdb8');R(x+10,340,70,40,'#2f7478');R(x+96,276,70,46,INK);R(x+102,282,58,34,'#d6f29a');R(x+16,346,22,26,'#fff6e6');R(x+44,344,22,22,'#ffd23f')}R(520,84,160,72,'#fff6e6');text(c,'SYNERGY',600,114,20,w);text(c,'(now automated)',600,140,18,w,'center',0)}
  floor=n?['#4a5078','#262a4c','#ffffff18']:['#2b7a80','#1b5561','#ffffff20']}
 if(i==1){R(0,0,ARENA,400,Gr(40,330,'#6fc3e8','#d6f1f4'));for(let x=-60;x<ARENA;x+=260)poly([[x,400],[x+130,215+rnd()*50],[x+330,400]],x%520?'#69b58a':'#86c79b');city(400,'#c9e0d2',0,110);mid();
  R(0,0,ARENA,40,'#f4d9c4');R(0,325,ARENA,75,'#e9c3aa');R(0,325,ARENA,7,'#fff6e6');for(let x=0;x<ARENA;x+=300){R(x-20,0,70,400,'#f4d9c4');R(x+44,0,6,400,'#d3a78e');R(x+168,40,8,285,'#fff6e6');R(x+50,170,250,8,'#fff6e6')}
  const k=['#e8486a','#2f9bff','#ffd23f','#12a5a0'];for(let n=0;n<6;n++){const x=25+n*210,h=130+rnd()*40;c.save();c.translate(x,404);c.rotate(-.05+rnd()*.1);R(7,-h+5,96,h,'#2b103040');R(0,-h,96,h,'#8a5327');R(6,-h+6,84,h-12,'#fff6e6');disc(c,48,-h*.55,24,k[n%4],0);poly([[12,-14],[44,-h*.45],[86,-14]],k[(n+1)%4]);R(12,-h+14,40,9,k[(n+2)%4]);c.restore()}
  floor=['#b9784d','#8c5236','#2b103026']}
 if(i==2){R(0,0,ARENA,400,Gr(0,390,'#2a2466','#d8577f'));for(let n=0;n<70;n++)R(rnd()*ARENA,rnd()*200,2.5,2.5,'#fff6e6');disc(c,250,92,34,'#ffe9b0',0);disc(c,264,84,30,'#3a2a70',0);poly([[0,398],[0,320],[190,250],[360,330],[560,262],[760,336],[980,240],[1200,320],[1200,398]],'#6b3576');mid();
  block(350,120,500,46,'#e8482f','#ff8465',22);R(350,150,500,16,'#fff6e6');for(const x of[400,790]){R(x,166,22,232,'#d5d8de');R(x+14,166,8,232,'#9a93a8')}poly([[370,166],[850,166],[930,398],[290,398]],'#fff3a81c');text(c,'LAST CHANCE FUEL',600,147,26,'#fff6e6');for(const x of[490,670]){block(x,290,56,108,'#ffd23f','#ffe98c',14);R(x+8,300,40,28,INK);text(c,'9.99',x+28,321,17,'#d6f29a','center',0)}
  floor=['#4b3a5e','#2c2140','#ffffff1c']}
 if(i==3){R(0,0,ARENA,400,Gr(0,400,'#1f8f9a','#7fd0c4'));R(0,0,ARENA,34,'#17616e');for(let x=60;x<ARENA;x+=230)R(x,34,120,10,'#f4fff0');R(400,74,400,130,INK);text(c,'CALLS WAITING',600,112,26,'#ffd23f');text(c,'4,812',600,178,62,'#ff5f3c');R(80,90,210,96,'#fff6e6');text(c,'Smile!',185,130,28,'#e8486a');text(c,'They can hear it',185,162,21,INK,'center',0);R(920,90,210,96,'#fff6e6');text(c,'Days since a',1025,122,21,INK,'center',0);text(c,'human: 41',1025,160,28,'#e8486a');
  for(let x=20;x<ARENA;x+=133){R(x,262,105,49,'#c97a6a');R(x,262,105,6,'#ffd0a0');R(x+31,232,43,30,INK);R(x+35,236,35,22,'#9fe8e0')}
  mid();for(let x=10;x<ARENA;x+=190){block(x,330,146,70,'#e88a5a','#ffd0a0');R(x+44,282,62,44,INK);R(x+50,288,50,32,'#9fe8e0')}
  floor=['#356b86','#234a66','#ffffff20']}
 if(i==4){R(0,0,ARENA,400,Gr(0,400,'#4a1238','#c2304a'));const rack=(x,y,w,h,f)=>{R(x,y-h,w,h,f);R(x,y-h,w,6,'#ff5f3c');for(let a=0;a<h-26;a+=16){R(x+8,y-h+16+a,w-16,10,'#00000040');for(let b=0;b<4;b++)if(rnd()<.6)R(x+14+b*14,y-h+19+a,7,4,rnd()<.5?'#ffd23f':'#ff7a5c')}};
  for(let x=0;x<ARENA;x+=92)rack(x,400,74,270,'#6a1f46');mid();for(let x=-40;x<ARENA;x+=270){rack(x,402,122,340,'#2b1030');poly([[x+122,62],[x+146,48],[x+146,392],[x+122,402]],'#1a081e')}
  for(let n=0;n<7;n++){c.lineWidth=6;c.beginPath();c.moveTo(n*200-40,0);c.quadraticCurveTo(n*200+60,90+rnd()*60,n*200+170,0);c.strokeStyle=n%2?'#ffd23f':'#12a5a0';c.stroke()}floor=['#5a1c40','#2b0c26','#ff5f3c55']}
 if(i==5){R(0,0,ARENA,400,Gr(0,400,'#2f8fd8','#ffe0b0'));disc(c,300,130,52,'#fff6d6',0);city(400,'#a9b8d8',0,250);city(400,'#7488b8','#fff0b8',170);mid();
  R(0,352,ARENA,50,'#b8604a');R(0,344,ARENA,12,'#e08a6a');for(let x=0;x<ARENA;x+=44)R(x,366+(x/44%2)*14,40,3,'#8f4636');for(const x of[90,760]){block(x,268,120,90,'#9aa4b4','#c9d0da',22);disc(c,x+60,312,32,'#5a6474',0)}R(1010,150,16,200,'#5a3a30');R(1110,150,16,200,'#5a3a30');block(990,120,150,96,'#8a5327','#b0743c',18);for(let n=0;n<4;n++)R(990,134+n*22,150,3,'#5a3a22');floor=['#8c7a86','#5b4c5e','#ffffff1f']}
 if(i==6){R(0,0,ARENA,400,'#e9b98a');for(let y=0;y<400;y+=26)for(let x=(y/26%2)*26;x<ARENA;x+=52)R(x,y,49,23,'#e2ab78');R(80,70,300,200,Gr(70,270,'#8fd0e8','#e8f4e8'));R(80,70,300,8,'#5a3022');R(226,70,8,200,'#5a3022');R(80,262,300,10,'#5a3022');mid();
  R(560,60,440,130,'#3b2218');text(c,'TODAY',780,96,28,'#ffd23f');text(c,'Coffee, some restrictions 9.50',780,130,21,'#fff6e6','center',0);text(c,'Human smile: unavailable',780,162,21,'#fff6e6','center',0);block(540,318,470,84,'#7a3f2a','#d9a066',24);for(let x=556;x<990;x+=62)R(x,336,46,52,'#6a3422');block(590,262,70,54,'#c9ced6','#f0f3f6',12);for(let n=0;n<4;n++)R(936,304-n*9,28,8,'#fff6e6');for(const x of[60,220,1090]){R(x+36,350,8,50,INK);R(x,344,80,9,'#7a3f2a')}for(const x of[200,480,900]){R(x,0,4,56,INK);poly([[x-30,84],[x-14,52],[x+18,52],[x+34,84]],'#c8452f')}floor=['#c79a6a','#8a5f3e','#2b103030']}
 if(i==7){R(0,0,ARENA,400,Gr(0,400,'#46618c','#c5cfc6'));for(let x=0;x<ARENA;x+=170){R(x+10,60,140,150,'#dfe9e4');R(x+76,60,8,150,'#46618c');R(x+10,130,140,7,'#46618c')}mid();
  R(330,40,540,120,'#f4f0e6');text(c,'THE DAILY HUMAN',600,86,42,INK);line(c,[[360,100],[840,100]],INK,3);text(c,'Robots "fine", say robots',600,134,27,'#d8232f','center',0);for(let x=10;x<ARENA;x+=270){block(x,328,200,74,'#8a6a4a','#b8946a',20);R(x+20,286,56,38,'#3c4a44');R(x+26,274,44,16,'#f4f0e6');for(let n=0;n<5;n++)R(x+118+(n%2)*4,320-n*7,58,6,'#f4f0e6')}floor=['#6a7a78','#3f4c55','#ffffff20']}
 return stages[i]={far:farE,mid:midE,floor}}

const walkPose=(q,s)=>{q[5]=s*.62+.05;q[7]=-s*.62+.05;q[6]=s*.5-.2;q[8]=-s*.5-.2;return q};
function drawCrowd(c,l,cam,f){for(const[d,x0,a,v]of l){let x=x0,y=402,face=x0<600?1:-1;const u=tick+x0*7,s=Math.sin(u*.09),p=[...P.idle],hop=calm?0:Math.abs(Math.sin(u*.22))*(G.hype||0)*.5;
  if(v){x=((x0+tick*v)%1500+1500)%1500-150;face=Math.sign(v);if(a!='fly')walkPose(p,Math.sin(u*Math.abs(v)*.09))}
  if(a=='cheer'||hop>4&&!v){p[1]=2.5+s*.3;p[2]=2.8+s*.2;p[3]=2.4-s*.3;p[4]=2.9-s*.2;y-=Math.max(0,s)*7}
  if(a=='clap'){const k=Math.max(0,Math.sin(u*.3))*.35;p[1]=1.1;p[2]=1.9+k;p[3]=1;p[4]=2.1-k}
  if(a=='type'){p[0]=.2;p[1]=.9+s*.05;p[2]=1.5+Math.sin(u*.6)*.12;p[3]=.8;p[4]=1.5-Math.sin(u*.6)*.12}
  if(a=='carry'){p[1]=.9;p[2]=1.6;p[3]=.8;p[4]=1.6}
  if(a=='fly'){y=190+s*14;p[1]=.2;p[2]=.4}
  x+=(cam-600)*(1-f);if(x<cam-VW/2-60||x>cam+VW/2+60)continue;
  c.save();c.translate(x,y-hop);c.scale(face*.6,.6);if(a!='fly'){c.beginPath();c.ellipse(0,6+hop,46,8,0,0,7);c.fillStyle='#2b103040';c.fill()}body(c,d,p,u,{unarmed:1});if(a=='carry'||a=='fly')box(c,18,a=='fly'?0:-150,60,46,'#c98a5a',2);c.restore()}}
function floorDraw(c,st,cam,oy){const[a,b,l]=st.floor,g=c.createLinearGradient(0,398,0,540);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-200,398,1600,144+oy);const d=cam-600;c.strokeStyle=l;c.lineWidth=3;c.beginPath();for(let k=-16;k<=16;k++){c.moveTo(600+k*70+d*.15,398);c.lineTo(600+k*158-d*.42,540+oy);}c.stroke();c.fillStyle=l;for(const y of[410,430,462,508])c.fillRect(-200,y,1600,3);
 const h=c.createLinearGradient(0,398,0,414);h.addColorStop(0,'#2b103059');h.addColorStop(1,'#2b103000');c.fillStyle=h;c.fillRect(-200,398,1600,16)}
function paintStage(c,i,cam,oy=0){const st=stage(i),d=cam-600,cr=CROWD[i];
 if(oy>0)c.drawImage(st.far,0,0,st.far.width,2,d*.6,-oy-20,ARENA,oy+22);
 c.drawImage(st.far,d*.6,0,ARENA,H);
 if(i==2){const x=(tick*3)%2600-300;c.save();c.translate(x+d*.4,398);c.scale(.3,.3);truck(c);c.restore()}
 if(i==5)for(let n=0;n<3;n++){const x=(tick*.35+n*520)%1560-180,y=70+n*42;c.fillStyle='#ffffffb0';for(const[a,b,r]of[[0,0,24],[28,-10,30],[60,0,22]]){c.beginPath();c.arc(x+a,y+b,r,0,7);c.fill()}}
 drawCrowd(c,cr.b,cam,.8);
 if(oy>0)c.drawImage(st.mid,0,0,st.mid.width,2,d*.2,-oy-20,ARENA,oy+22);
 c.drawImage(st.mid,d*.2,0,ARENA,H);
 if(i==4&&!calm){c.fillStyle='#ffd23f';for(let n=0;n<14;n++){const u=(tick*.012+n/14)%1;c.fillRect(((n*257)%1200)+d*.2,400-u*340,4,14)}}
 if(i==3){c.fillStyle=(tick/30|0)%2?'#ff5f3c':'#7a2440';c.beginPath();c.arc(420+d*.6,94,8,0,7);c.fill()}
 floorDraw(c,st,cam,Math.max(0,oy)+4);drawCrowd(c,cr.f,cam,.86);
 // a little air between the crowd and the fight
 c.fillStyle='#2b103024';c.fillRect(-200,-Math.max(0,oy)-20,1600,FLOOR-28+Math.max(0,oy))}
function foreground(c,i,cam){const k=FORE[i],d=cam-600;for(const x0 of[60,1130]){const x=x0+(x0<600?-60:60)-d*.6;c.save();c.translate(x,556);c.fillStyle=c.strokeStyle='#1b0a20';c.lineCap='round';
  if(k=='chair'||k=='stool'){c.beginPath();c.roundRect(-46,k=='chair'?-130:-70,92,k=='chair'?84:20,14);c.fill();c.fillRect(-7,-60,14,60);c.fillRect(-52,-36,104,16)}
  if(k=='easel'){c.fillRect(-50,-110,100,84);c.lineWidth=12;c.beginPath();c.moveTo(-30,-30);c.lineTo(-46,10);c.moveTo(30,-30);c.lineTo(46,10);c.stroke()}
  if(k=='cone'){c.beginPath();c.moveTo(-12,-100);c.lineTo(12,-100);c.lineTo(38,0);c.lineTo(-38,0);c.fill();c.fillRect(-56,-14,112,20)}
  if(k=='cable'){c.lineWidth=20;c.beginPath();c.moveTo(-110,0);c.quadraticCurveTo(-20,-110,40,-30);c.quadraticCurveTo(70,10,120,-50);c.stroke()}
  if(k=='vent'){c.fillRect(-60,-70,120,80);c.beginPath();c.arc(0,-70,46,PI,0);c.fill()}
  if(k=='papers')for(let n=0;n<5;n++)c.fillRect(-54+(n%2)*12,-22-n*20,96,17);
  c.restore()}}
