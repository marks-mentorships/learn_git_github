// size: 2000x800
// -x writes a line in the new message that names the original commit
function cm(x,y,w,h,lines){rect(x,y,w,h,{});lines.forEach((l,i)=>text(l[0],x+30,y+75+i*70,l[1]||44,'start',l[2]||INK));}
text('on release-1.0',60,100,48,'start');
cm(60,140,760,300,[['47d4dd8',54],['Fix rounding in totals',46],['author: Priya Shah',38]]);
text('git cherry-pick -x 47d4dd8',1080,150,46,'start');
arrow([[850,290],[940,250],[1040,240]],{stroke:BLUE,strokeWidth:3.2});
text('on main',1080,280,48,'start');
highlight(1070,478,830,80);
cm(1070,310,830,320,[['5a1ccb6',54],['Fix rounding in totals',46],['(cherry picked from commit 47d4dd8...)',36],['author: Priya Shah',38]]);
text('the author stays Priya; you are the committer',60,700,44,'start');
signature();
