// size: 2000x1000
// amend, rebase and squash never edit a commit: each one makes new commits with new hashes
const w=300,h=125;
function cm(x,y,hs,s,o){rect(x,y,w,h,o||{});text(hs,x+w/2,y+55,44);text(s,x+w/2,y+100,30);}
text('command',60,100,50,'start');text('before',760,100,50);text('after',1500,100,50);
line(60,125,1940,123,{strokeWidth:2.6});
text('git commit --amend',60,300,46,'start');
cm(620,230,'ed259b9','Add contcat page',{strokeLineDash:[14,12]});
arrow([[930,295],[1100,280],[1250,295]],{strokeWidth:3});
highlight(1280,205,350,180);cm(1300,230,'4602840','Add contact page');
text('git rebase main',60,580,46,'start');
cm(620,510,'5d904fe','Add search page',{strokeLineDash:[14,12]});
arrow([[930,575],[1100,560],[1250,575]],{strokeWidth:3});
cm(1300,510,'dfe149f','Add search page');
text('git rebase -i HEAD~4',60,860,46,'start');
cm(620,790,'4 commits','wip, wip 2 ...',{strokeLineDash:[14,12]});
arrow([[930,855],[1100,840],[1250,855]],{strokeWidth:3});
cm(1300,790,'9f01003','Add footer');
text('old: dashed, still stored for a while',1000,975,40);
text('new hash',1450,430,42,'middle',BLUE);
signature();
