// the real rejection message: the remote has work you do not have yet
rect(80,60,1500,760,{});
text('$ git push',130,140,52,'start');
text('To https://github.com/you/git-learn-practice.git',130,215,40,'start');
highlight(120,235,1000,75);
text(' ! [rejected]        main -> main (fetch first)',130,290,44,'start');
text("error: failed to push some refs to '...'",130,360,40,'start');
text('hint: Updates were rejected because the remote',130,425,38,'start');
text('hint: contains work that you do not have locally.',130,480,38,'start');
text('hint: ... use \'git pull\' before pushing again.',130,535,38,'start');
text('nothing was sent',130,660,50,'start'); text('your commit is safe on your laptop',130,730,44,'start');
ell(780,272,350,85,{stroke:BLUE,strokeWidth:3.5});
arrow([[1640,215],[1300,150],[960,235]],{stroke:BLUE,strokeWidth:3.5});
text('fetch first',1780,180,50);
text('= pull first',1780,240,46);
text('(non-fast-forward',1780,380,36); text('means the same,',1780,425,36); text('after a fetch)',1780,470,36);
signature();
