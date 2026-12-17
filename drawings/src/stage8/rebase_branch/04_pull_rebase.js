// size: 2000x1000
// git pull merges by default; git pull --rebase moves your local commits on top of origin
const w=250,h=115;
function cm(x,y,hs,s,o){rect(x,y,w,h,o||{});text(hs,x+w/2,y+50,42);text(s,x+w/2,y+93,28);}
function link(xc,yc,xp,yp){arrow([[xc,yc+h/2],[xc-30,(yc+yp)/2+h/2-5],[xp+w+6,yp+h/2]],{strokeWidth:2.6});}
text('git pull',60,100,54,'start');
cm(60,160,'a1f3c9d','Add notes');
cm(380,160,'e72b0a4','Priya: edit notes');
cm(380,320,'4d8c1b7','Sam: add todo');
link(380,160,60,160);arrow([[380,375],[330,300],[316,275]],{strokeWidth:2.6});
highlight(740,225,420,190);
cm(780,250,'9ab3e05','Merge branch');
arrow([[780,305],[700,270],[636,220]],{strokeWidth:2.6});arrow([[780,330],[720,370],[636,380]],{strokeWidth:2.6});
text('a merge commit',1380,340,44);
text('git pull --rebase',60,640,54,'start');
cm(60,700,'a1f3c9d','Add notes');
cm(380,700,'e72b0a4','Priya: edit notes');
highlight(690,685,360,160);
cm(720,700,'c05e7a2','Sam: add todo');
link(380,700,60,700);link(720,700,380,700);
text('your commit moved to the end',1380,780,44);
text('no merge commit, one straight line',1000,960,50);
signature();
