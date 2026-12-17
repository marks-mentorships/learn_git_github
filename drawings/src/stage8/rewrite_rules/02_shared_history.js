// size: 2000x1000
// Priya built on Sam's old commit; after Sam rewrites it, their histories no longer match
const w=300,h=125;
function cm(x,y,hs,s,o){rect(x,y,w,h,o||{});text(hs,x+w/2,y+55,44);text(s,x+w/2,y+100,30);}
function link(xc,yc,xp,yp){arrow([[xc,yc+h/2],[xc-30,(yc+yp)/2+h/2-5],[xp+w+6,yp+h/2]],{strokeWidth:2.6});}
text("Priya's copy",60,100,52,'start');
cm(60,150,'15b7505','Add about page');cm(440,150,'a1f3c9d','Add search page');cm(820,150,'e72b0a4','Priya: add styles');
link(440,150,60,150);link(820,150,440,150);
text("Sam's copy after a rebase or amend",60,520,52,'start');
cm(60,570,'15b7505','Add about page');
highlight(410,550,340,170);
cm(440,570,'7be10c3','Add search page');
link(440,570,60,570);
cm(440,760,'a1f3c9d','old commit',{strokeLineDash:[14,12]});
text('Priya built on this one',800,830,42,'start');
text('same message, different commits',1500,360,44);
text('git cannot tell which one is right',1500,440,44);
text('rewrite only commits nobody else has',1500,520,44);
signature();
