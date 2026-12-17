// size: 2000x800
// the old commands still work, but restore is clearer
text('old guides say',500,100,56);
text('use this today',1500,100,56);
line(1000,130,1000,520,{strokeWidth:2});
text('git checkout -- plan.txt',500,230,50);
text('git reset HEAD todo.txt',500,400,50);
highlight(1050,175,880,75);
text('git restore plan.txt',1500,230,50);
highlight(1050,345,880,75);
text('git restore --staged todo.txt',1500,400,50);
text('discard edits',1500,285,42);
text('unstage',1500,455,42);
text('checkout and reset do many jobs.',1000,590,46);
text('restore does one job, so the name says it.',1000,650,46);
signature();
