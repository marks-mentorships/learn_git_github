// size: 2000x900
// git switch swaps the files in your folder to match the other branch
const files=(x,list)=>list.forEach(([f,hot],i)=>{if(hot)highlight(x+30,330+i*90,500,70);text(f,x+60,385+i*90,56,'start');});
rect(140,200,560,500);text('on main',420,280,60);line(160,310,680,308,{strokeWidth:2});
files(140,[['index.html'],['style.css'],['about.html']]);
rect(1300,200,560,500);text('on add-footer',1580,280,60);line(1320,310,1840,308,{strokeWidth:2});
files(1300,[['index.html'],['style.css'],['about.html'],['footer.html',1]]);
arrow([[740,380],[1000,350],[1260,380]],{stroke:BLUE});
text('git switch add-footer',1000,300,40);
arrow([[1260,560],[1000,590],[740,560]],{});
text('git switch main',1000,660,40);
text('one folder, git swaps the files to match the branch',1000,810,52);
signature();
