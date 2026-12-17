// size: 2000x1150
// rebase replays each commit on top of main's tip: same change and message, new hash
const w=270,h=125;
function cm(x,y,hs,s,o){rect(x,y,w,h,o||{});text(hs,x+w/2,y+55,44);text(s,x+w/2,y+100,28);}
function link(xc,yc,xp,yp){arrow([[xc,yc+h/2],[xc-35,(yc+yp)/2+h/2-5],[xp+w+6,yp+h/2]],{strokeWidth:2.6});}
function tag(x,y,s,w2){rect(x,y,w2,70,{});text(s,x+w2/2,y+52,44);}
text('before',60,90,54,'start');
cm(60,230,'15b7505','Add about page');
cm(400,140,'bb23581','Add contact page');cm(740,140,'79c803a','Add footer');
cm(400,330,'5d904fe','Add search page');cm(740,330,'b9964cd','Add search styles');
link(400,140,60,230);link(740,140,400,140);link(400,330,60,230);link(740,330,400,330);
tag(1130,167,'main',200);arrow([[1130,200],[1090,190],[1020,205]],{strokeWidth:2.6});
tag(1130,357,'add-search',320);arrow([[1130,390],[1090,380],[1020,395]],{strokeWidth:2.6});
text('after git rebase main',60,680,54,'start');
cm(60,760,'15b7505','Add about page');cm(400,760,'bb23581','Add contact page');cm(740,760,'79c803a','Add footer');
highlight(1050,735,650,175);
cm(1080,760,'dfe149f','Add search page');cm(1420,760,'c56796d','Add search styles');
link(400,760,60,760);link(740,760,400,760);link(1080,760,740,760);link(1420,760,1080,760);
tag(780,640,'main',200);arrow([[840,715],[850,735],[870,750]],{strokeWidth:2.6});
tag(1460,960,'add-search',320);arrow([[1600,955],[1600,930],[1590,910]],{strokeWidth:2.6});
text('same changes, same messages, new hashes',900,1060,50);
text('your hashes will differ',900,1115,36);
signature();
