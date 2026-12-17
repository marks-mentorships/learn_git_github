// size: 2000x900
// the web way: GitHub shows a banner after a push
rect(160,80,1680,700,{});
text('your-name / git-learn-practice',220,160,56,'start');
line(180,200,1820,198,{strokeWidth:2});
rect(220,250,1560,190,{});
text('add-about had recent pushes 1 minute ago',270,330,50,'start');
highlight(1275,290,500,110);
rect(1290,300,470,90,{});text('Compare & pull request',1525,362,40);
arrow([[1560,560],[1545,500],[1520,405]],{stroke:BLUE,strokeWidth:3});
text('click it, check the title, press Create pull request',1000,640,50);
text('banner gone? Pull requests tab > New pull request',1000,720,46);
signature();
