// size: 2000x900
// each flag narrows the list: 12 commits, then Mei's 3, then the one about tax
rect(40,200,340,360,{});
text('git log',210,270,54);
text('12 commits',210,400,56);
text('newest first',210,480,42);
arrow([[395,380],[435,360],[480,380]],{strokeWidth:3});
text('--author=Mei',820,150,56);
rect(490,200,680,360,{});
text('3 commits by Mei',830,270,50);
line(520,295,1140,293,{strokeWidth:2});
text('Fix typo in README',530,380,44,'start');
text('Round tax to two decimals',530,450,44,'start');
text('Add usage example',530,520,44,'start');
arrow([[1185,380],[1225,360],[1270,380]],{strokeWidth:3});
text('--grep=tax',1610,150,56);
highlight(1290,335,640,100);
rect(1270,200,670,360,{});
text('1 commit',1605,270,50);
line(1300,295,1910,293,{strokeWidth:2});
text('Round tax to two decimals',1300,400,44,'start');
text('Mei Chen, Jan 14',1300,500,40,'start');
text('both flags together mean "and"',1000,700,56);
text('git log --author=Mei --grep=tax',1000,790,56);
signature();
