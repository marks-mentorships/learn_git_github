// size: 2000x1000
// a new commit makes the current branch label slide forward to it
const box=(x,y,h,s)=>{rect(x,y,330,130);text(h,x+165,y+60,48);text(s,x+165,y+105,34);};
text('before',120,150,56,'start');
box(120,220,'5dcd98d','Add home page');box(560,220,'f205f96','Add stylesheet');box(1000,220,'14f373a','Add about page');
arrow([[560,285],[520,275],[455,285]],{});arrow([[1000,285],[960,275],[895,285]],{});
rect(995,90,340,80);text('HEAD -> main',1165,148,44);
arrow([[1165,175],[1170,200],[1165,215]],{});
line(100,480,1900,478,{strokeWidth:2});
text('after git commit -m "Add footer"',120,590,56,'start');
box(120,680,'5dcd98d','Add home page');box(560,680,'f205f96','Add stylesheet');box(1000,680,'14f373a','Add about page');
highlight(1425,670,350,150);
box(1440,680,'71d2ea4','Add footer');
arrow([[560,745],[520,735],[455,745]],{});arrow([[1000,745],[960,735],[895,745]],{});arrow([[1440,745],[1400,735],[1335,745]],{});
rect(1435,550,340,80);text('HEAD -> main',1605,608,44);
arrow([[1605,635],[1610,660],[1605,675]],{});
arrow([[1080,615],[1200,580],[1420,590]],{stroke:BLUE});
text('slides forward',1220,540,42);
text('the old commits do not move',1000,930,50);
signature();
