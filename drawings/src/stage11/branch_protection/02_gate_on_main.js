// size: 2000x1000
// a ruleset closes the direct push to main and leaves one road: a reviewed pull request
text('without rules',60,100,46,'start','#666');
rect(60,150,330,110);text('git push',225,222,50);
arrow([[395,205],[470,200],[560,205]],{});
rect(580,150,330,110);text('main',745,222,52);
text('anyone with write access can change main',1000,230,40,'start','#666');
text('with a ruleset',60,420,46,'start','#666');
rect(60,470,330,110);text('git push',225,542,50);
arrow([[395,525],[430,520],[470,525]],{});
highlight(470,440,100,170);line(500,450,500,600,{strokeWidth:8});line(530,450,530,600,{strokeWidth:8});
text('blocked',510,660,46,'middle',BLUE);
rect(580,470,330,110);text('main',745,542,52);
// the road
rect(60,760,300,110);text('branch +',210,815,44);text('pull request',210,857,44);
rect(470,760,300,110);text('ci passes',620,835,48);
rect(880,760,300,110);text('1 approval',1030,835,48);
rect(1290,760,300,110);text('merge',1440,835,52);
arrow([[365,815],[410,812],[462,815]],{});arrow([[775,815],[820,812],[872,815]],{});arrow([[1185,815],[1230,812],[1282,815]],{});
arrow([[1440,750],[1300,640],[930,560]],{stroke:BLUE,strokeWidth:3});
text('only road to main',1560,660,44,'start',BLUE);
signature();
