// size: 2000x1000
// the five rules to know; the status check name is the job name from ci.yml
const rows=[['Require a pull request before merging',''],['Require approvals: 1',''],['Require status checks to pass: check',''],['Block force pushes',''],['Restrict deletions','']];
rect(60,70,1180,780);
text('ruleset: protect-main',130,160,56,'start');
line(90,190,1210,192,{strokeWidth:2});
rows.forEach((r,i)=>{const y=290+i*125;rect(110,y-50,64,64);line(122,y-14,142,y+4,{strokeWidth:6});line(142,y+4,172,y-46,{strokeWidth:6});text(r[0],220,y,46,'start');});
highlight(200,485,1000,80);
arrow([[1250,545],[1330,560],[1420,570]],{stroke:BLUE,strokeWidth:3});
rect(1440,430,480,330);
text('ci.yml',1680,500,50);
text('jobs:',1480,580,42,'start');text('check:',1520,640,42,'start');
text('the job name is the check name',1680,830,36);
text('applies to: main',130,940,46,'start','#666');
signature();
