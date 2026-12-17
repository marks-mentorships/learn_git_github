// size: 2000x1000
// a screen is quick for looking and staging, the terminal is exact for what happened
text('GUI',500,100,72);text('terminal',1500,100,72);
line(1000,60,1000,780,{strokeWidth:2});
text('pick which lines to stage',100,240,50,'start');
text('read a long diff',100,340,50,'start');
text('see all branches at once',100,440,50,'start');
text('fix a merge conflict',100,540,50,'start');
text('bash and scripts',1100,240,50,'start');
text('remote machines, no screen',1100,340,50,'start');
text('copy a command into notes',1100,440,50,'start');
highlight(1070,520,860,170);
text('know exactly what happened',1100,610,54,'start');
text('the command shows it',1100,670,44,'start','#666');
text('a GUI hides the command: when it goes wrong, go back to git status and git log',1000,900,46);
signature();
