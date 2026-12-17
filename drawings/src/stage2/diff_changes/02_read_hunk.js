// size: 2000x1050
// how to read one hunk: header, old and new file names, the @@ line, then - and + lines
rect(60,80,1040,830,{});
text('diff --git a/tax.py b/tax.py',100,170,46,'start');
text('--- a/tax.py',100,245,46,'start');
text('+++ b/tax.py',100,320,46,'start');
text('@@ -1,2 +1,2 @@',100,440,50,'start');
text('def add_tax(price):',130,570,50,'start');
highlight(80,640,1000,190);
text('-    return price * 1.8',100,720,50,'start');
text('+    return price * 1.08',100,800,50,'start');
arrow([[1480,245],[1330,270],[1130,285]],{strokeWidth:3});
text('--- is the old file',1500,235,44,'start');
text('+++ is the new file',1500,290,44,'start');
arrow([[1480,440],[1330,430],[1130,440]],{strokeWidth:3});
text('old: from line 1, 2 lines',1500,430,44,'start');
text('new: from line 1, 2 lines',1500,485,44,'start');
arrow([[1480,575],[1330,570],[1130,570]],{strokeWidth:3});
text('no sign: unchanged',1500,570,44,'start');
text('(context)',1500,625,44,'start');
arrow([[1480,755],[1330,760],[1130,760]],{stroke:BLUE,strokeWidth:3});
text('- line removed',1500,745,44,'start');
text('+ line added',1500,800,44,'start');
text('a changed line shows up as one - and one +',1000,990,52);
signature();
