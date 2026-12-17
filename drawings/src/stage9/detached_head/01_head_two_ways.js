// size: 2000x1000
// normally HEAD points at a branch name; detached means HEAD points straight at one commit
const box=(x,y,hash,sub,o)=>{rect(x,y,360,150,o||{});text(hash,x+180,y+55,40);line(x+20,y+75,x+340,y+74,{strokeWidth:2});text(sub,x+180,y+122,34);};
text('normal',500,90,60);text('detached',1500,90,60);
line(1000,130,1000,900,{strokeWidth:2,strokeLineDash:[10,14]});
box(60,520,'8a66ff9','Add login');text('...',500,605,60);box(580,520,'0f9ae69','Start 1.1 work');
rect(640,330,240,70,{});text('main',760,382,44);arrow([[760,405],[760,450],[760,510]],{strokeWidth:2.6});
rect(640,190,240,70,{});text('HEAD',760,242,44);arrow([[760,265],[760,285],[760,320]],{strokeWidth:2.6});
text('HEAD names a branch,',500,770,46);text('the branch names a commit',500,825,46);
box(1060,520,'8a66ff9','Add login',{});text('...',1500,605,60);box(1580,520,'0f9ae69','Start 1.1 work');
highlight(1050,150,400,150);
rect(1130,190,240,70,{});text('HEAD',1250,242,44);arrow([[1250,265],[1250,400],[1250,505]],{stroke:BLUE,strokeWidth:3.2});
rect(1640,330,240,70,{});text('main',1760,382,44);arrow([[1760,405],[1760,450],[1760,510]],{strokeWidth:2.6});
text('HEAD names a commit,',1500,770,46);text('no branch is involved',1500,825,46);
signature();
