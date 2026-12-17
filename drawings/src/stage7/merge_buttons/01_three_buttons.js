// size: 2000x1000
// the three merge buttons and what each one does to the commits
const opt=(x,name,sub,hl)=>{ if(hl)highlight(x-10,350,580,230); rect(x,360,560,210,{}); text(name,x+280,445,42); text(sub,x+280,510,38); };
rect(100,100,1800,160,{});
text('Merge pull request',560,200,60);
text('v',1650,200,60);
opt(70,'Create a merge commit','keeps every commit + a join',false);
opt(720,'Squash and merge','many commits -> 1',true);
opt(1370,'Rebase and merge','replays commits, no join',false);
arrow([[1620,275],[1400,300],[1180,350]],{stroke:BLUE,strokeWidth:3});
text('merge',350,650,48);text('squash',1000,650,48);text('rebase',1650,650,48);
text('gh pr merge --merge',350,740,38);text('gh pr merge --squash',1000,740,38);text('gh pr merge --rebase',1650,740,38);
text('Settings > General > Pull Requests turns each button on or off',1000,890,50);
signature();
