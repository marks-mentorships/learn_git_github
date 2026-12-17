// size: 2000x900
// ORIG_HEAD remembers where the branch was before a rebase, so one reset undoes it
const w=290,h=125;
function cm(x,y,hs,s,o){rect(x,y,w,h,o||{});text(hs,x+w/2,y+55,44);text(s,x+w/2,y+100,30);}
function link(xc,xp,y){arrow([[xc,y+h/2],[xc-30,y+h/2-6],[xp+w+6,y+h/2]],{strokeWidth:2.6});}
text('after git rebase main',60,100,52,'start');
cm(60,160,'79c803a','Add footer');
cm(420,160,'dfe149f','Add search page');cm(780,160,'c56796d','Add search styles');
link(420,60,160);link(780,420,160);
rect(750,330,410,70,{});text('HEAD -> add-search',955,382,38);arrow([[955,325],[955,310],[955,295]],{strokeWidth:2.6});
cm(420,520,'5d904fe','Add search page',{strokeLineDash:[14,12]});cm(780,520,'b9964cd','Add search styles',{strokeLineDash:[14,12]});
link(780,420,520);arrow([[420,585],[300,600],[250,300]],{strokeWidth:2.2,strokeLineDash:[10,10]});
highlight(1190,510,420,150);
rect(1210,530,380,100,{});text('ORIG_HEAD',1400,600,50);
arrow([[1210,580],[1160,585],[1080,585]],{strokeWidth:2.6});
text('git reset --hard ORIG_HEAD',1160,230,46,'start',BLUE);
text('puts add-search back on the old commits',1160,290,40,'start');
text('later: git reflog lists every old position (Stage 9)',60,800,44,'start');
signature();
