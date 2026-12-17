// size: 2000x800
text('keys in the course window',1000,110,64);
const keys=[['l','lesson'],['v','verify'],['h','hint'],['n','next'],['p','previous'],['c','curriculum'],['x','reset','exercise'],['q','quit']];
const kx=i=>142+i*245, ky=230, S=170;
highlight(kx(1)-S/2-25,ky-20,S+50,S+50);   // v: the key you use most
keys.forEach((k,i)=>{
  const o=i===3?{stroke:BLUE,strokeWidth:4}:{};
  rect(kx(i)-S/2,ky,S,S,o);
  rect(kx(i)-S/2+22,ky+22,S-44,S-60,{strokeWidth:2,roughness:1.2,...(i===3?{stroke:BLUE}:{})});
  text(k[0],kx(i),ky+S/2+30,110,'middle',i===3?BLUE:INK);
  text(k[1],kx(i),ky+S+85,46);
  if(k[2])text(k[2],kx(i),ky+S+135,46);
});
text('press them here, not in your exercise tab',1000,690,50,'middle','#666');
signature();
