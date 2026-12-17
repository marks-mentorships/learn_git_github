// size: 2000x900
// blame gives one name per line, log -1 gives one name for the whole file
rect(60,100,940,560,{});
text('git blame cart.py',530,185,56);
line(90,215,970,213,{strokeWidth:2});
const L=[['Priya','subtotal = sum(items)'],['Diego','if member:'],['Diego','discount = 0.5'],['Mei','subtotal = round(...)'],['Priya','return round(...)']];
highlight(80,415,900,75);
L.forEach((r,i)=>{const y=300+i*80; text(r[0],110,y,46,'start'); text(r[1],340,y,46,'start');});
ell(180,447,170,90,{stroke:BLUE,strokeWidth:3.5});
rect(1060,100,880,560,{});
text('git log -1 -- cart.py',1500,185,56);
line(1090,215,1910,213,{strokeWidth:2});
text('Mei Chen',1500,350,64);
text('Round the discounted price',1500,440,48);
text('the newest commit that',1500,540,42);
text('touched the file',1500,595,42);
text('one name per line',530,745,52);
text('one name for the whole file',1500,745,52);
signature();
