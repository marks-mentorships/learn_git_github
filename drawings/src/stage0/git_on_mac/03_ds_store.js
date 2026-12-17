// size: 2000x1000
// Finder drops .DS_Store files everywhere. One global ignore file keeps them out of git status in every repo.
text('before',380,110,60);
text('$ git status --short',380,200,46);
highlight(210,235,340,60);
text('?? .DS_Store',380,280,50,'middle','#666');
ell(380,263,420,95,{strokeWidth:2.4,stroke:BLUE});
text('?? notes.md',380,370,50,'middle','#666');
rect(760,130,500,330);
text('~/.gitignore_global',1010,205,50);
line(780,235,1240,233,{strokeWidth:2});
text('.DS_Store',1010,350,70);
arrow([[600,290],[670,260],[740,270]],{strokeWidth:3});
arrow([[1280,270],[1350,250],[1420,270]],{strokeWidth:3});
text('after',1700,110,60);
text('$ git status --short',1700,200,46);
text('?? notes.md',1700,280,50,'middle','#666');
text('works in every repo',1700,420,54);
text('tell git to read the file:',1000,600,50);
text('$ git config --global core.excludesFile ~/.gitignore_global',1000,690,44);
signature();
