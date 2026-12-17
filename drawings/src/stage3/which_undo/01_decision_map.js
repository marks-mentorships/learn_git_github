// size: 2000x1150
// pick the undo by where the mistake is: working folder, staging, last commit, or shared history
const rows=[
 ['edits in a file,','not staged',['git restore <file>']],
 ['staged,','not committed yet',['git restore --staged <file>']],
 ['last commit,','not pushed yet',['git commit --amend','or git reset']],
 ['already pushed','or shared',['git revert <hash>']],
 ['lost something','(a commit vanished)',['git reflog','see Stage 9']]];
text('what do you',290,330,54);text('want to undo?',290,392,54);
rect(60,270,460,170,{});
rows.forEach((r,i)=>{const y=70+i*210;
 if(i==3)highlight(1340,y-10,610,170);
 rect(700,y,560,150,{});text(r[0],980,y+65,42);text(r[1],980,y+120,42);
 arrow([[530,360],[600,360+(y+75-360)*0.5],[690,y+75]],{strokeWidth:3});
 arrow([[1270,y+75],[1300,y+70],[1350,y+75]],{strokeWidth:3});
 r[2].forEach((l,j)=>text(l,1380,y+(r[2].length>1?62:85)+j*58,j?38:44,'start'));});
person(290,1100,{pose:'think',mood:'unsure',s:0.36,look:1});
signature();
