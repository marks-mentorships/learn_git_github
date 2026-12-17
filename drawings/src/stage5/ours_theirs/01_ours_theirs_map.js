// size: 2000x900
// on main, merging redesign: ours is main (HEAD), theirs is redesign
const card=(x,y,w,h,a,b)=>{rect(x,y,w,h,{});text(a,x+w/2,y+h/2-5,46);text(b,x+w/2,y+h/2+50,36);};
card(60,360,360,170,'2f33a13','Add bakery site');
highlight(560,110,640,230);
card(570,120,620,200,'7f48a88','Move the site to port 8080');
card(570,570,620,200,'c640c21','Redesign the site');
curve([[420,400],[500,300],[570,230]]); curve([[420,490],[500,600],[570,670]]);
text('$ git merge redesign',1400,120,52,'start');
text('you are on main',1400,185,44,'start');
text('ours',1400,330,80,'start'); text('= HEAD = main',1620,330,46,'start');
text('the side you stand on',1400,395,42,'start');
text('theirs',1400,610,80,'start'); text('= redesign',1690,610,46,'start');
text('the side you pull in',1400,675,42,'start');
arrow([[1380,330],[1300,290],[1200,250]],{stroke:BLUE,strokeWidth:3});
arrow([[1380,610],[1300,650],[1200,670]],{});
text('main',880,85,48); text('redesign',880,830,48);
signature();
