// size: 2000x1000
// each line of ci.yml says one thing: when to run, where, and what to run
const code=[[0,'name: CI'],[0,'on: [push, pull_request]'],[0,'jobs:'],[1,'check:'],[2,'runs-on: ubuntu-latest'],[2,'steps:'],[3,'- uses: actions/checkout@v7'],[3,'- name: Check files'],[4,'run: |'],[5,'test -f README.md'],[5,'test -f CONTRIBUTING.md']];
const Y0=150, DY=66, X0=90, IND=36;
highlight(70,Y0+DY-48,640,66);
rect(40,70,860,840);
code.forEach(([n,s],i)=>text(s,X0+n*IND,Y0+i*DY,44,'start'));
const note=(i,s,dy=0)=>{const y=Y0+i*DY;text(s,1000,y+dy,44,'start');arrow([[985,y-12+dy],[940,y-14],[890,y-16+i*0]],{strokeWidth:2.4});};
note(0,'name shown in the Actions tab');
note(1,'when it runs: on push and on pull requests',8);
note(3,'one job. its name, check, is what rules use',0);
note(4,'the machine GitHub gives you');
note(6,'copies your repo onto the machine');
note(9,'each command must exit 0',0);
text('exit 0 = pass, anything else = fail',1000,Y0+10*DY+10,40,'start','#666');
text('indent with spaces, never tabs',1000,Y0+5*DY,40,'start',BLUE);
signature();
