// size: 2000x800
// git switch - jumps back to the branch you were on before
rect(180,300,480,160);text('HEAD -> main',420,400,64);
rect(1280,300,580,160);text('HEAD -> add-footer',1570,400,56);
highlight(740,160,520,150);
arrow([[700,320],[1000,230],[1240,320]],{stroke:BLUE});
text('git switch add-footer',1000,200,50);
arrow([[1240,440],[1000,530],[700,440]],{});
text('git switch -',1000,610,56);
text('"-" means: the branch I was on before',1000,720,46);
signature();
