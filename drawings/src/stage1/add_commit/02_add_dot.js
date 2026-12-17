// size: 2000x900
// git add . stages everything, including the file you meant to keep out
text('git add .',480,90,64);
rect(150,150,660,520,{});
text('staging area',480,215,50);
text('index.html',480,310,50); text('style.css',480,395,50);
highlight(200,440,560,110);
text('notes-to-self.txt',480,520,50);
text('oops: the notes go in too',480,610,44,'middle',BLUE);
text('git add index.html',1500,90,64);
rect(1170,150,660,520,{});
text('staging area',1500,215,50);
highlight(1220,270,560,90);
text('index.html',1500,335,50);
text('style.css and notes-to-self.txt',1500,470,42,'middle','#666');
text('stay out',1500,525,42,'middle','#666');
text('name your files, then check git status',1000,790,56);
signature();
