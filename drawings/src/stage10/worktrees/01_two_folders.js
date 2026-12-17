// size: 2000x1100
// two folders, two branches, one shared history
rect(60,80,640,560);
text('app/',380,160,64);text('branch main',380,225,46);
line(100,250,660,248,{strokeWidth:2});
text('menu.txt',130,330,46,'start');
text('about.txt  (half-done edit)',130,400,46,'start');
text('.git  <- the real history',130,520,46,'start');
highlight(1290,60,660,600);
rect(1300,80,640,560);
text('hotfix/',1620,160,64);text('branch hotfix',1620,225,46);
line(1340,250,1900,248,{strokeWidth:2});
text('menu.txt',1370,330,46,'start');
text('about.txt',1370,400,46,'start');
text('.git  (points to app/.git)',1370,520,42,'start');
ell(1000,830,700,230);
text('one history',1000,820,60);
text('commits, branches, tags',1000,890,42,'middle','#666');
arrow([[380,645],[420,730],[640,810]],{});
arrow([[1620,645],[1580,730],[1360,810]],{stroke:BLUE});
text('git worktree add ../hotfix hotfix',1000,1040,50);
signature();
