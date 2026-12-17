// two people added a commit on top of the same commit, so main has forked and push cannot just add yours
const cm=(x,y,h)=>{rect(x,y,190,70,{});text(h,x+95,y+48,32);};
cm(120,380,'5af03c1'); text('Add todo list',215,490,38);
arrow([[320,395],[420,320],[510,270]],{}); arrow([[320,440],[420,520],[510,570]],{});
cm(520,225,'8e21f4c'); text('Update notes',615,185,40);
text('edited on github.com',615,345,38); text('origin/main',615,140,46);
cm(520,545,'2b7d9a3'); text('Update todo list',615,665,40);
text('made on your laptop',615,730,38); text('main',615,515,46);
highlight(900,330,1000,260);
text('GitHub has a commit you do not have.',1400,420,50);
text('You have a commit GitHub does not have.',1400,500,50);
text('Git refuses to guess how to combine them.',1400,570,44);
text('ahead 1, behind 1',1400,740,56,'middle',BLUE);
signature();
