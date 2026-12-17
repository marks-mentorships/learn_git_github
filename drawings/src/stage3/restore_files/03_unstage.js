// size: 2000x820
// restore --staged moves the change out of staging but keeps the edits
const N='\u00a0';
text('before',430,90,60);
text('after',1570,90,60);
rect(60,140,740,560,{});
rect(1200,140,740,560,{});
text('$ git status --porcelain',90,215,44,'start');
text('M'+N+N+'todo.txt',90,285,56,'start');
text('M in the first column = staged',90,340,40,'start');
text('plan.txt is not listed: restored',90,410,40,'start');
text('$ git diff --staged',90,500,44,'start');
text('+- coffee',90,565,46,'start');
text('+- bread',90,625,46,'start');
text('git restore',1000,330,44);
text('--staged',1000,385,44);
text('todo.txt',1000,440,44);
arrow([[900,490],[1000,520],[1120,490]],{stroke:BLUE,strokeWidth:3});
text('$ git status --porcelain',1230,215,44,'start');
highlight(1215,235,310,80);
text(N+'M'+N+'todo.txt',1230,285,56,'start');
text('M in the second column = not staged',1230,340,40,'start');
text('$ cat todo.txt',1230,430,44,'start');
text('- milk',1230,490,46,'start');
text('- eggs',1230,545,46,'start');
text('- coffee',1230,600,46,'start');
text('- bread',1230,655,46,'start');
text('the edits are still there',1000,770,52);
signature();
