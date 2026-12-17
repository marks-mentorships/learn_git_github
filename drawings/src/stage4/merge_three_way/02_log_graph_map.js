// size: 2000x1000
// reading git log --graph: the fork and the join are drawn with | \ and /
const X0=170, DX=48, TX=X0+3*DX+30;
const L=[
 ['*   ', '5430c9d (HEAD -> main) Merge branch \'add-search\''],
 ['|\\  ', ''],
 ['| * ', 'b9964cd (add-search) Add search styles'],
 ['| * ', '5d904fe Add search page'],
 ['* | ', 'bb23581 Add contact page'],
 ['|/  ', ''],
 ['* ', '15b7505 Add about page'],
 ['* ', '5dcd98d Add home page'],
];
rect(80,70,1840,720);
text('$ git log --oneline --graph',130,150,50,'start');
highlight(120,190,1500,80);
L.forEach(([g,t],i)=>{const y=265+i*68;
  [...g].forEach((ch,j)=>{if(ch!==' ')text(ch,X0+j*DX,y,54,'start');});
  if(t)text(t,TX,y,46,'start');});
text('merge commit',1700,350,46);arrow([[1620,320],[1560,295],[1490,275]],{stroke:BLUE});
text('main work',1010,550,42,'start');arrow([[1000,540],[970,535],[945,535]],{});
text('add-search work',1290,425,42,'start');arrow([[1280,415],[1255,410],[1240,410]],{});
text('the fork opens at "|\\" and closes at "|/"',1000,880,52);
signature();
