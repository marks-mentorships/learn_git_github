// size: 2000x1200
// --force overwrites the remote even when it has a teammate's new commit; --force-with-lease refuses
const w=270,h=120;
function cm(x,y,hs,s,o){rect(x,y,w,h,o||{});text(hs,x+w/2,y+52,42);text(s,x+w/2,y+98,28);}
function link(xc,yc,xp,yp){arrow([[xc,yc+h/2],[xc-28,(yc+yp)/2+h/2-5],[xp+w+6,yp+h/2]],{strokeWidth:2.6});}
rect(40,60,930,1060,{});rect(1030,60,930,1060,{});
text('git push --force',505,140,56);text('git push --force-with-lease',1495,140,52);
line(70,165,940,163,{strokeWidth:2});line(1060,165,1930,163,{strokeWidth:2});
text('GitHub has:',70,250,42,'start');
cm(70,290,'7be10c3','Sam: rebased');cm(370,290,'d4e51f0','Priya: fix typo');link(370,290,70,290);
text('Priya pushed this a minute ago',70,470,38,'start');
text('GitHub has:',1060,250,42,'start');
cm(1060,290,'7be10c3','Sam: rebased');cm(1360,290,'d4e51f0','Priya: fix typo');link(1360,290,1060,290);
text('Sam has not fetched it yet.',70,580,42,'start');
text('He rebased again: 8c20ab1',70,630,40,'start');
text('Sam has not fetched it yet.',1060,580,42,'start');
text('He last saw 7be10c3 there.',1060,630,40,'start');
cm(70,690,'8c20ab1','Sam: rebased');
cm(1060,690,'8c20ab1','Sam: rebased');
text('result on GitHub:',70,915,42,'start');
highlight(60,935,600,150);
cm(70,960,'8c20ab1','Sam: rebased');
cm(370,960,'d4e51f0','gone',{strokeLineDash:[14,12]});
text('Priya lost',660,1030,40,'start');
arrow([[1195,825],[1205,850],[1200,880]],{stroke:BLUE,strokeWidth:3});
text('push refused: stale info',1060,950,50,'start');
text('GitHub has a commit he lacks.',1060,1020,40,'start');
text('fetch, rebase again, push',1060,1080,42,'start');
signature();
