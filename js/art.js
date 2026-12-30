/* ---------- drawing ---------- */
// pose: lean, front arm x2, back arm x2, front leg x2, back leg x2, weapon. 0 = down, + = forward
const P={
 idle:[.08,.5,1.75,.2,1.9,.42,.05,-.3,-.55,2.55],
 jump:[.15,1,2,-.4,.9,1.1,-.3,.5,-.9,2.7],
 block:[-.16,1.1,2.5,1,2.6,.5,.1,-.45,-.6,3.0],
 l0:[-.05,.1,1.9,.4,2,.4,.05,-.35,-.6,2.1], l1:[.28,1.45,1.55,-.3,.9,.75,.1,-.5,-.7,1.62],
 h0:[-.22,2.7,3.3,2.2,3.1,.35,0,-.4,-.7,4.3], h1:[.42,1.05,.95,.8,1,.9,.15,-.6,-.8,1.05],
 s0:[-.15,.2,1.5,-.9,-.3,.4,.05,-.35,-.6,2.6], s1:[.25,-.2,.8,1.5,1.6,.75,.1,-.5,-.7,2.8],
 hurt:[-.42,-.5,.5,-.6,.4,.3,.05,-.2,-.7,1.2], down:[-.1,-1,-.6,1.6,1.4,.3,.1,-.2,-.1,-.6],
 dizzy:[.2,.2,.3,.1,.2,.4,-.1,-.25,-.5,.3], tell:[-.3,2.2,3.0,1.6,2.8,.55,.1,-.45,-.7,4.0], strike:[.5,1.5,1.5,-.6,.5,1.0,.15,-.7,-.9,1.55], evade:[-.55,.9,2.3,.7,2.4,.75,.2,-.2,-.6,2.9], spin:[.1,1.5,1.55,-1.5,-1.5,.4,0,-.4,-.5,1.57],
 win:[-.06,2.9,3.1,-.4,1.2,.3,.05,-.3,-.3,3.14]};
const path=(c,p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))};
const shape=(c,p,f,w=4)=>{path(c,p);c.closePath();c.fillStyle=f;c.fill();if(w){c.strokeStyle=INK;c.lineWidth=w;c.stroke()}};
const disc=(c,x,y,r,f,w=4)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill();if(w){c.strokeStyle=INK;c.lineWidth=w;c.stroke()}};
const box=(c,x,y,w,h,f,r=4,l=4)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(l){c.strokeStyle=INK;c.lineWidth=l;c.stroke()}};
const line=(c,p,col,w)=>{path(c,p);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
const text=(c,s,x,y,z,f,al='center',big=1)=>{c.font=(big?'':'700 ')+z+'px '+(big?'"Dela Gothic One",Impact,sans-serif':'"Barlow Semi Condensed",sans-serif');c.textAlign=al;c.fillStyle=f;if(c.getTransform().a<0){c.save();c.translate(x,y);c.scale(-1,1);c.fillText(s,0,0);c.restore()}else c.fillText(s,x,y)};
function limb(c,a,b,d,w,c1,c2,bot){
 line(c,[a,b,d],INK,w+8);line(c,[a,b],c1,w);line(c,[b,d],c2,w*.9);
 // shade on the back edge, light on the front, so limbs read as round
 const o=w*.27,sh=(q,k)=>q.map(p=>[p[0]+k,p[1]]);line(c,sh([a,b,d],-o),'#2b103038',w*.36);line(c,sh([a,b,d],o),'#ffffff4d',w*.2);
 if(bot){disc(c,b[0],b[1],w*.42,'#fff6e6',3)}
}
const at=(p,a,l)=>[p[0]+Math.sin(a)*l,p[1]+Math.cos(a)*l];

function weapon(c,k,t){ // drawn along +y from the hand
 const steel='#dfe6ea',shade='#9fb0ba',wood='#8a5327';
 if(k=='axe'){line(c,[[0,-34],[0,98]],INK,14);line(c,[[0,-32],[0,96]],wood,7);
  for(const s of[1,-1]){c.beginPath();c.moveTo(s*5,64);c.quadraticCurveTo(s*22,62,s*40,42);c.quadraticCurveTo(s*56,76,s*40,112);c.quadraticCurveTo(s*22,92,s*5,90);c.closePath();c.fillStyle=s>0?steel:shade;c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();
   c.beginPath();c.moveTo(s*38,50);c.quadraticCurveTo(s*49,76,s*38,104);c.strokeStyle='#fff';c.lineWidth=4;c.stroke()}
  box(c,-8,60,16,34,'#e8b53a')}
 if(k=='sword'){shape(c,[[-10,14],[10,14],[9,116],[0,136],[-9,116]],steel);shape(c,[[-7,17],[-1,17],[-1,124],[-6,114]],shade,0);box(c,-24,6,48,11,'#e8b53a');line(c,[[0,4],[0,-18]],INK,13);line(c,[[0,4],[0,-18]],'#7a3048',6);disc(c,0,-22,7,'#e8b53a')}
 if(k=='hammer'){line(c,[[0,-36],[0,92]],INK,15);line(c,[[0,-34],[0,90]],wood,8);box(c,-36,68,72,42,shade,5);box(c,-36,68,72,16,steel,5,0);box(c,-42,64,14,50,'#6f808b');box(c,28,64,14,50,'#6f808b')}
 if(k=='flail'){line(c,[[0,-28],[0,46]],INK,14);line(c,[[0,-26],[0,44]],wood,7);const s=Math.sin(t*.12)*.25;c.save();c.translate(0,48);c.rotate(s);for(let i=0;i<5;i++)disc(c,0,6+i*9,4,'#cfd8dd',3);for(let i=0;i<8;i++){const a=i*PI/4;shape(c,[[Math.cos(a-.3)*18,72+Math.sin(a-.3)*18],[Math.cos(a)*32,72+Math.sin(a)*32],[Math.cos(a+.3)*18,72+Math.sin(a+.3)*18]],steel,3)}disc(c,0,72,20,shade);disc(c,-5,66,6,'#fff',0);c.restore()}
 if(k=='pencil'){box(c,-9,-54,18,170,'#d8232f',2);box(c,-9,-54,7,170,'#8f1420',2,0);box(c,-9,-66,18,14,'#f09ac0',3);box(c,-9,-54,18,9,'#d5d8de',0,3);shape(c,[[-9,116],[9,116],[0,146]],'#f2d3a4');shape(c,[[-3.5,134],[3.5,134],[0,146]],'#d8232f',0)}
 if(k=='halberd'){line(c,[[0,-48],[0,104]],INK,14);line(c,[[0,-46],[0,102]],'#3b4a66',7);shape(c,[[-6,100],[6,100],[0,142]],steel);shape(c,[[5,70],[34,56],[42,82],[34,108],[5,96]],steel);shape(c,[[-5,78],[-28,84],[-5,92]],shade);box(c,-7,66,14,34,'#12a5a0')}
 if(k=='scythe'){line(c,[[0,-50],[0,106]],INK,14);line(c,[[0,-48],[0,104]],wood,7);c.beginPath();c.moveTo(-8,108);c.quadraticCurveTo(52,116,78,58);c.quadraticCurveTo(44,88,-2,86);c.closePath();c.fillStyle=steel;c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();box(c,-9,82,18,28,'#e8b53a')}
 if(k=='claw'){line(c,[[0,0],[0,52]],INK,13);line(c,[[0,0],[0,50]],'#d5d8de',6);const o=Math.sin(t*.15)*4;for(const s of[1,-1]){line(c,[[0,52],[s*(24+o),70],[s*(12+o),102]],INK,13);line(c,[[0,52],[s*(24+o),70],[s*(12+o),102]],'#ff9d3c',6)}disc(c,0,52,10,'#d5d8de')}
 if(k=='gears'){for(const[x,y,q]of[[-14,42,1],[16,70,-1]]){c.save();c.translate(x,y);c.rotate(t*.12*q);for(let i=0;i<8;i++){c.rotate(PI/4);box(c,-6,18,12,14,shade,1,3)}disc(c,0,0,22,steel);disc(c,0,0,7,INK,0);c.restore()}}
 if(k=='wand'){line(c,[[0,0],[0,60],[14,100]],INK,15);line(c,[[0,0],[0,60],[14,100]],steel,8);box(c,-14,10,28,20,'#3b2218');for(let i=0;i<3;i++){const u=(t*.04+i/3)%1;c.globalAlpha=1-u;disc(c,16+Math.sin(u*6)*7,104+u*34,5+u*9,'#fff',0)}c.globalAlpha=1}
 if(k=='pen'){box(c,-11,-24,22,116,'#d8232f',5);box(c,-11,-24,8,116,'#8f1420',5,0);box(c,-13,58,26,12,'#fff6e6',2,3);shape(c,[[-11,92],[11,92],[3,124],[-3,124]],'#d5d8de');disc(c,0,126,5,'#d8232f',3)}
 if(k=='spike'){box(c,-13,-8,26,28,'#24483f');shape(c,[[-10,20],[10,20],[0,98]],'#fff6e6');line(c,[[-4,30],[5,30]],INK,3);line(c,[[-4,42],[4,42]],INK,3);line(c,[[-3,54],[3,54]],INK,3)}
 if(k=='hand'){for(let i=0;i<8;i++){c.save();c.rotate((i-3.5)*.24);line(c,[[0,16],[0,54+(i%3)*13]],INK,14);line(c,[[0,16],[0,54+(i%3)*13]],'#ffd9c2',7);c.restore()}disc(c,0,14,20,'#ffd9c2')}
 if(k=='piston'){box(c,-9,0,18,44,'#d5d8de');box(c,-30,38,60,46,'#e8482f',8);box(c,-30,38,60,15,'#ff8465',8,0)}
 if(k=='cable'){c.beginPath();c.moveTo(0,0);for(let i=1;i<=12;i++)c.lineTo(Math.sin(i*.9+t*.25)*(7),i*9);c.strokeStyle=INK;c.lineWidth=13;c.stroke();c.strokeStyle='#ffd23f';c.lineWidth=6;c.stroke();box(c,-11,104,22,24,'#fff6e6');line(c,[[-5,128],[-5,139]],INK,5);line(c,[[5,128],[5,139]],INK,5)}
 if(k=='halo'){c.beginPath();c.arc(0,66,42,.5,PI*2-.5);c.strokeStyle=INK;c.lineWidth=20;c.stroke();c.strokeStyle='#ffd23f';c.lineWidth=11;c.stroke();for(let i=0;i<5;i++){const a=1+i*1.07;shape(c,[[Math.cos(a-.12)*50,66+Math.sin(a-.12)*50],[Math.cos(a)*66,66+Math.sin(a)*66],[Math.cos(a+.12)*50,66+Math.sin(a+.12)*50]],'#ff5f3c',3)}}
}
function torso(c,d,t){ // origin at hip, up is -y
 const b=d.bulk,w=27*b;
 if(!d.bot){
  shape(c,[[-w*.8,6],[w*.78,6],[w*1.02,-62],[w*.5,-76],[-w*.6,-76],[-w,-60]],d.top);
  shape(c,[[-w*.8,4],[-w*.3,4],[-w*.45,-72],[-w*.6,-74],[-w*.96,-60]],'#2b103026',0);
  if(d.id=='carl'){shape(c,[[w*.4,-74],[w*.72,-70],[w*.8,-14],[w*.56,-4],[w*.3,-14]],'#c23b32',3);box(c,-w*.45,-52,16,18,'#e6decd',2,2);line(c,[[-w*.32,-58],[-w*.32,-46]],'#2f6aa8',4);box(c,-w*.84,-2,w*1.66,10,'#3a2430',2,3);disc(c,w*.5,3,5,'#e8b53a',2)}
  if(d.id=='june'){shape(c,[[-w*.8,6],[w*.78,6],[w*.86,-40],[-w*.7,-40]],'#30508f');line(c,[[w*.6,-40],[w*.5,-74]],'#30508f',9);line(c,[[-w*.5,-40],[-w*.4,-74]],'#30508f',9);disc(c,2,-22,6,'#ffd23f',0);disc(c,12,-12,4,'#12a5a0',0);disc(c,-9,-9,5,'#ff5f3c',0)}
  if(d.id=='dale'){c.save();path(c,[[-w*.8,6],[w*.78,6],[w*1.02,-62],[w*.5,-76],[-w*.6,-76],[-w,-60]]);c.clip();for(let i=-3;i<4;i++)line(c,[[i*14,10],[i*14,-80]],'#2b103055',5);for(let i=0;i<6;i++)line(c,[[-50,-i*14],[50,-i*14]],'#2b103055',5);c.restore();shape(c,[[-w*.86,6],[-w*.1,6],[-w*.2,-75],[-w*.6,-75],[-w,-60]],'#4a5a3a');box(c,-w*.84,-2,w*1.7,11,'#5a3a22',2,3);box(c,w*.3,-4,17,15,'#e8b53a',3,3)}
  if(d.id=='walt'){for(const s of[-.5,.45])line(c,[[w*s,-72],[w*s,0]],'#8f1420',8);shape(c,[[w*.5,-72],[w*.86,-80],[w*.86,-62]],'#1f3f6e',3);shape(c,[[w*.5,-72],[w*.2,-79],[w*.2,-63]],'#1f3f6e',3);box(c,-w*.84,-2,w*1.66,9,'#3a2430',2,3)}
  if(d.id=='dev'){shape(c,[[-w*.5,-4],[w*.6,-4],[w*.45,-28],[-w*.35,-28]],'#383070',3);text(c,'404',2,-40,18,'#8fe0c4','center',0);line(c,[[w*.3,-72],[w*.34,-50]],'#fff6e6',3);line(c,[[w*.55,-70],[w*.6,-48]],'#fff6e6',3)}
  if(d.id=='nadia'){shape(c,[[-w*.8,4],[w*.78,4],[w*1,46],[-w*1.15,46]],'#7a2440');line(c,[[w*.4,-60],[w*.4,40]],'#e8b53a',4);shape(c,[[-w*.6,-82],[w*.7,-80],[w*.8,-62],[-w*.7,-62]],'#ffd23f');shape(c,[[-w*.5,-64],[-w*.1,-64],[-w*.3,-22],[-w*.7,-26]],'#e8b53a')}
  if(d.id=='ex'&&d.tie)shape(c,[[w*.4,-74],[w*.72,-70],[w*.7,-22],[w*.4,-22]],d.tie,3);
  if(d.id=='priya'){shape(c,[[w*.2,-75],[w*.62,-73],[w*.6,-28]],'#fff6e6',3);line(c,[[w*.58,-28],[w*.55,2]],INK,3);box(c,-w*.3,-46,20,14,'#ffd23f',2,2);line(c,[[-w*.2,-39],[-w*.2+12,-39]],INK,2)}
 }else if(d.id=='ledger'){box(c,-w,-76,w*2,84,d.top,8);box(c,-w,-76,14,84,'#2b103030',8,0);box(c,-w+10,-68,w*2-20,18,'#d6f29a',3,3);text(c,'-1',-w+24,-54,14,INK,'center',0);for(let i=0;i<9;i++)box(c,-w+12+(i%3)*15,-43+(i/3|0)*14,11,10,i==8?'#ff5f3c':'#fff6e6',2,2)
 }else if(d.id=='promp'){shape(c,[[-w,8],[w,8],[w*1.15,-76],[-w*1.15,-76]],d.top);box(c,-w*.75,-64,w*1.5,48,'#fff6e6',2,3);const k=['#ff5f3c','#ffd23f','#12a5a0','#58a6e8','#e8486a','#8fcf7a'];for(let i=0;i<24;i++){c.fillStyle=k[(i*5+(t/14|0)*(i%3))%6];c.fillRect(-w*.75+3+(i%6)*(w*1.5-6)/6,-61+(i/6|0)*10.5,(w*1.5-6)/6,10.5)}
 }else if(d.id=='haul'){shape(c,[[-w,8],[w*1.15,8],[w*1.15,-34],[w*.7,-78],[-w,-78]],d.top);shape(c,[[-w*.3,-68],[w*.6,-68],[w*.98,-34],[-w*.3,-34]],'#8fd6e8',3);shape(c,[[-w*.1,-64],[w*.14,-64],[w*.02,-38],[-w*.22,-38]],'#ffffffaa',0);for(let i=0;i<4;i++)line(c,[[w*.2+i*8,-22],[w*.2+i*8,-4]],INK,4);disc(c,w*.98,-16,8,'#fff3a8',3);line(c,[[-w*.8,-78],[-w*.8,-112]],INK,14);line(c,[[-w*.8,-78],[-w*.8,-110]],'#d5d8de',7)
 }else if(d.id=='hold'){shape(c,[[-w*.8,8],[w*.8,8],[w,-60],[w*.5,-78],[-w*.5,-78],[-w,-60]],d.top);disc(c,3,-40,18,'#fff6e6',3);c.save();c.translate(3,-40);c.rotate(calm?0:t*.05);for(let i=0;i<8;i++){c.rotate(PI/4);line(c,[[0,-8],[0,-13]],i<3?INK:'#2b103040',4)}c.restore();line(c,[[-13,-10],[17,-10]],INK,3)
 }else if(d.id=='buzz'){disc(c,0,-38,w*1.45,d.top);c.beginPath();c.arc(0,-38,w*1.45,PI*.6,PI*1.45);c.strokeStyle='#2b103030';c.lineWidth=12;c.stroke();box(c,-w*.8,-56,w*1.6,32,'#c98a5a',2);line(c,[[0,-56],[0,-24]],'#f2d3a4',9);text(c,'ROOF',0,-34,13,INK,'center',0)
 }else if(d.id=='shred'){box(c,-w,-78,w*2,86,d.top,6);box(c,-w,-78,14,86,'#2b103030',6,0);box(c,-w*.75,-66,w*1.5,12,INK,2,0);for(let i=0;i<7;i++){const l=26+Math.sin(t*.12+i)*8;box(c,-w*.7+i*w*.21,-54,w*.15,l,'#fff6e6',0,2)}box(c,-w*.8,-12,w*1.6,12,'#ff5f3c',2,3)
 }else if(d.id=='perk'){box(c,-w,-78,w*2,86,d.top,12);box(c,-w,-78,14,86,'#2b103030',10,0);disc(c,w*.45,-60,10,'#fff6e6',3);line(c,[[w*.45,-60],[w*.45+Math.sin(t*.1)*6,-66]],'#d8232f',3);box(c,-w*.66,-46,w*1.3,42,'#3b2218',4,3);shape(c,[[-14,-30],[14,-30],[9,-6],[-9,-6]],'#fff6e6',3);line(c,[[0,-46],[0,-30]],'#a8602a',5)
 }else if(d.id=='redline'){box(c,-w,-80,w*2,88,d.top,2);for(let i=0;i<6;i++)line(c,[[-w*.72,-66+i*12],[w*(i%3==2?.2:.72),-66+i*12]],'#8a8494',4);c.beginPath();for(let i=0;i<9;i++)c.lineTo(-w*.7+i*w*.17,-37+(i%2)*6);c.strokeStyle='#d8232f';c.lineWidth=4;c.stroke();line(c,[[-w*.8,-54],[w*.8,-54]],'#d8232f',4)
 }else{shape(c,[[-w*.8,8],[w*.8,8],[w*1.3,-70],[w*.6,-86],[-w*.6,-86],[-w*1.3,-70]],d.top);for(let i=0;i<5;i++){box(c,-w*.72,-74+i*15,w*1.44,11,'#1b1029',2,2);for(let j=0;j<5;j++){c.fillStyle=((i*7+j*3+(t/9|0))%5)<2?'#ffd23f':'#ff5f3c';c.fillRect(-w*.6+j*13,-71+i*15,7,4)}}}
}
function head(c,d,t,mad,ow){ // origin at the neck, facing +x
 const s=d.skin;
 if(!d.bot){
  if(d.id=='priya'){c.beginPath();c.moveTo(-14,-30);c.quadraticCurveTo(-44,-6,-30+Math.sin(t*.08)*4,34);c.strokeStyle=INK;c.lineWidth=19;c.stroke();c.strokeStyle='#3b1c26';c.lineWidth=11;c.stroke()}
  if(d.id=='june'){c.beginPath();c.ellipse(-7,-26,31,33,0,0,7);c.fillStyle='#1f7fe0';c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke()}
  line(c,[[0,4],[0,-12]],INK,22);line(c,[[0,6],[0,-12]],s,14);
  c.beginPath();c.moveTo(-20,-34);c.quadraticCurveTo(-20,-56,4,-56);c.quadraticCurveTo(25,-55,24,-34);c.lineTo(29,-25);c.lineTo(23,-21);c.quadraticCurveTo(23,-4,8,-4);c.quadraticCurveTo(-16,-5,-20,-34);c.closePath();c.fillStyle=s;c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();
  const eye=()=>{if(ow){line(c,[[8,-37],[16,-31]],INK,3);line(c,[[16,-37],[8,-31]],INK,3)}else disc(c,13,-32,3.4,INK,0);line(c,[[5,-43],[20,-39]],INK,4)};
  disc(c,-8,-28,6,s,3);
  if(d.id=='carl'){shape(c,[[-21,-30],[-23,-44],[-14,-50],[-9,-38],[-13,-28]],'#8c7a6b',3);eye();c.strokeStyle=INK;c.lineWidth=3;c.strokeRect(5,-39,16,13);line(c,[[5,-34],[-8,-33]],INK,3);shape(c,[[8,-20],[27,-21],[25,-14],[9,-13]],'#8c7a6b',3);line(c,[[-2,-52],[10,-54]],'#fff9',4)}
  if(d.id=='june'){eye();c.beginPath();c.moveTo(-24,-20);c.quadraticCurveTo(-34,-62,4,-62);c.quadraticCurveTo(30,-60,26,-40);c.quadraticCurveTo(8,-42,0,-50);c.quadraticCurveTo(-8,-34,-10,-14);c.closePath();c.fillStyle='#2f9bff';c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();line(c,[[-16,-46],[-2,-56]],'#9bd4ff',5);line(c,[[13,-14],[21,-15]],INK,3);line(c,[[-22,-8],[2,-34]],INK,8);line(c,[[-21,-9],[1,-33]],'#ffd23f',4)}
  if(d.id=='dale'){shape(c,[[-20,-30],[-10,-26],[4,-22],[26,-22],[28,-6],[14,8],[-6,4],[-18,-12]],'#a8582a');eye();line(c,[[10,-13],[20,-14]],INK,4);shape(c,[[-22,-38],[-20,-58],[0,-66],[20,-58],[23,-44],[44,-40],[42,-35],[14,-37]],'#e8482f');shape(c,[[2,-63],[19,-57],[21,-43],[3,-42]],'#fff6e6',3)}
  if(d.id=='priya'){eye();c.beginPath();c.moveTo(-20,-16);c.quadraticCurveTo(-32,-62,6,-61);c.quadraticCurveTo(26,-60,24,-42);c.quadraticCurveTo(4,-46,-6,-24);c.closePath();c.fillStyle='#3b1c26';c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();c.beginPath();c.arc(0,-34,30,-2.7,-.9);c.strokeStyle='#ffd23f';c.lineWidth=5;c.stroke();disc(c,-7,-27,9,'#ffd23f',3);c.beginPath();c.moveTo(-6,-20);c.quadraticCurveTo(6,-6,24,-11);c.strokeStyle=INK;c.lineWidth=4;c.stroke();disc(c,25,-11,4,'#ffd23f',2)}
  if(d.id=='walt'){eye();shape(c,[[7,-19],[29,-20],[31,-11],[6,-11]],'#e4e0da',3);shape(c,[[-20,-28],[-22,-42],[-11,-42],[-13,-26]],'#e4e0da',3);shape(c,[[-20,-44],[-17,-70],[4,-66],[20,-71],[24,-45]],'#6b5a4a');box(c,-20,-52,44,9,'#d8232f',0,3);shape(c,[[-34,-44],[40,-45],[36,-37],[-30,-37]],'#6b5a4a')}
  if(d.id=='dev'){eye();c.strokeStyle=INK;c.lineWidth=3;c.strokeRect(5,-39,16,12);shape(c,[[-21,-30],[-28,-58],[-14,-55],[-8,-70],[2,-58],[14,-68],[16,-56],[30,-54],[24,-42],[2,-46],[-10,-30]],'#2a1a20');c.beginPath();c.arc(0,-34,31,-2.8,-.7);c.strokeStyle=INK;c.lineWidth=11;c.stroke();c.strokeStyle='#8fe0c4';c.lineWidth=5;c.stroke();disc(c,-7,-28,11,'#8fe0c4')}
  if(d.id=='nadia'){for(const[x,y,q]of[[-22,-20,14],[-27,-38,15],[-16,-54,15],[2,-60,14],[17,-54,11]])disc(c,x,y,q,'#4a2230');for(const[x,y,q]of[[-20,-22,11],[-22,-38,13],[-12,-51,13],[3,-56,10]])disc(c,x,y,q,'#4a2230',0);eye();disc(c,13,-32,8,'#ffffff30',3);disc(c,-7,-18,4,'#ffd23f',2)}
  if(d.id=='ex'){eye();if(d.hs==1){disc(c,-20,-56,11,d.hair);}if(d.hs==3)shape(c,[[-20,-50],[-4,-50],[-10,-20],[-14,6],[-28,4]],d.hair);if(d.hs==2){shape(c,[[-22,-40],[-18,-62],[14,-62],[23,-46],[40,-42],[38,-37]],d.hair)}else shape(c,[[-23,-28],[-25,-52],[-4,-62],[18,-60],[26,-44],[2,-47],[-10,-28]],d.hair)}
  return}
 line(c,[[0,8],[0,-14]],INK,18);line(c,[[0,8],[0,-14]],'#8a8f98',9);
 const E=mad?'#ff2d2d':INK;
 if(d.id=='ledger'){box(c,-28,-58,58,44,s,5);box(c,-20,-51,44,24,'#1f3a32',3,3);text(c,ow?'ERR':mad?'-999':'0.00',2,-33,16,'#d6f29a','center',0);shape(c,[[-30,-56],[-26,-68],[24,-68],[42,-54]],'#24a36f');for(let i=0;i<3;i++)line(c,[[-10+i*10,-22],[-10+i*10,-16]],INK,3)}
 if(d.id=='promp'){box(c,-32,-70,64,58,'#c98a2b',2);box(c,-24,-62,48,42,s,1,3);disc(c,-4,-46,6,'#fff',3);disc(c,14,-50,9,'#fff',3);disc(c,9,-34,5,'#fff',3);disc(c,-3,-46,2.5,E,0);disc(c,16,-50,4,E,0);disc(c,10,-34,2,E,0);c.beginPath();c.arc(-2,-34,10,.2,2.4);c.strokeStyle=INK;c.lineWidth=3;c.stroke()}
 if(d.id=='haul'){box(c,-20,-34,40,24,s,5);box(c,2,-29,22,10,mad?'#ff2d2d':'#ffd23f',3,3);const k=Math.cos(calm?0:t*.2);box(c,-14,-58,28,20,'#2d2a35',6);box(c,k*9-4,-54,8,12,'#58e0ff',2,0)}
 if(d.id=='buzz'){box(c,-26,-48,54,32,s,14);disc(c,13,-32,10,ow?'#ff2d2d':'#1f3a52');disc(c,16,-35,3,'#fff',0);line(c,[[0,-48],[0,-66]],INK,9);const q=calm?40:Math.cos(t*.8)*46;shape(c,[[-q,-70],[q,-70],[q,-64],[-q,-64]],'#6a7a8c',3)}
 if(d.id=='shred'){box(c,-30,-58,62,44,s,4);box(c,-22,-48,48,9,INK,1,0);box(c,-16,-72+Math.sin(t*.07)*3,36,28,'#fff6e6',1,3);line(c,[[-9,-62],[11,-62]],INK,3);box(c,-30,-44,62,30,s,4);disc(c,6,-32,4,E,0);disc(c,22,-32,4,E,0);line(c,[[4,-22],[24,-24]],INK,4)}
 if(d.id=='perk'){shape(c,[[-22,-14],[24,-14],[30,-58],[-28,-58]],s);shape(c,[[-23,-24],[25,-24],[28,-44],[-26,-44]],'#7a4a34',3);box(c,-32,-68,66,12,'#3b2218',4);disc(c,8,-36,4,ow?'#ff2d2d':'#fff',0);disc(c,20,-36,4,ow?'#ff2d2d':'#fff',0);line(c,[[8,-28],[20,-28]],'#fff',3)}
 if(d.id=='redline'){box(c,-30,-64,62,48,'#1f3f8f',5);box(c,-23,-57,48,34,s,2,3);text(c,ow?'???':mad?'NO.':'Aa',1,-33,22,mad?'#d8232f':INK,'center',0);if((t/20|0)%2)line(c,[[21,-50],[21,-30]],'#d8232f',3)}
 if(d.id=='hold'){c.beginPath();c.roundRect(-34,-68,70,48,14);c.fillStyle=s;c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();shape(c,[[-8,-22],[8,-22],[-10,-6]],s);line(c,[[-6,-23],[6,-23]],s,6);for(let i=0;i<3;i++)disc(c,-14+i*16,-44+(calm?0:Math.sin(t*.15-i)*4),5.5,ow?'#ff2d2d':'#2f6aa8',0);c.beginPath();c.arc(0,-46,40,-2.6,-.5);c.strokeStyle=INK;c.lineWidth=6;c.stroke();box(c,-42,-54,13,24,'#ffd23f')}
 if(d.id=='model'){const y=-44+(calm?0:Math.sin(t*.06)*4);const g=c.createRadialGradient(4,y,2,0,y,30);g.addColorStop(0,'#fff3a8');g.addColorStop(1,mad?'#ff2d2d':'#ff5f3c');disc(c,0,y,27,g);c.beginPath();c.ellipse(10,y,6,ow?2:12,0,0,7);c.fillStyle=INK;c.fill();c.beginPath();c.ellipse(0,y,42,11,-.35,0,7);c.strokeStyle=INK;c.lineWidth=8;c.stroke();c.strokeStyle='#ffd23f';c.lineWidth=4;c.stroke()}
}
function body(c,d,p,t,o={}){ // feet at the origin, facing +x
 c.lineCap='round';c.lineJoin='round';
 const TH=50,SH=50,b=d.bulk,lw=19*Math.sqrt(b);
 const legH=(a,k)=>Math.cos(a)*TH+Math.cos(k)*SH;
 const hy=-Math.max(legH(p[5],p[6]),legH(p[7],p[8]))-8,hip=[0,hy];
 const up=l=>[Math.sin(p[0])*l,hy-Math.cos(p[0])*l],sh=up(66);
 const arm=(a,k,off)=>{const s=[sh[0]+off,sh[1]+4],e=at(s,a,34),h=at(e,k,33);return[s,e,h]};
 const leg=(a,k,off,shade)=>{const s=[hip[0]+off,hip[1]],n=at(s,a,TH),f=at(n,k,SH);limb(c,s,n,f,lw,d.pants,d.pants,d.bot);
  if(d.id=='haul'){disc(c,f[0]+4,f[1]-6,15,'#2d2a35');disc(c,f[0]+4,f[1]-6,6,'#d5d8de',2)}
  else shape(c,[[f[0]-11,f[1]+8],[f[0]-11,f[1]-7],[f[0]+8,f[1]-8],[f[0]+25,f[1]+2],[f[0]+25,f[1]+8]],d.shoe)};
 const F=arm(p[1],p[2],9*b),B=arm(p[3],p[4],-11*b),fore=d.bot?d.sleeve:(d.id=='priya'?d.sleeve:d.skin);
 limb(c,...B,14*b,d.sleeve,fore,d.bot);disc(c,B[2][0],B[2][1],9*b,d.bot?'#d5d8de':d.skin);
 leg(p[7],p[8],-8*b);leg(p[5],p[6],8*b);
 c.save();c.translate(...hip);c.rotate(p[0]);torso(c,d,t);c.translate(4,-74);c.rotate(-p[0]*.5+(o.nod||0));head(c,d,t,o.mad,o.ow);c.restore();
 if(!o.unarmed){c.save();c.translate(...F[2]);c.rotate(-p[9]);weapon(c,d.weapon,t);c.restore()}
 limb(c,...F,14*b,d.sleeve,fore,d.bot);disc(c,F[2][0],F[2][1],9.5*b,d.bot?'#d5d8de':d.skin);
}
function truck(c){ // nose at the origin, trailing left
 box(c,-620,-250,400,206,'#fff6e6',4,6);box(c,-620,-120,400,30,'#e8482f',0,0);text(c,'DALE & SONS',-420,-160,44,INK);
 shape(c,[[-215,-40],[0,-40],[4,-110],[-60,-126],[-92,-218],[-215,-226]],'#e8482f',6);shape(c,[[-180,-204],[-106,-200],[-82,-130],[-180,-130]],'#8fd6e8',5);box(c,-20,-104,30,58,'#d5d8de',3,5);disc(c,-2,-62,12,'#fff3a8');line(c,[[-205,-226],[-205,-290]],INK,20);line(c,[[-205,-226],[-205,-288]],'#d5d8de',11);
 for(const x of[-70,-250,-330,-540]){disc(c,x,-30,36,'#2d2a35',6);disc(c,x,-30,15,'#d5d8de')}}
function shot(c,k,t){
 if(k=='carl'){c.lineJoin='miter';line(c,[[-12,9],[-12,-9],[12,-9],[12,9]],INK,10);line(c,[[-12,9],[-12,-9],[12,-9],[12,9]],'#eef3f5',4)}
 if(k=='june'){disc(c,0,0,17,'#2f9bff');disc(c,-18,5,8,'#2f9bff');disc(c,-31,2,5,'#2f9bff',3);disc(c,5,-6,5,'#bfe4ff',0)}
 if(k=='dale'){c.rotate(t*.2);disc(c,0,0,28,'#2d2a35');disc(c,0,0,13,'#d5d8de');for(let i=0;i<5;i++){const a=i*1.257;disc(c,Math.cos(a)*7,Math.sin(a)*7,2,INK,0)}}
 if(k=='priya'){c.rotate(t*.3);c.beginPath();c.arc(0,8,22,PI+.3,-.3);c.strokeStyle=INK;c.lineWidth=17;c.stroke();c.strokeStyle='#e8486a';c.lineWidth=9;c.stroke();box(c,-30,-2,17,15,'#e8486a');box(c,13,-2,17,15,'#e8486a')}
 if(k=='walt'){c.rotate(t*.35);box(c,-26,-11,52,22,'#f4f0e6',4);line(c,[[-18,-4],[16,-4]],INK,3);line(c,[[-18,3],[10,3]],INK,3);box(c,-5,-12,9,24,'#d8232f',1,3)}
 if(k=='dev'){c.rotate(t*.3);box(c,-34,-13,68,26,'#2f3346',4);for(let i=0;i<14;i++)box(c,-29+(i%7)*8.5,-8+(i/7|0)*9,6,6,i==9?'#ff5f3c':'#8fe0c4',1,0)}
 if(k=='nadia'){c.rotate(t*.28);box(c,-22,-28,44,56,'#7a2440',3);box(c,14,-24,7,48,'#fff6e6',0,2);box(c,-14,-16,22,12,'#e8b53a',1,2)}
 if(k=='buzz'){c.rotate(t*.1);box(c,-20,-18,40,36,'#c98a5a',2);line(c,[[0,-18],[0,18]],'#f2d3a4',8)}
 if(k=='shred')for(let i=0;i<4;i++)box(c,-32+(i%2)*12,-15+i*8,40,6,'#fff6e6',0,2);
 if(k=='perk'){disc(c,-20,3,7,'#7a4326',3);disc(c,0,0,17,'#a8602a');disc(c,5,-6,5,'#e8c39a',0)}
 if(k=='redline'){c.rotate(t*.12);for(const s of[1,-1])line(c,[[-17,-17*s],[17,17*s]],INK,19);for(const s of[1,-1])line(c,[[-17,-17*s],[17,17*s]],'#d8232f',10)}
 if(k=='ledger'){shape(c,[[-34,-11],[-20,-6],[-6,-12],[8,-6],[24,-11],[24,11],[8,14],[-6,8],[-20,14],[-34,9]],'#fff6e6');line(c,[[-22,2],[-8,0]],INK,3);line(c,[[0,2],[14,1]],'#e8482f',3)}
 if(k=='promp')for(let i=0;i<9;i++)box(c,-18+(i%3)*12,-18+(i/3|0)*12,12,12,['#ff5f3c','#ffd23f','#12a5a0','#e8486a'][(i+(t/4|0))%4],0,2);
 if(k=='haul'){shape(c,[[-18,20],[18,20],[6,-24],[-6,-24]],'#ff7a2e');shape(c,[[-12,6],[12,6],[8,-6],[-8,-6]],'#fff6e6',0);box(c,-25,18,50,8,'#ff7a2e',2)}
 if(k=='hold'){box(c,-34,-20,68,34,'#fff',10);shape(c,[[-14,13],[0,13],[-16,25]],'#fff',0);text(c,'Sorry?',0,3,18,INK,'center',0)}
 if(k=='model'){disc(c,0,0,20+Math.sin(t*.4)*2,'#ff5f3c');disc(c,0,0,10,'#fff3a8',0)}
}
function car(c){ // self-driving car, nose at the origin
 shape(c,[[-250,-40],[-250,-88],[-196,-96],[-160,-146],[-74,-146],[-36,-96],[0,-82],[2,-40]],'#f4f7f8',6);shape(c,[[-184,-98],[-156,-136],[-122,-136],[-122,-98]],'#8fd6e8',4);shape(c,[[-112,-98],[-112,-136],[-80,-136],[-52,-98]],'#8fd6e8',4);box(c,-140,-170,44,24,'#2d2a35',6,5);box(c,-126+Math.sin(tick*.3)*12,-164,12,12,'#58e0ff',2,0);disc(c,-8,-68,9,'#fff3a8');text(c,'NO DRIVER',-124,-62,24,INK);for(const x of[-54,-198]){disc(c,x,-26,28,'#2d2a35',6);disc(c,x,-26,11,'#d5d8de')}}