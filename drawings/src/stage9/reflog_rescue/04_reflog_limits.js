// size: 2000x900
// the reflog is local to this computer and its entries expire after about 90 days
text('what to remember about the reflog',1000,90,62);
rect(100,200,820,520,{});
text('local only',510,290,56);
line(130,315,890,313,{strokeWidth:2});
text('it lives in your .git folder',510,400,42);
text('git push never sends it',510,470,42);
text('a fresh clone starts empty',510,540,42);
highlight(150,590,720,80);
text('a new machine cannot rescue',510,645,40);
rect(1080,200,820,520,{});
text('entries expire',1490,290,56);
line(1110,315,1870,313,{strokeWidth:2});
text('about 90 days by default',1490,400,42);
text('for commits no branch reaches,',1490,470,42);
text('the limit is shorter: 30 days',1490,520,42);
highlight(1190,590,600,80);
text('so rescue the same day',1490,645,46);
signature();
