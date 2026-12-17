// size: 2000x900
// The ready check looks for seven things on your machine.
const rows=[['git --version','2.34 or newer'],['user.name','set (from learn_terminal)'],['user.email','set (from learn_terminal)'],['core.editor','nano or code --wait'],['init.defaultBranch','main'],['pull.rebase','false'],['gh auth status','Logged in to github.com']];
rows.forEach((r,i)=>{const y=110+i*105;
  rect(120,y,60,60,{strokeWidth:2.6});
  curve([[132,y+32],[148,y+50],[175,y+8]],{strokeWidth:4,stroke:BLUE});
  text(r[0],250,y+46,52,'start');
  text(r[1],900,y+46,48,'start','#666');});
highlight(1500,600,400,150);
text('press v',1700,705,90);
signature();
