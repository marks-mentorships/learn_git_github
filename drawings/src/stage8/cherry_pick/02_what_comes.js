// size: 2000x900
// cherry-pick brings one commit; merge would bring all three
function panel(x,y,w,h,title){rect(x,y,w,h,{});text(title,x+w/2,y+70,50);line(x+30,y+95,x+w-30,y+93,{strokeWidth:2});}
panel(60,80,920,700,'git cherry-pick 47d4dd8');
text('Bump version to 1.0',120,300,46,'start');text('stays on release-1.0',620,300,36,'start','#666');
highlight(100,360,840,100);
text('Fix rounding in totals',120,430,46,'start');text('copied to main',620,430,40,'start',BLUE);
text('Add release notes',120,560,46,'start');text('stays on release-1.0',620,560,36,'start','#666');
text('main gets 1 commit, no merge commit',520,710,42);
panel(1040,80,900,700,'git merge release-1.0');
text('Bump version to 1.0',1100,300,46,'start');text('comes over',1620,300,36,'start');
text('Fix rounding in totals',1100,430,46,'start');text('comes over',1620,430,36,'start');
text('Add release notes',1100,560,46,'start');text('comes over',1620,560,36,'start');
text('main gets all 3, plus a merge commit',1490,710,42);
signature();
