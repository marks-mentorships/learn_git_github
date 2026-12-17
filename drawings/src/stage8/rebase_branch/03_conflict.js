// size: 2000x1000
// when a replayed commit conflicts, rebase pauses: fix, git add, git rebase --continue, or give up with --abort
function box(x,y,w,h,t1,t2,s2){rect(x,y,w,h,{});text(t1,x+w/2,y+(t2?62:h/2+14),46);if(t2)text(t2,x+w/2,y+118,s2||34);}
box(30,380,300,170,'rebase','git rebase main');
arrow([[330,465],[355,455],[385,465]],{});
highlight(370,360,330,210);
box(390,370,300,190,'stops','CONFLICT',38);
arrow([[690,465],[715,455],[735,465]],{});
box(740,380,300,170,'1. edit file','remove markers');
arrow([[1040,465],[1065,455],[1085,465]],{});
box(1090,380,300,170,'2. git add','the file');
arrow([[1390,465],[1415,455],[1435,465]],{});
box(1440,380,420,170,'3. continue','git rebase --continue',32);
arrow([[1650,555],[1640,720],[1000,730],[560,700],[540,570]],{strokeWidth:2.6});
text('next commit: same steps, or done',1060,790,42);
arrow([[540,365],[520,250],[620,160]],{stroke:BLUE,strokeWidth:3.2});
box(640,60,520,110,'git rebase --abort');
text('back to before the rebase',1200,130,40,'start');
text('inside a rebase, HEAD side = main, other side = your commit',1000,920,46);
signature();
