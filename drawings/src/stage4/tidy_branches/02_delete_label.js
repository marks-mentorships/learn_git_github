// size: 2000x1000
// deleting a branch removes the label, not the commits main already contains
const box=(x,y,h,s)=>{rect(x,y,360,130);text(h,x+180,y+60,48);text(s,x+180,y+105,32);};
const row=(y,gone)=>{box(250,y,'63c76c8','Add footer');box(800,y,'18aaad9','Add about page');box(1350,y,'eb5e2f3','Merge branch fix-typo');
 arrow([[800,y+65],[770,y+55],[615,y+65]],{});arrow([[1350,y+65],[1320,y+55],[1165,y+65]],{});
 rect(1330,y-130,400,80);text('HEAD -> main',1530,y-72,42);arrow([[1530,y-45],[1535,y-20],[1530,y-3]],{});
 if(!gone){rect(300,y-130,260,80);text('add-footer',430,y-72,42);arrow([[430,y-45],[435,y-20],[430,y-3]],{});}
 else{rect(300,y-130,260,80,{strokeLineDash:[12,10],strokeWidth:2});text('add-footer',430,y-72,42,'middle','#999');
  line(290,y-60,570,y-125,{stroke:BLUE,strokeWidth:4});line(290,y-125,570,y-60,{stroke:BLUE,strokeWidth:4});}};
text('before',100,110,52,'start');
row(260,false);
text('git branch -d add-footer',100,540,52,'start');
row(780,true);
highlight(230,770,400,150);
text('the commit 63c76c8 stays: main still reaches it',1000,980,48);
signature();
