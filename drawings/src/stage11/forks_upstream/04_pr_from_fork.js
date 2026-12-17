// size: 2000x1000
// a pull request goes from a branch on your fork to main on the original
person(220,930,{pose:'point',look:1,mood:'happy',s:0.46,to:[560,520]});
rect(560,230,560,400);
text('you/learn_terminal',840,300,46);
text('your fork',840,355,38,'middle','#666');
rect(620,420,440,90);text('fix-typo',840,485,52);
rect(620,530,440,70);text('main',840,585,44);
rect(1420,230,500,400);
text('marks-mentorships/',1670,300,40);text('learn_terminal',1670,355,44);
highlight(1470,500,400,120);
rect(1490,520,360,80);text('main',1670,580,48);
arrow([[1070,455],[1250,380],[1400,500]],{stroke:BLUE,strokeWidth:4});
text('pull request',1265,330,46,'middle',BLUE);
text('$ git push -u origin fix-typo',560,740,46,'start');
text('$ gh pr create --fill',560,810,46,'start');
text('the owner reviews it and merges, or asks for changes',1000,930,46,'middle','#666');
signature();
