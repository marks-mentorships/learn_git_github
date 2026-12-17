// size: 2000x1000
// a commit message has a short subject, a blank line, and a body that says why
rect(100,100,1100,700,{});
highlight(120,130,1060,100);
text('Fix tax rounding on invoices',140,200,66,'start');
text('(blank line)',140,330,44,'start','#666');
text('Totals were rounded per item, so an invoice',140,440,46,'start');
text('of 3 items could be off by one cent.',140,505,46,'start');
text('Round once, on the invoice total.',140,600,46,'start');
text('Closes the report from Mei Chen.',140,695,46,'start');
arrow([[1250,175],[1330,190],[1420,185]],{stroke:BLUE,strokeWidth:3.5});
text('subject',1700,140,56); text('what changed, in',1700,194,42); text('about 50 characters',1700,240,42);
text('imperative: Add, Fix',1700,286,42);
arrow([[1250,335],[1330,330],[1400,335]],{});
text('empty line',1640,352,50);
arrow([[1250,560],[1330,565],[1400,560]],{});
text('body',1560,575,56); text('why you did it',1740,640,44); text('wrap at about 72',1740,692,44);
signature();
