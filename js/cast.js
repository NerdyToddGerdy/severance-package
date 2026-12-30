// Who fights, how they play, and what they can do. Tune the game from here.
const $=i=>document.getElementById(i),cv=$('cv'),X=cv.getContext('2d'),INK='#2b1030',PI=Math.PI;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const H=540,FLOOR=452,ARENA=1200;let VW=960;

// tell: frames of wind-up before each strike in a robot's pattern (60 = one second).
// Block in the last quarter second of every strike and the robot is left stunned.
const BOTS=[
 {id:'ledger',bot:1,stg:0,name:'Ledger-9',job:'Took over Accounting. Has never once been invited to lunch.',weapon:'spike',top:'#5fae8b',sleeve:'#3c7a68',pants:'#3c7a68',shoe:'#24483f',skin:'#c9d6cf',speed:3.1,pow:.8,reach:118,bulk:1.15,hp:88,say:'Your lunch has been flagged as an anomaly.',tell:[62],hint:'One slow stab. Wait for the red flash.'},
 {id:'promp',bot:1,stg:1,name:'Prompto',job:'Took over Illustration. Still working on fingers.',weapon:'hand',top:'#f09ac0',sleeve:'#b45c8f',pants:'#b45c8f',shoe:'#6d2f59',skin:'#f3e3ee',speed:4,pow:.84,reach:120,bulk:.95,hp:90,say:'I made you a portrait. You have nine thumbs.',tell:[54,40],hint:'Two slaps. The second comes quicker.'},
 {id:'buzz',bot:1,stg:5,name:'Buzzby',job:'Took over Deliveries. Leaves everything on the roof.',weapon:'claw',top:'#ff9d3c',sleeve:'#6a7a8c',pants:'#6a7a8c',shoe:'#2d3a4a',skin:'#e8eef2',speed:4.7,pow:.82,reach:124,bulk:.85,hp:90,say:'Sorry we missed you. We will not miss again.',tell:[46,30,30],hint:'Three quick grabs in a steady beat.'},
 {id:'shred',bot:1,stg:8,name:'Shredda',job:'Took over Hiring. Rejected you before you applied.',weapon:'gears',top:'#8c93a8',sleeve:'#565d75',pants:'#565d75',shoe:'#2c3044',skin:'#d9dce6',speed:3,pow:.92,reach:118,bulk:1.3,hp:98,say:'We went in another direction. Down.',tell:[96],hint:'A very long wind-up. Do not flinch early.'},
 {id:'haul',bot:1,stg:2,name:'Autohaul',job:'Took over Trucking. Brakes for shadows.',weapon:'piston',top:'#f0b429',sleeve:'#8a8f98',pants:'#6b6f7a',shoe:'#2d2a35',skin:'#d5d8de',speed:3,pow:1.08,reach:120,bulk:1.4,hp:108,say:'Recalculating. You are in my lane.',tell:[78,28],hint:'Slow punch, then an instant follow-up.'},
 {id:'perk',bot:1,stg:6,name:'Perk-9000',job:'Took over the Coffee Shop. Spells your name wrong on purpose.',weapon:'wand',top:'#c8452f',sleeve:'#7a4a34',pants:'#7a4a34',shoe:'#3b2218',skin:'#e8d9c4',speed:3.7,pow:.86,reach:124,bulk:1.15,hp:96,say:'One scalding defeat for... Kevin?',tell:[50,24,60],hint:'Quick, quicker, then it makes you wait.'},
 {id:'redline',bot:1,stg:7,name:'Redline',job:'Took over the Copy Desk. Autocorrects the headlines.',weapon:'pen',top:'#f4f0e6',sleeve:'#4a5a86',pants:'#4a5a86',shoe:'#232b45',skin:'#fff',speed:4.3,pow:.96,reach:140,bulk:.95,hp:102,say:'Did you mean: "surrender"?',tell:[34,58,34],hint:'Fast, slow, fast.'},
 {id:'hold',bot:1,stg:3,name:'Hold-E',job:'Took over Customer Service. Did not understand that.',weapon:'cable',top:'#58a6e8',sleeve:'#2f6aa8',pants:'#2f6aa8',shoe:'#1c3f66',skin:'#ffffff',speed:4.2,pow:.9,reach:142,bulk:1,hp:100,say:"I heard: 'battle... tax'. Is that right?",tell:[40,110],hint:'One whip, then it puts you on hold.'},
 {id:'model',bot:1,stg:4,name:'The Model',job:'Wrote the memo about your department.',weapon:'halo',top:'#3b2a55',sleeve:'#5d4685',pants:'#2c1f42',shoe:'#120a1d',skin:'#ff5f3c',speed:4.1,pow:1.02,reach:136,bulk:1.2,hp:118,size:1.14,say:"Great question! You're absolutely fired.",tell:[44,28,72,28],hint:'Four strikes, and it has read your moves.'}];

const ROSTER=[
 {id:'carl',name:'Carl',job:'Accounting, 19 years',weapon:'axe',wname:'Battle axe',sname:'Stapler, in bursts of three',card:'#ff8a5c',skin:'#f2b78c',top:'#f7f3ea',sleeve:'#f7f3ea',pants:'#6d5a45',shoe:'#3a2430',speed:3.9,pow:1.1,reach:128,bulk:1.12,hp:104,say:'Per my last email.',miss:'Karl'},
 {id:'june',name:'June',job:'Illustrator',weapon:'sword',wname:'Broadsword',sname:'Paint that slows them down',card:'#7cc9f0',skin:'#d99a72',top:'#e8486a',sleeve:'#e8486a',pants:'#30508f',shoe:'#f7f3ea',speed:4.9,pow:.94,reach:136,bulk:.9,hp:95,say:"Draw a hand. I'll wait.",miss:'Joon'},
 {id:'dale',name:'Big Dale',job:'Long-haul trucker',weapon:'hammer',wname:'War hammer',sname:'Truck tire that knocks them flat',card:'#8fcf7a',skin:'#e6a37c',top:'#c23b32',sleeve:'#c23b32',pants:'#34466e',shoe:'#5a3a22',speed:3.2,pow:1.3,reach:122,bulk:1.32,hp:116,say:'You ever changed a tire in the rain?',miss:'Gail'},
 {id:'priya',name:'Priya',job:'Call center rep',weapon:'flail',wname:'Flail',sname:'Desk phone that reels them in',card:'#c79be8',skin:'#a9683f',top:'#127f7c',sleeve:'#127f7c',pants:'#3a2a4a',shoe:'#e8b53a',speed:4.4,pow:1,reach:142,bulk:.94,hp:98,say:'Your call is important to me.',miss:'Freya'},
 {id:'walt',name:'Walt',job:'Newspaper copy editor',weapon:'pencil',wname:'Seven-foot red pencil',sname:'Rolled-up morning edition',card:'#f3e3bf',skin:'#efc3a0',top:'#e9e2d0',sleeve:'#e9e2d0',pants:'#4c5563',shoe:'#2d2430',speed:3.7,pow:1.04,reach:156,bulk:1,hp:100,say:'You buried the lede. Now I bury you.',miss:'Vault',lock:'Win 3 fights',ok:u=>u.w>=3},
 {id:'dev',name:'Dev',job:'Junior developer',weapon:'halberd',wname:'Halberd',sname:'Mechanical keyboard',card:'#8fe0c4',skin:'#c58a5e',top:'#4a3f8f',sleeve:'#4a3f8f',pants:'#2f3346',shoe:'#ff5f3c',speed:4.7,pow:1,reach:144,bulk:.92,hp:96,say:'It works on my machine. You will not.',miss:'Steve',lock:'Land 3 finishers',ok:u=>u.f>=3},
 {id:'nadia',name:'Nadia',job:'Translator, six languages',weapon:'scythe',wname:'Scythe',sname:'Hardback dictionary',card:'#ff9fb0',skin:'#d8a27c',top:'#7a2440',sleeve:'#7a2440',pants:'#2c2a48',shoe:'#e8b53a',speed:4.6,pow:1.08,reach:146,bulk:.92,hp:96,say:'There is no word for how badly this goes.',miss:'Nadir',lock:'Beat The Model',ok:u=>u.b>=1},
 {...BOTS[0],name:'Ledger-9',job:'Quit. Joined the humans.',wname:'Receipt spike',sname:'Itemized receipt',card:'#b8d977',speed:4.2,pow:1.15,hp:112,say:'I ran the numbers. I pick them.',miss:'Leisure',lock:'Beat The Model without continuing',ok:u=>u.p>=1}];

// Special moves. t picks the engine behaviour, n is what the player sees.
const COST={special:30,rush:25,power:35,super:100};
const mv=(a,at,b,bt,c,ck,x={})=>({rush:{n:a,t:at},power:{n:b,t:bt,...x},super:{n:c,k:ck}});
const SP={
 carl:mv('Crunch time','rush','Full audit','spin','Year end close','volley'),
 june:mv('Speed line','rush','Splash page','leap','Ink storm','rain',{slow:1}),
 dale:mv('Eighteen wheeler','rush','Jackknife','quake','Convoy','roll'),
 priya:mv('Warm transfer','blink','Cord whip','spin','Conference call','volley',{pull:1}),
 walt:mv('Stop the press','rush','Hot lead','quake','Late edition','rain'),
 dev:mv('Force push','rush','Stack overflow','leap','Merge conflict','volley'),
 nadia:mv('False friend','blink','Full stop','spin','Tower of Babel','rain'),
 ledger:mv('Fast forward','rush','Write-off','quake','Itemized','volley'),
 promp:mv('Upscale','blink','Six-finger slap','spin','Variations','rain'),
 buzz:mv('Same day','rush','Drop shipment','leap','Peak season','rain'),
 shred:mv('Rejection','rush','Paper jam','spin','Mass layoff','volley',{pull:1}),
 haul:mv('Lane assist','rush','Hard brake','quake','Platoon','roll'),
 perk:mv('To go','rush','Tamper','quake','Double shot','volley'),
 redline:mv('Autocorrect','blink','Strikethrough','spin','Style guide','rain'),
 hold:mv('Transferring','blink','Cable whip','spin','Call volume','volley',{pull:1}),
 model:mv('Zero shot','blink','Alignment','quake','Scale up','rain')};
const LV=[{n:'Intern',a:.42,d:.72,tm:1.25},{n:'Manager',a:.7,d:.95,tm:1},{n:'Executive',a:1.05,d:1.2,tm:.84}];
