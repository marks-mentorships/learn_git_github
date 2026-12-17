// size: 2000x900
// gh pr create prints the address of the new PR
rect(120,100,1760,640,{});
text('~/git-learn-practice',170,175,44,'start');
text('$ gh pr create --title "Add about page" \\',170,265,48,'start');
text('    --body "Adds about.md."',170,325,48,'start');
text('Creating pull request for add-about into main in',170,430,44,'start');
text('your-name/git-learn-practice',170,490,44,'start');
highlight(160,550,1230,90);
text('https://github.com/your-name/git-learn-practice/pull/1',170,615,48,'start');
arrow([[1600,520],[1470,600],[1355,600]],{stroke:BLUE,strokeWidth:3});
text('the PR number',1650,430,48);text('(#1 here)',1650,490,42);
text('--title and --body: no questions asked',1000,820,50);
signature();
