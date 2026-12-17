// size: 2000x1429
// top doodle: a commit graph with a branch and a merge
const cm=(x,y,h)=>{ell(x,y,110,110);text(h,x,y+88,34,'middle','#666');};
const edge=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),u=[dx/d,dy/d];
  line(a[0]+u[0]*60,a[1]+u[1]*60,b[0]-u[0]*60,b[1]-u[1]*60,{strokeWidth:2.6});};
const P={a:[430,330],b:[700,330],m:[1000,330],e:[1300,330],f:[1570,330],c1:[850,200],c2:[1120,200]};
[['a','b'],['b','m'],['m','e'],['e','f'],['b','c1'],['c1','c2'],['c2','e']].forEach(([x,y])=>edge(P[x],P[y]));
highlight(1215,290,170,80);
[['a','a3f9c1e'],['b','7b2d4e8'],['m','c81e0f5'],['e','e4417a0'],['f','5c0d9b2'],['c1','2d9a6b3'],['c2','9f13ac7']].forEach(([k,h])=>cm(P[k][0],P[k][1],h));
text('main',320,345,48,'end');
text('add-about',985,95,48,'middle');
text('merge',1300,470,48,'middle');
// middle: title
highlight(300,575,1400,145);
text('learn git & github',1000,690,150);
text('from git init to pull requests, on mac and wsl',1000,830,64);
// bottom: 12 stages in two rows
const st=['setup','first repo','history','undo','branches','conflicts','remotes','pull|requests','clean|history','rescue','power|tools','more|github'];
st.forEach((s,i)=>{
  const cx=200+(i%6)*320, cy=i<6?955:1185;
  ell(cx,cy,100,100,i===11?{stroke:BLUE,strokeWidth:4}:{});
  text(String(i),cx,cy+19,52);
  s.split('|').forEach((l,j)=>text(l,cx,cy+90+j*44,40));
  if(i%6<5)arrow([[cx+65,cy-6],[cx+110,cy-22],[cx+150,cy-4]],{strokeWidth:2.8});
});
signature();
