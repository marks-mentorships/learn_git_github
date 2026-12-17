// your first commit is only local until git push sends it to GitHub
const cm=(x,y,h)=>{rect(x,y,190,70,{});text(h,x+95,y+48,32);};
text('on your laptop',420,90,58); text('on GitHub, after the push',1500,90,58);
rect(80,150,680,520,{}); rect(1160,150,680,520,{});
text('README.md',420,230,50); text('# git-learn-practice',420,290,38);
cm(325,360,'c7e9a02'); text('Add README',420,490,44); text('main',420,560,46);
highlight(1280,190,440,110);
text('README.md',1500,265,52);
cm(1405,360,'c7e9a02'); text('Add README',1500,490,44); text('main',1500,560,46);
arrow([[790,420],[960,380],[1130,420]],{stroke:BLUE,strokeWidth:3.5});
text('git push',960,290,46); text('-u origin main',960,340,42);
text('the hash on your machine will differ',1000,780,42);
signature();
