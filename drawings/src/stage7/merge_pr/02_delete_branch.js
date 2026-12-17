// size: 2000x900
// --delete-branch removes the branch in both places
rect(100,100,780,520,{});text('your computer',490,170,54);
rect(1120,100,780,520,{});text('GitHub (origin)',1510,170,54);
text('main',250,300,50);text('main',1270,300,50);
rect(200,360,280,90,{strokeWidth:2.6});text('add-about',340,420,44);
rect(1220,360,280,90,{strokeWidth:2.6});text('add-about',1360,420,44);
line(180,405,500,402,{stroke:BLUE,strokeWidth:5});
line(1200,405,1520,402,{stroke:BLUE,strokeWidth:5});
text('deleted',340,520,46);text('deleted',1360,520,46);
highlight(380,690,1240,110);
text('gh pr merge add-about --squash --delete-branch',1000,765,56);
text('git pull then brings the merge down to main',1000,850,44);
signature();
