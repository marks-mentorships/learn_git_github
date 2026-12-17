// a commit made on github.com lands on GitHub only; your laptop does not know about it
const cm=(x,y,h)=>{rect(x,y,170,64,{});text(h,x+85,y+44,30);};
rect(60,70,1080,760,{});
rect(90,100,1020,70,{}); text('github.com/you/git-learn-practice',130,148,42,'start');
text('Add file  >  Create new file',130,250,48,'start');
rect(110,290,480,70,{}); text('notes.md',140,340,44,'start');
rect(110,390,980,170,{}); text('Notes from GitHub',140,455,40,'start');
highlight(110,590,980,150);
rect(130,610,520,70,{}); text('Add notes',160,660,44,'start');
rect(700,610,360,70,{stroke:BLUE,strokeWidth:3.5}); text('Commit changes',880,660,42);
text('the commit message',130,725,34,'start');
text('on GitHub (origin)',1560,110,52); text('on your laptop',1560,480,52);
cm(1290,170,'c7e9a02'); cm(1560,170,'d41b6e8'); arrow([[1465,200],[1520,200],[1552,200]],{});
text('Add notes',1645,290,38);
cm(1290,550,'c7e9a02'); text('main',1375,665,42);
text('behind 1',1700,605,56,'middle',BLUE);
text('your laptop has not fetched yet',1560,760,38);
signature();
