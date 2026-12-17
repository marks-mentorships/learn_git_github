// size: 2000x900
// Git stores your project as a chain of snapshots (commits), and you can go back to any of them.
text('git keeps snapshots of your project',1000,110,70);
const cards=[['a3f9c1e','Add notes','notes.md'],['7b2d4e8','Add todo list','notes.md','todo.md'],['c81e0f5','Fix typo in todo','notes.md','todo.md']];
cards.forEach((c,i)=>{
  const x=130+i*620;
  rect(x,200,500,300);
  text(c[0],x+250,285,64);
  line(x+30,310,x+470,308,{strokeWidth:2});
  text(c[1],x+250,372,50);
  text(c[2]+(c[3]?'  '+c[3]:''),x+250,447,42,'middle','#666');
  if(i<2)arrow([[x+515,350],[x+570,335],[x+625,350]],{strokeWidth:3});
});
text('oldest',380,555,44,'middle','#666');
text('newest',1620,555,44,'middle','#666');
highlight(560,720,880,100);
text('go back to any snapshot',1000,790,64);
arrow([[1620,590],[1450,700],[1000,690],[600,690],[390,570]],{stroke:BLUE,strokeWidth:3.4});
signature();
