// size: 2000x900
// Windows can have its own git (Git for Windows). This course uses the git inside Ubuntu, which lives under /usr/bin.
rect(100,150,780,540);
text('windows',490,230,60);
text('Git for Windows',490,330,52);
text('git.exe',490,400,46,'middle','#666');
text('/mnt/c/Program Files/Git/...',490,520,40,'middle','#666');
text('not this one',490,620,52);
line(300,630,680,625,{strokeWidth:3,stroke:BLUE});
highlight(1080,160,820,100);
rect(1120,150,780,540);
text('ubuntu (wsl)',1510,230,60);
text("Ubuntu's git",1510,330,52);
text('installed with apt',1510,400,46,'middle','#666');
text('$ which git',1510,490,46);
text('/usr/bin/git',1510,560,50);
text('use this one',1510,640,52);
text('check with which git in your Ubuntu tab',1000,810,50,'middle','#666');
signature();
