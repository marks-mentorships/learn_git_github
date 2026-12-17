// size: 2000x900
// git blame puts a commit, author, date and line number in front of every line of the file
const X=[60,280,600,840];
['commit','author','date','line','the line'].forEach((h,i)=>text(h,i<4?X[i]:930,180,48,'start'));
line(50,205,1940,203,{strokeWidth:2.5});
const rows=[['3dbee419','Priya Shah','2026-01-09','7','subtotal = sum(items)  # add up the prices',1],['32a402af','Diego Alvarez','2026-01-07','8','if member:',1],['32a402af','Diego Alvarez','2026-01-07','9','discount = 0.5',2],['b242432d','Mei Chen','2026-01-12','10','subtotal = round(subtotal * (1 - discount), 2)',2],['1da9592a','Priya Shah','2026-01-06','11','return round(subtotal * (1 + TAX_RATE), 2)',1]];
highlight(40,440,1250,78);
rows.forEach((r,i)=>{const y=290+i*100; for(let k=0;k<4;k++)text(r[k],X[k],y,42,'start'); text(r[4],930+r[5]*45,y,42,'start');});
ell(412,478,310,100,{stroke:BLUE,strokeWidth:3.5});
text('git blame cart.py: the line discount = 0.5 belongs to Diego Alvarez',1000,820,50);
signature();
