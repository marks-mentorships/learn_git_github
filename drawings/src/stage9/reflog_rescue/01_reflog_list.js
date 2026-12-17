// size: 2000x800
// git reflog lists every place HEAD has been, newest first; the lost commit is one line down
text('git reflog',1000,90,70);
rect(120,170,1760,510,{});
const rows=[['0ca72b0','HEAD@{0}:','reset: moving to HEAD~1'],['f109120','HEAD@{1}:','commit: Add pricing page'],['0ca72b0','HEAD@{2}:','commit: Add about page'],['d13d075','HEAD@{3}:','commit (initial): Add home page']];
highlight(140,352,1720,100);
rows.forEach((r,i)=>{const y=250+i*110;text(r[0],170,y+50,50,'start');text(r[1],470,y+50,50,'start');text(r[2],790,y+50,50,'start');});
text('newest first',1650,285,40);
text('the lost commit,',1640,515,40);text('still listed',1640,560,40);
arrow([[1560,480],[1480,440],[1400,425]],{stroke:BLUE,strokeWidth:3});
signature();
