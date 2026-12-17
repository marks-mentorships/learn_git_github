// size: 2000x1000
// a merge commit has two parents, one on each branch
const box=(x,y,h,s,w=350)=>{rect(x,y,w,130);text(h,x+w/2,y+60,48);text(s,x+w/2,y+105,32);};
box(60,400,'15b7505','Add about page');
box(560,200,'bb23581','Add contact page');
box(560,640,'5d904fe','Add search page');box(1040,640,'b9964cd','Add search styles');
arrow([[560,265],[520,300],[415,395]],{});
arrow([[560,705],[520,640],[415,535]],{});
arrow([[1040,705],[1000,695],[915,705]],{});
highlight(1470,380,420,170);
box(1500,400,'5430c9d','Merge branch',330);
arrow([[1500,440],[1300,360],[915,290]],{});
text('parent 1',1230,330,44);
arrow([[1620,540],[1500,650],[1395,690]],{});
text('parent 2',1650,640,44);
rect(1560,190,300,80);text('HEAD -> main',1710,248,40);arrow([[1650,275],[1655,320],[1650,395]],{});
rect(1060,840,290,80);text('add-search',1205,898,44);arrow([[1205,835],[1210,805],[1205,775]],{});
text('one commit, two parents: it joins both lines of work',1000,980,50);
signature();
