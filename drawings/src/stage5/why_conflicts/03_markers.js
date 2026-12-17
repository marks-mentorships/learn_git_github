// size: 2000x900
// read the three markers: HEAD side, divider, branch side
rect(90,110,900,590,{});
text('menu.txt',540,180,56);
line(110,210,970,208,{strokeWidth:2});
text('Cafe menu',150,290,52,'start');
text('<<<<<<< HEAD',150,365,52,'start',BLUE);
highlight(130,385,820,80);
text('Coffee 3.20',150,445,52,'start');
text('=======',150,520,52,'start',BLUE);
highlight(130,540,820,80);
text('Coffee 3.50',150,600,52,'start');
text('>>>>>>> price-update',150,675,52,'start',BLUE);
curve([[1000,365],[1090,375],[1170,380]],{strokeWidth:2.6});
text('start of the conflict',1190,390,46,'start');
text('your side (the branch you are on)',1190,460,46,'start');
curve([[1000,445],[1090,455],[1170,450]],{strokeWidth:2.6});
text('divider',1190,540,46,'start');
curve([[1000,520],[1090,535],[1170,535]],{strokeWidth:2.6});
text('their side (the branch you merge)',1190,620,46,'start');
curve([[1000,600],[1090,610],[1170,610]],{strokeWidth:2.6});
text('end of the conflict',1190,690,46,'start');
curve([[1000,675],[1090,685],[1170,685]],{strokeWidth:2.6});
text('the file with markers is not finished: edit it',1000,820,54);
signature();
