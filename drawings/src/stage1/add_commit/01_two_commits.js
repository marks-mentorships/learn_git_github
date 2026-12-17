// size: 2000x900
// two commits, one file each; the notes file stays outside every commit
rect(120,230,560,300,{});
text('a3f9c1e',400,305,56); line(140,330,660,328,{strokeWidth:2});
text('Add homepage',400,400,52); text('+ index.html',400,480,46,'middle','#666');
arrow([[720,380],[800,360],[880,380]],{});
rect(900,230,560,300,{});
text('7be02d4',1180,305,56); line(920,330,1440,328,{strokeWidth:2});
text('Add stylesheet',1180,400,52); text('+ style.css',1180,480,46,'middle','#666');
text('older',400,590,46,'middle','#666'); text('newer',1180,590,46,'middle','#666');
text('HEAD -> main',1180,150,52);
arrow([[1180,170],[1190,195],[1180,222]],{stroke:BLUE,strokeWidth:3});
highlight(1520,300,430,170);
rect(1540,310,390,150,{strokeWidth:2.6});
text('notes-to-self.txt',1735,375,44); text('untracked',1735,430,40,'middle','#666');
text('in no commit',1735,560,46);
text('git status still lists it',1000,780,52);
signature();
