// size: 2000x900
// Keep repos in your Linux home folder (fast). /mnt/c is the Windows disk seen through WSL (slow, noisy).
text('where should your repos live?',1000,100,66);
highlight(110,190,820,110);
rect(130,180,780,560);
text('~/projects/app',520,270,60);
text('/home/sam/projects/app',520,350,42,'middle','#666');
text('Linux disk',520,470,54);
text('fast git',520,560,64);
text('no file-mode noise',520,650,46);
rect(1090,180,780,560);
text('/mnt/c/Users/sam/app',1480,270,56);
text('the C: drive',1480,350,42,'middle','#666');
text('Windows disk',1480,470,54);
text('slow git',1480,560,64);
text('every file looks changed',1480,650,46);
text('avoid this for repos',1400,810,56,'middle',BLUE);
signature();
