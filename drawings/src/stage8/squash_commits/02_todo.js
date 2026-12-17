// size: 2000x1200
// the todo list: oldest commit on top, change the first word of each line
rect(60,60,1880,640,{});
text('GNU nano   git-rebase-todo',100,125,40,'start','#666');
line(70,150,1930,148,{strokeWidth:2});
text('pick 1c63d8b wip',140,250,54,'start');
text('pick 1886810 wip 2',140,340,54,'start');
text('pick 4bdc5f5 fix typo',140,430,54,'start');
text('pick 1cf16ea really done',140,520,54,'start');
text('# Commands: p pick, r reword, s squash, f fixup, d drop ...',100,630,38,'start','#666');
highlight(130,190,150,350);
text('oldest on top',1500,250,46,'start');
arrow([[1480,240],[1420,225],[1360,235]],{strokeWidth:2.6});
text('change the first word',1400,430,46,'start');
rect(60,760,1880,350,{});
text('after editing',100,825,40,'start','#666');
text('reword 1c63d8b wip',140,900,50,'start');
text('fixup 1886810 wip 2',140,960,50,'start');
text('fixup 4bdc5f5 fix typo',140,1020,50,'start');
text('fixup 1cf16ea really done',140,1080,50,'start');
signature();
