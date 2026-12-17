// size: 2000x900
// the name in brackets is the branch, * means edited files, + means staged files
const row=(y,pre,mid,post,note)=>{text(pre,100,y,72,'start');text(mid,330,y,72,'start');text(post,330+mid.length*37,y,72,'start');text(note,1150,y,46,'start','#666');};
row(150,'app','(main)','%','clean: nothing to commit');
highlight(310,230,520,110);
row(300,'app','(add-hours*)','%','* = edited, not staged yet');
row(450,'app','(add-hours+)','%','+ = staged, ready to commit');
row(600,'app','','%','not in a repo: no brackets');
text('bash prints a space before the sign: (add-hours *)',100,780,46,'start');
signature();
