// size: 2000x1000
// three commands: tag locally, push the tag, then make the release page
const bx=(x,t,lines,sub)=>{rect(x,250,560,330);text(t,x+280,330,52);lines.forEach((l,i)=>text(l,x+280,410+i*60,40));text(sub,x+280,665,44,'middle','#666');};
bx(40,'1  tag',['git tag -a v1.0.0','-m "First release"'],'on your laptop');
bx(720,'2  push the tag',['git push origin','v1.0.0'],'now GitHub has it');
highlight(1380,230,600,370);
bx(1400,'3  release',['gh release create','v1.0.0 --title "v1.0.0"','--generate-notes'],'the page on github.com');
arrow([[610,415],[650,405],[705,415]],{});arrow([[1290,415],[1330,405],[1390,415]],{});
text('git push alone never sends tags',1000,830,54);
text('a tag stays local until you push it by name (or with --tags)',1000,900,40,'middle','#666');
signature();
