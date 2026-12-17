// size: 2000x1000
// the five todo commands and what each does to its commit
const rows=[['pick','keep the commit as it is'],['reword','keep it, change its message'],['squash','meld into the commit above, edit both messages'],['fixup','meld into the commit above, drop this message'],['drop','delete the commit']];
text('word',250,110,52);text('what happens',1100,110,52);
line(60,140,1940,138,{strokeWidth:2.6});
rows.forEach((r,i)=>{const y=250+i*150;text(r[0],250,y,64);text(r[1],500,y,46,'start');line(60,y+55,1940,y+53,{strokeWidth:1.6,roughness:0.8});});
highlight(130,460,260,95);highlight(130,610,260,95);
text('also: p, r, s, f, d as one letter',1000,960,44);
signature();
