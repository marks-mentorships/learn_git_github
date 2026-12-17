// size: 2000x900
// revert adds a new commit on the end that undoes an old one; nothing is removed
const w=330,h=190,y0=330;
const cs=[['9977ef5','Add order','page'],['b3a398b','Change button','color to red'],['9cc8b77','Add','footer'],['67a65f1','Add contact','link'],['c999a3a','Revert "Change','button color to red"']];
highlight(1590,y0-20,400,h+40);
cs.forEach((c,i)=>{const x=35+i*400;rect(x,y0,w,h,i==4?{}:{});text(c[0],x+w/2,y0+55,42);line(x+20,y0+75,x+w-20,y0+74,{strokeWidth:2});text(c[1],x+w/2,y0+120,i==4?32:36);text(c[2],x+w/2,y0+165,i==4?32:36);if(i<4)arrow([[x+w+8,y0+95],[x+w+40,y0+90],[x+w+70,y0+95]],{strokeWidth:2.6});});
rect(1725,160,150,64,{});text('main',1800,206,42);
arrow([[1800,228],[1800,270],[1800,318]],{strokeWidth:2.4});
arrow([[1660,y0+h+10],[1500,y0+h+120],[600,y0+h+120],[440,y0+h+10]],{stroke:BLUE,strokeWidth:3});
text('undoes',1050,y0+h+95,50);
text('the bad commit stays in the history',1050,780,46);
text('the new commit cancels its change',1050,835,46);
signature();
