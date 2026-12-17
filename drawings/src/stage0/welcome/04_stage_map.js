// size: 2000x1000
// The course has 12 stages, from the first repo to forks. Stages 6, 7 and 11 use your private practice repo.
const st=['setup','first repo','history','undo','branches','conflicts','remotes','pull|requests','clean|history','rescue','power|tools','more|github'];
const cx=i=>200+(i%6)*320, cy=i=>(i<6?240:620);
highlight(cx(6)-90,cy(6)-90,640,190);
highlight(cx(5)-90,cy(11)-90,180,190);
st.forEach((s,i)=>{
  ell(cx(i),cy(i),120,120);
  text(String(i),cx(i),cy(i)+22,64);
  s.split('|').forEach((l,j)=>text(l,cx(i),cy(i)+105+j*50,44));
  if(i%6<5)arrow([[cx(i)+75,cy(i)-6],[cx(i)+120,cy(i)-24],[cx(i)+160,cy(i)-4]],{strokeWidth:2.8});
});
arrow([[1700,420],[1000,450],[300,450],[190,495]],{strokeWidth:2.8,stroke:'#666'});
text('stages 6, 7 and 11 use a private practice repo on your GitHub account',1000,900,48,'middle');
signature();
