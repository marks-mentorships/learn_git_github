// size: 2000x1000
// with push.autoSetupRemote the first push needs no -u
text('before',500,100,64);text('after',1500,100,64);
rect(60,150,880,700);rect(1060,150,880,700);
text('$ git push',100,250,50,'start');
text('fatal: The current branch',100,330,42,'start','#666');
text('add-about has no upstream branch.',100,385,42,'start','#666');
text('$ git push -u origin add-about',100,520,50,'start');
text("branch 'add-about' set up to track",100,600,42,'start','#666');
text("'origin/add-about'.",100,655,42,'start','#666');
text('you must remember -u',100,780,46,'start');
text('$ git push',1100,250,50,'start');
text("branch 'add-about' set up to track",1100,330,42,'start','#666');
text("'origin/add-about'.",1100,385,42,'start','#666');
highlight(1090,450,820,160);
text('push.autoSetupRemote true',1100,520,50,'start');
text('in ~/.gitconfig: Git sets the link',1100,580,42,'start');
text('no -u to remember',1100,780,46,'start');
arrow([[960,500],[1000,480],[1050,480]],{stroke:BLUE});
signature();
