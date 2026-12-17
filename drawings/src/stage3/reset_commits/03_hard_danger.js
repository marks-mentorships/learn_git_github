// size: 2000x900
// hard throws away uncommitted edits for good; committed work stays in the reflog
rect(60,100,680,480,{});
text('never committed',400,175,54);
line(80,200,720,198,{strokeWidth:2});
text('budget.csv',100,270,46,'start');
text('rent,900,90',100,340,44,'start');
text('food,300,30',100,400,44,'start');
text('gas,50,5',100,460,44,'start');
text('<- not committed',330,460,38,'start');
arrow([[400,605],[400,630],[400,650]],{strokeWidth:3});
text('git reset --hard',400,700,46);
highlight(110,735,580,100);
text('gone, no way back',400,805,56);
rect(860,100,1080,480,{});
text('committed',1400,175,54);
line(880,200,1920,198,{strokeWidth:2});
text('$ git reflog',900,270,42,'start');
text('8d76f21 HEAD@{0}: reset: moving to HEAD~2',900,350,38,'start');
text('f7dafb4 HEAD@{1}: commit: Experiment: rewrite totals',900,410,38,'start');
text('886048d HEAD@{2}: commit: Experiment: new layout',900,470,38,'start');
text('8d76f21 HEAD@{3}: commit: Add tax column',900,530,38,'start');
arrow([[1400,640],[1400,670],[1400,700]],{stroke:BLUE,strokeWidth:3});
text('git remembers it, see Stage 9',1400,770,48);
signature();
