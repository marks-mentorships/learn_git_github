// size: 2000x900
// git commit without -m opens the editor from core.editor, so you can type the message.
text('$ git commit',200,330,56);
arrow([[430,320],[560,300],[690,320]],{strokeWidth:3});
text('opens core.editor',470,390,44,'middle','#666');
rect(720,110,1180,640);
rect(720,110,1180,70,{strokeWidth:2.4});
text('GNU nano',1310,160,44,'middle','#666');
text('Add todo list',770,270,56,'start');
text('# Please enter the commit message for your',770,360,40,'start','#666');
text('# changes. Lines starting with # are ignored.',770,415,40,'start','#666');
text('# On branch main',770,500,40,'start','#666');
text('# Changes to be committed:',770,555,40,'start','#666');
text('#   new file:   todo.md',770,610,40,'start','#666');
line(740,670,1880,668,{strokeWidth:2});
text('^O save',770,720,40,'start');
text('^X exit',1100,720,40,'start');
highlight(750,215,440,85);
text('save and exit = commit is made',1310,830,52,'middle',BLUE);
signature();
