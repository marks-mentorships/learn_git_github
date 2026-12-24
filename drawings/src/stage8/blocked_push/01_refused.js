// size: 2000x900
// the push carries three commits; one holds a file over the server's limit, so the whole push is refused
const cm=(x,h,s)=>{rect(x,210,240,80,{});text(h,x+120,264,38);text(s,x+120,335,30);};
text('laptop/',60,100,60,'start');
highlight(395,195,270,205);
cm(80,'841cb8d','Add sales report'); cm(410,'c81506c','Add loader and'); text('raw export',530,375,30); cm(740,'b59b954','Add monthly summary'); cm(1070,'07e826e','Fix number format'); text('in summary',1190,375,30);
line(320,250,410,250,{}); line(650,250,740,250,{}); line(980,250,1070,250,{});
text('origin/main',200,180,36); text('main',1190,180,36);
text('data/raw.csv, 1.59 MB',530,520,44);
arrow([[530,475],[520,445],[530,415]],{strokeWidth:2.6});
rect(1560,130,380,330,{});
text('server.git',1750,205,58); text('plays the part of GitHub',1750,260,28);
text('limit: 1.00 MB',1750,360,44); text('for one file',1750,410,36);
arrow([[1330,250],[1440,235],[1545,250]],{stroke:BLUE,strokeWidth:3.5});
text('git push',1440,200,42); text('refused',1440,320,42,'middle',BLUE);
text('One commit is too heavy, so the server refuses the whole push.',1000,650,50);
text('The server kept nothing. Your three commits are safe on your laptop.',1000,730,44);
signature();
