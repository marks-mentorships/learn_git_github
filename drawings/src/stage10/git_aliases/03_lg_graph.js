// size: 2000x900
// git lg draws every branch as lines of dots, newest on top
const rows=[
 [450,'b9b0da2 (add-hours) Add opening hours'],
 [150,'1f31d69 (HEAD -> main) Merge branch \'add-search\''],
 [300,'1cb28ce (add-search) Add search styles'],
 [300,'97c8993 Add search page'],
 [150,'9a32d68 Add about page'],
 [150,'6ca027d Add menu page'],
 [150,'0b8b711 Add home page']];
const y0=90,dy=100;
highlight(60,y0+dy-45,1500,90);
line(150,y0+dy,150,y0+6*dy,{});
curve([[450,y0],[330,y0+30],[150,y0+dy]],{});
curve([[150,y0+dy],[250,y0+dy+30],[300,y0+2*dy]],{});
line(300,y0+2*dy,300,y0+3*dy,{});
curve([[300,y0+3*dy],[230,y0+4*dy-20],[150,y0+5*dy]],{});
rows.forEach(([x,t],i)=>{ell(x,y0+i*dy,34,34,{fill:'#fff',fillStyle:'solid'});text(t,540,y0+i*dy+16,46,'start');});
arrow([[1450,y0+3*dy-30],[1455,y0+2*dy+20],[1450,y0+dy+55]],{stroke:BLUE});
text('your side branch',1260,y0+3*dy+20,44,'start');
text('rejoins main here',1260,y0+3*dy+70,44,'start');
text('not merged yet: only --all shows it',60,y0+7*dy+30,48,'start','#666');
signature();
