// size: 2000x950
// restore throws the bad edits away; they cannot be brought back
rect(100,150,500,420,{});
text('plan.txt',350,215,56);
line(120,245,580,243,{strokeWidth:2});
text('Launch plan',150,320,48,'start');
text('- delete everything',150,390,48,'start');
text('- cancel the launch',150,460,48,'start');
text('now: bad edits',350,630,50);
arrow([[640,360],[880,335],[1130,360]],{strokeWidth:3});
highlight(660,235,480,80);
text('git restore plan.txt',900,290,50);
rect(1180,150,720,420,{});
text('plan.txt',1540,215,56);
line(1200,245,1880,243,{strokeWidth:2});
text('Launch plan',1230,320,48,'start');
text('- write the draft',1230,390,48,'start');
text('- review with Mei',1230,460,48,'start');
text('- publish on Friday',1230,530,48,'start');
text('back to the last commit',1540,630,50);
highlight(250,730,1500,100);
text('the edits are gone for good: git cannot bring them back',1000,800,52);
text('(they were never committed)',1000,880,44);
signature();
