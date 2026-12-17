// size: 2000x900
// gh run list shows one row per run: a symbol for the state, then the commit message
rect(60,70,1880,520);
text('$ gh run list --limit 3',110,150,50,'start');
text('STATUS',130,225,38,'start','#666');text('TITLE',330,225,38,'start','#666');text('WORKFLOW',860,225,38,'start','#666');
text('BRANCH',1130,225,38,'start','#666');text('EVENT',1380,225,38,'start','#666');text('ELAPSED',1630,225,38,'start','#666');
const rows=[['*','Fix CI check','running','...'],['X','Break the check','','7s'],['v','Add CI workflow','','14s']];
rows.forEach((r,i)=>{const y=315+i*90;
  if(r[0]==='v'){line(130,y-18,150,y+2,{strokeWidth:5});line(150,y+2,185,y-45,{strokeWidth:5});}
  else text(r[0],150,y,54);
  text(r[1],330,y,46,'start');text('CI',860,y,46,'start');text('main',1130,y,46,'start');text('push',1380,y,46,'start');text(r[3],1630,y,46,'start');});
highlight(100,370,1760,90);
// legend
text('*  still running',150,690,50,'start');
line(560,665,580,685,{strokeWidth:5});line(580,685,615,640,{strokeWidth:5});text('passed',650,690,50,'start');
text('X  failed',1000,690,50,'start');
text('newest run is the top row',150,770,46,'start','#666');
text('$ gh run watch   follows one run until it ends',150,840,46,'start','#666');
signature();
