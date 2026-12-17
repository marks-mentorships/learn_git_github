// size: 2000x800
// one entry of git log: hash, author, date, subject
highlight(130,470,820,100);
rect(100,80,1000,560,{});
text('commit 0aa9014',140,180,56,'start');
text('Author: Mei Chen <mei@example.com>',140,270,48,'start');
text('Date:   Wed Jan 14 10:00:00 2026',140,360,48,'start');
text('Round tax to two decimals',200,540,56,'start');
arrow([[1420,175],[1330,160],[1160,175]],{strokeWidth:3});
text('the id of the snapshot',1450,185,46,'start');
arrow([[1420,265],[1330,255],[1160,265]],{strokeWidth:3});
text('who made it',1450,275,46,'start');
arrow([[1420,355],[1330,345],[1160,355]],{strokeWidth:3});
text('when',1450,365,46,'start');
arrow([[1420,545],[1330,535],[1160,545]],{stroke:BLUE,strokeWidth:3});
text('the subject: one line',1450,555,46,'start');
text('that says what changed',1450,610,46,'start');
text('git log prints one entry per commit, newest first',1000,730,50);
signature();
