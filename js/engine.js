/* ---------- input ---------- */
const MAP={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyW:'up',ArrowUp:'up',KeyS:'block',ArrowDown:'block',KeyJ:'light',KeyK:'heavy',KeyL:'special',Space:'up'};
const held={},buf={};let steps=[];
const press=k=>{if(!held[k]){buf[k]=9;if(k=='left'||k=='right')steps=[...steps.slice(-3),[k,tick]];if(k=='block'&&A&&tick-(A.lastTap||-99)>26){A.lastTap=tick;A.tap=17}}held[k]=1},rel=k=>{held[k]=0};
const clearIn=()=>{for(const k in held)held[k]=0;for(const k in buf)buf[k]=0;steps=[]};
const dashed=k=>{const n=steps.length;return n>1&&steps[n-1][0]==k&&steps[n-2][0]==k&&tick-steps[n-1][1]<24&&tick-steps[n-2][1]<46};

/* ---------- state ---------- */
// modes: menu, intro, fight, ko, finish (loser is dizzy), fin (finisher playing), cont, over
const G={mode:'menu',rung:0,pick:0,lv:1,t:0,round:1,shots:[],bits:[],pops:[],shake:0,stop:0,cam:ARENA/2,clock:60,freeze:0,hype:0,continues:0,coach:1};
let paused=false,A,B,tick=0;
const playing=()=>!['menu','over','cont'].includes(G.mode);
const mk=(d,x,face,cpu)=>({d,x,y:0,vx:0,vy:0,face,cpu,hp:d.hp,max:d.hp,show:d.hp,meter:40,st:'idle',t:0,hit:0,pose:[...P.idle],wins:0,combo:0,comboT:0,slow:0,flash:0,rot:0,in:{},think:0,reel:0,tap:0,cd:170});
const MOVES={light:{w:6,a:4,r:9,dmg:6,rng:0,p:['l0','l1']},heavy:{w:15,a:5,r:19,dmg:14,rng:14,p:['h0','h1']},special:{w:11,a:2,r:17,p:['s0','s1']}};
const set=(f,s)=>{f.st=s;f.t=0;f.hit=0};
const open=f=>!['fall','down','rise','evade'].includes(f.st);
const pitch=()=>LV[G.lv].a*(.78+G.rung*.065);
function newMatch(){A=mk(ROSTER[G.pick],420,1,0);B=mk(BOTS[G.rung],780,-1,1);G.round=1;G.finished=G.hurt=G.ended=0;keep();newRound();show(null)}
function newRound(){for(const[f,x,s]of[[A,430,1],[B,770,-1]]){Object.assign(f,{x,y:0,vx:0,vy:0,face:s,hp:f.max,show:f.max,meter:Math.max(40,f.meter),slow:0,rot:0,combo:0,reel:0,in:{},cd:170,air:0});set(f,'idle')}G.shots=[];G.bits=[];G.pops=[];G.clock=60;G.mode='intro';G.t=0;G.cam=600;G.stop=G.freeze=0;clearIn()}
function sparks(x,y,n,bot,p=1){for(let i=0;i<n;i++)G.bits.push({x,y,vx:(Math.random()-.5)*13*p,vy:-Math.random()*10*p-1,r:Math.random()*6,k:bot?(i%3):3+(i%2),l:38+Math.random()*30})}
const pop=(s,x,y,c='#ffd23f',z=30)=>G.pops.push({s,x,y,c,z,l:46});

/* ---------- hits ---------- */
function hurt(f,o,dmg,kb,flat,mx,big){
 const guard=f.st=='block'&&f.y>=0&&f.face==-Math.sign(f.x-o.x||1);
 dmg*=o.d.pow*(o.cpu?LV[G.lv].d:1);
 const winding=f.st=='tell'||f.st=='strike';let stunned=f.st=='stun';
 if(guard){f.hp-=dmg*(big?.4:.15);f.vx=-f.face*kb*.8;sfx.block();sparks(mx,FLOOR-140,4,1,.6);G.stop=3;f.meter=Math.min(100,f.meter+5)}
 else if(winding&&!(o.st=='heavy'&&f.st=='tell'&&f.left<=22)){f.hp-=dmg*.4;f.flash=5;o.meter=Math.min(100,o.meter+5);sfx.clang();sparks(mx,FLOOR-145,4,1);G.stop=3} // armored while winding up
 else{if(winding){dmg*=1.6;flat=1;pop('Counter!',f.x,FLOOR-290,'#ff5f3c',36)}else if(stunned)dmg*=1.35;
  o.combo=o.comboT>0?o.combo+1:1;o.comboT=45;dmg*=Math.max(.5,1-.1*(o.combo-1));f.hp-=dmg;f.vx=(Math.sign(f.x-o.x)||1)*kb*(stunned&&!flat?.3:1);f.flash=6;o.meter=Math.min(100,o.meter+12);f.meter=Math.min(100,f.meter+7);
  sparks(mx,FLOOR-145,flat?18:9,f.d.bot,flat?1.3:1);flat?(sfx.smash(),G.shake=12,G.hype=40):(sfx.hit(),f.d.bot&&sfx.clang(),G.shake=5);G.stop=flat?8:4;
  if(flat){f.vy=-8;f.y=-1;set(f,'fall')}else if(!stunned)set(f,'hurt');
  if(o.combo>1&&!o.cpu)pop(o.combo+' hits',f.x,FLOOR-270);else if(flat&&!winding)pop(['Clocked!','Denied!','Overruled!','Outsourced!'][Math.random()*4|0],f.x,FLOOR-262,o.cpu?'#fff6e6':'#ffd23f')}
 if(!f.cpu)struck();
 if(f.hp<=0){if(guard)f.hp=1;else ko(f,o)}
}
function ko(f,o){f.hp=0;o.wins++;G.t=0;G.shots=[];G.hype=60;G.V=f;G.K=o;
 if(o.wins==2){decided(o==A);G.mode='finish';set(f,'dizzy');f.vy=0;f.y=0;f.air=0;if(o.st!='idle'&&o.y>=0)set(o,'idle');clearIn();sfx.bell()}
 else{G.mode='ko';G.shake=16;G.stop=14;f.vy=-10;f.y=-1;set(f,'fall')}}
const SHOT={carl:{v:13,dmg:4,n:3},june:{v:8,dmg:8,vy:-5,g:.28,slow:1},dale:{v:6.5,dmg:12,low:1,flat:1},priya:{v:11,dmg:8,reel:1},walt:{v:10,dmg:9},dev:{v:9,dmg:9,wob:.6},nadia:{v:8,dmg:10,vy:-6,g:.32},ledger:{v:8,dmg:7},promp:{v:6,dmg:7,wob:1},buzz:{v:7,dmg:8,vy:-7,g:.34},shred:{v:8.5,dmg:6,n:2},haul:{v:7,dmg:9,vy:-7,g:.36},perk:{v:8,dmg:7,vy:-3,g:.16},redline:{v:8.5,dmg:8},hold:{v:7.5,dmg:7,reel:1},model:{v:9,dmg:8,n:2}};
const shoot=(f,x,y,vx,vy,s,wait,g=0)=>G.shots.push({k:f.d.id,o:f,x,y,vx,vy,g,s,t:0,wait});
function fire(f){const m=f.face,S=SHOT[f.d.id];for(let i=0;i<(S.n||1);i++)shoot(f,f.x+m*50,S.low?FLOOR-28:FLOOR+f.y-132,m*S.v*(1-i*.13),S.vy||0,S,i*6,S.g||0);f.d.id=='carl'?sfx.staple():sfx.throw()}
function command(f){const c=f.in.cmd;f.in.cmd=0;if(!c||f.meter<COST[c])return false;const m=SP[f.d.id][c];f.meter-=COST[c];set(f,c=='super'?'super':m.t);f.mv=m;
 if(c=='super'){G.freeze=calm?20:42;G.star=f;sfx.super()}else{pop(m.n,f.x,FLOOR-288,f.cpu?'#fff6e6':'#ffd23f',26);sfx.big()}return true}

/* ---------- one fighter, one frame ---------- */
function act(f,o){const i=f.in;f.t++;const D=Math.abs(o.x-f.x),mid=(f.x+o.x)/2;
 if(f.flash)f.flash--;if(f.tap)f.tap--;if(f.comboT&&--f.comboT==0)f.combo=0;if(f.slow)f.slow--;f.meter=Math.min(100,f.meter+.11);f.show+=(f.hp-f.show)*.08;
 const M=MOVES[f.st],s=f.st,free=s=='idle'||s=='walk'||s=='block',sp=f.d.speed*(f.slow?.5:1),end=n=>{if(f.t>n&&f.y>=0)set(f,'idle')};
 if(free&&f.y>=0){f.face=o.x>=f.x?1:-1;
  if(i.cmd&&command(f));
  else if(i.special&&f.meter>=COST.special){f.meter-=COST.special;i.special=0;set(f,'special')}
  else if(i.heavy){i.heavy=0;set(f,'heavy');sfx.big()}
  else if(i.light){i.light=0;set(f,'light');sfx.swing()}
  else if(i.up){i.up=0;f.vy=-14.5;f.y=-.1;f.vx=((i.right?1:0)-(i.left?1:0))*sp*1.25;set(f,'jump')}
  else if(i.block){if(s!='block')set(f,'block');f.vx*=.6}
  else{const m=(i.right?1:0)-(i.left?1:0);if(m){f.vx=m*sp*(m==f.face?1:.8);if(s!='walk')set(f,'walk')}else{f.vx*=.6;if(s!='idle')set(f,'idle')}}
 }else if(s=='jump'){if((i.heavy||i.light)&&!f.air){f.air=1;f.airT=0;i.heavy=i.light=0;sfx.big()}
  if(f.air){f.airT++;if(f.airT==9&&D<f.d.reach+22&&open(o)){f.face=o.x>=f.x?1:-1;hurt(o,f,10,8,0,mid)}}
 }else if(M&&s!='special'){if(f.t<M.w)f.vx=f.face*(s=='heavy'?1.6:1.2);else f.vx*=.7;
  if(f.t>=M.w&&f.t<M.w+M.a&&!f.hit&&open(o)&&(o.x-f.x)*f.face>-20&&D<f.d.reach+M.rng&&o.y>-105){f.hit=1;hurt(o,f,M.dmg,s=='heavy'?11:5,s=='heavy',f.x+f.face*Math.min(95,D*.7))}
  if(f.st=='light'&&f.hit&&f.t>M.w+2){if(i.cmd&&command(f));else if(i.heavy){i.heavy=0;set(f,'heavy');sfx.big()}else if(i.light&&f.combo<4){i.light=0;set(f,'light');sfx.swing()}else if(i.special&&f.meter>=COST.special){f.meter-=COST.special;i.special=0;set(f,'special')}}
  if(f.st==s&&f.t>M.w+M.a+M.r)set(f,'idle')
 }else if(s=='special'){f.vx*=.7;if(f.t==M.w)fire(f);if(f.t>M.w+M.a+M.r)set(f,'idle')}
 /* special moves */
 else if(s=='rush'){f.vx=f.t<26?f.face*13:f.vx*.7;if(!f.hit&&f.t<30&&D<104&&open(o)&&(o.x-f.x)*f.face>-10){f.hit=1;f.t=26;hurt(o,f,12,9,1,mid)}end(38)}
 else if(s=='blink'){f.vx=0;if(f.t==9){sparks(f.x,FLOOR-100,6,f.d.bot);f.x=Math.max(60,Math.min(ARENA-60,o.x+f.face*92));f.face=o.x>=f.x?1:-1;sfx.throw()}if(f.t==17&&open(o)&&Math.abs(o.x-f.x)<150)hurt(o,f,11,7,0,mid);end(34)}
 else if(s=='spin'){f.vx=f.face*3.4;if(f.t%6==0)sfx.swing();if([10,20,30].includes(f.t)&&open(o)&&D<f.d.reach+16){if(f.mv.pull)o.vx-=Math.sign(o.x-f.x)*4;hurt(o,f,f.t==30?7:5,f.t==30?10:2,f.t==30,mid)}end(42)}
 else if(s=='leap'){if(f.t==1){f.vy=-14;f.y=-.1;f.vx=f.face*Math.min(9,D/38)}if(f.t>4&&f.y>=0&&!f.hit){f.hit=1;f.vx=0;f.t=60;G.shake=14;sfx.stamp();sparks(f.x,FLOOR-8,12,f.d.bot);if(open(o)&&D<140&&o.y>-60){hurt(o,f,14,9,1,mid);if(f.mv.slow)o.slow=140}}if(f.hit)end(80)}
 else if(s=='quake'){f.vx*=.6;if(f.t==18){f.ring=1;G.shake=16;sfx.stamp();sfx.smash();sparks(f.x+f.face*60,FLOOR-6,12,f.d.bot);if(open(o)&&D<235&&o.y>-28)hurt(o,f,13,7,1,mid)}end(46)}
 else if(s=='super'){f.vx*=.6;if(f.t==8){const k=f.mv.k,S={v:9,dmg:4.5,slow:SHOT[f.d.id].slow},m=f.face;for(let n=0;n<9;n++)k=='rain'?shoot(f,o.x-m*70+(n*83%190)-60,-30,m*1.6,10.5,S,n*7):k=='roll'?n<4&&shoot(f,f.x+m*50,FLOOR-28,m*(8+n),0,{...S,dmg:9,flat:n==3},n*15):shoot(f,f.x+m*50,FLOOR-85-(n*37%90),m*12,0,S,n*6)}if(f.t>8&&f.t%7==0&&f.t<64)sfx.throw();end(70)}
 /* robot patterns: wind up, flash red, strike. Read the rhythm and block late. */
 else if(s=='tell'){const T=Math.round(f.d.tell[f.pi]*LV[G.lv].tm);f.left=T-f.t;f.face=o.x>=f.x?1:-1;f.vx=D>120&&f.left>5?f.face*3.6:0;if(f.t==1)sfx.tick();if(f.left==22)sfx.tell();
  if(f.left<=0){sfx.big();set(f,'strike');if(D<195&&o.y>-70&&open(o)){
    if(o.tap&&o.y>=0&&['idle','walk','block'].includes(o.st)){set(o,'evade');o.tap=0;o.lastTap=-99;o.meter=Math.min(100,o.meter+12);f.good++;sfx.dodge();pop(f.good<f.d.tell.length?'Dodged!':'Wide open!',o.x,FLOOR-275,'#3fd0c4',34);if(!o.cpu)G.coach=0}
    else{f.good=-9;hurt(o,f,16,10,1,mid,1)}}}}
 else if(s=='strike'){f.vx=f.t<5?f.face*5:f.vx*.6;if(f.t>13){if(++f.pi<f.d.tell.length&&f.good>-5)set(f,'tell');else set(f,f.good>=f.d.tell.length?'stun':'tired')}}
 else if(s=='tired')f.vx*=.6,end(24);
 else if(s=='stun'){f.vx*=.7;end(105)}
 else if(s=='evade'){f.vx=f.t<7?-f.face*2.5:0;end(15)}
 else if(s=='hurt'){f.vx*=.86;end(17)}
 else if(s=='down'){f.vx*=.8;if(f.t>26&&f.hp>0)set(f,'rise')}
 else if(s=='rise')end(14);
 else if(s=='dizzy'||s=='win')f.vx*=.7;
 if(f.reel>0){f.reel--;const g=o.x-f.x;if(Math.abs(g)>100)f.vx=Math.sign(g)*13;else f.reel=0}
 f.x+=f.vx;
 if(f.y<0||f.vy<0){f.vy+=.72;f.y+=f.vy;if(f.y>=0){f.y=0;f.vy=0;f.air=0;if(f.st=='fall'){set(f,'down');sfx.stamp();G.shake=Math.max(G.shake,6);sparks(f.x,FLOOR-10,5,f.d.bot,.6)}else if(f.st=='jump')set(f,'idle')}}
}

/* ---------- robot brain ---------- */
function cpu(f,o){const a=pitch(),i=f.in,D=Math.abs(o.x-f.x),fwd=o.x>f.x?'right':'left',bk=o.x>f.x?'left':'right',free=['idle','walk','block'].includes(f.st);
 f.cd--;if(!free&&f.st!='light')return;
 if(f.cd<0&&free&&f.y>=0&&D<380&&open(o)){f.cd=430-G.rung*14+Math.random()*120;f.pi=0;f.good=0;f.guard=0;f.in={};set(f,'tell');return}
 const inc=G.shots.some(s=>s.o==o&&Math.abs(s.x-f.x)<150&&(f.x-s.x)*s.vx>0);
 if((MOVES[o.st]&&o.st!='special'&&o.t==3&&D<o.d.reach+40||inc&&f.think%9==0)&&Math.random()<a*.5){i.block=1;f.guard=20}
 if(f.guard>0){if(--f.guard==0)i.block=0;return}
 if(--f.think>0)return;f.think=Math.max(7,(28-a*13)*(.6+Math.random()*.8)|0);
 i.left=i.right=i.block=i.light=i.heavy=i.special=i.up=i.cmd=0;const r=Math.random(),near=D<f.d.reach-6;
 if(f.meter>=100&&G.rung>2&&r<.3)i.cmd='super';
 else if(near){if(r<.1*a&&f.meter>=COST.power)i.cmd='power';else if(r<.34*a+.08)i.light=1;else if(r<.55*a+.12)i.heavy=1;else if(r<.8)i[bk]=1;else i.block=1}
 else{if(D>190&&f.meter>=COST.rush&&r<.09*a)i.cmd='rush';else if(f.meter>=COST.special&&D>220&&r<.27*a)i.special=1;else if(r<.33*a)i.up=i[fwd]=1;else if(r<.84)i[fwd]=1;else if(r<.92)i[bk]=1}
 if(!MOVES[o.st]&&f.st=='light'&&f.hit&&Math.random()<a*.6)i.heavy=1}

function pose(f){let q=P[f.st]||P.idle,k=.28;const M=MOVES[f.st],s=f.st;
 if(M){q=P[M.p[f.t<M.w-2?0:1]];k=f.t<M.w-2?.36:.62}
 else if(s=='walk'){q=[...P.idle];const u=Math.sin(f.t*.21)*f.face*Math.sign(f.vx||1);q[5]=u*.62+.05;q[6]=u*.5-.2-Math.max(0,Math.cos(f.t*.21))*.5;q[7]=-u*.62+.05;q[8]=-u*.5-.2-Math.max(0,-Math.cos(f.t*.21))*.5;k=.4}
 else if(s=='idle'){q=[...P.idle];const u=Math.sin(tick*.08+(f.cpu?2:0));q[0]+=u*.03;q[2]+=u*.08;q[9]+=u*.05;q[5]+=u*.03}
 else if(s=='jump'&&f.air){q=f.airT<5?P.h0:P.h1;k=.5}
 else if(s=='tell'){q=[...P.tell];const u=Math.sin(f.t*(f.left<=22?.9:.3))*.07;q[0]+=u;q[9]+=u*2;k=.2}
 else if(s=='strike')k=.6;
 else if(s=='rush'){q=f.t<26?P.l1:P.h1;k=.5}
 else if(s=='blink'){q=f.t<14?P.l0:P.l1;k=.6}
 else if(s=='leap'){q=f.hit?P.h1:P.h0;k=.45}
 else if(s=='quake'){q=f.t<15?P.h0:P.h1;k=.5}
 else if(s=='super'){q=f.t<8||G.freeze?P.win:P.s1;k=.4}
 else if(s=='tired')q=P.hurt;
 else if(s=='fall')q=P.hurt;else if(s=='rise')q=P.block;
 else if(s=='dizzy'||s=='stun'){q=[...P.dizzy];q[0]+=Math.sin(tick*.07)*.22}
 for(let i=0;i<10;i++)f.pose[i]+=(q[i]-f.pose[i])*k;
 const tr=s=='fall'||s=='down'?-PI/2:0;f.rot+=(tr-f.rot)*(s=='rise'?.25:.16)}

/* ---------- one frame of everything ---------- */
function startFin(){G.finished=1;const{V,K}=G,m=K==A?1:-1;clearIn();V.x=Math.max(400,Math.min(800,V.x));K.x=V.x-m*175;K.face=m;V.face=-m;A.vx=B.vx=0;K.y=V.y=K.rot=V.rot=0;set(K,'idle');set(V,'dizzy');G.mode='fin';G.t=0}
function step(){tick++;
 for(const k in buf)if(buf[k])buf[k]--;
 if(G.shake)G.shake--;if(G.hype)G.hype--;
 G.bits=G.bits.filter(b=>{b.x+=b.vx;b.y+=b.vy;b.vy+=.5;if(b.y>FLOOR+20){b.y=FLOOR+20;b.vy*=-.4;b.vx*=.6}b.r+=b.vx*.04;return--b.l>0});
 G.pops=G.pops.filter(p=>{p.y-=.8;return--p.l>0});
 if(G.freeze>0){G.freeze--;pose(G.star);return}
 if(G.stop>0){G.stop--;return}
 G.t++;
 if(G.mode=='intro'){const one=G.round==1;if(G.t==(one?150:60))sfx.bell();if(G.t>(one?170:80)){G.mode='fight';G.t=0;clearIn()}A.t++;B.t++}
 else if(G.mode=='fight'){
  const cmd=held.block&&buf.special&&A.meter>=COST.super?'super':held.block&&buf.heavy&&A.meter>=COST.power?'power':buf.light&&A.meter>=COST.rush&&dashed(A.face>0?'right':'left')?'rush':0;
  A.in={cmd,left:held.left,right:held.right,block:held.block,up:buf.up||0,light:buf.light||0,heavy:buf.heavy||0,special:buf.special||0};const was={...A.in};
  cpu(B,A);act(A,B);if(cmd&&!A.in.cmd)clearCmd();for(const k of['up','light','heavy','special'])if(was[k]&&!A.in[k])buf[k]=0;
  if(G.mode=='fight')act(B,A);
  if(G.mode=='fight'&&G.t%60==0&&--G.clock<=0){const[w,l]=A.hp/A.max>=B.hp/B.max?[A,B]:[B,A];pop('Time!',G.cam,200,'#fff6e6',60);ko(l,w)}
 }else if(G.mode=='finish'){const{V,K}=G;A.in=K==A?{left:held.left,right:held.right}:{};B.in={};act(A,B);act(B,A);
  if(K==B){if(G.t==100)startFin()}
  else if(buf.special)startFin();
  else if((buf.heavy||buf.light)&&Math.abs(A.x-B.x)<200||G.t>420){const late=G.t>420;clearIn();G.mode='ko';G.t=0;if(!late)set(A,'heavy');sfx.smash();G.shake=14;B.vy=-10;B.y=-1;B.vx=A.face*8;set(B,'fall')}
 }else if(G.mode=='fin'){const{K}=G;K.t++;if(K.st=='heavy'&&K.t>30)set(K,'idle');if(G.t==1&&K==B)sfx.sad();FIN[K.d.id].s?.(G.t,K,G.V);if(G.t==60&&!FIN[K.d.id].own)set(K,'win');if(G.t>255)done()}
 else if(G.mode=='ko'){A.in=B.in={};act(A,B);act(B,A);const w=G.K;if(G.t==45&&w.y>=0)set(w,'win');if(G.t>150){if(w.wins==2)done();else{G.round++;newRound()}}}
 pose(A);pose(B);
 // keep them on the floor, apart, and in frame
 if(G.mode!='fin'){const g=B.x-A.x,mn=66;if(Math.abs(g)<mn&&A.y>-90&&B.y>-90&&B.st!='down'&&A.st!='down'){const p=(mn-Math.abs(g))/2*(g<0?-1:1);A.x-=p;B.x+=p}
  const half=VW/2-60;for(const f of[A,B])f.x=Math.max(50,Math.min(ARENA-50,Math.max(G.cam-half,Math.min(G.cam+half,f.x))))}
 G.cam+=(Math.max(VW/2,Math.min(ARENA-VW/2,(A.x+B.x)/2))-G.cam)*.1;
 G.shots=G.shots.filter(s=>{if(s.wait>0){s.wait--;return true}s.t++;s.x+=s.vx;s.y+=s.vy;s.vy+=s.g;if(s.s.wob)s.y+=Math.sin(s.t*.25)*4*s.s.wob;const f=s.o==A?B:A;
  const cl=!s.dead&&G.shots.find(z=>z.o!=s.o&&!z.dead&&!(z.wait>0)&&Math.abs(z.x-s.x)<34&&Math.abs(z.y-s.y)<50);if(cl){cl.dead=s.dead=1;sfx.clang();sparks(s.x,s.y,8,1)}
  if(s.dead)return false;
  if(G.mode=='fight'&&Math.abs(s.x-f.x)<42&&s.y>FLOOR+f.y-215&&s.y<FLOOR+f.y+4&&open(f)){const g=f.st=='block';hurt(f,s.o,s.s.dmg,s.s.flat?8:4,s.s.flat,s.x);if(!g){if(s.s.slow)f.slow=130;if(s.s.reel&&f.st=='hurt')f.reel=26}return false}
  return s.x>-60&&s.x<ARENA+60&&s.y<FLOOR+30})}
const clearCmd=()=>{buf.light=buf.heavy=buf.special=0;steps=[]};
