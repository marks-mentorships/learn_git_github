// size: 2000x900
// merge commit: both lines stay visible and a join commit sits on top
const c=(x,y,h,s,w=340)=>{rect(x,y,w,110,{});text(h,x+w/2,y+48,40);text(s,x+w/2,y+92,30);};
c(80,380,'42d319a','Add about page');
c(520,180,'e684b94','Add contact page');c(520,580,'a9d7c7b','Add search page');c(960,580,'1c352fa','Add search styles');
arrow([[520,235],[500,300],[425,375]],{});arrow([[520,635],[500,560],[425,495]],{});arrow([[960,635],[940,635],[865,635]],{});
highlight(1390,340,520,190);
c(1420,380,'d455706','Merge pull request #3',460);
arrow([[1420,420],[1250,330],[865,250]],{});arrow([[1660,495],[1500,640],[1305,640]],{});
text('two parents',1700,300,48);
text('git log --oneline --graph',1000,820,50);
signature();
