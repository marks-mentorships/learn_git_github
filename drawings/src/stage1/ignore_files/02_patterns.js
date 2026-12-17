// size: 2000x1000
// the handful of patterns that cover most projects
text('.gitignore',500,100,64);
const rows=[['.env','one file, by name'],['*.log','any file ending in .log'],['build/','a folder and everything in it'],['!keep.log','except this one'],['# comment','a note for people']];
rect(100,150,1800,740,{});
rows.forEach((r,i)=>{const y=270+i*140;text(r[0],180,y,64,'start');text(r[1],760,y,54,'start');if(i<4)line(120,y+60,1880,y+58,{strokeWidth:2});});
highlight(160,610,430,100);
text('last match wins, so put the ! line after *.log',1000,950,48);
signature();
