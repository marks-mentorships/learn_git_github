// size: 2000x900
// a branch can be checked out in only one folder at a time
rect(60,80,560,230);text('app/',340,160,56);text('main',340,240,50);
rect(60,420,560,230);text('hotfix/',340,500,56);text('hotfix',340,580,50);
highlight(1130,90,830,310);
text('$ git switch hotfix',1170,190,52,'start');
text('(in app/)',1170,250,44,'start','#666');
text("fatal: 'hotfix' is already",1170,310,44,'start');
text('used by worktree at ...',1170,360,44,'start');
arrow([[640,190],[880,200],[1120,200]],{stroke:BLUE});
text('two folders on one branch',1200,560,50,'start');
text('could overwrite each other,',1200,625,50,'start');
text('so git says no',1200,690,50,'start');
text('need that branch here? remove the other folder first',60,830,48,'start','#666');
signature();
