// fetch only moves origin/main; pull is fetch plus a merge, so it also moves main
const cm=(x,y,h)=>{rect(x,y,170,70,{});text(h,x+85,y+48,32);};
line(1000,60,1000,820,{strokeWidth:2});
text('git fetch',500,100,70);
cm(180,230,'4391f05'); cm(520,230,'312cb5a'); arrow([[360,265],[430,265],[512,265]],{});
text('main',265,370,46); text('origin/main',605,370,46);
highlight(190,490,620,62);
text('downloads the commits',500,470,46); text('changes nothing in your files',500,530,46);
text('safe to run any time',500,640,50);
text('git pull',1500,100,70);
cm(1160,230,'4391f05'); cm(1500,230,'312cb5a'); arrow([[1340,265],[1410,265],[1492,265]],{});
text('main',1585,370,46); text('origin/main',1585,425,46);
text('(both on 312cb5a)',1585,478,38);
highlight(1280,520,640,70);
text('git pull  =  git fetch  +  git merge',1600,575,52);
text('fetch, then merge into main',1600,660,44);
signature();
