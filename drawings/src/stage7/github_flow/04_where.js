// size: 2000x1000
// the PR connects a pushed branch to main; after the merge main has one new commit and the branch is deleted
text('main',100,150,60,'start');text('add-about',100,640,60,'start');
const c=(x,y,h,s)=>{rect(x,y,280,120,{});text(h,x+140,y+52,44);text(s,x+140,y+98,30);};
c(300,90,'a3f9c1e','Add notes');c(660,90,'7d21b0c','Add todo');
c(1020,580,'e09a4d2','Add about.md');
c(1480,90,'5bc83f1','Add about page');
arrow([[580,150],[620,150],[655,150]],{strokeWidth:2.6});
arrow([[1480,150],[1440,150],[945,150]],{strokeWidth:2.6});
arrow([[1100,575],[1040,400],[820,215]],{strokeWidth:2.6});
text('branch starts here',900,410,44,'end');
arrow([[1310,610],[1500,500],[1590,225]],{stroke:BLUE,strokeWidth:3});
highlight(1560,330,330,70);text('pull request',1725,385,52);
text('squash merge',1725,450,40);
text('branch deleted after merge',1160,760,44);
text('main keeps one new commit, the branch is gone',1000,880,50);
signature();
