// size: 2000x900
// rulesets live in the repo's Settings tab, in the sidebar under Rules
const tabs=['Code','Issues','Pull requests','Actions','Settings'];
let x=80;tabs.forEach((t,i)=>{const w=t.length*28+50;if(t==='Settings')highlight(x-10,80,w+20,80);rect(x,90,w,60);text(t,x+w/2,135,40);x+=w+30;});
rect(80,260,560,540);
text('General',130,340,44,'start');text('Collaborators',130,410,44,'start');
text('Branches',130,480,44,'start');text('Rules',130,550,44,'start');highlight(120,505,200,60);
text('Actions',130,620,44,'start');text('Secrets',130,690,44,'start');
rect(780,420,560,200);text('Rulesets',1060,500,52);text('(under Rules)',1060,565,38,'middle','#666');
arrow([[335,540],[500,505],[770,520]],{});
rect(1480,420,420,200);text('New ruleset',1690,500,50);text('> New branch ruleset',1690,565,38,'middle','#666');
arrow([[1350,520],[1400,515],[1470,520]],{stroke:BLUE,strokeWidth:3.4});
text('Settings  >  Rules  >  Rulesets',1000,860,56);
signature();
