// size: 2000x1000
// a fast-forward merge only slides the main label to the tip of fix-typo
const box=(x,y,h,s)=>{rect(x,y,330,130);text(h,x+165,y+60,48);text(s,x+165,y+105,30);};
const row=(y)=>{box(100,y,'c6c33db','Add home page');box(550,y,'68226c4','Add about page');box(1000,y,'ff7080e','Fix typo on home');box(1450,y,'86b1355','Fix typo on about');
 [100,550,1000].forEach(x=>arrow([[x+450,y+65],[x+425,y+55],[x+335,y+65]],{}));};
row(230);
rect(555,100,340,80);text('HEAD -> main',725,158,44);arrow([[725,185],[730,205],[725,225]],{});
rect(1500,100,250,80);text('fix-typo',1625,158,46);arrow([[1625,185],[1630,205],[1625,225]],{});
text('before',100,80,52,'start');
text('after git merge fix-typo',100,640,52,'start');
row(750);
highlight(1195,610,300,100);
rect(1250,620,230,80);text('main',1365,678,50);arrow([[1400,705],[1440,725],[1490,745]],{});
rect(1530,620,250,80);text('fix-typo',1655,678,46);arrow([[1655,705],[1660,725],[1655,745]],{});
arrow([[800,690],[1000,660],[1230,660]],{stroke:BLUE});
text('main slides forward',1000,610,44);
text('no new commit, no merge commit',1000,960,52);
signature();
