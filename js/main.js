/* ---------- drawing the match ---------- */
const touch=()=>document.body.classList.contains('touch');
function banner(c,s,y,z=56,f='#ffd23f'){const m=G.cam;c.save();const k=Math.min(z,(VW-50)/(s.length*.72));c.font=k+'px "Dela Gothic One",Impact,sans-serif';c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=k*.28;c.strokeText(s,m,y);c.fillStyle=f;c.fillText(s,m,y);c.restore()}
function say(c,s,x,y){c.font='700 22px "Barlow Semi Condensed",sans-serif';const L=[''];for(const w of s.split(' ')){if(c.measureText(L[L.length-1]+w).width>210)L.push('');L[L.length-1]+=w+' '}const w=Math.max(...L.map(q=>c.measureText(q.trim()).width))+30,h=L.length*26+18;x=Math.max(G.cam-VW/2+w/2+10,Math.min(G.cam+VW/2-w/2-10,x));box(c,x-w/2,y-h,w,h,'#fff6e6',6);L.forEach((q,i)=>text(c,q.trim(),x,y-h+30+i*26,22,INK,'center',0))}
const burst=(c,x,y,r,f,n=10)=>{const p=[];for(let i=0;i<n*2;i++){const a=i*PI/n+tick*.02,q=i%2?r*.55:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}shape(c,p,f,5)};
function fighter(c,f){const s=f.st;c.beginPath();c.ellipse(f.x-10,FLOOR+10,Math.max(24,66+f.y*.15),12,0,0,7);c.fillStyle='#2b103066';c.fill();
 if(s=='quake'&&f.t>=18&&f.t<34){const r=(f.t-17)*15;c.beginPath();c.ellipse(f.x,FLOOR+8,r,r*.16,0,0,7);c.strokeStyle='#fff6e6';c.lineWidth=12*(1-(f.t-18)/16)+2;c.stroke()}
 if(s=='tell'){const hot=f.left<=22;burst(c,f.x-f.face*14,FLOOR-140,hot?150:110+Math.sin(f.t*.3)*8,hot?'#ff2d2d':'#ffd23f',hot?14:10)}
 if(s=='blink'&&f.t<12)c.globalAlpha=calm?1:Math.abs(f.t-9)/9;
 c.save();c.translate(f.x+(f.flash&&!calm?(f.flash%2?4:-4):0),FLOOR+f.y);c.scale((s=='spin'&&(f.t/5|0)%2?-1:1)*f.face*(f.d.size||1),f.d.size||1);if(Math.abs(f.rot)>.01){c.translate(0,-22*Math.sin(-f.rot));c.rotate(f.rot)}
 if(s=='rush'&&f.t<26)for(let i=0;i<5;i++)line(c,[[-60,-40-i*42],[-130-(i%2)*50,-40-i*42]],'#ffffffb0',7);
 body(c,f.d,f.pose,tick,{mad:f.hp<f.max*.35||s=='tell',ow:['hurt','fall','down','dizzy','stun'].includes(s),unarmed:s=='dizzy'});
 const M=MOVES[s];
 if((s=='heavy'&&f.t>=M.w-2&&f.t<M.w+7)||(f.air&&f.airT>4&&f.airT<13)||s=='strike'&&f.t<8){c.beginPath();c.arc(18,-150,132,-2,.75);c.arc(10,-150,96,.6,-1.8,true);c.closePath();c.fillStyle=s=='strike'?'#ff5f3cc0':'#ffffffb0';c.fill()}
 if(s=='spin'){c.beginPath();c.ellipse(0,-128,f.d.reach,26,0,0,7);c.strokeStyle='#ffffffb0';c.lineWidth=12;c.stroke()}
 if(s=='light'&&f.t>=M.w-1&&f.t<M.w+4)shape(c,[[60,-160],[f.d.reach+18,-150],[60,-138]],'#ffffffb0',0);
 c.restore();c.globalAlpha=1;
 if(f.slow)for(let i=0;i<4;i++)disc(c,f.x-24+i*16,FLOOR+f.y-60-(i%2)*50,8,'#2f9bff',3);
 if(s=='dizzy'||s=='stun')for(let i=0;i<3;i++){const a=tick*.09+i*2.1;c.save();c.translate(f.x+Math.cos(a)*44,FLOOR-248+Math.sin(a)*10);c.rotate(a);box(c,-8,-8,16,16,'#ffd23f',2,3);disc(c,0,0,3,INK,0);c.restore()}}
function hud(c){const L=G.cam-VW/2,R=G.cam+VW/2,w=Math.min(420,VW/2-54);
 for(const[f,s]of[[A,1],[B,-1]]){const x=s>0?L+18:R-18,bar=(p,col,y,h)=>{c.fillStyle=col;const q=w*Math.max(0,p);c.fillRect(s>0?x+w-q:x-w,y,q,h)};
  c.fillStyle=INK;c.fillRect(s>0?x-5:x-w-5,15,w+10,36);bar(1,'#5b3560',20,26);bar(f.show/f.max,'#fff6e6',20,26);bar(f.hp/f.max,f.hp/f.max<.3?'#ff5f3c':s>0?'#ffd23f':'#3fd0c4',20,26);bar(f.hp/f.max,'#ffffff40',20,7);
  const mw=w*.6,m=mw*f.meter/100,full=f.meter>=100;c.fillStyle=INK;c.fillRect(s>0?x-5:x-mw-5,50,mw+10,17);c.fillStyle=full?((tick/8|0)%2?'#ff5f3c':'#ffd23f'):f.meter>=COST.rush?'#fff6e6':'#a87bad';c.fillRect(s>0?x:x-m,53,m,10);
  c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=7;c.font='22px "Dela Gothic One",Impact,sans-serif';c.textAlign=s>0?'left':'right';c.strokeText(f.d.name,x,92);c.fillStyle='#fff6e6';c.fillText(f.d.name,x,92);
  for(let i=0;i<2;i++)disc(c,x+s*(w-10-i*24),64,8,f.wins>i?'#ffd23f':'#5b3560',3)}
 box(c,G.cam-31,12,62,46,INK,4,0);text(c,G.clock,G.cam,46,30,G.clock<11?'#ff5f3c':'#fff6e6')}
function render(){const W=cv.width,ch=cv.height,c=X;VW=Math.max(520,Math.min(1000,W*H/ch));const z=W/VW;
 c.setTransform(1,0,0,1,0,0);c.fillStyle=INK;c.fillRect(0,0,W,ch);if(G.mode=='menu'||!A){cover(c,W);return}
 // tall screens centre the scene, short ones trim the ceiling
 const gap=ch-H*z,oy=gap>0?gap/2:gap,sh=calm?0:G.shake;G.cam=Math.max(VW/2,Math.min(ARENA-VW/2,G.cam));
 const zoom=G.mode=='fin'&&!calm?1+ease(0,24)*.06:1,fx=G.cam,fy=FLOOR;
 c.setTransform(z*zoom,0,0,z*zoom,W/2-fx*z*zoom+(Math.random()-.5)*sh*z,oy+fy*z*(1-zoom)+(Math.random()-.5)*sh*z);
 paintStage(c,B.d.stg,G.cam,Math.max(0,oy/z));
 if(G.mode=='fin'){c.fillStyle='#2b103073';c.fillRect(-200,-600,1600,1800);const F=FIN[G.K.d.id];if(!F.front)F.d(c,G.t,G.V.x,G.V,G.K);fighter(c,G.K);if(F.front)F.d(c,G.t,G.V.x,G.V,G.K)}
 else{if(G.freeze){c.fillStyle='#2b1030c0';c.fillRect(-200,-600,1600,1800);burst(c,G.star.x,FLOOR-140,230,G.star.cpu?'#ff5f3c':'#ffd23f',16)}const up=f=>MOVES[f.st]||f==G.star&&G.freeze||f.st=='strike';(up(B)?[A,B]:[B,A]).forEach(f=>fighter(c,f))}
 for(const s of G.shots)if(!(s.wait>0)){c.save();c.translate(s.x,s.y);c.scale(s.vx<0&&s.k!='hold'?-1:1,1);c.lineCap='round';shot(c,s.k,s.t);c.restore()}
 for(const b of G.bits){c.save();c.translate(b.x,b.y);c.rotate(b.r);if(b.k==0){c.beginPath();for(let i=0;i<6;i++)c.lineTo(Math.cos(i*PI/3)*8,Math.sin(i*PI/3)*8);c.closePath();c.fillStyle='#d5d8de';c.fill();c.strokeStyle=INK;c.lineWidth=2.5;c.stroke();disc(c,0,0,3,INK,0)}else if(b.k==1)box(c,-3,-9,6,18,'#ffd23f',1,2.5);else if(b.k==2)box(c,-6,-6,12,12,'#58a6e8',1,2.5);else if(b.k==3)box(c,-7,-9,14,18,'#fff6e6',0,2.5);else disc(c,0,0,5,'#7a4a2a',2.5);c.restore()}
 if(oy<=20)foreground(c,B.d.stg,G.cam);
 for(const p of G.pops){const x=Math.max(G.cam-VW/2+90,Math.min(G.cam+VW/2-90,p.x));c.globalAlpha=Math.min(1,p.l/12);c.lineJoin='round';c.font=p.z+'px "Dela Gothic One",Impact,sans-serif';c.textAlign='center';c.strokeStyle=INK;c.lineWidth=9;c.strokeText(p.s,x,p.y);c.fillStyle=p.c;c.fillText(p.s,x,p.y);c.globalAlpha=1}
 if(G.mode=='intro'&&G.round==1){if(G.t<75)say(c,B.d.say,B.x,FLOOR-262);else if(G.t<145)say(c,A.d.say,A.x,FLOOR-262)}
 c.setTransform(z,0,0,z,W/2-G.cam*z,Math.max(0,oy));hud(c);
 const top=oy<0?-30:0,one=G.round==1;
 if(G.mode=='intro'&&(!one||G.t>=145))banner(c,G.t<(one?160:62)?'Round '+G.round:'Fight!',240+top,76);
 if(G.mode=='fight'){if(G.t<30)banner(c,'Fight!',240+top,76);if(G.freeze)banner(c,SP[G.star.d.id].super.n,190+top,60,G.star.cpu?'#ff5f3c':'#ffd23f');
  else if(G.coach&&G.rung<2&&B.st=='tell')banner(c,B.left<=22?'Block!':'Wait for red...',150+top,B.left<=22?48:32,B.left<=22?'#ff5f3c':'#fff6e6')}
 if(G.mode=='finish'){if(G.K==A){banner(c,'Terminate its contract!',160+top,50,'#ff5f3c');banner(c,touch()?'Tap Throw':'Press L',208+top,30,'#fff6e6')}else banner(c,'About your position...',160+top,46,'#ff5f3c')}
 if(G.mode=='fin'&&G.t>186){c.globalAlpha=ease(186,198);banner(c,FIN[G.K.d.id].n,140+top,56,G.K==A?'#ffd23f':'#ff5f3c');c.globalAlpha=1}
 if(G.mode=='ko'&&G.t>14)banner(c,G.V==B?'Shut down':'Laid off',240+top,72,G.V==B?'#ffd23f':'#ff5f3c');
 $('blk').classList.toggle('hot',G.mode=='fight'&&B.st=='tell'&&B.left<=22)}
function cover(c,W){const S=cv.height/H,vw=W/S,k=Math.max(1,vw/1100);c.setTransform(S*k,0,0,S*k,W/2-600*S*k,cv.height-H*S*k);const keep=VW;VW=1200;paintStage(c,0,600+(calm?0:Math.sin(tick*.006)*50));VW=keep;
 const tall=vw<620,z=tall?Math.min(1,vw/300):1.55,gap=tall?vw*.25:150;c.setTransform(S,0,0,S,0,0);const cx=tall?vw/2:vw*.66,b=calm?0:Math.sin(tick*.05)*.05,y=tall?465:520;
 for(const[d,x,s,p]of[[BOTS[0],cx+gap,-1,[-.3,1.9,2.4,-.5,.6,.3,.1,-.5,-.8,2.6]],[ROSTER[0],cx-gap,1,[.2+b,2.5+b,2.6+b,2,2.3,.75,.05,-.6,-.75,3.0+b*2]]]){c.beginPath();c.ellipse(x,y+10,80*z,13*z,0,0,7);c.fillStyle='#2b103066';c.fill();c.save();c.translate(x,y);c.scale(s*z,z);body(c,d,p,tick,{ow:d.bot});c.restore()}}
function portrait(el,d,full,o={}){const r=el.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);if(!r.width)return;el.width=r.width*q;el.height=r.height*q;const c=el.getContext('2d'),s=full?Math.min(el.height/(o.tall||265),el.width/250):Math.min(el.height/180,el.width/190);c.translate(el.width/2-(full?(o.lead||-18)*s:26*s),full?el.height-14*q:el.height+95*s);c.scale(full&&!o.right?-s:s,s);body(c,d,o.pose||P.idle,o.t||20,{ow:o.ow,unarmed:o.ow});
 if(o.dark){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.fillStyle=INK;c.fillRect(0,0,el.width,el.height)}}

const faceoff=()=>{portrait($('me'),ROSTER[G.pick],1,{right:1,lead:30,tall:300});portrait($('foe'),BOTS[G.rung],1,{tall:300})};

/* ---------- menus ---------- */
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('sevpkg-'+k));localStorage.setItem('sevpkg-'+k,JSON.stringify(v))}catch{return null}};
const U={w:0,f:0,b:0,p:0,...store('un')},free=d=>!d.ok||d.ok(U);
function show(id){for(const s of document.querySelectorAll('.screen'))s.classList.toggle('on',s.id==id);document.body.classList.toggle('play',!id);$('corner').style.display=id?'none':'flex';size();if(id)$({title:saved()?'resume':'start',select:'pick',next:'fight',end:'e1',cont:'c1'}[id]).focus({preventScroll:true})}
const moves=d=>{const m=SP[d.id],t=touch(),k=(a,b)=>t?a:b;return'<dl class="mv">'+[['Dodge',k('Tap Block on the red flash','Tap S on the red flash')],['Combo',k('Jab, Jab, Swing','J, J, K')],[d.sname||'Throw',k('Throw','L')],[m.rush.n,k('Forward twice, Jab','Forward twice, J')],[m.power.n,k('Hold Block, Swing','Hold S, press K')],[m.super.n,k('Full meter: hold Block, Throw','Full meter: hold S, press L')]].map(q=>`<div><dt>${q[0]}</dt><dd>${q[1]}</dd></div>`).join('')+'</dl>'};
function toSelect(){G.mode='menu';if(!free(ROSTER[G.pick]))G.pick=0;const r=saved();$('replaces').hidden=!r;if(r)$('replaces').textContent='A new run replaces your saved one against '+BOTS[r.rung].name+'.';show('select');cards()}
const draws=()=>$('cards').querySelectorAll('canvas').forEach((e,i)=>portrait(e,ROSTER[i],0,{dark:!free(ROSTER[i])}));
function cards(){$('cards').innerHTML=ROSTER.map((d,i)=>free(d)?`<button style="--c:${d.card}" aria-pressed="${i==G.pick}"><canvas></canvas><h3>${d.name}</h3><span>${d.job}</span><span><b>${d.wname}.</b> ${d.sname}.</span></button>`:`<button class="lock" style="--c:${d.card}" disabled><canvas></canvas><h3>Locked</h3><span>${d.lock}</span></button>`).join('');draws();
 $('cards').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{G.pick=i;store('pick',i);$('cards').querySelectorAll('button').forEach((q,j)=>q.setAttribute('aria-pressed',j==i));sfx.staple()});
 $('diff').innerHTML=LV.map((l,i)=>`<button aria-pressed="${i==G.lv}">${l.n}</button>`).join('');$('diff').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{G.lv=i;store('lv',i);$('diff').querySelectorAll('button').forEach((q,j)=>q.setAttribute('aria-pressed',j==i))})}
function toNext(news){G.mode='menu';const d=BOTS[G.rung];$('ladder').innerHTML=BOTS.map((b,i)=>`<li class="${i<G.rung?'done':i==G.rung?'now':''}">${b.name}</li>`).join('');$('fname').textContent=d.name;$('fjob').textContent=d.job;$('fsay').textContent='“'+d.say+'”';$('fhint').textContent=d.hint;$('news').textContent=news||'';$('news').hidden=!news;$('mv').innerHTML=moves(ROSTER[G.pick]);show('next');$('next').scrollTop=0;faceoff()}
let e1,e2;
function endScreen(h,p,a,fa,b,fb,m=''){$('eh').textContent=h;$('ep').textContent=p;$('em').innerHTML=m;$('e1').textContent=a;$('e2').textContent=b;e1=fa;e2=fb;show('end')}
/* ---------- the saved run ---------- */
// Written when a run starts, a match starts, you are first hit, a match is decided and on each tick of the continue countdown.
const keep=x=>store('run',{pick:G.pick,lv:G.lv,rung:G.rung,con:G.continues,...x});
const drop=()=>{G.ended=1;store('run',null)};
function saved(){const r=store('run'),int=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;return r&&int(r.pick,ROSTER.length)&&free(ROSTER[r.pick])&&int(r.lv,LV.length)&&int(r.rung,BOTS.length)&&int(r.con,1e6)&&(r.down===undefined||int(r.down,11)&&r.down>0)?r:null}
// Once you have been hit, leaving the match costs a continue, so reloading cannot buy a free retry.
function struck(){if(!G.hurt){G.hurt=1;keep({hurt:1})}}
// The result counts the moment the last round ends, not after the finisher.
function decided(won){G.was=ROSTER.map(free);if(!won)return keep({down:10});const last=G.rung==BOTS.length-1;U.w++;if(last){U.b++;if(!G.continues)U.p++}store('un',U);last?drop():keep({rung:G.rung+1})}
function resume(penalty){const r=saved();if(!r)return toTitle();G.pick=r.pick;G.lv=r.lv;G.rung=r.rung;G.continues=r.con;G.ended=0;
 if(r.down){A=mk(ROSTER[G.pick],420,1,0);B=mk(BOTS[G.rung],780,-1,1);return countdown(r.down)}
 const walked=penalty&&r.hurt;if(walked)G.continues++;keep();toNext(walked?'You left mid-fight. That counts as a continue.':'')}
function countdown(n){G.mode='cont';G.left=n;keep({down:n});$('cq').textContent=B.d.name+' has your desk.';show('cont');count(n)}
function done(){const won=G.K==A;G.mode='over';if(won){const was=G.was,last=G.rung==BOTS.length-1;if(G.finished){U.f++;store('un',U)}const nw=ROSTER.filter((d,i)=>free(d)&&!was[i]).map(d=>d.name),news=nw.length?nw.join(' and ')+' unlocked':'';
   if(last)endScreen('You got your job back',A.d.name+' cleared all nine robots with '+(G.continues?G.continues+(G.continues==1?' continue':' continues'):'no continues')+'. '+(news?news+'.':'HR has been notified.'),'Play again',()=>{G.rung=G.continues=0;toSelect()},'Title',toTitle);else{G.rung++;toNext(news)}}
 else countdown(10)}
const count=n=>{$('num').textContent=n;tone(n<4?660:440,.16,'square',.09)};
function contTick(ms){const was=Math.ceil(G.left);G.left-=ms/1000;const n=Math.ceil(G.left);tick++;if(n!=was&&n>0){count(n);keep({down:n})}const p=[...P.dizzy];p[0]+=Math.sin(tick*.06)*.2;portrait($('sad'),A.d,1,{right:1,ow:1,pose:p,t:tick});if(G.left<=0){drop();sfx.sad();G.mode='over';endScreen('Position eliminated',B.d.name+' thanks you for your years of service.','Start over',()=>{G.rung=G.continues=0;toSelect()},'Title',toTitle)}}
function titleButtons(){const r=saved();$('resume').hidden=!r;$('start').textContent=r?'New run':'Clock in';$('start').className=r?'alt':'go';
 if(r)$('where').textContent=ROSTER[r.pick].name+' vs '+BOTS[r.rung].name+', robot '+(r.rung+1)+' of '+BOTS.length+', '+LV[r.lv].n}
function toTitle(){G.mode='menu';G.rung=G.continues=0;titleButtons();show('title')}
function setPause(p){paused=p;clearIn();if(p)endScreen('On break',(touch()?'':'A D move, W jump, S block. J jab, K swing, L throw. ')+(G.hurt&&A.wins<2&&B.wins<2?'Your run is saved, but quitting this fight now counts as a continue.':'Your run is saved.'),'Back to work',()=>{setPause(false);show(null)},'Quit',()=>{paused=false;toTitle()},moves(A.d));else show(null)}

/* ---------- wiring ---------- */
const wake=()=>{try{AC=AC||new AudioContext();AC.resume()}catch{}};
const toggleMute=()=>{mute=!mute;store('mute',mute);$('mute').textContent=mute?'Sound off':'Sound on'};
addEventListener('pointerdown',e=>{wake();if(e.pointerType=='touch')document.body.classList.add('touch')});
addEventListener('keydown',e=>{wake();if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.code=='KeyM')return toggleMute();
 if((e.code=='KeyP'||e.code=='Escape')&&playing())return paused?e1():setPause(true);
 if(playing()&&!paused&&MAP[e.code]){e.preventDefault();if(!e.repeat)press(MAP[e.code]);document.body.classList.remove('touch')}});
addEventListener('keyup',e=>MAP[e.code]&&rel(MAP[e.code]));
addEventListener('blur',()=>{clearIn();if(playing()&&!paused)setPause(true)});
document.querySelectorAll('#pad button').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(b.dataset.k)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>rel(b.dataset.k);b.oncontextmenu=e=>e.preventDefault()});
if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
$('mute').onclick=e=>{toggleMute();e.target.blur()};$('pause').onclick=e=>{e.target.blur();if(playing())setPause(true)};
$('start').onclick=()=>{sfx.bell();toSelect()};$('resume').onclick=()=>{sfx.bell();resume(true)};$('pick').onclick=()=>{G.rung=G.continues=G.ended=0;keep();toNext()};$('fight').onclick=newMatch;$('e1').onclick=()=>e1();$('e2').onclick=()=>e2();
$('c1').onclick=()=>{G.continues++;sfx.bell();newMatch()};$('c2').onclick=()=>{G.left=0};
G.pick=ROSTER[store('pick')]?store('pick'):0;G.lv=LV[store('lv')??1]?store('lv')??1:1;if(store('mute'))toggleMute();
function size(){const r=$('view').getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*q),h=Math.round(r.height*q);if(w&&h&&(cv.width!=w||cv.height!=h)){cv.width=w;cv.height=h}}
const ro=new ResizeObserver(()=>{size();if($('select').classList.contains('on'))draws();if($('next').classList.contains('on'))faceoff()});ro.observe($('view'));
let last=0,acc=0;
function loop(n){requestAnimationFrame(loop);const ms=Math.min(60,n-last);last=n;acc+=ms;while(acc>=1000/60){acc-=1000/60;if(G.mode=='menu')tick++;else if(playing()&&!paused)step()}if(G.mode=='cont')contTick(ms);music();if(cv.width&&!['over','cont'].includes(G.mode)&&!paused&&(G.mode!='menu'||$('title').classList.contains('on')))render()}
const boot=d=>{if(d&&ROSTER[d.pick]&&BOTS[d.rung]){G.pick=d.pick;G.lv=d.lv;G.rung=d.rung;G.continues=d.con||0;if(d.on)saved()?resume(false):toNext()}titleButtons();size();requestAnimationFrame(loop)};
window.claude?.hot?.snapshot(()=>({pick:G.pick,rung:G.rung,lv:G.lv,con:G.continues,on:!G.ended&&(G.mode!='menu'||$('next').classList.contains('on'))}));
$('corner').style.display='none';document.fonts?.ready.then(()=>{for(const k in stages)delete stages[k]});
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
