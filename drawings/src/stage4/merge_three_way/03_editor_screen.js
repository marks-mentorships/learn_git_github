// size: 2000x1000
// git opens the editor with a ready message: save and close it, or skip it with --no-edit
rect(80,70,1100,700);
highlight(110,110,760,90);
text("Merge branch 'add-search'",130,175,56,'start');
text('# Please enter a commit message to explain why',130,270,38,'start');
text('# this merge is necessary, especially if it merges',130,325,38,'start');
text('# an updated upstream into a topic branch.',130,380,38,'start');
text('#',130,435,38,'start');
text("# Lines starting with '#' will be ignored, and an",130,490,38,'start');
text('# empty message aborts the commit.',130,545,38,'start');
line(100,690,1160,688,{strokeWidth:2});
text('^O Write Out     ^X Exit',130,745,40,'start');
text('nano, the editor you chose in ready_check',630,830,40);
text('keep or change the first line',1230,250,46,'start');
arrow([[1360,205],[1130,170],[900,150]],{stroke:BLUE});
text('1. Ctrl + O, then Enter  (save)',1260,420,48,'start');
text('2. Ctrl + X  (exit)',1260,490,48,'start');
text('or skip the editor:',1260,640,46,'start');
rect(1240,670,640,100);text('git merge add-search --no-edit',1560,735,44);
signature();
