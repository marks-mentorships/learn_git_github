// size: 2000x900
// pop restores the edits and removes the shelf entry; apply restores and keeps the entry
function panel(x,y,w,h,title){rect(x,y,w,h,{});text(title,x+w/2,y+70,52);line(x+30,y+95,x+w-30,y+93,{strokeWidth:2});}
panel(60,100,860,640,'git stash pop');
text('1. edits come back',120,260,46,'start');
text('2. the entry is removed',120,350,46,'start');
highlight(100,380,780,110);
text('stash list is empty',120,450,46,'start');
text('use it when you are done with the shelf',120,620,40,'start');
panel(1000,100,940,640,'git stash apply');
text('1. edits come back',1060,260,46,'start');
text('2. the entry stays',1060,350,46,'start');
highlight(1040,380,860,110);
text('stash list still has stash@{0}',1060,450,46,'start');
text('use it to try the same edits on two branches',1060,620,40,'start');
text('then git stash drop removes it',1060,690,40,'start');
signature();
