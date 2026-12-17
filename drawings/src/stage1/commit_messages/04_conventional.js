// size: 2000x800
// conventional commits put a type word and a colon in front of the subject
text('type:  subject',1000,100,70);
highlight(360,205,230,440);
const rows=[['feat','add invoice page'],['fix','round tax once, on the total'],['docs','update README setup steps'],['chore','remove unused logo file']];
rows.forEach((r,i)=>{const y=270+i*110;text(r[0]+':',560,y,60,'end');text(r[1],600,y,56,'start');});
text('new thing',1650,270,44,'middle','#666'); text('bug fixed',1650,380,44,'middle','#666'); text('words only',1650,490,44,'middle','#666'); text('housekeeping',1650,600,44,'middle','#666');
text('optional: use it if your team does',1000,730,52);
signature();
