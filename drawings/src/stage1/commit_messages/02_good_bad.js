// size: 2000x950
// the same project: a history nobody can read versus one that reads like a story
text('hard to read',470,100,64); text('easy to read',1450,100,64);
rect(80,140,830,560,{});
['stuff','fix','asdf','more changes','final FINAL v2'].forEach((s,i)=>{text('c'+(1+i)+'d9a0'+(i+1),130,235+i*105,46,'start','#666');text(s,420,235+i*105,52,'start');});
highlight(1020,160,900,520);
rect(1040,140,880,560,{});
['Add invoice page','Fix tax rounding on invoices','Add PDF download button','Remove unused logo file','Update README setup steps'].forEach((s,i)=>{text('b'+(1+i)+'e7f0'+(i+1),1075,235+i*105,46,'start','#666');text(s,1330,235+i*105,42,'start');});
text('what did "fix" fix?',500,780,52);
arrow([[290,745],[260,720],[250,705]],{});
text('each line says what changed',1480,780,50);
text('you can find the tax change in seconds',1480,835,44,'middle','#666');
signature();
