// size: 2000x800
// squash: the branch's commits collapse into one new commit; the branch's own commits are not on main
const c=(x,y,h,s,w=340)=>{rect(x,y,w,110,{});text(h,x+w/2,y+48,40);text(s,x+w/2,y+92,30);};
text('main',140,150,52);
c(80,200,'42d319a','Add about page');
c(520,200,'e684b94','Add contact page');
highlight(940,170,500,170);
c(970,200,'b71840d','Add search (#3)',440);
arrow([[520,255],[490,255],[425,255]],{});arrow([[970,255],[940,255],[865,255]],{});
text('one commit, one parent',1470,270,44,'start');
text('add-search',200,520,52);
c(300,560,'a9d7c7b','Add search page',320);c(700,560,'1c352fa','Add search styles',340);
arrow([[700,615],[680,615],[625,615]],{strokeWidth:2.6});
text('these two never reach main:',1560,590,44);text('they stay on the branch',1560,650,44);
signature();
