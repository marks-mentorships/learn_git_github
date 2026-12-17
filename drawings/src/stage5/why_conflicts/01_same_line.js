// size: 2000x900
// two branches change the same line differently, so git cannot choose
rect(70,320,420,260,{});
text('c43b34f',280,390,52); text('Add menu',280,450,44); text('Coffee 3.00',280,535,50);
highlight(700,130,520,250);
rect(720,140,480,230,{});
text('6859a6c  main',960,205,50); text('Coffee 3.20',960,290,60); text('Diego, a coffee deal',960,345,36);
highlight(700,530,520,250);
rect(720,540,480,230,{});
text('e724e26  price-update',960,605,42); text('Coffee 3.50',960,690,60); text('Priya, a price rise',960,745,36);
arrow([[490,380],[600,300],[700,265]],{});
arrow([[490,520],[600,600],[700,640]],{});
ell(1620,450,260,260,{});
text('?',1620,490,150);
arrow([[1210,265],[1350,330],[1480,400]],{});
arrow([[1210,650],[1350,580],[1480,500]],{stroke:BLUE,strokeWidth:3});
text('same line, two answers',1620,640,54); text('git cannot pick one',1620,705,54);
text('a merge needs a human',1620,770,46);
signature();
