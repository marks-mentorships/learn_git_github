// size: 2000x1100
// the text graph from git log --oneline --graph --all, with the lines drawn out
const rows=[[0,'6ec465f (add-tea) Add tea'],[0,"6e902b8 (HEAD -> main) Merge branch 'fix-tax'"],[1,'b651ec8 (fix-tax) Skip tax on bread'],[1,'d815018 Round tax'],[0,'359af67 Add coffee'],[0,'8f4507d (tag: v1.0) Add tax calculation'],[0,'2d5c593 Add price list'],[0,'cc53d19 Add README']];
const X=[150,290], Y=i=>110+i*120;
line(X[0],Y(0),X[0],Y(7),{strokeWidth:3});
line(X[1],Y(2),X[1],Y(3),{strokeWidth:3});
curve([[X[0],Y(1)],[220,Y(1)+25],[X[1],Y(2)]],{strokeWidth:3});
curve([[X[1],Y(3)],[260,Y(3)+60],[X[0],Y(5)]],{strokeWidth:3});
highlight(410,Y(1)-48,820,72);
rows.forEach((r,i)=>{ell(X[r[0]],Y(i),56,56,{fill:'#fff',fillStyle:'solid'});text(r[1],410,Y(i)+14,38,'start');});
const note=(s,i,s2)=>{text(s,1430,Y(i)+14,40,'start'); if(s2)text(s2,1430,Y(i)+64,40,'start'); arrow([[1410,Y(i)+4],[1385,Y(i)],[1345,Y(i)]],{strokeWidth:2.6});};
note('newest commit on top',0);
note('merge: two lines join',1);
note('second column:',2,'the fix-tax line of work');
note('tags show as (tag: ...)',5);
note('oldest commit at the bottom',7);
signature();
