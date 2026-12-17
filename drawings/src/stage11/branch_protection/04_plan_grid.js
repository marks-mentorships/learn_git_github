// size: 2000x900
// on GitHub Free, rules work on public repos only; the private practice repo needs a paid plan
rect(60,100,1880,470);
line(60,250,1940,252,{strokeWidth:3});line(60,420,1940,422,{strokeWidth:3});
line(700,100,700,570,{strokeWidth:3});line(1320,100,1320,570,{strokeWidth:3});
text('plan',380,200,56);text('public repo',1010,200,56);text('private repo',1630,200,56);
text('Free',380,350,60);text('Pro or Team',380,520,60);text('yes',1010,350,64);text('yes',1010,520,64);
text('not available',1630,350,52);text('yes',1630,520,64);
highlight(1340,270,580,130);
rect(1335,640,590,100);
text('git-learn-practice is here',1630,708,42,'middle',BLUE);
arrow([[1800,635],[1790,560],[1800,430]],{stroke:BLUE,strokeWidth:2.6});
text('so this stage is a lesson, not an exercise',900,840,54);
signature();
