// size: 2000x1000
// git diff A B compares two commits; --stat summarises the result
const cs=[[300,'f97187f','Add README and','price list'],[900,'dfa94b6','Add tax','calculation'],[1500,'9a0d659','Add checkout','']];
line(300,420,1500,420,{strokeWidth:3});
cs.forEach(c=>{ell(c[0],420,230,120,{fill:'#fff',fillStyle:'solid'});text(c[1],c[0],434,42);text(c[2],c[0],560,40);text(c[3],c[0],610,40);});
const y=250; line(300,y,300,y+60,{strokeWidth:3});line(300,y,1500,y,{strokeWidth:3});line(1500,y,1500,y+60,{strokeWidth:3});
text('git diff f97187f 9a0d659 --stat',900,170,56);
highlight(560,710,880,170);
rect(540,700,920,190,{});
text('checkout.py',600,790,50,'start');text('|',960,790,50,'start');text('6 ++++++',1010,790,50,'start');
text('tax.py',600,860,50,'start');text('|',960,860,50,'start');text('2 ++',1010,860,50,'start');
signature();
