// git pull fetches d41b6e8 and moves main forward to it, a fast-forward with no merge commit
const cm=(x,y,h)=>{rect(x,y,190,70,{});text(h,x+95,y+48,32);};
text('before git pull',60,90,56,'start');
cm(150,160,'c7e9a02'); cm(470,160,'d41b6e8'); arrow([[345,195],[410,195],[462,195]],{});
text('main',245,300,44); text('origin/main',565,300,44);
line(60,400,1940,400,{strokeWidth:2});
text('after git pull',60,480,56,'start');
cm(150,550,'c7e9a02'); cm(470,550,'d41b6e8'); arrow([[345,585],[410,585],[462,585]],{});
highlight(380,660,330,120);
text('main',565,710,44); text('origin/main',565,765,44);
text('$ git pull',1060,540,50,'start');
text('Updating c7e9a02..d41b6e8',1060,610,38,'start');
text('Fast-forward',1060,670,38,'start');
text(' notes.md | 1 +',1060,730,38,'start');
text('no merge commit: nothing to merge',1060,230,46,'start');
text('your commits are untouched',1060,290,46,'start');
signature();
