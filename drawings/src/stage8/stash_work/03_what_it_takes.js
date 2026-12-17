// size: 2000x1000
// plain stash takes tracked edits only; -u adds new untracked files
const rows=[['search.html','modified, tracked','git stash',1,1],['notes.txt','new, untracked','git stash -u',0,1],['debug.log','ignored','git stash -a',0,0]];
text('file',200,130,48);text('state',720,130,48);text('plain git stash',1260,130,46);text('git stash -u',1700,130,46);
line(60,160,1940,158,{strokeWidth:2.6});
rows.forEach((r,i)=>{const y=300+i*220;text(r[0],200,y,50);text(r[1],720,y,44);
 text(r[3]?'taken':'left behind',1260,y,50);text(r[4]?'taken':'left behind',1700,y,50);});
highlight(1550,455,300,95);
text('-a also takes ignored files',1000,930,44);
text('without -u, a new file stays in the folder',1000,870,44);
signature();
