// size: 2000x900
// git branch rescue f109120 puts a new branch name back on the lost commit
text('git branch rescue f109120',1000,80,64);
const w=330,h=190,y0=380;
const cs=[['d13d075','Add home','page'],['0ca72b0','Add about','page'],['f109120','Add pricing','page']];
highlight(985,y0-20,370,h+40);
cs.forEach((c,i)=>{const x=200+i*420;rect(x,y0,w,h,{});text(c[0],x+w/2,y0+55,42);line(x+20,y0+75,x+w-20,y0+74,{strokeWidth:2});text(c[1],x+w/2,y0+120,36);text(c[2],x+w/2,y0+165,36);if(i<2)arrow([[x+w+8,y0+95],[x+w+40,y0+90],[x+w+80,y0+95]],{strokeWidth:2.6});});
rect(655,200,150,64,{});text('main',730,246,42);
arrow([[730,268],[730,310],[730,370]],{strokeWidth:2.6});
rect(1000,200,300,64,{});text('rescue',1150,246,42);
arrow([[1150,268],[1150,310],[1150,370]],{stroke:BLUE,strokeWidth:3});
text('main stays where it was.',1000,690,50);
text('rescue holds the commit you thought was gone.',1000,760,50);
signature();
