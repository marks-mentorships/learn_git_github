// size: 2000x900
// check.sh adds up the items and compares with the total line; exit 0 means good, exit 1 means bad
text('check.sh reads cart.txt',1000,80,60);
rect(100,170,780,520,{});text('at Add kettle',490,235,48);line(130,255,850,254,{strokeWidth:2});
['napkins 5','kettle 30','total 107'].forEach((t,i)=>text(t,330,340+i*80,50,'start'));
text('items add up to 107',490,610,42);text('exit 0: good',490,665,46);
rect(1120,170,780,520,{});text('at Add gift card',1510,235,48);line(1150,255,1870,254,{strokeWidth:2});
highlight(1310,448,330,85);
['biscuits 7','giftcard 15','total 137'].forEach((t,i)=>text(t,1350,340+i*80,50,'start'));
text('items add up to 147',1510,610,42);text('exit 1: bad',1510,665,46,'middle',BLUE);
arrow([[910,430],[1000,400],[1090,430]],{strokeWidth:2.6});
text('gift card is 15, but the total went up by only 5',1000,800,46);
signature();
