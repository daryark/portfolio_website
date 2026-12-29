// SVG covers for the Traces study. No photography or gameplay screenshots are altered.
function traceArt(id){
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const line=(d,style='')=>'<path d="'+d+'" '+style+'/>';
 const txt=(x,y,s,size=17,c='currentColor',anchor='start')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="'+c+'" stroke="none">'+s+'</text>';
 const rect=(x,y,w,h,fill='none',r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
 const ring=(x,y,r,fill='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
 const accent='var(--signal)',paper='var(--scope)',white='#eaf3fa';
 const file={arduino:'light_tracker.ino',irc:'ft_irc / protocol example',shell:'minishell / t_cmdarr',fdf:'heightmap.fdf',tetra:'Tetra / multiplayer',agri:'MODBUS / I/O'}[id]||id;
 let graphic='',note='';
 if(id==='arduino'){
  note='follow the light!';
  graphic='<g stroke-width="1.7">'+
   line('M108 258H527M296 62V282','opacity=".4" stroke-dasharray="6 6"')+
   line('M176 246H421L448 271H148Z','fill="var(--scope)"')+
   rect(218,217,154,29,paper,4)+rect(237,176,116,41,paper,3)+
   repeat(10,i=>line('M'+(252+i*9)+' 202v8'))+
   line('M226 227h84m18 0h32M267 178v-35h56v35')+
   line('M238 195H128l-26-26H52M372 225h98l28-28h82','opacity=".65"')+
   txt(52,159,'PAN',15)+txt(580,187,'TILT',15,accent,'end')+
   '<g class="axis">'+rect(170,93,252,76,paper,7)+rect(181,104,230,54,'none',3)+
   [224,368].map(x=>ring(x,131,32,paper)+ring(x,131,25)+ring(x,131,18)+
   '<g class="lens">'+ring(x,131,9,accent)+ring(x+2,129,4,paper)+'</g>').join('')+
   repeat(6,i=>line('M'+(278+7*i)+' 121v20'))+
   repeat(4,i=>ring(180+232*(i%2),102+58*Math.floor(i/2),2))+'</g>'+
   '<path class="beam" d="M296 131L492 86" stroke-dasharray="4 6" opacity=".6"/>'+
   '<g class="target" transform="translate(492 86)">'+ring(0,0,14)+ring(0,0,4,'var(--highlight)')+line('M-25 0h16M9 0h16M0 -25v16M0 9v16')+'</g></g>';
 }else if(['shell','irc','tetra'].includes(id)){
  const yellow='var(--highlight)';
  const block=(x,y,w,h,title,sub)=>rect(x,y,w,h,paper,5)+txt(x+w/2,y+h/2-5,title,21,white,'middle')+txt(x+w/2,y+h/2+22,sub,17,accent,'middle');
  const arrow=(x,y,d)=>line('M'+x+' '+y+'h'+d+'m'+(d>0?'-8':'8')+' -7l'+(d>0?'8':'-8')+' 7 '+(d>0?'-8':'8')+' 7','stroke-width="2" stroke="'+yellow+'"');
  if(id==='shell'){
   graphic=txt(40,100,'$ echo "hello | world" | wc -w',26,white)+
    line('M72 115H377M450 115H532','stroke="'+yellow+'" stroke-width="2"')+
    block(37,161,248,86,'cmdarr[0]','echo  "hello | world"')+arrow(287,204,62)+
    block(351,161,162,86,'cmdarr[1]','wc -w')+arrow(515,204,43)+txt(580,212,'3',31,yellow,'middle')+
    txt(40,300,'stdout',19)+txt(354,300,'stdin',19);
  }else if(id==='irc'){
   graphic=block(38,87,165,84,'client A','daria')+block(437,87,165,84,'client B','teammate')+
    block(244,87,152,84,'ircserv','poll()')+arrow(205,129,37)+arrow(398,129,37)+
    txt(43,222,'PRIVMSG #wolfsburg :ping',21,white)+txt(43,260,'&lt;teammate&gt; pong',21,white)+
    txt(43,298,'&lt;daria&gt; I prefer volleyball.',21,yellow);
  }else{
   note='in sync?';
   graphic=block(28,124,148,94,'Player','input')+arrow(178,171,56)+
    block(236,124,170,94,'Node.js','game state')+
    block(462,60,158,88,'Players','React')+block(462,196,158,88,'Spectator','React')+
    line('M406 171h22V104h8M428 171v69h8','stroke="'+yellow+'" stroke-width="2"')+
    arrow(436,104,24)+arrow(436,240,24)+txt(320,92,'Socket.IO',20,yellow,'middle')+
    txt(320,257,'match room',18,accent,'middle');
  }
 }else if(id==='fdf'){
  note='just a bunch of ints';
  const point=(x,y)=>{
   const z=127*Math.exp(-((x-19)**2+(y-15)**2)/96)+48*Math.exp(-((x-32)**2+(y-30)**2)/54)+12*Math.sin(x*.48)*Math.cos(y*.28);
   return (320+(x-y)*7.1).toFixed(1)+' '+(140+(x+y)*2.1-z).toFixed(1);
  };
  graphic=repeat(41,y=>line('M'+repeat(41,x=>point(x,y)+' ')+'L'+point(40,y+1)+' '+point(0,y+1)+'Z','fill="'+paper+'" stroke-width="1.35"'))+
   repeat(41,x=>line('M'+repeat(41,y=>point(x,y)+' '),'opacity=".7" stroke-width="1.1"'));
 }else if(id==='agri'){
  graphic=repeat(12,i=>line('M'+(28+i*50)+' 58v234','opacity=".2"'))+
   rect(58,162,524,12)+repeat(12,i=>'<g transform="translate('+(78+44*i)+' 174)">'+ring(0,4,4)+line('M0 8L-20 80H20Z',i<3||i>9?'stroke-dasharray="3 5"':'fill="currentColor" fill-opacity=".29"')+'</g>')+
   rect(280,102,80,113,paper,6)+rect(293,115,54,34)+repeat(4,i=>rect(266+(i%2)*94,107+71*Math.floor(i/2),14,33,paper));
 }else{
  graphic=rect(245,103,150,150,paper,6)+rect(257,115,126,126)+ring(270,129,4,accent)+
    repeat(4,j=>'<g transform="rotate('+(90*j)+' 320 178)">'+repeat(9,i=>{const x=264+i*14;return line('M'+x+' 103v-15l-16 -16v-14')+ring(x-16,55,3)})+'</g>')+
    txt(320,184,id.slice(0,10),19,white,'middle');
 }
 const grid=repeat(20,i=>line('M'+i*32+' 0V360'))+repeat(12,i=>line('M0 '+i*32+'H640'));
 return '<svg class="schematic '+(id==='arduino'?'tracker':'')+'" viewBox="0 0 640 360" lang="en" translate="no" aria-hidden="true" style="background:var(--scope);color:var(--signal)"><g fill="none" stroke="currentColor"><g opacity=".064">'+grid+'</g>'+txt(29,36,file,18,white)+line('M594 30h22m-11-11v22M24 63V49H38M616 296v14h-14','opacity=".65"')+graphic+txt(609,335,note,18,'var(--highlight)','end')+'</g></svg>';
}
function bindTracker(svg){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const look=(x,y)=>{
  const angle=Math.atan2(y-131,x-296);
  const tilt=Math.max(-12,Math.min(12,(x-296)/18));
  svg.querySelector('.target').setAttribute('transform','translate('+x+' '+y+')');
  svg.querySelector('.beam').setAttribute('d','M296 131L'+x+' '+y);
  svg.querySelector('.axis').setAttribute('transform','rotate('+tilt+' 296 131)');
  svg.querySelectorAll('.lens').forEach(l=>l.setAttribute('transform','translate('+7*Math.cos(angle)+' '+7*Math.sin(angle)+')'));
 };
 svg.onpointermove=e=>{
  const r=svg.getBoundingClientRect();
  look(Math.max(28,Math.min(612,(e.clientX-r.left)*640/r.width)),Math.max(52,Math.min(302,(e.clientY-r.top)*360/r.height)));
 };
 svg.onpointerleave=()=>look(492,86);
 svg.onpointerleave();
}
