// size: 2000x900
// amending a pushed commit makes your history differ from the shared one
const w=440,h=200;
function cm(x,y,hash,l1,l2){rect(x,y,w,h,{});text(hash,x+w/2,y+55,46);line(x+20,y+75,x+w-20,y+74,{strokeWidth:2});text(l1,x+w/2,y+130,40);if(l2)text(l2,x+w/2,y+177,36);}
cm(60,350,'2229895','Add readme');
cm(660,110,'ed259b9','Add contcat page','contact.md');
cm(660,600,'4602840','Add contact page','contact.md  hours.md');
arrow([[510,420],[580,330],[650,230]],{strokeWidth:3});
arrow([[510,520],[580,600],[650,690]],{strokeWidth:3});
text('origin/main  (GitHub, Priya has it)',1160,200,46,'start');
text('main  (your amended copy)',1160,690,46,'start');
highlight(1150,360,760,200);
text('two different commits.',1160,430,52,'start');
text('git push is rejected',1160,500,52,'start');
text('amend only before you push',1160,770,46,'start');
signature();
