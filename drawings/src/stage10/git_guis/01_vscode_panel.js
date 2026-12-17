// size: 2000x1100
// the VS Code Source Control panel: changed files, a message box, a commit button and the branch in the status bar
rect(60,40,900,950);
text('SOURCE CONTROL',100,120,50,'start');
rect(100,160,820,100);text('Fix cappuccino typo',130,225,46,'start');
highlight(100,290,820,100);
rect(100,290,820,100);text('Commit',510,358,58);
text('Staged Changes',100,460,46,'start');
text('menu.txt   M   -',140,530,46,'start');
text('Changes',100,630,46,'start');
text('about.txt   M   +',140,700,46,'start');
text('notes.txt   U   +',140,770,46,'start');
rect(60,1020,900,60);text('main  *',100,1065,40,'start');text('<- branch in the status bar',390,1065,40,'start','#666');
arrow([[1120,540],[1060,540],[990,540]],{});
text('+ stages a file',1140,520,50,'start');
text('- unstages it',1140,590,50,'start');
text('click a file: diff opens',1140,720,50,'start');
text('click the branch name:',1140,850,50,'start');text('switch or make a branch',1140,910,50,'start');
text('M = modified, U = new',1140,1010,46,'start','#666');
signature();
