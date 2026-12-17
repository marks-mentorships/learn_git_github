// size: 2000x900
// a file goes untracked -> staged -> committed, and an edit starts the loop again
const col=[210,720,1230,1740], y=250;
['untracked','staged','committed','modified'].forEach((n,i)=>{rect(col[i]-150,y-80,300,160,{});text(n,col[i],y+18,50);});
highlight(col[1]-140,y-70,280,140);
const gap=i=>(col[i]+col[i+1])/2;
arrow([[col[0]+160,y],[gap(0),y-30],[col[1]-165,y]],{stroke:BLUE,strokeWidth:3});
text('git add',gap(0),y-115,46);
arrow([[col[1]+160,y],[gap(1),y-30],[col[2]-165,y]],{});
text('git commit',gap(1),y-115,46);
arrow([[col[2]+160,y],[gap(2),y-30],[col[3]-165,y]],{});
text('you edit',gap(2),y-115,46);
arrow([[col[3],y+95],[1230,520],[col[1]+20,y+105]],{});
text('git add',1230,590,46);
text('git status tells you which box each file is in',1000,780,54);
signature();
