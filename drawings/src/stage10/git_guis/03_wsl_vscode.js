// size: 2000x900
// on WSL, code . opens VS Code in WSL mode so its Source Control uses Ubuntu's git
rect(60,80,640,220);
text('Ubuntu terminal',380,150,50);
text('~/app $ code .',100,240,56,'start');
arrow([[720,190],[900,190],[1020,190]],{});
rect(1040,80,900,700);
text('VS Code window',1490,150,50);
line(1070,180,1910,178,{strokeWidth:2});
text('Source Control',1100,260,46,'start');
text('menu.txt   M',1100,330,46,'start');
text('about.txt   M',1100,400,46,'start');
highlight(1050,690,880,90);
rect(1050,690,880,90);
text('><  WSL: Ubuntu',1090,752,50,'start');
text('this label = Ubuntu git, Ubuntu files',1100,580,46,'start','#666');
arrow([[1900,600],[1905,640],[1900,685]],{stroke:BLUE});
text('install "WSL" once',100,500,50,'start');text('(VS Code extension)',100,560,46,'start','#666');
text('keep repos in ~, not under /mnt/c',100,740,50,'start');
signature();
