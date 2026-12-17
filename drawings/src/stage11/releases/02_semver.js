// size: 2000x900
// a version number MAJOR.MINOR.PATCH tells users how risky an upgrade is
highlight(330,100,150,200);
text('1',400,260,170);text('.',700,260,170);text('4',1000,260,170);text('.',1300,260,170);text('2',1600,260,170);
const col=(x,name,what,ex)=>{text(name,x,400,66);text(what,x,480,44);text(ex,x,570,44,'middle','#666');};
col(400,'MAJOR','breaks old users','1.4.2 to 2.0.0');
col(1000,'MINOR','new feature, old still works','1.4.2 to 1.5.0');
col(1600,'PATCH','bug fix only','1.4.2 to 1.4.3');
text('your first release is v1.0.0',1000,740,56);
text('the v is part of the tag name, not the number',1000,810,40,'middle','#666');
signature();
