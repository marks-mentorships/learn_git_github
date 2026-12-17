// size: 2000x900
// a branch is only a label stuck on one commit, and HEAD is a label on that label
const C=[[150,'5dcd98d','Add home page'],[740,'f205f96','Add stylesheet'],[1330,'14f373a','Add about page']];
highlight(1425,200,260,100);
C.forEach(([x,h,s])=>{rect(x,420,430,200);text(h,x+215,505,56);text(s,x+215,580,40);});
arrow([[740,520],[690,505],[590,520]],{});
arrow([[1330,520],[1280,505],[1180,520]],{});
text('parent',665,480,34);
text('parent',1255,480,34);
rect(1440,205,230,90);text('main',1555,270,58);
rect(1440,60,230,80);text('HEAD',1555,120,54);
arrow([[1555,145],[1565,170],[1555,200]],{stroke:BLUE});
arrow([[1555,300],[1565,360],[1555,415]],{});
text('oldest',150,700,44,'start');
arrow([[330,690],[550,710],[800,690]],{strokeWidth:2.4});
text('newest',850,700,44,'start');
text('a branch is a sticky note on one commit',1000,820,58);
signature();
