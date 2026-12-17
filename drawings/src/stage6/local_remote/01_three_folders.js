// the exercise folder holds a shared bare repo and two clones that push and pull through it
const cm=(x,y,h)=>{rect(x,y,170,70,{});text(h,x+85,y+48,32);};
text('playground/local_remote/',60,90,60,'start');
highlight(720,170,560,430);
rect(60,190,520,410,{}); rect(740,190,520,410,{}); rect(1420,190,520,410,{});
text('laptop/',320,265,64); text('your clone',320,320,40);
text('server.git',1000,265,64); text('plays the part of GitHub',1000,320,38);
text('teammate/',1680,265,64); text("Priya's clone",1680,320,40);
cm(100,400,'4391f05'); text('menu.txt',185,520,36);
cm(780,400,'4391f05'); cm(1010,400,'312cb5a'); line(950,435,1010,435,{});
text('bare: history only, no files',1000,540,38);
cm(1460,400,'4391f05'); cm(1690,400,'312cb5a'); line(1630,435,1690,435,{});
text('menu.txt  specials.txt',1680,520,36);
arrow([[600,410],[675,395],[730,410]],{}); text('push',665,365,42);
arrow([[730,500],[660,520],[600,505]],{}); text('pull',665,575,42);
arrow([[1410,410],[1335,395],[1270,410]],{stroke:BLUE,strokeWidth:3.2}); text('push',1340,365,42);
text('Priya already pushed her commit.',1000,720,52);
text('laptop/ was cloned before that, so it is one commit behind.',1000,790,48);
signature();
