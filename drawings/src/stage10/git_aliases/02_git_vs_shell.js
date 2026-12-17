// size: 2000x1000
// a git alias lives in ~/.gitconfig and needs the word git, a shell alias lives in ~/.zshrc or ~/.bashrc
rect(60,60,880,780);
text('git alias',500,150,70);
line(100,180,900,178,{strokeWidth:2});
text('lives in:',100,270,46,'start');text('~/.gitconfig',370,270,46,'start');
text('you type:',100,370,46,'start');
highlight(360,320,300,75);
text('git st',380,372,56,'start');
text('set with:',100,480,46,'start');
text('git config --global',100,550,42,'start');
text('alias.st "status -sb"',100,610,42,'start');
text('works in zsh, bash, lazygit',100,740,46,'start');
rect(1060,60,880,780);
text('shell alias',1500,150,70);
line(1100,180,1900,178,{strokeWidth:2});
text('lives in:',1100,270,46,'start');text('~/.zshrc or ~/.bashrc',1370,270,46,'start');
text('you type:',1100,370,46,'start');
highlight(1360,320,160,75);
text('gs',1380,372,56,'start');
text('set with:',1100,480,46,'start');
text("alias gs='git status'",1100,550,46,'start');
text('then: source ~/.zshrc',1100,620,42,'start');
text('works in that shell only',1100,740,46,'start');
text('both save typing: pick one habit',1000,930,50);
signature();
