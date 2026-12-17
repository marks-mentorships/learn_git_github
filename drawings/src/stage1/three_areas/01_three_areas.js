// size: 2000x900
// files move from working tree to staging area to repository, one command each step
const bx=[90,790,1490], w=440, y=190, h=430;
['working tree','staging area','repository'].forEach((t,i)=>{text(t,bx[i]+w/2,110,64);rect(bx[i],y,w,h,{});});
const cx=i=>bx[i]+w/2;
text('your folder',cx(0),240,42,'middle','#666');
text('(the index)',cx(1),240,42,'middle','#666');
text('(the .git folder)',cx(2),240,42,'middle','#666');
text('index.html',cx(0),340,52); text('style.css',cx(0),430,52); text('notes.txt',cx(0),520,52);
highlight(bx[1]+30,290,w-60,100);
text('index.html',cx(1),360,52); text('ready for the',cx(1),470,46); text('next commit',cx(1),520,46);
text('a3f9c1e',cx(2),340,52); text('Add homepage',cx(2),400,46);
text('7be02d4',cx(2),490,52); text('Add stylesheet',cx(2),550,46);
arrow([[bx[0]+w+20,400],[bx[0]+w+130,370],[bx[1]-25,400]],{stroke:BLUE,strokeWidth:3.5});
arrow([[bx[1]+w+20,400],[bx[1]+w+130,370],[bx[2]-25,400]],{});
text('git add',bx[0]+w+130,320,46,'middle',BLUE);
text('git commit',bx[1]+w+130,320,46);
text('edit files here',cx(0),720,46);
text('pick what goes',cx(1),720,46);
text('in the next snapshot',cx(1),775,46);
text('saved history',cx(2),720,46);
signature();
