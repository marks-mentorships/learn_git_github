// git pull merges the two lines into one merge commit, then git push is accepted
const cm=(x,y,h)=>{rect(x,y,170,64,{});text(h,x+85,y+44,30);};
text('git pull',60,90,56,'start');
cm(80,260,'5af03c1'); cm(340,160,'8e21f4c'); cm(340,380,'2b7d9a3');
arrow([[255,275],[300,215],[332,195]],{}); arrow([[255,310],[300,375],[332,410]],{});
cm(620,270,'f6c01d4');
arrow([[515,195],[580,240],[612,285]],{}); arrow([[515,410],[580,355],[612,318]],{});
highlight(605,255,200,95);
text('main  (merge commit)',560,445,40,'start'); text("Merge branch 'main' of ...",560,495,34,'start');
text('origin/main',425,135,38);
text('ahead 2, behind 0',1300,240,52,'middle',BLUE);
text('merged: both commits are in main',1300,330,44);
line(60,570,1940,570,{strokeWidth:2});
text('git push',60,650,56,'start');
text('8e21f4c..f6c01d4  main -> main',1000,650,48,'start');
text('origin/main = main',1000,730,48,'start');
text('GitHub keeps your commit, the edit, and the merge',1000,800,40,'start');
cm(120,700,'8e21f4c'); cm(420,700,'f6c01d4'); arrow([[300,732],[360,732],[412,732]],{}); text('origin/main',505,810,40,'middle',BLUE);
signature();
