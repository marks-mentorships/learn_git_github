// size: 2000x1000
// two ways to run bisect: mark each step by hand, or let a script answer; both end with reset
text('by hand',200,140,56);
const bx=[['git bisect start',60],['git bisect bad',480],['git bisect good <hash>',860],['test, then mark',1320]];
const bw=[380,340,420,440];
bx.forEach((b,i)=>{rect(b[1],200,bw[i],110,{});if(i<3){text(b[0],b[1]+bw[i]/2,270,38);arrow([[b[1]+bw[i]+6,255],[b[1]+bw[i]+22,250],[b[1]+bw[i]+36,255]],{strokeWidth:2.6});}});
text('run ./check.sh, then',1540,248,36);text('git bisect good  or  bad',1540,292,36);
arrow([[1700,330],[1760,400],[1620,410],[1560,332]],{strokeWidth:2.4});
text('repeat until git names the commit',1540,480,40);
text('automatic',210,610,56);
rect(60,670,610,110,{});text('git bisect start HEAD <hash>',365,740,38);
arrow([[680,725],[705,720],[730,725]],{strokeWidth:2.6});
highlight(740,660,650,130);
rect(750,670,630,110,{});text('git bisect run ./check.sh',1065,740,38);
text('exit 0 = good, exit 1 = bad',1065,850,38);
arrow([[1390,725],[1415,720],[1440,725]],{strokeWidth:2.6});
rect(1450,670,450,110,{stroke:BLUE,strokeWidth:3.6});text('git bisect reset',1675,740,38);
text('always last:',1675,845,38);text('back to your branch',1675,890,38);
signature();
