// size: 2000x1000
// the GitHub flow is a loop: update main, branch, push, PR, review, merge, clean up, repeat
const b=(x,y,n,l1,l2,hl)=>{ if(hl)highlight(x-10,y-10,390,210); rect(x,y,370,190,{}); text(n,x+40,y+60,54); text(l1,x+205,y+105,40); text(l2,x+205,y+155,38); };
const top=[['1','git switch main','git pull'],['2','git switch -c','add-about'],['3','edit files','git commit'],['4','git push -u','origin add-about']];
const bot=[['5','open the PR','gh pr create'],['6','review','approve'],['7','merge','squash merge'],['8','git switch main','git pull']];
top.forEach((s,i)=>{const x=100+i*490;b(x,130,s[0],s[1],s[2],false);if(i<3)arrow([[x+380,225],[x+430,215],[x+480,225]],{});});
bot.forEach((s,i)=>{const x=1570-i*490;b(x,560,s[0],s[1],s[2],i==0);if(i<3)arrow([[x-10,655],[x-60,645],[x-110,655]],{});});
arrow([[1755,330],[1770,420],[1755,550]],{});
arrow([[220,550],[190,450],[210,335]],{stroke:BLUE,strokeWidth:3});
text('repeat for',330,440,44,'start');text('the next change',330,490,44,'start');
text('steps 1 to 4: your computer',1000,60,46);
text('steps 5 to 7: GitHub',1000,470,46);
text('delete the branch after the merge',650,810,46);
signature();
