// size: 2000x1000
// two lines of work split and join again; the merge commit has two parents
const N={A:[170,450,'cc53d19','Add README'],B:[440,450,'2d5c593','Add price list'],C:[710,450,'8f4507d','Add tax calc.'],D:[980,450,'359af67','Add coffee'],M:[1520,450,'6e902b8',''],T:[1790,450,'6ec465f','Add tea'],E:[980,720,'d815018','Round tax'],F:[1250,720,'b651ec8','Skip tax on bread']};
highlight(1405,385,230,130);
Object.values(N).forEach(n=>{ell(n[0],n[1],200,100,{fill:'#fff',fillStyle:'solid'});text(n[2],n[0],n[1]+13,36);});
const sub={A:[170,555],B:[440,555],C:[710,555],D:[980,555],T:[1790,555],E:[980,825],F:[1250,825]};
Object.keys(sub).forEach(k=>text(N[k][3],sub[k][0],sub[k][1],34));
text('Merge',1585,570,34);text("'fix-tax'",1585,612,34);
const back=(c,p)=>arrow([[N[c][0]-108,N[c][1]],[(N[c][0]+N[p][0])/2,N[c][1]-6],[N[p][0]+108,N[p][1]]],{strokeWidth:3});
back('B','A');back('C','B');back('D','C');back('F','E');back('T','M');
arrow([[N.M[0]-108,450],[1250,440],[N.D[0]+108,450]],{strokeWidth:3});
arrow([[1470,500],[1400,590],[1310,672]],{strokeWidth:3});
arrow([[890,700],[880,600],[805,492]],{strokeWidth:3});
text('first parent',1250,408,38);
text('second parent',1470,665,38,'start');
text('tag: v1.0',710,290,44); arrow([[710,310],[712,340],[710,385]],{strokeWidth:3});
text('HEAD -> main',1520,290,44); arrow([[1520,310],[1520,345],[1520,385]],{strokeWidth:3});
text('add-tea',1790,290,44); arrow([[1790,310],[1790,345],[1790,385]],{strokeWidth:3});
text('fix-tax',1640,740,44,'start'); arrow([[1630,735],[1560,730],[1360,722]],{stroke:BLUE,strokeWidth:3});
text('oldest',170,200,44);
text('newest',1790,200,44);
text('git log --graph prints this same history, newest first',900,940,44);
signature();
