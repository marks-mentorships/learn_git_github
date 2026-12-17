// size: 2000x900
// bisect tests the middle commit, and each answer cuts the search range in half
text('18 commits, one of them broke the cart',1000,85,60);
const x0=110,st=100,w=80,y=340,h=80;
highlight(x0+8*st-15,y-15,w+30,h+30);
for(let i=0;i<18;i++){const x=x0+i*st;rect(x,y,w,h,{strokeWidth:2.6});text(String(i+1),x+w/2,y+55,40);if(i<17)line(x+w+4,y+h/2,x+st-4,y+h/2,{strokeWidth:1.8});}
text('good',x0+w/2,y-45,46);
text('bad',x0+17*st+w/2,y-45,46);
text('(HEAD)',x0+17*st+w/2,y-95,34);
text('test the middle',x0+8*st+w/2,y-45,48,'middle',BLUE);
arrow([[x0+8*st+w/2,y-25],[x0+8*st+w/2+4,y-15],[x0+8*st+w/2,y-8]],{stroke:BLUE,strokeWidth:3});
// brackets under each half
const by=y+h+50;
line(x0+st,by,x0+8*st+w,by,{strokeWidth:2.4});line(x0+st,by-14,x0+st,by,{strokeWidth:2.4});line(x0+8*st+w,by-14,x0+8*st+w,by,{strokeWidth:2.4});
line(x0+9*st,by,x0+17*st+w,by,{strokeWidth:2.4});line(x0+9*st,by-14,x0+9*st,by,{strokeWidth:2.4});line(x0+17*st+w,by-14,x0+17*st+w,by,{strokeWidth:2.4});
text('middle is bad:',x0+4.5*st+w/2,by+70,44);text('the bug is in 2 to 9',x0+4.5*st+w/2,by+125,44);
text('middle is good:',x0+13*st+w/2,by+70,44);text('the bug is in 10 to 18',x0+13*st+w/2,by+125,44);
text('half the commits are gone after one test.',1000,780,50);
signature();
