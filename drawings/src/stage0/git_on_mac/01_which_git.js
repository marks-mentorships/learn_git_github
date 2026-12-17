// size: 2000x1000
// Two gits can live on a Mac. The first folder in PATH wins, so Homebrew's git hides Apple's.
text('your shell looks for git in PATH order',1000,100,64);
const dirs=['/opt/homebrew/bin','/usr/local/bin','/usr/bin'];
highlight(130,190,520,150);
dirs.forEach((d,i)=>{rect(150+i*640,210,480,110);text(d,390+i*640,283,50);
  if(i<2)arrow([[640+i*640,265],[700+i*640,250],[780+i*640,265]],{strokeWidth:3});});
text('first match wins',1000,400,50,'middle','#666');
text('Homebrew git',390,500,54);
text('$ which git',390,590,46);
text('/opt/homebrew/bin/git',390,660,46);
text('git version 2.55.0',390,740,46,'middle','#666');
text('Apple git',1670,500,54);
text('$ which git',1670,590,46);
text('/usr/bin/git',1670,660,46);
text('git version 2.50.1',1670,740,46,'middle','#666');
text('(Apple Git-155)',1670,795,46,'middle','#666');
text('after: brew install git',390,900,50,'middle',BLUE);
arrow([[390,775],[390,815],[390,850]],{stroke:BLUE,strokeWidth:3});
text('from the Xcode tools',1670,900,50,'middle','#666');
signature();
