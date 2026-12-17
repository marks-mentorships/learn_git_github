// size: 2000x1000
// merged branches already sit inside main's history; experiment still has a commit main lacks
const box=(x,y,h,s,fs=30)=>{rect(x,y,320,130);text(h,x+160,y+60,48);text(s,x+160,y+105,fs);};
box(140,330,'63c76c8','Add footer');box(610,330,'18aaad9','Add about page');box(1080,330,'eb5e2f3','Merge branch fix-typo',25);box(1550,330,'1b68df0','Try a dark theme');
box(610,640,'1b3f9c6','Fix typo on home');
arrow([[610,395],[580,385],[465,395]],{});
arrow([[1080,395],[1050,385],[935,395]],{});
arrow([[1550,395],[1520,385],[1405,395]],{});
arrow([[1120,465],[1050,540],[935,650]],{});
arrow([[610,705],[540,600],[430,470]],{});
rect(165,190,270,80);text('add-footer',300,248,42);arrow([[300,275],[305,300],[300,325]],{});
rect(1030,190,420,80);text('HEAD -> main',1240,248,42);arrow([[1240,275],[1245,300],[1240,325]],{});
rect(1590,190,260,80);text('experiment',1720,248,40);arrow([[1720,275],[1725,300],[1720,325]],{});
rect(650,820,240,80);text('fix-typo',770,878,42);arrow([[770,815],[775,790],[770,775]],{});
text('merged',300,530,48);text('merged',1000,878,48,'start');
highlight(1550,520,320,90);text('not merged',1710,585,52);
text('...',70,400,60);
signature();
