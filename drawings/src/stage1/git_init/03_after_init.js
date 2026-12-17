// size: 2000x900
// after git init the folder has its own .git and status reports No commits yet
text('git_init/',420,110,64);
rect(120,150,600,520,{});
text('index.html',420,250,52);
text('style.css',420,335,52);
text('README.md',420,420,52);
highlight(150,480,540,150);
rect(170,495,500,120,{});
text('.git/',420,575,70);
text('new!',420,770,52);
arrow([[420,730],[430,700],[420,640]],{stroke:BLUE,strokeWidth:3});
text('$ git init',420,850,60);
arrow([[790,400],[920,400],[1030,400]],{});
text('$ git status',1480,140,56);
rect(1050,180,860,560,{});
text('On branch main',1100,270,50,'start');
text('No commits yet',1100,350,50,'start');
text('Untracked files:',1100,450,50,'start');
text('index.html',1160,520,46,'start');
text('style.css',1160,580,46,'start');
text('README.md',1160,640,46,'start');
highlight(1090,305,420,60);
text('files exist, nothing is saved yet',1400,800,48);
signature();
