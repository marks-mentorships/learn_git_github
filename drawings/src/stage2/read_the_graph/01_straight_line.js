// size: 2000x800
// a history is a chain: every commit points back to its parent, and main points at the newest
const xs=[300,900,1500], hs=['cc53d19','2d5c593','8f4507d'], sj=['Add README','Add price list','Add tax calculation'];
xs.forEach((x,i)=>{ell(x,420,230,120,{fill:'#fff',fillStyle:'solid'});text(hs[i],x,434,42);text(sj[i],x,560,44);});
arrow([[1385,420],[1300,410],[1025,420]],{strokeWidth:3});
arrow([[785,420],[700,410],[425,420]],{strokeWidth:3});
text('parent',1205,385,38);
text('parent',605,385,38);
highlight(1280,170,440,100);
rect(1300,180,400,80,{});
text('HEAD -> main',1500,240,48);
arrow([[1500,275],[1505,320],[1500,350]],{stroke:BLUE,strokeWidth:3});
text('oldest',300,300,44);
text('newest',1840,300,44);
text('arrows point back in time, so Git reads the history from the newest commit',1000,700,46);
signature();
