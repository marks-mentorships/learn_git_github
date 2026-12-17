// size: 2000x950
// reset would drop the later good commits; revert keeps them
const w=330,h=170;
function row(y,list){list.forEach((c,i)=>{const x=35+i*400;rect(x,y,w,h,c[3]?{strokeLineDash:[14,12]}:{});text(c[0],x+w/2,y+50,40);line(x+20,y+68,x+w-20,y+67,{strokeWidth:2});text(c[1],x+w/2,y+112,32);text(c[2],x+w/2,y+150,32);if(i<list.length-1)arrow([[x+w+8,y+85],[x+w+40,y+80],[x+w+70,y+85]],{strokeWidth:2.6});});}
text('git reset --hard 9977ef5',60,95,54,'start');
row(140,[['9977ef5','Add order','page'],['b3a398b','Change button','color to red',1],['9cc8b77','Add','footer',1],['67a65f1','Add contact','link',1]]);
highlight(1015,330,960,90);
text('the footer and the contact link are lost too',1500,395,44);
text('git revert b3a398b',60,530,54,'start');
row(570,[['9977ef5','Add order','page'],['b3a398b','Change button','color to red'],['9cc8b77','Add','footer'],['67a65f1','Add contact','link'],['c999a3a','Revert "Change','button color to red"']]);
text('only the bad change is undone',1000,830,50);
text('a teammate who already pulled stays in sync',1000,885,44);
signature();
