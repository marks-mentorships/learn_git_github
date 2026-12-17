// size: 2000x900
// a fork is a copy on GitHub that you own; a clone is a copy on your laptop
line(1080,60,1080,520,{strokeWidth:2.4,roughness:2.4});
text('on GitHub',540,110,44,'middle','#666');text('on your laptop',1540,110,44,'middle','#666');
rect(60,200,420,200);text('marks-mentorships/',270,280,40);text('learn_terminal',270,335,46);text('the original',270,460,44,'middle','#666');
highlight(580,180,460,240);
rect(600,200,420,200);text('you/',810,280,40);text('learn_terminal',810,335,46);text('your fork',810,460,44,'middle',BLUE);
rect(1300,200,480,200);text('~/learn_terminal',1540,300,50);text('your clone',1540,460,44,'middle','#666');
arrow([[485,300],[530,290],[590,300]],{});text('fork',535,250,40);
arrow([[1025,300],[1180,290],[1290,300]],{});text('clone',1155,260,44);
text('you cannot push to the original, so you push to your fork',1000,640,50);
text('and ask the owner to take your change: a pull request',1000,710,46,'middle','#666');
signature();
