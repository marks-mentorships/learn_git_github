// size: 2000x900
// Two tabs: read and press keys in the course window, run git commands in the playground tab.
const win=(x,t)=>{rect(x,100,800,520);line(x,180,x+800,180,{strokeWidth:2.6});
  [x+50,x+110,x+170].forEach(a=>ell(a,140,24,24,{strokeWidth:2.4}));text(t,x+780,152,44,'end','#666');};
win(60,'tab 1: course');
win(1140,'tab 2: playground');
text('$ git-learn',100,260,46,'start');
highlight(100,300,720,100);
text('l  read the lesson',120,370,52,'start');
text('v  check my work',120,450,52,'start','#111');
text('n  next item',120,530,52,'start','#666');
text('~/learn_git_github/playground/',1180,260,40,'start','#666');
text('$ git status',1180,340,50,'start');
text('On branch main',1180,410,44,'start','#666');
text('nothing to commit',1180,470,44,'start','#666');
text('$ git log --oneline',1180,550,50,'start');
arrow([[900,300],[1000,265],[1110,300]],{strokeWidth:3});
text('do it',1000,235,44);
arrow([[1110,440],[1000,475],[890,440]],{strokeWidth:3,stroke:BLUE});
text('press v',1000,520,44,'middle',BLUE);
text('Mac: Cmd + T opens a new tab',1000,760,52);
text('Windows Terminal: Ctrl + Shift + T',1000,830,52);
signature();
