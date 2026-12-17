// size: 2000x800
// --format fills codes like %h, %an and %s with the commit's own values
text('$ git log --format="%h %an: %s"',1000,120,64);
const cols=[[300,'%h','short hash','0aa9014',300],[880,'%an','author name','Mei Chen',360],[1590,'%s','subject','Round tax to two decimals',660]];
cols.forEach((c,i)=>{const [cx,code,name,val,w]=c;
  text(code,cx,290,64); text(name,cx,345,44);
  arrow([[cx,370],[cx+8,410],[cx,450]],{strokeWidth:3});
  if(i==2)highlight(cx-w/2-10,470,w+20,130);
  rect(cx-w/2,480,w,110,{});
  text(val,cx,556,i==2?46:54);});
text('printed as one line per commit',1000,720,50);
signature();
