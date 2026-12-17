// size: 2000x900
// one command fixes the message; add plus amend fixes a forgotten file
rect(60,100,900,700,{});
rect(1040,100,900,700,{});
text('fix the message',510,175,56);
line(80,200,940,198,{strokeWidth:2});
text('$ git commit --amend -m "Add contact page"',90,290,38,'start');
text('subject before:',90,400,42,'start');
text('Add contcat page',140,465,46,'start');
highlight(100,515,520,110);
text('subject after:',90,570,42,'start');
text('Add contact page',140,635,46,'start');
text('the files stay the same',510,740,42);
text('add the forgotten file',1490,175,56);
line(1060,200,1920,198,{strokeWidth:2});
text('$ git add hours.md',1090,290,40,'start');
text('$ git commit --amend --no-edit',1090,355,40,'start');
text('files in the last commit before:',1090,470,42,'start');
text('contact.md',1140,535,46,'start');
text('files in the last commit after:',1090,610,42,'start');
highlight(1100,630,640,100);
text('contact.md  hours.md',1140,695,46,'start');
text('--no-edit keeps the old message',1490,765,40);
signature();
