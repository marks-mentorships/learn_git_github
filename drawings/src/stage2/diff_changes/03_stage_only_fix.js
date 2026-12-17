// size: 2000x900
// two edited files; only the fix goes to the staging area, the debug print stays out
rect(80,100,760,650,{});
text('working folder',460,185,56);
line(110,215,810,213,{strokeWidth:2});
highlight(110,260,700,170);
rect(120,270,680,150,{});
text('tax.py',160,340,52,'start');
text('the fix: 1.8 becomes 1.08',160,395,42,'start');
rect(120,500,680,150,{});
text('checkout.py',160,570,52,'start');
text('leftover print("DEBUG ...")',160,625,42,'start');
rect(1240,100,680,650,{});
text('staging area',1580,185,56);
line(1270,215,1890,213,{strokeWidth:2});
rect(1290,270,580,150,{});
text('tax.py',1330,340,52,'start');
text('goes in the next commit',1330,395,42,'start');
arrow([[850,345],[1040,300],[1270,345]],{stroke:BLUE,strokeWidth:4});
text('git add tax.py',1040,255,50);
text('stays here,',1040,590,46);
text('not staged',1040,645,46);
signature();
