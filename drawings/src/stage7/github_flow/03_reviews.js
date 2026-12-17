// size: 2000x900
// a review ends in comment, approve or request changes; you cannot approve your own PR
rect(100,160,520,300,{});text('Priya opens',360,230,50);text('Add about page',360,300,52);text('author: Priya',360,370,44);
person(360,860,{pose:'think',mood:'unsure',s:0.34,look:1});
arrow([[640,290],[760,250],[890,190]],{});arrow([[640,330],[760,370],[890,370]],{});arrow([[640,400],[760,520],[890,560]],{});
rect(900,120,460,150,{});text('Comment',1130,200,64);text('feedback, no verdict',1130,250,34);
highlight(890,300,490,160);
rect(900,310,460,140,{});text('Approve',1130,375,64);text('good to merge',1130,425,34);
rect(900,490,460,150,{});text('Request changes',1130,560,56);text('fix first, then merge',1130,615,34);
text('Mei or Sam reviews',1130,70,46);
rect(1480,360,420,130,{strokeWidth:2.6});text('Priya clicks Approve',1690,415,40);text('on her own PR',1690,465,40);
line(1490,398,1890,396,{stroke:BLUE,strokeWidth:4});
text('GitHub says no',1690,570,52);text('someone else must approve',1690,625,40);
signature();
