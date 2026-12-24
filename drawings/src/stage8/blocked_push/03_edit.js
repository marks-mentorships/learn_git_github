// size: 2000x1100
// edit stops the rebase at the commit that added the file; three commands take the file out and finish
rect(60,60,1880,400,{});
text('GNU nano   git-rebase-todo',100,125,40,'start','#666');
line(70,150,1930,148,{strokeWidth:2});
highlight(130,190,100,90);
text('edit c81506c Add loader and raw export',140,250,54,'start');
text('pick b59b954 Add monthly summary',140,340,54,'start');
text('pick 07e826e Fix number format in summary',140,430,54,'start');
text('git stops here',1620,250,46,'middle',BLUE);
arrow([[1450,240],[1380,225],[1310,235]],{stroke:BLUE,strokeWidth:3});
text('at the stop',100,560,40,'start','#666');
text('git rm --cached data/raw.csv',140,640,50,'start'); text('out of the commit, still in your folder',1060,640,40,'start');
text('git commit --amend --no-edit',140,730,50,'start'); text('the commit is replaced',1060,730,40,'start');
text('git rebase --continue',140,820,50,'start'); text('the other two are replayed',1060,820,40,'start');
text('All three commits get new hashes. None of them holds the file.',1000,960,48);
signature();
