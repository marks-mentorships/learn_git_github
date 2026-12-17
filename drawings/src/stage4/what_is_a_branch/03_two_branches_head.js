// size: 2000x1000
// with two branches, HEAD says which one you are on, and git switch moves HEAD
const box=(x,y,h,s)=>{rect(x,y,330,130);text(h,x+165,y+60,48);text(s,x+165,y+105,34);};
const row=(y,mainHead)=>{
  box(100,y,'5dcd98d','Add home page');box(560,y,'f205f96','Add stylesheet');box(1020,y,'14f373a','Add about page');box(1480,y,'71d2ea4','Add footer');
  [100,560,1020].forEach(x=>arrow([[x+460,y+65],[x+430,y+55],[x+335,y+65]],{}));
  if(mainHead){highlight(1015,y-135,360,90);rect(1020,y-130,340,80);text('HEAD -> main',1190,y-72,42);
    rect(1480,y-130,280,80);text('add-footer',1620,y-72,42);}
  else{highlight(1475,y-135,400,90);rect(1020,y-130,220,80);text('main',1130,y-72,46);
    rect(1480,y-130,390,80);text('HEAD -> add-footer',1675,y-72,42);}
  if(!mainHead)arrow([[1130,y-45],[1140,y-15],[1130,y-3]],{});arrow([[1645,y-45],[1650,y-15],[1645,y-3]],{});
  if(mainHead)arrow([[1190,y-45],[1200,y-15],[1190,y-3]],{});
};
row(230,false);
arrow([[900,450],[900,500],[900,545]],{stroke:BLUE});
text('git switch main',960,510,50,'start');
row(750,true);
text('same commits, only HEAD moved',1000,970,48);
signature();
