// size: 2000x700
// HEAD~N counts commits back from the tip; a hash names a commit directly
const w=330,h=180,y0=250;
const cs=[['3cc81fc','Add budget file','HEAD~4'],['08e8cad','Add food row','HEAD~3'],['8d76f21','Add tax column','HEAD~2'],['886048d','Experiment: new layout','HEAD~1'],['f7dafb4','Experiment: rewrite totals','HEAD']];
highlight(785,y0-20,380,h+40);
cs.forEach((c,i)=>{const x=35+i*400;rect(x,y0,w,h,{});text(c[0],x+w/2,y0+55,42);line(x+20,y0+75,x+w-20,y0+74,{strokeWidth:2});if(i>2){text('Experiment:',x+w/2,y0+120,32);text(c[1].slice(12),x+w/2,y0+158,32);}else text(c[1],x+w/2,y0+135,34);text(c[2],x+w/2,y0+h+75,52);if(i<4)arrow([[x+w+8,y0+85],[x+w+40,y0+80],[x+w+70,y0+85]],{strokeWidth:2.6});});
text('go back to here:',975,100,46);
text('git reset --hard HEAD~2',975,160,46);
text('or by hash: git reset --hard 8d76f21',975,640,44);
arrow([[975,185],[975,215],[975,240]],{stroke:BLUE,strokeWidth:3});
signature();
