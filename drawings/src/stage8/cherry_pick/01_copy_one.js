// size: 2000x1000
// cherry-pick copies one commit from release-1.0 onto main; the copy gets a new hash
const w=290,h=125;
function cm(x,y,hs,s,o){rect(x,y,w,h,o||{});text(hs,x+w/2,y+55,44);text(s,x+w/2,y+100,28);}
function link(xc,yc,xp,yp){arrow([[xc,yc+h/2],[xc-35,(yc+yp)/2+h/2-5],[xp+w+6,yp+h/2]],{strokeWidth:2.6});}
cm(60,380,'be5d537','Add totals');
cm(440,180,'76074e2','Add search page');
highlight(780,160,350,170);
cm(810,180,'634b440','Fix rounding');
cm(440,580,'ec3f7d4','Bump version');cm(810,580,'47d4dd8','Fix rounding');cm(1180,580,'e35aa87','Add release notes');
link(440,180,60,380);link(810,180,440,180);link(440,580,60,380);link(810,580,440,580);link(1180,580,810,580);
text('main',955,130,46);text('release-1.0',1325,800,46);
arrow([[960,570],[1000,470],[960,340]],{stroke:BLUE,strokeWidth:3.2});
text('git cherry-pick 47d4dd8',1220,250,46,'start');
text('a copy: same change,',1220,330,40,'start');text('new hash',1220,380,40,'start');
signature();
