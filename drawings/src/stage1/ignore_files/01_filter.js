// size: 2000x1000
// .gitignore is a filter: git only sees the files that get through
text('your folder',320,100,60);
['app.py','.env','debug.log','__pycache__/','build/'].forEach((f,i)=>text(f,320,220+i*110,i==3?48:56));
rect(100,150,440,620,{});
highlight(680,230,420,400);
rect(700,240,380,380,{});
text('.gitignore',890,315,52);
line(720,340,1060,338,{strokeWidth:2});
['.env','*.log','__pycache__/','build/'].forEach((p,i)=>text(p,890,420+i*60,42));
arrow([[560,220],[620,225],[690,290]],{});
arrow([[560,550],[620,500],[690,480]],{stroke:BLUE,strokeWidth:3});
arrow([[1100,420],[1180,420],[1270,330]],{});
arrow([[1100,520],[1180,600],[1270,640]],{});
text('what git sees',1620,160,56);
rect(1300,200,640,180,{});
text('app.py',1620,310,56);
text('ignored: invisible to git',1620,560,50);
text('git status will not list them',1620,625,46,'middle','#666');
text('git add . skips them too',1620,690,46,'middle','#666');
signature();
