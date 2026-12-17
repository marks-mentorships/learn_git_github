// size: 2000x900
// reset moves the branch pointer back; the commits after it are no longer on main
const w=330,h=190,y0=380;
const cs=[['3cc81fc','Add budget','file'],['08e8cad','Add food','row'],['8d76f21','Add tax','column'],['886048d','Experiment:','new layout'],['f7dafb4','Experiment:','rewrite totals']];
highlight(1215,y0-20,765,h+40);
cs.forEach((c,i)=>{const x=35+i*400;rect(x,y0,w,h,i>2?{strokeLineDash:[14,12]}:{});text(c[0],x+w/2,y0+55,42);line(x+20,y0+75,x+w-20,y0+74,{strokeWidth:2});text(c[1],x+w/2,y0+120,36);text(c[2],x+w/2,y0+165,36);if(i<4)arrow([[x+w+8,y0+95],[x+w+40,y0+90],[x+w+70,y0+95]],{strokeWidth:2.6});});
rect(1725,200,150,64,{strokeLineDash:[10,10]});text('main',1800,246,42);
arrow([[1800,268],[1800,310],[1800,368]],{strokeWidth:2.4});
rect(925,200,150,64,{});text('main',1000,246,42);
arrow([[1000,268],[1000,310],[1000,368]],{strokeWidth:2.6});
arrow([[1715,215],[1500,140],[1250,140],[1090,215]],{stroke:BLUE,strokeWidth:3});
text('git reset HEAD~2',1400,105,52);
text("kept",430,660,48);text("every kind of reset moves the branch",430,720,38);
text('no longer on main',1480,660,48);
text('(the reflog still lists them for a while)',1480,720,38);
signature();
