// size: 2000x900
// a tag is a fixed name on one commit; v0.9 and v1.0.0 stay put while main moves on
text('tags mark releases',1000,85,60);
const cs=[['8a66ff9','Add','login'],['5852261','Release','prep 0.9'],['aa3f522','Add','search'],['1f78e10','Add','export'],['dbadfc7','Release','prep 1.0'],['0f9ae69','Start','1.1 work']];
const w=270,h=190,y0=400;
cs.forEach((c,i)=>{const x=40+i*325;rect(x,y0,w,h,{});text(c[0],x+w/2,y0+55,40);line(x+20,y0+75,x+w-20,y0+74,{strokeWidth:2});text(c[1],x+w/2,y0+120,36);text(c[2],x+w/2,y0+165,36);if(i<5)arrow([[x+w+6,y0+95],[x+w+28,y0+90],[x+w+48,y0+95]],{strokeWidth:2.6});});
highlight(365,y0-20,310,h+40);highlight(1665-325*1+0,y0-20,310,h+40);
rect(375,200,250,70,{});text('v0.9',500,252,48);arrow([[500,275],[500,330],[500,390]],{strokeWidth:2.6});
rect(1340,200,250,70,{});text('v1.0.0',1465,252,48);arrow([[1465,275],[1465,330],[1465,390]],{strokeWidth:2.6});
rect(1700,200,250,70,{});text('main',1825,252,48);arrow([[1825,275],[1825,330],[1825,390]],{strokeWidth:2.6});
text('the tags stay put',1000,730,50);text('main moves on',1000,790,50);
signature();
