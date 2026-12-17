// size: 2000x900
// closing keywords in the PR body: Closes, Fixes, Resolves
rect(200,60,1600,500,{});
text('Add contributing guide',250,150,64,'start');
line(220,190,1780,188,{strokeWidth:2});
text('Adds CONTRIBUTING.md with the steps to send a change.',250,270,46,'start');
highlight(240,320,520,100);
text('Closes #2',270,395,64,'start');
text('Fixes #2',1000,395,54,'start');text('Resolves #2',1330,395,54,'start');
text('all three work, upper or lower case',250,500,44,'start');
arrow([[1250,610],[1240,520],[1250,440]],{stroke:BLUE,strokeWidth:3});
text('write it in the PR body',1000,690,56);
text('or in a commit message that reaches main',1000,770,46);
signature();
