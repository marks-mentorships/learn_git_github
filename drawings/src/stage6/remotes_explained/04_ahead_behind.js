// ahead 1 means one local commit not on origin; behind 2 means two commits on origin you do not have
const cm=(x,y,h,s)=>{rect(x,y,170,70,{});text(h,x+85,y+48,32);if(s)text(s,x+85,y+125,38);};
cm(80,360,'4391f05');
arrow([[260,380],[330,300],[400,250]],{}); arrow([[260,420],[330,500],[400,550]],{});
cm(410,215,'a3f9c1e'); text('main',495,155,46);
highlight(395,205,200,95);
cm(410,515,'312cb5a'); cm(670,515,'e51d07b'); arrow([[590,550],[620,550],[662,550]],{});
text('origin/main',755,640,46);
text('ahead 1',495,350,50);
text('behind 2',640,730,50,'middle',BLUE);
text('$ git status -sb',1020,160,50,'start');
text('## main...origin/main [ahead 1, behind 2]',1020,230,40,'start');
text('$ git status',1020,330,50,'start');
text("Your branch and 'origin/main' have diverged,",1020,400,40,'start');
text('and have 1 and 2 different commits each,',1020,455,40,'start');
text('respectively.',1020,510,40,'start');
text('ahead  = you have it, GitHub does not',1020,640,42,'start');
text('behind = GitHub has it, you do not',1020,700,42,'start');
signature();
