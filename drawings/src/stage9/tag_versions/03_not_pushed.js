// size: 2000x900
// git push sends commits and branches, not tags; a tag must be pushed by name
text('tags stay on your laptop until you push them',1000,80,56);
rect(80,170,700,540,{});text('your laptop',430,245,50);line(110,270,750,269,{strokeWidth:2});
['main','v0.9','v1.0.0'].forEach((t,i)=>{rect(140,330+i*100,200,70,{});text(t,240,382+i*100,42);});
text('7 commits',560,382,42);
rect(1220,170,700,540,{});text('GitHub',1570,245,50);line(1250,270,1890,269,{strokeWidth:2});
rect(1280,330,200,70,{});text('main',1380,382,42);
text('7 commits',1700,382,42);
highlight(1270,450,620,170);
text('no tags here',1570,550,52);
arrow([[820,340],[1000,300],[1170,340]],{strokeWidth:3});text('git push',1000,270,46);
arrow([[820,600],[1000,640],[1170,600]],{stroke:BLUE,strokeWidth:3});text('git push origin v1.0.0',1000,710,42);
text('Stage 11 pushes tags',1000,800,46);
signature();
