// size: 2000x1000
// in a failed run, read the log from the bottom: the error line names the command that failed
rect(60,70,1880,640);
text('$ gh run view --log-failed',110,150,50,'start');
const L=['##[group]Run test -f LICENSE','test -f LICENSE','shell: /usr/bin/bash -e {0}','##[endgroup]','##[error]Process completed with exit code 1.'];
L.forEach((s,i)=>{const y=290+i*80;text('check',110,y,42,'start');text('Check files',290,y,42,'start');text('...Z',600,y,42,'start','#666');text(s,740,y,42,'start');});
highlight(90,555,1830,80);
text('job',165,215,38,'middle',BLUE);text('step',430,215,38,'middle',BLUE);
text('the command that ran',1330,365,46,'start');
arrow([[1310,355],[1200,350],[1100,355]],{strokeWidth:2.6});
text('the line that failed it',1250,810,52,'start');
arrow([[1230,790],[1200,750],[1190,725]],{strokeWidth:2.6});
text('start at the last line, then read up',1000,930,56);
signature();
