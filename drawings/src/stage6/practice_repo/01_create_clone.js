// one gh command makes the empty repo on GitHub and an empty clone on your laptop
text('~ $ gh repo create git-learn-practice --private --clone',1000,100,60);
rect(100,330,720,380,{}); rect(1180,330,720,380,{});
text('github.com/you/git-learn-practice',460,400,40); text('private, empty',460,460,44);
highlight(130,500,660,160);
text('no files',460,580,54); text('no commits',460,640,46);
text('~/git-learn-practice',1540,400,48); text('your laptop, empty clone',1540,460,44);
text('origin = the GitHub repo',1540,580,46);
text('main (no commits yet)',1540,640,42);
arrow([[690,250],[640,290],[520,322]],{}); arrow([[1310,250],[1380,290],[1500,322]],{});
text('1  creates',380,265,44); text('2  clones',1480,265,44);
arrow([[1170,520],[1000,500],[830,520]],{stroke:BLUE,strokeWidth:3.2}); text('origin',1000,470,44);
text('Git warns "You appear to have cloned an empty repository." That is fine.',1000,800,46);
signature();
