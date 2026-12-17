// size: 2000x900
// the cleanup routine: go to main, list what is merged, delete it
const step=(y,n,c)=>{text(n,150,y,64,'start');text(c,260,y,56,'start');};
highlight(230,405,1250,100);
step(160,'1','git switch main');
step(310,'2','git branch --merged');
step(460,'3','git branch -d add-footer fix-typo');
step(610,'4','git branch');
text('stay on main: -d compares with the branch you are on',1000,750,46);
text('main itself shows up in --merged: never delete it',1000,810,46);
signature();
