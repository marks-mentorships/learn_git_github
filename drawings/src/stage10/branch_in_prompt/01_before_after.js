// size: 2000x900
// the prompt tells you the branch without typing git status
text('before',500,90,64);text('after',1500,90,64);
rect(60,140,880,300);rect(1060,140,880,300);
text('app %',120,300,72,'start');
text('app',1120,300,72,'start');
highlight(1290,225,560,110);
text('(add-hours*)',1310,300,72,'start');
text('%',1850,300,72,'start');
text('which branch am I on? type git status',60,680,50,'start');
text('the answer is on every line',1060,680,50,'start');
arrow([[1570,360],[1575,420],[1570,475]],{stroke:BLUE});
text('branch + changes',1570,540,46);
signature();
