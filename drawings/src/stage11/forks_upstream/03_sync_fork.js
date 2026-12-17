// size: 2000x1000
// syncing is a fetch plus a merge: your main slides forward to upstream/main
const c=(x,y,h,s)=>{rect(x,y,300,120);text(h,x+150,y+55,44);text(s,x+150,y+98,30);};
text('before',60,130,46,'start','#666');
c(160,160,'3f1a9c2','Add lesson 1');c(560,160,'8d20b7e','Fix typo');c(960,160,'c41e5a9','Add lesson 2');c(1360,160,'0b7f6d3','Add lesson 3');
[[460,560],[860,960],[1260,1360]].forEach(([a,b])=>arrow([[b,220],[b-40,215],[a+5,220]],{strokeWidth:2.6}));
rect(540,330,340,70);text('main (your fork)',710,380,40);arrow([[710,325],[705,310],[708,290]],{strokeWidth:2.4});
rect(1340,330,380,70);text('upstream/main',1530,380,42);arrow([[1530,325],[1530,310],[1525,290]],{strokeWidth:2.4});
text('$ git fetch upstream',160,520,50,'start');
text('$ git merge upstream/main',160,590,50,'start');
text('$ git push origin main',160,660,50,'start');
text('or one command:  gh repo sync',160,760,50,'start',BLUE);
highlight(1240,500,700,330);
text('after',1280,570,46,'start','#666');
rect(1270,620,650,70);text('main = upstream/main = 0b7f6d3',1595,670,38);
text('your fork has lessons 2 and 3 now',1595,770,38);
signature();
