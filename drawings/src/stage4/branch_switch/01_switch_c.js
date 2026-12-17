// size: 2000x900
// git switch -c makes a new label on the current commit and moves HEAD onto it
const box=(x,y,h,s)=>{rect(x,y,300,130);text(h,x+150,y+60,48);text(s,x+150,y+105,34);};
box(90,330,'f205f96','Add stylesheet');box(470,330,'14f373a','Add about page');
arrow([[470,395],[440,385],[395,395]],{});
rect(440,190,360,80);text('HEAD -> main',620,248,44);arrow([[620,275],[625,305],[620,325]],{});
arrow([[850,400],[950,370],[1050,400]],{stroke:BLUE});
text('git switch',950,300,42);text('-c add-footer',950,350,42);
box(1100,330,'f205f96','Add stylesheet');box(1480,330,'14f373a','Add about page');
arrow([[1480,395],[1450,385],[1405,395]],{});
rect(1530,190,200,80);text('main',1630,248,50);arrow([[1630,275],[1635,305],[1630,325]],{});
highlight(1370,560,540,100);
rect(1380,570,520,80);text('HEAD -> add-footer',1640,628,44);arrow([[1640,565],[1645,520],[1640,470]],{});
text('before',440,780,50);text('after',1500,780,50);
text('a new label, same commit',1000,860,48);
signature();
