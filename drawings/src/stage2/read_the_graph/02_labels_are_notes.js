// size: 2000x950
// branches and tags are labels stuck on one commit; the commit itself does not change
const xs=[400,900,1400], hs=['cc53d19','2d5c593','8f4507d'], sj=['Add README','Add price list','Add tax calculation'];
xs.forEach((x,i)=>{ell(x,620,230,120,{fill:'#fff',fillStyle:'solid'});text(hs[i],x,634,42);text(sj[i],x,760,44);});
arrow([[1285,620],[1200,610],[1025,620]],{strokeWidth:3});
arrow([[785,620],[700,610],[525,620]],{strokeWidth:3});
highlight(1210,170,380,100);
rect(1230,180,340,80,{});text('HEAD -> main',1400,240,46);
rect(850,300,300,80,{});text('tag: v1.0',1000,360,46);
rect(1650,300,300,80,{});text('fix-tax',1800,360,46);
arrow([[1400,275],[1400,420],[1400,540]],{strokeWidth:3});
arrow([[1050,395],[1200,470],[1300,545]],{strokeWidth:3});
arrow([[1760,395],[1650,470],[1500,555]],{strokeWidth:3});
text('three labels, one commit',440,210,52);
text('a branch label moves when you commit',440,300,38);
text('a tag label stays where you put it',440,360,38);
signature();
