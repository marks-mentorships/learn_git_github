// size: 2000x1000
// the flags to know and what each one does; -- starts the path list
rect(60,60,1880,800,{});
const rows=[['git log --oneline','one short line per commit'],['git log -n 5','only the last 5 commits'],['git log --since="2026-01-18"','only commits after a date'],['git log -p','the changes inside each commit'],['git log -- prices.csv','only commits that touched a file']];
rows.forEach((r,i)=>{const y=170+i*150; if(i==4)highlight(90,y-70,1800,110); text(r[0],110,y,52,'start'); text(r[1],1020,y,52,'start'); if(i<4)line(80,y+45,1920,y+43,{strokeWidth:1.6});});
line(990,80,990,840,{strokeWidth:2});
arrow([[700,935],[520,925],[300,815]],{stroke:BLUE,strokeWidth:3});
text('two dashes: a path comes next',760,960,46,'start');
signature();
