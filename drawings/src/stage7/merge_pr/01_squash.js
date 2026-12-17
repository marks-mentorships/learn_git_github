// size: 2000x900
// squash merge: all commits of the branch become one commit on main
const c=(x,y,h,s,w=280)=>{rect(x,y,w,110,{});text(h,x+w/2,y+48,40);text(s,x+w/2,y+92,30);};
text('add-about',200,110,52);
c(60,150,'e09a4d2','Add about page');c(60,310,'f4b21aa','Fix typo');c(60,470,'91c0d3e','Add heading');
highlight(430,230,560,300);
arrow([[350,205],[390,260],[450,300]],{});arrow([[350,365],[400,380],[450,385]],{});arrow([[350,525],[400,470],[450,430]],{});
text('gh pr merge',710,300,56);text('--squash',710,370,56);text('3 commits in, 1 out',710,455,42);
text('main',1250,110,52);
c(1100,150,'7d21b0c','Add todo');
highlight(1450,140,440,150);
c(1470,160,'b71840d','Add about page (#1)',400);
arrow([[1470,215],[1430,215],[1385,215]],{strokeWidth:2.6});
arrow([[1000,420],[1300,440],[1560,275]],{});
text('one tidy commit',1650,400,50);
text('its message is the PR title, plus the PR number',1000,780,46);
signature();
