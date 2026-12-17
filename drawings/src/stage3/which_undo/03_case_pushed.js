// size: 2000x900
// worked case 2: a bad commit is already on GitHub and Priya pulled it, so revert and push
text('case 2: the bad commit is already pushed',1000,80,56);
const bx=[40,720,1400], bw=560;
['your laptop','GitHub (origin)',"Priya's laptop"].forEach((t,i)=>{const x=bx[i];rect(x,330,bw,300,{});text(t,x+bw/2,395,50);line(x+20,420,x+bw-20,418,{strokeWidth:2});
 if(i==0)highlight(x+10,455,bw-20,55);
 text('c999a3a Revert "Change button...',x+25,490,28,'start');
 text('b3a398b Change button color to red',x+25,550,28,'start');
 text('9977ef5 Add order page',x+25,610,28,'start');});
text('git revert b3a398b',320,250,44);
text('git push',320,305,44);
arrow([[610,480],[660,440],[715,480]],{stroke:BLUE,strokeWidth:3});
arrow([[1290,480],[1340,440],[1395,480]],{strokeWidth:3});
text('git pull',1680,290,44);
text('the new commit travels the normal way.',1000,730,50);
text('nobody has to throw history away.',1000,790,50);
signature();
