// size: 2000x900
// a lightweight tag is only a name; an annotated tag is its own object with tagger, date and message
text('two kinds of tag',1000,80,60);
rect(60,170,880,600,{});text('lightweight',500,250,52);line(90,275,910,274,{strokeWidth:2});
rect(120,360,220,70,{});text('v0.9',230,412,46);
arrow([[345,395],[420,390],[490,395]],{strokeWidth:2.6});
rect(500,330,380,130,{});text('5852261',690,385,40);text('Release prep 0.9',690,435,34);
text('just a name on a commit',500,570,44);
text('git tag v0.9 <hash>',500,660,42);text('cat-file -t  prints  commit',500,720,38);
rect(1060,170,880,600,{});text('annotated',1500,250,52);line(1090,275,1910,274,{strokeWidth:2});
highlight(1110,300,330,230);
rect(1120,310,310,210,{});text('tag v1.0.0',1275,360,38);text('Sam Lee',1275,415,34);text('2026-01-05',1275,460,34);text('"Version 1.0.0"',1275,505,34);
arrow([[1435,415],[1500,410],[1560,415]],{strokeWidth:2.6});
rect(1570,350,340,130,{});text('dbadfc7',1740,405,40);text('Release prep 1.0',1740,455,34);
text('its own object: who, when, why',1500,570,44);
text('git tag -a v1.0.0 -m "..." <hash>',1500,660,40);text('cat-file -t  prints  tag',1500,720,38);
signature();
