// size: 2000x900
// after the merge, main holds the files of both branches
rect(100,100,560,260);text('main (before)',380,170,48);line(120,195,640,193,{strokeWidth:2});
text('index.html  about.html',380,255,42);text('contact.html',380,315,42);
rect(100,500,560,260);text('add-search',380,570,48);line(120,595,640,593,{strokeWidth:2});
text('search.html',380,655,42);text('search.css',380,715,42);
arrow([[680,240],[800,300],[920,360]],{});
arrow([[680,620],[800,560],[920,500]],{});
text('git merge add-search',790,445,40);
highlight(1020,150,820,620);
rect(1040,160,780,600);text('main (after the merge)',1430,240,54);line(1060,270,1800,268,{strokeWidth:2});
['index.html','about.html','contact.html','search.html','search.css'].forEach((f,i)=>text(f,1130,350+i*80,56,'start'));
text('five files, nothing lost',1430,830,52);
signature();
