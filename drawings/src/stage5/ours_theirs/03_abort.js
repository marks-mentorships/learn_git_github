// size: 2000x1000
// merge --abort undoes the whole merge and returns to the state before it
rect(100,130,520,260,{});
text('main is clean',360,210,54); text('nothing to commit',360,285,42); text('working tree clean',360,340,42);
highlight(1280,120,560,290);
rect(1290,130,540,270,{});
text('merging',1560,200,54); text('UU README.md',1560,275,46); text('UU config.json',1560,335,46);
arrow([[640,210],[950,160],[1270,210]],{});
text('git merge redesign',950,115,48);
arrow([[1270,330],[950,420],[640,330]],{stroke:BLUE,strokeWidth:3});
text('git merge --abort',950,480,52);
text('every file goes back, nothing half done',950,545,40);
rect(1290,700,540,170,{});
text('merge commit',1560,775,54); text('two parents',1560,835,40);
arrow([[1560,420],[1560,560],[1560,690]],{});
text('fix, git add, git commit',1500,650,42,'end');
signature();
