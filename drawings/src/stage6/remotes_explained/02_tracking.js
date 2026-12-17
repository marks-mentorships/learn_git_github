// origin/main is your laptop's note of where main was on GitHub the last time you looked
const cm=(x,y,h,s)=>{rect(x,y,190,80,{});text(h,x+95,y+54,36);if(s)text(s,x+95,y+135,40,'middle',INK);};
text('before git fetch',60,90,60,'start');
cm(240,150,'4391f05'); 
text('main',335,320,46); text('origin/main',335,375,46);
arrow([[335,285],[335,262],[335,240]],{});
text('GitHub already has 312cb5a.',760,180,46,'start'); text('This repo has not heard about it.',760,240,46,'start');
line(60,450,1940,450,{strokeWidth:2});
text('after git fetch',60,530,60,'start');
cm(240,590,'4391f05'); cm(560,590,'312cb5a'); arrow([[440,630],[500,630],[552,630]],{});
text('main',335,760,46); arrow([[335,725],[335,700],[335,682]],{});
highlight(525,770,265,75);
text('origin/main',655,820,46); arrow([[655,765],[655,730],[655,682]],{stroke:BLUE,strokeWidth:3.2});
text('main did not move.',1100,630,46,'start'); text('Only origin/main did.',1100,690,46,'start');
signature();
