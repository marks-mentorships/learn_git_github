// size: 2000x1000
// per file: config.json keeps ours, README.md keeps theirs
text('ours  (main)',670,110,56); text('theirs  (redesign)',1270,110,56);
const rows=[['config.json','"port": 8080,','"port": 4000,',0,'git checkout --ours config.json','keep ours'],['README.md','A small site for our bakery.','A new look for the bakery.',1,'git checkout --theirs README.md','keep theirs']];
rows.forEach((r,i)=>{const y=190+i*330; const hx=r[3]?1000:400;
  text(r[0],70,y+90,54,'start');
  highlight(hx-10,y-10,560,170);
  rect(400,y,540,150,{}); rect(1000,y,540,150,{});
  const sz=i?36:46;
  text(r[1],670,y+90,sz); text(r[2],1270,y+90,sz);
  text(r[4],400,y+230,46,'start');
  text(r[5],1600,y+90,52,'start');});
text('then git add both files and commit',1000,900,56);
signature();
