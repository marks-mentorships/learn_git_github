// size: 2000x1100
// lazygit panels on the left, number keys jump between them, the diff is on the right
rect(60,40,520,170);text('1 Status',100,100,46,'start');text('app -> main',100,170,42,'start','#666');
highlight(70,225,500,260);
rect(60,230,520,250);text('2 Files',100,290,46,'start');text('M menu.txt',100,360,42,'start');text('?? notes.txt',100,420,42,'start');
rect(60,500,520,200);text('3 Branches',100,560,46,'start');text('* main',100,620,42,'start');text('  hotfix',100,670,42,'start');
rect(60,720,520,200);text('4 Commits',100,780,46,'start');text('19edd18 Add about text',100,840,40,'start');
rect(620,40,1320,880);text('diff of the selected item',1280,110,50);
text('-Capuccino 3.50',680,240,52,'start');text('+Cappuccino 3.50',680,320,52,'start',BLUE);
rect(60,940,1880,70);
text('space: stage   c: commit   P: push   p: pull   ?: all keys   q: quit',1000,990,46);
arrow([[600,350],[620,330],[660,320]],{stroke:BLUE,strokeWidth:2});
signature();
