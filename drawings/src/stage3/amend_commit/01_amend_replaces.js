// size: 2000x1000
// amend does not edit the old commit: it makes a new one and main moves to it
const w=440,h=200;
function cm(x,y,hash,l1,l2,dash){rect(x,y,w,h,dash?{strokeLineDash:[14,12]}:{});text(hash,x+w/2,y+55,46);line(x+20,y+75,x+w-20,y+74,{strokeWidth:2});text(l1,x+w/2,y+130,40);if(l2)text(l2,x+w/2,y+177,36);}
function tag(x,y,s){rect(x,y,150,64,{});text(s,x+75,y+46,42);arrow([[x+75,y+66],[x+75,y+96],[x+75,y+120]],{strokeWidth:2.6});}
text('before',80,110,56,'start');
cm(100,200,'2229895','Add readme');
cm(700,200,'ed259b9','Add contcat page','contact.md');
arrow([[550,300],[600,290],[690,300]],{strokeWidth:3});
tag(845,50,'main');
text('git commit --amend',770,505,52,'end');
arrow([[800,420],[830,500],[800,625]],{stroke:BLUE,strokeWidth:3});
text('after',80,600,56,'start');
cm(100,650,'2229895','Add readme');
highlight(680,630,480,240);
cm(700,650,'4602840','Add contact page','contact.md  hours.md');
arrow([[550,750],[600,740],[690,750]],{strokeWidth:3});
tag(1010,500,'main');
cm(1300,650,'ed259b9','Add contcat page','contact.md',true);
text('old commit: nothing points to it',1520,885,40);
signature();
