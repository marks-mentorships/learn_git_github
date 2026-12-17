// size: 2000x900
// git status during a conflict: Unmerged paths and "both modified"
rect(120,80,1100,740,{fill:'#fff',fillStyle:'solid'});
text('$ git merge price-update',170,170,52,'start');
text('Auto-merging menu.txt',170,240,44,'start');
highlight(160,260,1040,70);
text('CONFLICT (content): Merge conflict in menu.txt',170,310,44,'start');
text('Automatic merge failed; fix conflicts',170,370,44,'start');
text('and then commit the result.',170,425,44,'start');
text('$ git status',170,520,52,'start');
text('On branch main',170,590,44,'start');
text('You have unmerged paths.',170,650,44,'start');
highlight(160,670,1040,70);
text('both modified:   menu.txt',210,725,48,'start');
text('(fix conflicts and run "git commit")',170,780,40,'start');
person(1650,840,{pose:'think',mood:'unsure',look:-1,s:0.7});
text('merge stopped halfway',1600,120,52);
text('nothing is lost',1600,185,46);
arrow([[1380,250],[1300,400],[1250,640]],{stroke:BLUE,strokeWidth:3});
signature();
