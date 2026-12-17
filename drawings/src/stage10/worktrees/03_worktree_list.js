// size: 2000x900
// git worktree list shows one line per folder: path, commit, branch
text('$ git worktree list',60,100,58,'start');
rect(40,150,1920,260);
text('/Users/sam/learn_git_github/playground/worktrees/app',80,250,48,'start');
text('19edd18',1480,250,48,'start');text('[main]',1730,250,48,'start');
highlight(60,300,1860,90);
text('/Users/sam/learn_git_github/playground/worktrees/hotfix',80,360,48,'start');
text('19edd18',1480,360,48,'start');text('[hotfix]',1730,360,48,'start');
text('folder',500,520,50);text('commit',1560,520,50);text('branch',1810,520,50);
arrow([[500,475],[500,430],[500,420]],{});
arrow([[1560,475],[1560,430],[1560,420]],{});
arrow([[1810,475],[1810,430],[1810,420]],{stroke:BLUE});
text('your path will differ: /home/sam/... on WSL',60,720,48,'start','#666');
text('git worktree add made the second line',60,800,48,'start');
signature();
