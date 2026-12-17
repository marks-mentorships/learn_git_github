// size: 2000x1000
// a tag is a name on one commit; a release is a GitHub page built on that tag
const c=(x,h,s)=>{rect(x,420,300,130);text(h,x+150,480,46);text(s,x+150,525,32);};
c(60,'4f7a1c9','Add about page');c(480,'d83b05e','Add CONTRIBUTING');c(900,'a19c3e7','Add CI workflow');
arrow([[480,485],[450,480],[370,485]],{});arrow([[900,485],[870,480],[790,485]],{});
rect(980,250,180,80);text('v1.0.0',1070,308,48);arrow([[1070,335],[1060,370],[1050,415]],{strokeWidth:2.4});
text('tag: a name on one commit',1050,650,46);
text('git tag -a v1.0.0',1050,720,40,'middle','#666');
highlight(1340,150,560,620);
rect(1360,170,520,580);
text('Release v1.0.0',1620,250,54);
line(1380,280,1860,282,{strokeWidth:2});
text("What's Changed",1400,350,44,'start');
text('* Add about page',1420,410,38,'start');text('* Add CONTRIBUTING',1420,460,38,'start');text('* Add CI workflow',1420,510,38,'start');
text('Assets',1400,590,44,'start');
text('Source code (zip)',1420,645,38,'start');text('Source code (tar.gz)',1420,695,38,'start');
arrow([[1230,470],[1280,470],[1345,470]],{stroke:BLUE,strokeWidth:3});
text('built on',1270,440,34,'middle',BLUE);
text('release: notes and files',1620,850,46);
text('gh release create v1.0.0',1620,910,40,'middle','#666');
signature();
