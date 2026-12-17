// size: 2000x850
const win=(x,t)=>{rect(x,110,800,480);line(x,190,x+800,190,{strokeWidth:2.6});
  [x+50,x+110,x+170].forEach(a=>ell(a,150,24,24,{strokeWidth:2.4}));text(t,x+780,162,44,'end','#666');};
win(60,'tab 1: the course');
win(1140,'tab 2: your exercise');
highlight(100,330,720,95);
text('l',130,300,60,'start');text('read the lesson',230,300,52,'start');
text('v',130,395,60,'start');text('check my work',230,395,52,'start');
text('n',130,490,60,'start','#666');text('next item',230,490,52,'start','#666');
text('$ cd playground/add_commit',1180,290,46,'start');
text('$ git add notes.md',1180,370,46,'start');
text('$ git commit -m "Add notes"',1180,450,46,'start');
// loop arrows between tabs
text('1 do it',1000,225,46);
arrow([[890,290],[1000,255],[1120,290]],{strokeWidth:3});
text('2 press v',1000,460,46);
arrow([[1120,390],[1000,425],[890,395]],{strokeWidth:3});
// outcomes
text('fails? fix it in tab 2',1540,730,52);
arrow([[1540,675],[1540,640],[1540,610]],{strokeWidth:3,stroke:'#666'});
text('passes? press n',330,730,52,'middle',BLUE);
arrow([[300,675],[200,630],[190,520]],{strokeWidth:3,stroke:BLUE});
signature();
