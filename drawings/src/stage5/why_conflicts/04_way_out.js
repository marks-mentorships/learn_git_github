// size: 2000x900
// the way out: edit, add, commit; or abort and start over
const steps=[['1','edit the file','delete the markers'],['2','git add menu.txt','mark it resolved'],['3','git commit','finish the merge']];
steps.forEach((s,i)=>{const x=110+i*560;
  if(i==0)highlight(x-10,190,490,260);
  rect(x,200,470,240,{});
  text(s[0],x+60,280,80); text(s[1],x+265,330,i==0?50:46); text(s[2],x+265,400,40);
  if(i<2)arrow([[x+480,320],[x+520,300],[x+555,320]],{});});
text('merge in progress',500,130,54);
rect(110,620,720,140,{});
text('git merge --abort',470,715,56);
text('give up: back to before the merge',1130,700,46,'start');
arrow([[470,610],[330,545],[220,452]],{stroke:BLUE,strokeWidth:3});
text('safe at any point before the commit',1130,765,40,'start');
signature();
