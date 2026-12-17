// size: 2000x1000
// a commit made on a detached HEAD has no branch name; switching away leaves it unreachable unless you name it first
const box=(x,y,hash,sub,o)=>{rect(x,y,360,150,o||{});text(hash,x+180,y+55,40);line(x+20,y+75,x+340,y+74,{strokeWidth:2});text(sub,x+180,y+122,34);};
text('a commit made on a detached HEAD',1000,80,60);
box(100,250,'8a66ff9','Add login');
arrow([[475,325],[520,320],[570,325]],{strokeWidth:2.6});
text('...',640,340,60);
arrow([[710,325],[740,320],[770,325]],{strokeWidth:2.6});
box(790,250,'0f9ae69','Start 1.1 work');
rect(850,130,240,70,{});text('main',970,182,44);arrow([[970,205],[970,230],[970,244]],{strokeWidth:2.6});
box(330,620,'b332a2d','Try dark mode',{strokeLineDash:[14,12]});
arrow([[300,410],[290,500],[340,610]],{strokeWidth:2.6});
highlight(300,590,440,210);
text('HEAD was here',520,860,44);
text('after git switch main:',1500,300,46);
text('no name points at b332a2d,',1500,365,40);text('so git may delete it later',1500,415,40);
rect(1000,640,330,70,{stroke:BLUE,strokeWidth:3.4});text('dark-mode',1165,692,44);
arrow([[995,675],[900,690],[765,700]],{stroke:BLUE,strokeWidth:3.2});
text('git switch -c dark-mode',1500,790,46);text('names it before you leave',1500,845,40);
signature();
