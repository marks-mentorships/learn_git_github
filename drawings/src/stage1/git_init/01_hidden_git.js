// size: 2000x900
// a repository is your project folder plus a hidden .git folder that holds the history
text('bakery/',420,110,64);
rect(120,150,600,560,{});
text('index.html',420,260,52);
text('style.css',420,350,52);
text('README.md',420,440,52);
highlight(150,500,540,170);
rect(170,520,500,130,{});
text('.git/',420,610,70);
text('hidden folder',420,790,46);
arrow([[420,750],[430,715],[420,662]],{stroke:BLUE,strokeWidth:3});
arrow([[760,590],[900,590],[1010,590]],{});
text('what is inside .git',1480,150,56);
rect(1030,190,900,560,{});
text('HEAD',1100,280,50,'start'); text('ref: refs/heads/main',1330,280,46,'start');
line(1050,310,1910,308,{strokeWidth:2});
text('config',1100,380,50,'start'); text('settings for this repo',1330,380,46,'start');
line(1050,410,1910,408,{strokeWidth:2});
text('objects/',1100,480,50,'start'); text('every commit and file',1330,480,46,'start');
text('version ever saved',1330,530,46,'start');
line(1050,560,1910,558,{strokeWidth:2});
text('refs/',1100,630,50,'start'); text('branch names',1330,630,46,'start');
text('delete .git and the history is gone',1480,810,50);
signature();
