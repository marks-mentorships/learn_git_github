// size: 2000x800
// after a fast-forward the history is one straight line
rect(80,80,1840,440);
text('$ git log --oneline --graph',130,160,52,'start');
highlight(125,200,60,290);
const rows=[['86b1355 (HEAD -> main, fix-typo) Fix typo on about page'],['ff7080e Fix typo on home page'],['68226c4 Add about page'],['c6c33db Add home page']];
rows.forEach(([t],i)=>{text('*',150,265+i*72,54,'start');text(t,230,265+i*72,50,'start');});
arrow([[520,710],[300,640],[180,545]],{stroke:BLUE});
text('one column of stars: one straight line',1000,740,52);
signature();
