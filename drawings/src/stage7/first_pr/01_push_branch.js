// size: 2000x900
// the branch exists on your computer first; push -u copies it to origin and remembers the link
rect(100,100,780,380,{});text('your computer',490,170,54);
rect(1120,100,780,380,{});text('GitHub (origin)',1510,170,54);
const c=(x,y,h,s)=>{rect(x,y,300,110,{});text(h,x+150,y+48,40);text(s,x+150,y+90,30);};
c(150,250,'7d21b0c','main');c(500,250,'e09a4d2','add-about');
arrow([[495,305],[475,305],[455,305]],{});
c(1170,250,'7d21b0c','main');
highlight(1540,240,340,130);c(1560,250,'e09a4d2','add-about');
arrow([[1555,305],[1520,305],[1475,305]],{});
arrow([[700,385],[950,450],[1300,440],[1710,380]],{stroke:BLUE,strokeWidth:3});
text('git push -u origin add-about',1000,580,54);
text('-u: this branch now follows origin/add-about',1000,670,44);
text('later, a plain git push and git pull just work',1000,730,44);
text('the PR can only be opened after this push',1000,830,50);
signature();
