// size: 2000x900
// Ubuntu 20.04 ships git 2.25, which is older than the 2.34 this course needs. The git-core PPA gives a current git.
text('git version you get from apt',1000,100,64);
const rows=[['ubuntu 20.04','2.25.1',25],['ubuntu 22.04','2.34.1',34],['ubuntu 24.04','2.43.0',43]];
const x0=480, W0=22;
rows.forEach((r,i)=>{const y=210+i*150;
  text(r[0],x0-40,y+60,52,'end');
  rect(x0,y,W0*r[2],90,i===0?{}:{});
  text('git '+r[1],Math.max(x0+W0*r[2],x0+W0*34)+40,y+62,52,'start');});
const lx=x0+W0*34;
line(lx,170,lx,660,{strokeWidth:3,stroke:BLUE});
text('2.34 minimum',lx,720,48,'middle',BLUE);
highlight(1560,215,240,100);
text('too old',1680,285,56,'middle');
text('fix: sudo add-apt-repository ppa:git-core/ppa',1000,810,50);
signature();
