// size: 2000x900
// git commit without -m opens your editor: write the message, save, close
text('$ git commit',300,100,60);
arrow([[560,95],[650,110],[740,100]],{});
rect(780,60,1160,700,{});
text('GNU nano',860,120,40,'start','#666');
line(800,145,1920,143,{strokeWidth:2});
text('Add contact page',830,230,52,'start');
text('',830,300,40,'start');
text('Visitors asked how to reach the shop.',830,380,44,'start');
text('The page lists the phone and the address.',830,440,44,'start');
text("# Please enter the commit message for your changes. Lines starting",820,540,31,'start','#888');
text("# with '#' will be ignored, and an empty message aborts the commit.",820,590,31,'start','#888');
line(800,640,1920,638,{strokeWidth:2});
highlight(810,665,700,60);
text('^O Write Out    ^X Exit',830,710,42,'start');
text('1. type',60,300,52,'start'); text('the message',60,355,46,'start');
text('2. Ctrl + O, Enter',60,500,52,'start'); text('save it',60,555,46,'start');
text('3. Ctrl + X',60,700,52,'start'); text('commit is made',60,755,46,'start');
text('VS Code: save the tab and close it',1360,810,46);
signature();
