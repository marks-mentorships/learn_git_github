// commit, then pull (a merge commit), then push: three steps from diverged to in sync
const cm=(x,y,h)=>{rect(x,y,140,60,{});text(h,x+70,y+42,28);};
const panel=(ox)=>{ cm(ox+20,300,'4391f05'); cm(ox+220,180,'312cb5a'); cm(ox+220,420,'9b8a278');
  arrow([[ox+165,315],[ox+190,250],[ox+212,215]],{}); arrow([[ox+165,350],[ox+190,420],[ox+212,455]],{}); };
const merge=(ox)=>{ cm(ox+410,300,'2e6d139'); arrow([[ox+365,215],[ox+395,260],[ox+420,292]],{}); arrow([[ox+365,455],[ox+395,400],[ox+420,370]],{}); };
line(670,60,670,640,{strokeWidth:2}); line(1330,60,1330,640,{strokeWidth:2});
text('1  commit',340,95,58); text('2  git pull',1000,95,58); text('3  git push',1660,95,58);
panel(20);
text('server.git main',330,155,36); text('laptop main',330,520,36);
text('312cb5a  Add specials board',330,590,32); text('9b8a278  Add opening hours',330,635,32);
panel(690); merge(690);
text('server.git main',1000,155,36);
highlight(1090,285,170,90);
text('laptop main',1170,445,34); text('merge commit',1170,495,34);
panel(1350); merge(1350);
text('server.git main',1670,155,36);
text('laptop main',1830,445,34); text('server.git main',1830,495,34,'middle',BLUE);
text('after the push: ahead 0, behind 0',1000,740,50);
signature();
