// size: 2000x900
// deleting the file in a new commit changes nothing: the commit that added it is still in the push
const cm=(x,h,s)=>{rect(x,170,240,80,{});text(h,x+120,224,38);text(s,x+120,295,30);};
highlight(385,155,270,265);
cm(70,'841cb8d','Add sales report'); cm(400,'c81506c','Add loader and'); text('raw export',520,335,30); cm(730,'b59b954','Add monthly summary'); cm(1060,'07e826e','Fix number format'); text('in summary',1180,335,30); cm(1390,'dc848d7','Remove raw export');
line(310,210,400,210,{}); line(640,210,730,210,{}); line(970,210,1060,210,{}); line(1300,210,1390,210,{});
text('+ data/raw.csv',520,395,36); text('- data/raw.csv',1510,350,36);
text('origin/main',190,140,36); text('main',1510,140,36);
curve([[400,450],[1010,500],[1630,450]],{strokeWidth:2.6});
text('git push sends all four',1010,560,46);
arrow([[1270,545],[1340,530],[1410,545]],{stroke:BLUE,strokeWidth:3.5});
text('same refusal',1570,560,46,'middle',BLUE);
text('The file is gone from your folder. It is still inside c81506c.',1000,740,50);
signature();
