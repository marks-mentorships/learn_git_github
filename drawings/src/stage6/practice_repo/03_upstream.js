// -u remembers that local main goes with origin/main, so later git push and git pull need no extra words
text('first time',500,90,60); text('every time after',1500,90,60);
line(1000,60,1000,820,{strokeWidth:2});
text('git push -u origin main',500,190,54);
text('origin = which remote',500,260,42); text('main = which branch',500,315,42);
text('-u = remember the pair',500,370,42);
highlight(180,340,640,50);
rect(150,430,300,110,{}); text('main',300,500,60);
rect(550,430,300,110,{}); text('origin/main',700,500,54);
arrow([[450,470],[500,450],[545,470]],{stroke:BLUE,strokeWidth:3.5}); arrow([[545,510],[500,530],[455,510]],{stroke:BLUE,strokeWidth:3.5});
text('tracks',500,600,42);
text('git push',1500,190,60); text('git pull',1500,300,60);
text('git status',1500,410,60);
text('no names needed',1500,530,52);
text('## main...origin/main',1500,640,44);
text('"up to date with origin/main"',1500,720,40);
signature();
