// size: 2000x1000
// Git runs on your computer. GitHub is a website that hosts repos. gh is the terminal tool that talks to GitHub.
rect(80,150,700,460);
text('your computer',430,225,56);
highlight(200,285,460,130);
text('git',430,385,120);
text('commits, branches,',430,480,46,'middle','#666');
text('history',430,535,46,'middle','#666');
ell(1530,380,860,520);
text('github.com',1530,215,56);
text('repos',1530,305,50);
text('pull requests',1530,375,50);
text('issues',1530,445,50);
text('actions',1530,515,50);
arrow([[800,330],[940,300],[1090,330]],{strokeWidth:3});
text('push',940,275,46);
arrow([[1090,440],[940,470],[800,440]],{strokeWidth:3});
text('pull',940,525,46);
rect(250,760,360,130);
text('gh',430,860,90);
text('github from your terminal',730,835,46,'start','#666');
arrow([[615,820],[900,760],[1180,680]],{stroke:BLUE,strokeWidth:3.4});
signature();
