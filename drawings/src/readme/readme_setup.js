// size: 2000x850
const box=(x,y,w,h,sz,l1,l2,o)=>{rect(x,y,w,h,o);
  if(l2){text(l1,x+w/2,y+h/2-4,sz);text(l2,x+w/2,y+h/2+42,sz);}else text(l1,x+w/2,y+h/2+13,sz+4);};
const MY=175,WY=575,H0=150;
text('no git',130,452,40);
text('yet',130,500,40);
text('mac',300,140,56,'start');
text('windows (wsl)',300,540,56,'start');
const mac=[['open','terminal app'],['git --version','(xcode-select)'],['check','uv'],['clone','the repo']];
const win=[['open','ubuntu'],['apt install','git'],['git --version','(2.34+)'],['check','uv'],['clone','the repo']];
const MW=240,WW=190,L=300,R=1650;
const mx=i=>L+i*(R-L-MW)/3, wx=i=>L+i*(R-L-WW)/4;
mac.forEach((s,i)=>{box(mx(i),MY,MW,H0,34,s[0],s[1]);if(i<3)arrow([[mx(i)+MW+10,MY+75],[mx(i)+MW+60,MY+62],[mx(i+1)-10,MY+75]],{strokeWidth:2.8});});
win.forEach((s,i)=>{box(wx(i),WY,WW,H0,32,s[0],s[1]);if(i<4)arrow([[wx(i)+WW+8,WY+75],[wx(i)+WW+35,WY+68],[wx(i+1)-8,WY+75]],{strokeWidth:2.8});});
arrow([[130,400],[170,330],[285,255]],{strokeWidth:2.8});
arrow([[130,555],[170,620],[285,650]],{strokeWidth:2.8});
// both paths meet at the same course
highlight(1700,375,290,150);
rect(1720,390,250,120,{stroke:BLUE,strokeWidth:4});
text('git-learn',1845,462,40);
arrow([[1670,250],[1790,265],[1840,380]],{strokeWidth:2.8});
arrow([[1670,650],[1790,635],[1840,520]],{strokeWidth:2.8});
signature();
