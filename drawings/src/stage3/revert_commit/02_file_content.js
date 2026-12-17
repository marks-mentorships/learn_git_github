// size: 2000x800
// button.css goes blue, red, blue: revert restores the content
const cards=[[60,'9977ef5','Add order page','blue'],[720,'b3a398b','Change button color to red','red'],[1380,'c999a3a','Revert "Change button color to red"','blue']];
highlight(1400,120,560,360);
cards.forEach(([x,hash,subj,col],i)=>{rect(x,140,560,320,{});text('button.css',x+280,215,52);line(x+20,245,x+540,243,{strokeWidth:2});
 text('button {',x+50,320,50,'start');text('color: '+col+';',x+100,385,50,'start');text('}',x+50,445,50,'start');
 text(hash,x+280,550,46);text(subj,x+280,610,i==2?34:38);
 if(i<2)arrow([[x+590,300],[x+620,290],[x+660,300]],{strokeWidth:3});});
text('blue again, and the history shows why',1000,730,50);
signature();
