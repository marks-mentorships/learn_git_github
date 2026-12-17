// size: 2000x900
// git log --oneline prints one line per commit: short hash, then subject, newest first
text('$ git log --oneline',140,110,56,'start');
rect(100,150,1300,300,{});
highlight(130,190,230,80);
text('7be02d4',140,245,54,'start'); text('(HEAD -> main)',390,245,50,'start'); text('Add stylesheet',760,245,54,'start');
text('a3f9c1e',140,375,54,'start'); text('Add homepage',390,375,54,'start');
text('short hash',245,560,48);
arrow([[245,520],[250,490],[245,462]],{});
text('subject',560,560,48);
arrow([[560,520],[565,490],[560,462]],{});
text('newest on top',1700,300,50);
arrow([[1620,270],[1500,235],[1430,235]],{stroke:BLUE,strokeWidth:3});
text('HEAD -> main marks where you are now',1000,700,50);
text('hashes on your machine will differ',1000,780,46,'middle','#666');
signature();
