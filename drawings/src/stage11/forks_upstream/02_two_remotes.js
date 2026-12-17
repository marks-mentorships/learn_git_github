// size: 2000x1000
// gh repo fork --clone names your fork origin and the original upstream
rect(40,150,1200,600);
text('$ git remote -v',90,230,48,'start');
const u='git@github.com:marks-mentorships/learn_terminal.git';
const o='git@github.com:you/learn_terminal.git';
text('origin     '+o+' (fetch)',90,340,32,'start');
text('origin     '+o+' (push)',90,420,32,'start');
highlight(70,500,1140,200);
text('upstream  '+u+' (fetch)',90,590,32,'start');
text('upstream  '+u+' (push)',90,670,32,'start');
rect(1470,150,480,200);text('you/learn_terminal',1710,230,42);text('your fork',1710,300,42,'middle',BLUE);
rect(1470,560,480,200);text('marks-mentorships/',1710,640,38);text('learn_terminal',1710,700,42);
arrow([[1245,350],[1340,320],[1460,280]],{});text('push',1350,250,48);
arrow([[1245,640],[1340,650],[1460,660]],{stroke:BLUE,strokeWidth:3});text('fetch',1350,740,48,'middle',BLUE);
text('origin = yours, upstream = theirs',1000,900,56);
signature();
