// size: 2000x900
// issue, branch, PR with Closes #N, merge: the issue closes itself
const b=(x,w,l1,l2)=>{rect(x,160,w,180,{});text(l1,x+w/2,240,46);text(l2,x+w/2,295,34);};
b(60,430,'issue #2','Add a contributing guide');
b(570,380,'branch','add-contributing');
b(1030,400,'pull request','body: Closes #2');
b(1510,380,'merge','squash and merge');
[[500,560],[960,1020],[1440,1500]].forEach(a=>arrow([[a[0],250],[a[0]+30,235],[a[1],250]],{}));
highlight(1060,380,340,90);text('Closes #2',1230,448,58);
rect(60,560,430,160,{strokeWidth:2.6});text('issue #2',275,630,46);text('Open',275,690,48);
rect(1510,560,380,160,{strokeWidth:2.6});text('issue #2',1700,630,46);highlight(1570,640,260,70);text('Closed',1700,690,52);
arrow([[500,640],[950,600],[1500,640]],{stroke:BLUE,strokeWidth:3});
text('the merge closes it for you',1000,790,52);
signature();
