// size: 2000x900
// typing git lg makes git look up alias.lg in ~/.gitconfig and run the long command
text('$ git lg',60,180,70,'start');
arrow([[330,160],[420,150],[520,150]],{});
rect(540,50,1010,470);
text('~/.gitconfig',1045,125,56);
line(570,150,1520,148,{strokeWidth:2});
text('[alias]',590,215,46,'start');
highlight(620,238,880,80);
text('lg = log --oneline --graph --all',640,295,46,'start');
text('st = status -sb',640,365,46,'start');
text('[push]',590,435,46,'start');
text('autoSetupRemote = true',640,495,46,'start');
arrow([[1045,540],[1050,590],[1045,640]],{stroke:BLUE});
text('git runs',1200,600,44,'start');
text('git log --oneline --graph --all',1000,740,64);
text('one short word, the same result',1000,830,48,'middle','#666');
signature();
