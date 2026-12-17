// git push sends your new commit to GitHub; origin/main moves to meet main
const cm=(x,y,h)=>{rect(x,y,170,64,{});text(h,x+85,y+44,30);};
text('commit todo.md',60,90,56,'start');
cm(100,170,'c7e9a02'); cm(360,170,'d41b6e8'); cm(620,170,'5af03c1');
arrow([[275,200],[330,200],[352,200]],{}); arrow([[535,200],[590,200],[612,200]],{});
text('origin/main',445,290,40); text('main',705,290,44);
text('Add todo list',705,350,36);
highlight(1020,150,800,70);
text('## main...origin/main [ahead 1]',1030,205,46,'start');
line(60,430,1940,430,{strokeWidth:2});
text('git push',60,510,56,'start');
cm(100,590,'c7e9a02'); cm(360,590,'d41b6e8'); cm(620,590,'5af03c1');
arrow([[275,620],[330,620],[352,620]],{}); arrow([[535,620],[590,620],[612,620]],{});
text('origin/main',705,710,40,'middle',BLUE); text('main',705,765,44);
text('d41b6e8..5af03c1  main -> main',1030,610,44,'start');
text('## main...origin/main',1030,700,46,'start');
text('(nothing in brackets = in sync)',1030,760,38,'start');
signature();
