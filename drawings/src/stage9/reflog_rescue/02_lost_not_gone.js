// size: 2000x900
// after reset --hard the branch no longer reaches the commit, but the commit object and its reflog entry remain
text('after git reset --hard HEAD~1',1000,80,60);
const w=330,h=190,y0=330;
const cs=[['d13d075','Add home','page'],['0ca72b0','Add about','page'],['f109120','Add pricing','page']];
highlight(1020,y0-20,370,h+40);
cs.forEach((c,i)=>{const x=200+i*420;rect(x,y0,w,h,i==2?{strokeLineDash:[14,12]}:{});text(c[0],x+w/2,y0+55,42);line(x+20,y0+75,x+w-20,y0+74,{strokeWidth:2});text(c[1],x+w/2,y0+120,36);text(c[2],x+w/2,y0+165,36);if(i<2)arrow([[x+w+8,y0+95],[x+w+40,y0+90],[x+w+80,y0+95]],{strokeWidth:2.6});});
rect(655,160,150,64,{});text('main',730,206,42);
arrow([[730,228],[730,270],[730,320]],{strokeWidth:2.6});
text('no branch points here',1205,290,40);
text('but git keeps the commit',1205,690,44);
text('and HEAD@{1} in the reflog still names it',1205,750,44);
arrow([[1205,640],[1205,600],[1205,555]],{stroke:BLUE,strokeWidth:3});
text('main moved back,',320,600,40);
text('the files went with it',320,650,40);
signature();
