// size: 2000x1000
// The Mac disk ignores letter case, so a plain mv rename is invisible to git. git mv records it.
text('rename readme.md to README.md',1000,100,66);
line(1000,170,1000,900,{strokeWidth:2.4,roughness:1});
text('plain mv',500,250,60);
text('$ mv readme.md README.md',500,340,46);
text('$ git status',500,430,46);
text('nothing to commit,',500,500,44,'middle','#666');
text('working tree clean',500,555,44,'middle','#666');
text('$ git ls-files',500,650,46);
text('readme.md',500,720,48,'middle','#666');
text('git never noticed',500,830,56);
highlight(1180,170,640,110);
text('git mv',1500,250,60);
text('$ git mv readme.md README.md',1500,340,46);
text('$ git status --short',1500,430,46);
text('R  readme.md -> README.md',1500,500,46,'middle','#666');
text('$ git ls-files',1500,650,46);
text('README.md',1500,720,48,'middle','#666');
text('git recorded the rename',1500,830,56,'middle',BLUE);
signature();
