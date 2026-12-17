// size: 2000x1000
// -d refuses an unmerged branch, -D deletes it anyway
rect(80,80,880,640);text('git branch -d',520,170,62);text('the safe one',520,225,44);
line(100,250,940,248,{strokeWidth:2});
text('$ git branch -d add-footer',120,330,42,'start');
text('Deleted branch add-footer',120,390,40,'start');text('(was 63c76c8).',120,440,40,'start');
text('$ git branch -d experiment',120,540,42,'start');
highlight(110,570,820,140);
text("error: the branch 'experiment'",120,620,40,'start');text('is not fully merged',120,675,40,'start');
rect(1040,80,880,640);text('git branch -D',1480,170,62);text('the force one',1480,225,44);
line(1060,250,1900,248,{strokeWidth:2});
text('$ git branch -D experiment',1080,330,42,'start');
text('Deleted branch experiment',1080,390,40,'start');text('(was 1b68df0).',1080,440,40,'start');
text('no merged check at all',1080,560,46,'start');
text('its commit is no longer',1080,620,44,'start');text('on any branch',1080,675,44,'start');
arrow([[960,640],[1000,580],[1050,530]],{stroke:BLUE});
text('use -D only when you are sure you want to lose that work',1000,830,48);
text('lowercase -d is the habit',1000,900,50);
signature();
