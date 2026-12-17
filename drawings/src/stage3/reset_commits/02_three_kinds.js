// size: 2000x900
// soft keeps changes staged, mixed keeps them unstaged, hard throws them away
const cols=[[50,'--soft',['M\u00a0\u00a0budget.csv','A\u00a0\u00a0layout.md'],'changes kept, staged'],
[700,'--mixed (default)',['\u00a0M budget.csv','?? layout.md'],'changes kept, not staged'],
[1350,'--hard',['(nothing: clean)'],'changes thrown away']];
cols.forEach(([x,t,st,d],i)=>{rect(x,80,600,700,{});text('git reset '+t,x+300,160,46);text('HEAD~2',x+300,215,46);line(x+20,245,x+580,243,{strokeWidth:2});
 text('branch:',x+30,320,42,'start');text('moves back 2 commits',x+30,375,40,'start');
 text('git status --porcelain:',x+30,470,40,'start');st.forEach((s,j)=>text(s,x+50,540+j*65,46,'start'));
 if(i==2)highlight(x+25,680,550,70);
 text(d,x+300,730,44);});
signature();
