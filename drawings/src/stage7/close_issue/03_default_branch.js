// size: 2000x900
// keywords only close the issue when the PR merges into the default branch
text('PR merges into main (default)',500,100,52);
rect(160,150,680,230,{});text('Closes #2',500,250,60);text('add-contributing -> main',500,320,42);
highlight(240,470,520,90);text('issue #2: Closed',500,535,56);
arrow([[500,390],[510,425],[500,465]],{});
text('PR merges into another branch',1500,100,52);
rect(1160,150,680,230,{});text('Closes #2',1500,250,60);text('add-contributing -> draft',1500,320,42);
rect(1240,470,520,90,{});text('issue #2: Open',1500,535,56);
arrow([[1500,390],[1510,425],[1500,465]],{});
line(1230,518,1770,514,{stroke:BLUE,strokeWidth:5});
text('default branch = the one GitHub shows first: main',1000,690,54);
text('you can see the link in the PR: "Successfully merging this pull request may close issue #2"',1000,780,38);
signature();
