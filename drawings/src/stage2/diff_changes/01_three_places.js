// size: 2000x900
// git diff compares working folder with staging; git diff --staged compares staging with the last commit
const boxes=[[100,'working folder','tax.py  (edited)'],[780,'staging area','(next commit)'],[1460,'last commit','(saved snapshot)']];
boxes.forEach(b=>{rect(b[0],120,440,300,{}); text(b[1],b[0]+220,210,56); line(b[0]+30,240,b[0]+410,238,{strokeWidth:2}); text(b[2],b[0]+220,330,46);});
arrow([[560,270],[660,245],[765,270]],{strokeWidth:3});
text('git add',662,215,44);
arrow([[1240,270],[1340,245],[1445,270]],{strokeWidth:3});
text('git commit',1342,215,44);
const br=(x1,x2,y)=>{line(x1,y-40,x1,y,{strokeWidth:3});line(x1,y,x2,y,{strokeWidth:3});line(x2,y,x2,y-40,{strokeWidth:3});};
br(320,1000,560); br(1000,1680,560);
text('git diff',660,650,60);
highlight(1000,590,680,90);
text('git diff --staged',1340,650,60);
text('changes not staged yet',660,740,44);
text('staged changes, ready to commit',1340,740,44);
signature();
