// size: 2000x1000
// blame finds the hash of the line, show opens the whole commit
rect(60,60,1500,230,{});
text('$ git blame -L 9,9 cart.py',100,140,50,'start');
text('32a402af',100,235,42,'start');
text('(Diego Alvarez 2026-01-07 10:00:00 +0000 9)',300,235,42,'start');
text('discount = 0.5',1230,235,42,'start');
arrow([[200,300],[170,350],[200,410]],{stroke:BLUE,strokeWidth:4});
text('copy the hash',260,370,46,'start');
rect(60,430,1100,520,{});
text('$ git show 32a402af',100,510,50,'start');
text('commit 32a402afa7d185b4...',100,595,42,'start');
text('Author: Diego Alvarez <diego@example.com>',100,660,42,'start');
text('Date:   Wed Jan 7 10:00:00 2026 +0000',100,725,42,'start');
text('Add member discount',150,800,46,'start');
highlight(80,830,760,80);
text('+        discount = 0.5',100,890,46,'start');
arrow([[1260,640],[1220,670],[1190,690]],{strokeWidth:3});
text('the whole commit:',1260,640,46,'start');
text('who, when, why,',1260,700,46,'start');
text('and every line it changed',1260,760,46,'start');
signature();
