// size: 2000x900
// squash turns four messy commits into one clean commit with the same final files
const w=280,h=125;
function cm(x,y,hs,s,o){rect(x,y,w,h,o||{});text(hs,x+w/2,y+55,44);text(s,x+w/2,y+100,34);}
function link(xc,xp,y){arrow([[xc,y+h/2],[xc-30,y+h/2-6],[xp+w+6,y+h/2]],{strokeWidth:2.6});}
text('before',60,100,54,'start');
cm(60,150,'15b7505','Add about page');
cm(400,150,'1c63d8b','wip');cm(740,150,'1886810','wip 2');cm(1080,150,'4bdc5f5','fix typo');cm(1420,150,'1cf16ea','really done');
link(400,60,150);link(740,400,150);link(1080,740,150);link(1420,1080,150);
text('after',60,500,54,'start');
cm(60,560,'15b7505','Add about page');
highlight(380,540,340,170);
cm(400,560,'9f01003','Add footer');
link(400,60,560);
arrow([[1100,420],[1000,520],[740,600]],{stroke:BLUE,strokeWidth:3.2});
text('rebase -i HEAD~4',1100,400,46,'start');
text('4 commits, one story',1300,610,46,'start');
text('same files at the tip',1300,665,46,'start');
rect(1300,735,560,85,{});text("diff vs old tip: empty",1580,795,44);
signature();
