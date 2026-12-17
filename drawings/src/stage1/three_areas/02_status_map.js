// size: 2000x1000
// each section of git status belongs to one of the three areas
rect(100,80,980,820,{});
text('$ git status',140,150,54,'start');
text('On branch main',140,235,46,'start');
text('Changes to be committed:',140,330,46,'start');
text('new file:   index.html',200,395,44,'start');
text('Changes not staged for commit:',140,500,46,'start');
text('modified:   style.css',200,565,44,'start');
text('Untracked files:',140,670,46,'start');
text('notes.txt',200,735,44,'start');
// right side: three areas
highlight(1300,300,560,150);
rect(1320,110,520,150,{}); text('repository',1580,200,56);
rect(1320,320,520,150,{}); text('staging area',1580,410,56);
rect(1320,640,520,230,{}); text('working tree',1580,730,56);
text('(already committed)',1580,245,36,'middle','#666');
// arrows from sections
arrow([[1060,330],[1180,370],[1300,390]],{stroke:BLUE,strokeWidth:3.5});
arrow([[1060,505],[1180,640],[1300,690]],{});
arrow([[1000,665],[1150,720],[1300,780]],{});
text('modified, not staged',1580,800,40,'middle','#666');
text('new, never added',1580,845,40,'middle','#666');
signature();
