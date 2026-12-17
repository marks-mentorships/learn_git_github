// size: 2000x900
// you choose which files go into a commit: staged files go in, the rest stay behind
text('git add index.html style.css',620,90,56);
rect(100,150,440,520,{});
text('working tree',320,215,50);
text('index.html',320,330,50); text('style.css',320,420,50); text('notes.txt',320,540,50);
arrow([[560,380],[680,350],[780,380]],{stroke:BLUE,strokeWidth:3});
rect(800,150,420,520,{});
text('staging area',1010,215,50);
highlight(830,280,360,180);
text('index.html',1010,330,50); text('style.css',1010,420,50);
text('no notes.txt',1010,570,40,'middle','#666');
arrow([[1240,380],[1390,350],[1540,380]],{});
text('git commit',1390,300,48);
rect(1560,150,380,520,{});
text('snapshot',1750,215,50);
text('7be02d4',1750,310,46);
text('index.html',1750,390,46); text('style.css',1750,455,46);
text('notes.txt stays behind',320,770,50);
text('in the working tree',320,825,50);
signature();
