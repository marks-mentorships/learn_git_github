// size: 2000x900
// With pull.rebase false, git pull fetches the remote commit and merges it with your local commit.
const C=(x,y,h,s,o)=>{ell(x,y,230,130,o);text(h,x,y+13,38);text(s,x,y+105,38,'middle','#666');};
text('your local main and origin/main have diverged',1000,70,56);
C(300,455,'a3f9c1e','Add notes');
C(650,455,'7b2d4e8','Add todo');
C(1000,290,'2d9a6b3','My todo edit');
C(1000,620,'c81e0f5','Edit on GitHub');
arrow([[420,455],[470,445],[525,455]],{strokeWidth:3});
arrow([[745,415],[820,345],[880,310]],{strokeWidth:3});
arrow([[745,495],[820,565],[880,600]],{strokeWidth:3});
text('local',1000,175,44,'middle','#666');
text('origin/main',1000,810,44,'middle','#666');
highlight(1370,390,260,130);
C(1500,455,'e4417a0','Merge branch main');
arrow([[1115,320],[1260,400],[1380,430]],{strokeWidth:3});
arrow([[1115,590],[1260,510],[1380,480]],{strokeWidth:3});
text('git pull = fetch + merge',1500,700,54,'middle',BLUE);
signature();
