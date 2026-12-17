// size: 2000x900
// when main has its own new commit, its label cannot just slide
const box=(x,y,h,s)=>{rect(x,y,350,130);text(h,x+175,y+60,48);text(s,x+175,y+105,32);};
box(100,350,'15b7505','Add about page');
box(680,170,'bb23581','Add contact page');
highlight(660,160,400,160);
box(680,560,'5d904fe','Add search page');box(1260,560,'b9964cd','Add search styles');
arrow([[680,235],[600,300],[455,380]],{});
arrow([[680,625],[600,540],[455,480]],{});
arrow([[1260,625],[1190,610],[1035,625]],{});
rect(1130,190,330,80);text('HEAD -> main',1295,248,44);arrow([[1125,235],[1100,230],[1060,235]],{});
rect(1650,580,290,90);text('add-search',1795,642,44);arrow([[1645,625],[1630,620],[1615,625]],{});
text('main has a commit that add-search does not.',1000,820,50);
text('the label cannot just slide',1000,880,50);
signature();
