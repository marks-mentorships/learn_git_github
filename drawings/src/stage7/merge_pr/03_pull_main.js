// size: 2000x900
// local main is behind until you pull; after the pull it has about.md
rect(100,100,780,500,{});text('local main',490,170,54);
text('README.md',300,280,46,'start');text('notes.md',300,350,46,'start');text('todo.md',300,420,46,'start');
text('before git pull',490,225,40);
arrow([[900,350],[1000,320],[1100,350]],{stroke:BLUE,strokeWidth:3});
text('git pull',1000,290,52);
highlight(1300,445,260,65);
rect(1120,100,780,500,{});text('local main',1510,170,54);
text('README.md',1320,280,46,'start');text('notes.md',1320,350,46,'start');text('todo.md',1320,420,46,'start');text('about.md',1320,490,46,'start');
text('after git pull',1510,225,40);
rect(1250,660,520,110,{strokeWidth:2.6});text('PR #1: MERGED',1510,735,56);
text('gh pr merge changed GitHub; git pull changes your files',1000,850,46);
signature();
