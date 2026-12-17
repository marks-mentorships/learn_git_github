// size: 2000x1000
// a worktree skips the stash steps: your half-done work never moves
text('with stash',500,100,66);text('with a worktree',1500,100,66);
line(1000,60,1000,900,{strokeWidth:2});
const L=['1. git stash','2. git switch hotfix','3. fix it, commit','4. git switch main','5. git stash pop'];
L.forEach((t,i)=>text(t,100,250+i*110,52,'start'));
text('your edit is put away,',100,830,46,'start','#666');text('then brought back',100,885,46,'start','#666');
highlight(1090,175,800,430);
const R=['1. git worktree add','    ../hotfix hotfix','2. fix it, commit in ../hotfix','3. git worktree remove','    ../hotfix'];
text(R[0],1100,250,52,'start');text(R[1],1100,310,52,'start');
text(R[2],1100,410,52,'start');
text(R[3],1100,510,52,'start');text(R[4],1100,570,52,'start');
text('your edit in app/ never moved',1100,780,50,'start');
signature();
