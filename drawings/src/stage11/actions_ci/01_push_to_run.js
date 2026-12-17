// size: 2000x900
// a push is an event; GitHub answers it by running ci.yml on a fresh machine
const bx=(x,y,w,h,lines,size=44)=>{rect(x,y,w,h);lines.forEach((l,i)=>text(l,x+w/2,y+70+i*58,size));};
bx(60,300,380,230,['you','$ git push','origin main'],46);
bx(540,300,380,230,['GitHub','sees a','push event'],46);
highlight(1000,280,420,290);
bx(1020,300,380,230,['a fresh runner','ubuntu-latest','runs ci.yml'],46);
rect(1500,300,380,230);
line(1590,420,1650,480,{strokeWidth:8});line(1650,480,1790,350,{strokeWidth:8});
text('green tick',1690,590,46);
arrow([[450,415],[490,405],[530,415]],{});
arrow([[930,415],[970,405],[1010,415]],{});
arrow([[1410,415],[1450,405],[1490,415]],{});
text('on: push',730,250,44,'middle',BLUE);
arrow([[730,265],[735,275],[730,295]],{stroke:BLUE,strokeWidth:2.4});
text('every push to the repo starts a run',1000,760,54);
text('no setup on your side: the machine is new each time',1000,830,40,'middle','#666');
signature();
