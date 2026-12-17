// size: 2000x1000
// .gitignore only affects untracked files; a tracked file needs git rm --cached
text('.env was committed before',510,100,56);
rect(100,150,820,360,{});
text('repository',510,215,50);
highlight(150,250,720,90);
text('app.py',300,310,50); text('.env',620,310,50);
text('then you add .env to .gitignore',510,400,44,'middle','#666');
text('git still tracks it',510,470,46);
text('$ git rm --cached .env',1510,100,56);
arrow([[960,330],[1030,300],[1090,270]],{stroke:BLUE,strokeWidth:3.5});
rect(1100,150,820,360,{});
text('repository',1510,215,50);
text('app.py',1510,310,50);
text('.env removed from tracking',1510,400,46);
text('then: git commit -m "Stop tracking .env"',1510,470,40,'middle','#666');
rect(100,600,820,280,{});
text('working tree',510,665,50);
text('app.py   .env',510,765,56);
text('the file stays on your disk',510,840,46);
text('the old commits still contain the secret:',1510,720,46);
text('change the key if it was real',1510,785,46);
signature();
