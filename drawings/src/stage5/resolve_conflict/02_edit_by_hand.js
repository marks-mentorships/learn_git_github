// size: 2000x900
// edit by hand: delete the marker lines and the side you do not want
rect(60,80,860,760,{});
const L=['Cafe menu','<<<<<<< HEAD','Coffee 3.20','=======','Coffee 3.50','>>>>>>> price-update','Tea 2.50','Bagel 4.00','Muffin 3.00'];
L.forEach((s,i)=>{const y=170+i*78; const mk=(i==1||i==3||i==5), gone=mk||i==2;
  text(s,100,y,46,'start',mk?BLUE:INK);
  if(gone)line(90,y-16,90+s.length*24,y-20,{strokeWidth:3.4});});
arrow([[960,470],[1010,500],[1060,490]],{stroke:BLUE,strokeWidth:3});
text('save',985,560,46);
highlight(1110,222,760,86);
rect(1100,80,800,600,{});
['Cafe menu','Coffee 3.50','Tea 2.50','Bagel 4.00','Muffin 3.00'].forEach((s,i)=>text(s,1150,170+i*110,52,'start'));
text('crossed out lines are deleted',1500,745,46); text('the finished file has no markers',1500,810,46);
signature();
