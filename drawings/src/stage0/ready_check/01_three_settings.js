// size: 2000x900
// Three git config commands each write one line into ~/.gitconfig.
text('$ git config --global core.editor nano',60,170,46,'start');
text('$ git config --global init.defaultBranch main',60,330,46,'start');
text('$ git config --global pull.rebase false',60,490,46,'start');
highlight(1330,285,350,60);
rect(1260,90,680,560);
text('~/.gitconfig',1600,165,58);
line(1280,195,1920,193,{strokeWidth:2});
text('[core]',1310,265,48,'start');
text('editor = nano',1350,325,48,'start');
text('[init]',1310,395,48,'start');
text('defaultBranch = main',1350,455,48,'start');
text('[pull]',1310,525,48,'start');
text('rebase = false',1350,585,48,'start');
arrow([[900,150],[1080,160],[1240,225]],{strokeWidth:3});
arrow([[1040,310],[1130,350],[1240,430]],{strokeWidth:3});
arrow([[900,470],[1090,520],[1240,580]],{strokeWidth:3});
text('your name and email are in the same file',1000,780,50,'middle','#666');
signature();
