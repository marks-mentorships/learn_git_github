// size: 2000x900
// rebase and merge: the branch's commits are copied on top of main with new hashes; a straight line
const c=(x,y,h,s,w=330)=>{rect(x,y,w,110,{});text(h,x+w/2,y+48,40);text(s,x+w/2,y+92,30);};
text('straight line, no join commit',1000,120,52);
c(60,200,'42d319a','Add about page',300);c(420,200,'e684b94','Add contact page',320);
highlight(790,170,1100,170);
c(820,200,'4d9ed6a','Add search page',320);c(1190,200,'1886287','Add search styles',340);
arrow([[420,255],[400,255],[365,255]],{});arrow([[820,255],[790,255],[745,255]],{});arrow([[1190,255],[1170,255],[1145,255]],{});
c(820,560,'a9d7c7b','Add search page',320);c(1190,560,'1c352fa','Add search styles',340);
arrow([[980,550],[980,460],[980,350]],{strokeWidth:2.6});
arrow([[1360,550],[1360,460],[1360,350]],{strokeWidth:2.6});
text('copied as new commits',1420,445,44,'start');
text('old commits, old hashes',1100,740,44);
text('same changes, new hashes on main',1000,820,44);
signature();
