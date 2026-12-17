// size: 2000x1000
// four tests narrow 18 commits to the one that broke the cart: Add gift card is commit 12
text('four tests are enough',1000,80,60);
const x0=240,st=92,w=74,h=64;
const steps=[[1,18,9,'good'],[10,18,13,'bad'],[10,13,11,'good'],[12,13,12,'bad']];
steps.forEach((s,r)=>{const y=170+r*190;
 text('test '+(r+1),40,y+46,40,'start');
 for(let i=1;i<=18;i++){const x=x0+(i-1)*st;const live=(i>=s[0]&&i<=s[1]);
  rect(x,y,w,h,live?{strokeWidth:2.8}:{strokeWidth:1.6,strokeLineDash:[8,8]});
  text(String(i),x+w/2,y+46,34);}
 const tx=x0+(s[2]-1)*st;
 ell(tx+w/2,y+h/2,w+26,h+26,(r==3?{stroke:BLUE,strokeWidth:3.4}:{strokeWidth:2.6}));
 text(s[3],tx+w/2,y+h+52,40,'middle',INK);
});
highlight(x0+11*st-12,170+3*190-12,w+24,h+24);
text('commit 12 is the first bad one: Add gift card',1000,950,50);
signature();
