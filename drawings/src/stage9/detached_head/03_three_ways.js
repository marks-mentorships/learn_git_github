// size: 2000x900
// three common ways to land on a detached HEAD, and the way back from each
text('three ways to end up detached',1000,85,60);
const cols=[['git switch --detach <hash>','look at an old commit','git switch main'],['git checkout v1.0.0','check out a tag','git switch main'],['git bisect start','bisect moves HEAD for you','git bisect reset']];
cols.forEach((c,i)=>{const x=60+i*640,w=580;
 rect(x,170,w,200,{});text(c[0],x+w/2,255,40);line(x+30,285,x+w-30,284,{strokeWidth:2});text(c[1],x+w/2,335,38);
 text('HEAD detached at ...',x+w/2,470,40);
 arrow([[x+w/2,380],[x+w/2+10,410],[x+w/2,435]],{strokeWidth:2.4});
 text('way back:',x+w/2,610,38);
 rect(x+60,640,w-120,90,i==2?{stroke:BLUE,strokeWidth:3.4}:{});text(c[2],x+w/2,700,42);});
signature();
