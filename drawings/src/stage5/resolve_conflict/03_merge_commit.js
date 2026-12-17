// size: 2000x900
// the finished merge is a commit with two parents
const card=(x,y,w,h,a,b)=>{rect(x,y,w,h,{});text(a,x+w/2,y+h/2-5,46);text(b,x+w/2,y+h/2+50,34);};
card(80,360,380,170,'c43b34f','Add menu');
card(600,130,540,170,'6859a6c','Add muffin and a coffee deal');
card(600,590,540,170,'e724e26','Raise coffee price to 3.50');
curve([[460,400],[530,300],[600,230]]); curve([[460,490],[530,600],[600,680]]);
highlight(1390,330,520,230);
card(1400,340,500,210,'fca8e98',"Merge branch 'price-update'");
curve([[1140,215],[1250,300],[1400,400]],{}); curve([[1140,675],[1250,580],[1400,490]],{});
text('main',870,95,48); text('price-update',870,810,48);
text('HEAD -> main',1650,290,50);
arrow([[1650,640],[1650,600],[1650,570]],{stroke:BLUE,strokeWidth:3});
text('two parents',1650,700,56);
signature();
