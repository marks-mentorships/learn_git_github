// git fetch tells laptop that the server has a commit it lacks; git status now says behind 1
rect(80,70,1130,760,{fill:'#fff',fillStyle:'solid'});
text('laptop$ git fetch',130,150,52,'start');
text('From ../server',130,215,42,'start');
text('   4391f05..312cb5a  main       -> origin/main',130,270,40,'start');
text('laptop$ git status -sb',130,370,52,'start');
highlight(120,395,1050,80);
text('## main...origin/main [behind 1]',130,455,48,'start');
text('laptop$ git log --oneline origin/main',130,560,52,'start');
text('312cb5a Add specials board',130,625,42,'start');
text('4391f05 Add menu',130,685,42,'start');
const cm=(x,y,h)=>{rect(x,y,170,70,{});text(h,x+85,y+48,32);};
cm(1380,250,'4391f05'); cm(1380,480,'312cb5a'); arrow([[1465,330],[1465,400],[1465,472]],{});
text('main',1710,300,46); arrow([[1630,285],[1580,285],[1560,285]],{stroke:INK});
text('origin/main',1710,530,46); arrow([[1570,515],[1585,515],[1560,515]],{});
text('behind 1',1640,720,60,'middle',BLUE);
signature();
