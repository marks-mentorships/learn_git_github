// size: 2000x900
// restore and revert never rewrite history; amend and reset do, so keep them to unpushed commits
text('command',60,100,52,'start');text('what it changes',800,100,52,'start');text('rewrites history?',1440,100,52,'start');
line(40,130,1960,128,{strokeWidth:3});
const rs=[['git restore <file>','the working folder','no'],['git restore --staged <file>','the staging area','no'],['git commit --amend','replaces the last commit','yes'],['git reset','moves the branch back','yes'],['git revert <hash>','adds a new commit','no']];
highlight(1400,420,540,270);
rs.forEach((r,i)=>{const y=215+i*130;text(r[0],60,y,44,'start');text(r[1],800,y,42,'start');text(r[2],1560,y,56,'start');line(40,y+45,1960,y+43,{strokeWidth:1.6});});
text('yes: only use it on commits you have not pushed',1000,860,46);
signature();
