// size: 2000x900
// git looks in the current folder, then each parent folder, until it finds a .git
text('you run  git status  in git_init/',620,90,56);
rect(120,150,1150,170,{});
text('learn_git_github/',160,215,56,'start');
text('has .git',160,285,46,'start');
highlight(740,175,500,120);
text('found it',990,262,60);
rect(230,360,1040,170,{});
text('playground/',270,425,56,'start');
text('no .git here',270,495,46,'start');
rect(340,570,930,170,{});
text('git_init/',380,635,56,'start');
text('no .git here either',380,705,46,'start');
text('you are here',1000,690,50);
arrow([[1310,650],[1580,430],[1310,235]],{stroke:BLUE,strokeWidth:3.5});
text('keep looking',1750,380,52);
text('in the parent',1750,440,52);
text('folder',1750,500,52);
text('so git status shows the',1000,820,52);
text('course repo, not a new one',1000,875,52);
signature();
