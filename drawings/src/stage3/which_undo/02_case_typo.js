// size: 2000x800
// worked case 1: a typo in the last commit message, not pushed yet, so amend
text('case 1: typo in the last commit, not pushed',1000,90,56);
rect(60,170,700,300,{});
text('$ git log --oneline',90,245,42,'start');
text('ed259b9 Add contcat page',90,330,46,'start');
text('2229895 Add readme',90,410,46,'start');
arrow([[800,340],[1000,300],[1190,330]],{stroke:BLUE,strokeWidth:3});
rect(1240,170,700,300,{});
text('$ git log --oneline',1270,245,42,'start');
highlight(1250,285,640,70);
text('4602840 Add contact page',1270,330,46,'start');
text('2229895 Add readme',1270,410,46,'start');
text('git commit --amend',1000,230,44);
text('-m "Add contact page"',1000,410,40);
text('nobody else has ed259b9 yet,',1000,590,48);
text('so replacing it hurts no one',1000,650,48);
signature();
