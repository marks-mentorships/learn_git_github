// size: 2000x1150
// merge ties two lines together with a new commit; rebase moves your commits so history stays one straight line
const w=260,h=120;
function cm(x,y,hs,s,o){rect(x,y,w,h,o||{});text(hs,x+w/2,y+52,44);text(s,x+w/2,y+98,28);}
function link(xc,yc,xp,yp){arrow([[xc,yc+h/2],[xc-40,(yc+yp)/2+h/2-6],[xp+w+6,yp+h/2]],{strokeWidth:2.8});}
text('git merge main',60,110,58,'start');
cm(60,180,'15b7505','Add about page');
cm(400,180,'bb23581','Add contact page');
cm(740,180,'79c803a','Add footer');
cm(400,360,'5d904fe','Add search page');
cm(740,360,'b9964cd','Add search styles');
link(400,180,60,180);link(740,180,400,180);
arrow([[400,420],[330,330],[320,300]],{strokeWidth:2.8});
link(740,360,400,360);
highlight(1150,225,320,190);
cm(1180,260,'e8a14c2','Merge branch');
arrow([[1180,320],[1060,250],[1006,240]],{strokeWidth:2.8});
arrow([[1180,350],[1100,400],[1006,420]],{strokeWidth:2.8});
text('a fork, then a join',1700,330,44);
text('git rebase main',60,700,58,'start');
cm(60,770,'15b7505','Add about page');
cm(400,770,'bb23581','Add contact page');
cm(740,770,'79c803a','Add footer');
highlight(1050,745,670,170);
cm(1080,770,'dfe149f','Add search page');
cm(1420,770,'c56796d','Add search styles');
link(400,770,60,770);link(740,770,400,770);link(1080,770,740,770);link(1420,770,1080,770);
text('one straight line',1500,980,46);
arrow([[1450,940],[1440,915],[1450,905]],{stroke:BLUE,strokeWidth:3});
cm(400,960,'5d904fe','Add search page',{strokeLineDash:[14,12]});
cm(740,960,'b9964cd','Add search styles',{strokeLineDash:[14,12]});
text('old copies: no branch points here',1080,1030,36,'start');
signature();
