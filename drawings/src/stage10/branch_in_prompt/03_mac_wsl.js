// size: 2000x1000
// Mac zsh and WSL bash use different files and different tools for the same result
rect(60,60,880,800);
text('Mac (zsh)',500,150,70);
line(100,180,900,178,{strokeWidth:2});
text('file:',100,270,46,'start');text('~/.zshrc',230,270,46,'start');
text('option 1: an Oh My Zsh theme',100,380,46,'start');
text('(robbyrussell shows git:(main))',100,440,42,'start','#666');
highlight(80,500,820,170);
text('option 2: vcs_info',100,570,46,'start');
text("PROMPT='%1~${vcs_info_msg_0_} %# '",100,640,40,'start');
text('then: source ~/.zshrc',100,780,46,'start');
rect(1060,60,880,800);
text('WSL (bash)',1500,150,70);
line(1100,180,1900,178,{strokeWidth:2});
text('file:',1100,270,46,'start');text('~/.bashrc',1230,270,46,'start');
text('source git-sh-prompt',1100,380,46,'start');
text('(comes with Ubuntu git)',1100,440,42,'start','#666');
highlight(1080,500,820,170);
text('PS1 with __git_ps1',1100,570,46,'start');
text('\\W$(__git_ps1 " (%s)") \\$ ',1100,640,40,'start');
text('then: source ~/.bashrc',1100,780,46,'start');
text('Starship works on both and needs no edits to PS1',1000,950,50);
signature();
