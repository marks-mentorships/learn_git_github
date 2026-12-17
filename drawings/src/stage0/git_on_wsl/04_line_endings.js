// size: 2000x900
// Windows ends lines with CRLF, Linux with LF. core.autocrlf input turns CRLF into LF when you commit.
text('line endings',1000,100,66);
rect(110,200,520,360);
text('notes.txt',370,270,50);
line(130,300,610,298,{strokeWidth:2});
text('hello\\r\\n',370,380,64);
text('from a Windows editor',370,470,42,'middle','#666');
text('CRLF',370,625,56);
arrow([[660,380],[780,350],[900,380]],{strokeWidth:3});
text('git commit',780,320,46);
highlight(990,320,400,90);
rect(930,200,520,360);
text('git stores',1190,270,50);
line(950,300,1430,298,{strokeWidth:2});
text('hello\\n',1190,380,64);
text('only LF',1190,470,42,'middle','#666');
text('LF',1190,625,56);
text('$ git config --global core.autocrlf input',1000,790,50,'middle',BLUE);
text('without it, git diff shows ^M at the end of every line',1000,700,46,'middle','#666');
signature();
