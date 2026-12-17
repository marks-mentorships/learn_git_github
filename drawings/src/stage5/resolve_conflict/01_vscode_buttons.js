// size: 2000x1000
// VS Code buttons: current = the branch you are on, incoming = the branch you merge
rect(80,100,880,720,{});
text('menu.txt',520,175,54); line(100,205,940,203,{strokeWidth:2});
text('Cafe menu',130,290,50,'start');
text('<<<<<<< HEAD (Current Change)',130,370,40,'start',BLUE);
text('Coffee 3.20',130,445,50,'start');
text('=======',130,520,40,'start',BLUE);
text('Coffee 3.50',130,595,50,'start');
text('>>>>>>> price-update (Incoming Change)',130,670,40,'start',BLUE);
text('Tea 2.50',130,745,50,'start');
const b=[['Accept Current Change','keeps Coffee 3.20'],['Accept Incoming Change','keeps Coffee 3.50'],['Accept Both Changes','keeps both lines'],['Compare Changes','side by side view']];
b.forEach((r,i)=>{const y=130+i*170;
  if(i==1)highlight(1030,y-10,560,110);
  rect(1040,y,540,90,{}); text(r[0],1310,y+60,44);
  text(r[1],1620,y+60,38,'start');
  arrow([[1030,y+45],[1000,y+45],[965,y+45]],{strokeWidth:2.4});});
text('same buttons on Mac and in WSL',1300,880,50);
signature();
