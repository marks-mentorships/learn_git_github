// size: 2000x900
// a remote is another copy of the repo; you and a teammate both push to it and fetch from it
const cm=(x,y,h)=>{rect(x,y,170,70,{});text(h,x+85,y+48,32);};
text('one project, three copies',1000,90,70);
highlight(730,200,540,400);
rect(60,220,500,380,{}); rect(750,220,500,380,{}); rect(1440,220,500,380,{});
text('your laptop',310,290,56); text('~/git-learn-practice',310,345,34);
text('origin',1000,290,60); text('GitHub, the shared copy',1000,345,38);
text("Priya's laptop",1690,290,56); text('her own clone',1690,345,38);
cm(100,430,'4391f05');
cm(780,430,'4391f05'); cm(1010,430,'312cb5a'); line(950,465,1010,465,{});
cm(1470,430,'4391f05'); cm(1700,430,'312cb5a'); line(1640,465,1700,465,{});
arrow([[580,440],[665,420],[740,440]],{});  text('push',660,395,44);
arrow([[740,520],[655,540],[580,520]],{}); text('fetch',660,595,44);
arrow([[1430,440],[1345,420],[1260,440]],{stroke:BLUE,strokeWidth:3.2}); text('push',1345,395,44);
arrow([[1260,520],[1345,540],[1430,520]],{}); text('fetch',1345,595,44);
text('Priya pushed 312cb5a. Your laptop has not fetched it yet.',1000,720,50);
signature();
