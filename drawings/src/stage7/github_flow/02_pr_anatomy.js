// size: 2000x1000
// a pull request is a branch, a diff, a conversation and checks on one page
rect(160,60,1300,860,{});
text('Add about page',200,170,76,'start'); text('#1',1390,170,60,'end');
highlight(190,200,700,90);
text('add-about  ->  main',220,265,56,'start');
line(180,310,1440,308,{strokeWidth:2});
text('Conversation',260,380,44,'start');text('Commits  1',620,380,44,'start');text('Files changed  1',920,380,44,'start');
line(240,400,560,398,{strokeWidth:3});
rect(200,450,1220,230,{});
text('about.md',230,505,42,'start');line(210,525,1410,523,{strokeWidth:2});
text('+ # About us',250,585,46,'start');text('+ We teach git by doing it.',250,645,46,'start');
rect(200,720,1220,90,{});text('Sam: looks good, one small thing',230,780,44,'start');
text('All checks have passed',230,880,46,'start');
text('title and branches',1700,150,48);text('the diff',1700,560,48);text('comments',1700,780,48);text('checks',1700,880,48);
arrow([[1590,550],[1530,570],[1440,580]],{stroke:BLUE,strokeWidth:3});
signature();
