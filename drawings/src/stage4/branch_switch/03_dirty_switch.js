// size: 2000x1000
// an edit that fits both branches travels with you; an edit that collides is refused
rect(100,130,820,500);text('style.css is the same',510,210,56);text('on both branches',510,270,56);
line(120,300,900,298,{strokeWidth:2});
text('you edit style.css',510,380,48);text('(not committed)',510,435,44);
arrow([[510,460],[515,495],[510,530]],{});
highlight(230,550,560,70);text('git switch: allowed',510,600,50);
rect(1080,130,820,500);text('about.html differs',1490,210,56);text('between the branches',1490,270,56);
line(1100,300,1880,298,{strokeWidth:2});
text('you edit about.html',1490,380,48);text('(not committed)',1490,435,44);
arrow([[1490,460],[1495,495],[1490,530]],{stroke:BLUE});
text('git switch: refused',1490,600,50);
text('error: Your local changes to the following files',1000,730,44);
text('would be overwritten by checkout',1000,785,44);
text('fix: git commit your edit first (or git stash)',1000,910,52);
signature();
