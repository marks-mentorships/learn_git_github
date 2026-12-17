// size: 2000x950
// restore copies a file back from the staging area; restore --staged copies the staging area back from the last commit
const bx=[80,760,1440], bw=480, by=310, bh=300;
const names=['working folder','staging area','last commit'];
names.forEach((n,i)=>{rect(bx[i],by,bw,bh,{});text(n,bx[i]+bw/2,by+65,54);line(bx[i]+20,by+90,bx[i]+bw-20,by+88,{strokeWidth:2});});
const rows=[
 ['plan.txt  edited (bad)','todo.txt  edited'],
 ['plan.txt  as committed','todo.txt  edited'],
 ['plan.txt  as committed','todo.txt  as committed']];
rows.forEach((r,i)=>r.forEach((f,j)=>text(f,bx[i]+30,by+165+j*70,40,'start')));
highlight(250,30,820,135);
text('git restore plan.txt',660,95,58);
text('copy the staged version back',660,148,40);
arrow([[1000,300],[900,235],[660,225],[420,235],[300,298]],{stroke:BLUE,strokeWidth:3});
highlight(1000,700,760,135);
text('git restore --staged todo.txt',1380,765,54);
text('copy the last commit into staging',1380,818,40);
arrow([[1680,640],[1650,690],[1400,672],[1150,680],[1010,642]],{strokeWidth:3});
text('your files in the folder',300,720,42);
text('stay as they are',300,775,42);
signature();
