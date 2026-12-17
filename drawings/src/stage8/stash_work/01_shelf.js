// size: 2000x1000
// git stash puts unfinished edits on a shelf, so you can switch branch with a clean folder; pop brings them back
function panel(x,y,w,h,title){rect(x,y,w,h,{});text(title,x+w/2,y+70,50);line(x+30,y+95,x+w-30,y+93,{strokeWidth:2});}
panel(40,180,540,520,'add-search');
text('search.html',310,330,46);text('edited, not committed',310,390,36);
highlight(70,420,480,110);
text('<button>Go</button>',310,490,44);
text('folder is dirty',310,640,42);
text('1. git stash',700,150,48,'start');
arrow([[600,430],[660,440],[720,430]],{stroke:BLUE,strokeWidth:3.2});
panel(740,180,540,520,'add-search');
text('search.html',1010,330,46);text('clean again',1010,400,42);
text('stash shelf',1010,540,46);
rect(790,570,440,90,{});text('stash@{0}: WIP',1010,630,42);
text('folder is clean: switch to main and fix',1010,770,40);
text('3. git stash pop',1450,150,48,'start');
arrow([[1300,430],[1350,440],[1410,430]],{});
panel(1440,180,520,520,'add-search');
text('search.html',1700,330,46);
highlight(1470,420,460,110);
text('<button>Go</button>',1700,490,44);
text('back, shelf empty',1700,640,42);
text('2. git switch main, fix, commit, git switch add-search',1000,900,46);
signature();
