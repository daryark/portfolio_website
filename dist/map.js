const map=$('map');
let mode='floors';
const instructions={
 floors:'Each floor shows where I worked or learned. Choose a colour to trace a skill, or a circle to see my work.',
 tracks:'Start at the left. Follow each line to the right, then back along the next row. Numbers show the order.',
 timeline:'Follow the milestones and open any project along the way.',
 gallery:'Browse all projects or filter by technology, format and status.'
};
const tech=p=>[...new Set(p.tools.map(t=>['TypeScript','React','Node.js','Redux','Socket.IO'].includes(t)?'JavaScript':t))];
function checkboxes(title,key,items){
 return '<fieldset><legend>'+title+'</legend>'+items.map(([value,name])=>'<label><input type="checkbox" name="'+key+'" value="'+value+'">'+(['tech','line'].includes(key)?'<span translate="no" lang="en">'+name+'</span>':name)+'</label>').join('')+'</fieldset>';
}
const tools=[...new Set(projects.flatMap(tech))];
$('filters').innerHTML=checkboxes('Technology','tech',tools.map(t=>[t,t]))+
 '<div class="match"><label><input type="radio" name="match" value="any" checked>Match any</label><label><input type="radio" name="match" value="all">Match all</label></div>'+
 checkboxes('Track','line',Object.entries(tracks).map(([k,[t]])=>[k,t]))+
 checkboxes('Format','format',['Solo','Team','Work'].map(t=>[t,t==='Work'?'Professional work':t]))+
 checkboxes('Status','status',[['done','Completed'],['active','In progress'],['planned','Planned']])+'<button id="clear">Clear filters</button>';
function values(key){return [...$('filters').querySelectorAll('input[name="'+key+'"]:checked')].map(e=>e.value)}
let matches=new Set();
function filter(){
 const [wanted,lines,formats,status,match]=['tech','line','format','status','match'].map(values);
 const count=wanted.length+lines.length+formats.length+status.length;
 matches=new Set(projects.filter(p=>
 (!wanted.length||wanted[match[0]==='all'?'every':'some'](t=>tech(p).includes(t)))&&
 (!lines.length||lines.some(l=>p.lines.includes(l)))&&
 (!formats.length||formats.includes(p.format))&&(!status.length||status.includes(p.status))));
 $('count').textContent=tr('Projects')+' · '+(count?matches.size+' / ':'')+projects.length;
 $('filterButton').textContent=tr('Filters')+(count?' ('+count+')':'');
 for(const btn of $('legend').children)btn.setAttribute('aria-pressed',String(lines.includes(btn.dataset.k)));
 render();
}
$('filters').onchange=filter;
$('clear').onclick=()=>{$('filters').querySelectorAll('input').forEach(e=>e.checked=e.value==='any');filter()};
$('filterButton').onclick=()=>{$('filters').hidden=!$('filters').hidden;$('filterButton').setAttribute('aria-expanded',!$('filters').hidden)};
function setMode(m){
 mode=m;
 for(const btn of $('modes').children)btn.setAttribute('aria-pressed',btn.dataset.view===m);
 $('guide').textContent=tr(instructions[m]);
 $('legend').hidden=!['floors','tracks'].includes(m);
 $('statusKey').hidden=!['floors','tracks'].includes(m);
 filter();
}
$('legend').innerHTML=Object.entries(tracks).map(([k,[n,c]])=>'<button translate="no" lang="en" data-k="'+k+'" style="--wire:'+c+'">'+n+'</button>').join('');
$('legend').onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const on=b.getAttribute('aria-pressed')==='true';
 for(const input of $('filters').querySelectorAll('input[name="line"]'))input.checked=!on&&input.value===b.dataset.k;
 filter();
};
$('modes').onclick=e=>{if(e.target.dataset.view)setMode(e.target.dataset.view)};
const dim=p=>matches.has(p)?'':' dim';
const href=p=>' href="#project/'+p.id+'" aria-label="'+tr(p.name)+', '+tr(({active:'In progress',planned:'Planned',done:'Completed'})[p.status])+'"';
// Every project uses the very same segmented ring in both projections.
function ring(p,number=''){
 const keys=Array.from(p.lines),n=keys.length,step=100/n;
 const arcs=keys.map((k,i)=>'<circle r="13.8" fill="none" pathLength="100" stroke="'+tracks[k][1]+'" stroke-width="5.6" transform="rotate('+(-90+360*i/n)+' )" stroke-dasharray="'+(n===1?100:step-1.6)+' 100"/>').join('');
 const edge=p.status==='done'?'':'<circle r="20" fill="none" stroke="#f8fcff" stroke-width="1.7" '+(p.status==='planned'?'stroke-dasharray="4.3 3.55"':'')+'/>';
 const core=number?'<text text-anchor="middle" fill="#fff" y="4.6" font-size="12.5" font-weight="700">'+number+'</text>':'<circle r="4.2" fill="'+(p.status==='planned'?'none':'#f4faff')+'" stroke="#f4faff" stroke-width="1.2"/>';
 return '<circle class="hub" r="19" fill="#0b1626" stroke="#0b1626" stroke-width="3"/>'+arcs+edge+core;
}
function trackView(){
 // Two rows use a U-turn. Even the shortest last row is anchored at the left.
 return Object.entries(tracks).map(([k,[title,color]])=>{
 const list=projects.filter(p=>p.lines.includes(k));
 const capacity=Math.max(2,Math.floor(map.clientWidth/126));
 const cols=list.length<=capacity?list.length:Math.ceil(list.length/2);
 const width=100/cols;
 // On narrow screens preserve the two-row snake at a readable width.
 const trackWidth=Math.max(map.clientWidth,cols*94);
 let html='<div class="track" style="--wire:'+color+'"><h3 translate="no" lang="en">'+title+'</h3><div class="track-scroll"><div style="width:'+trackWidth+'px">';
 const total=list.length<=capacity?1:2;
 for(let row=0;row<total;row++){
  const group=list.slice(row*cols,(row+1)*cols);
  const x=i=>(row?group.length-i-.5:i+.5)*width;
  const cw=trackWidth/cols;
  const rowHeight=Math.max(92,cw<80?145:104);
  html+='<div class="nodes" style="height:'+rowHeight+'px">';
  if(row===0&&total>1){
   const last=(cols-.5)*width, end=(list.length-cols-.5)*width;
   html+='<svg aria-hidden="true" viewBox="0 0 100 '+(rowHeight+24)+'" preserveAspectRatio="none" style="height:'+(rowHeight+24)+'px"><path d="M'+last+' 20 H97 Q99 20 99 30 V'+(rowHeight+10)+' Q99 '+(rowHeight+20)+' 97 '+(rowHeight+20)+' H'+end+'" fill="none" stroke="'+color+'" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>';
  }
  html+='<div class="rail" style="left:'+width/2+'%;width:'+((group.length-1)*width)+'%"></div>';
  html+=group.map((p,j)=>'<a '+href(p)+' class="station '+p.status+dim(p)+'" style="width:'+width+'%;left:'+x(j)+'%"><svg aria-hidden="true" width="44" height="44" viewBox="-22 -22 44 44">'+ring(p,row*cols+j+1)+'</svg><span>'+tr(p.short)+'</span></a>').join('')+'</div>';
 }
 return html+'</div></div></div>';
 }).join('');
}
const svgPath=(d,c,w,other='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linejoin="round" stroke-linecap="round" '+other+'/>';
let turn=0;
function drawFloors(){
 const W=map.clientWidth, compact=W<740, narrow=W<500;
 const left=compact?0:Math.min(175,W*.18);
 const margin=narrow?17:36;
 const width=W-left-2*margin;
 // Oblique projection. The front left edge stays below the right edge at all angles.
 const dx=width*(narrow ? .09 : .17)+turn*width*.037;
 const rise=width*(compact ? .078 : .096)+turn*width*.035;
 const span=width-dx;
 const topPad=compact?46:17;
 let offset=0,plates='',wires='',nodes='',points=[];
 const coord=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
 for(let f=floors.length-1;f>=0;f--){
  const ps=projects.filter(p=>p.floor===f);
  const maxCols=Math.max(2,Math.floor(span/(narrow?94:104)));
  const rows=Math.ceil(ps.length/maxCols),cols=Math.ceil(ps.length/rows);
  const depth=90+(rows-1)*92;
  const y0=offset+topPad;
  const xy=(u,v)=>[left+margin+u*span+v*dx,y0+(1-u)*rise+v*depth];
  const pt=(u,v)=>coord(...xy(u,v));
  const outline='M'+pt(0,0)+' L'+pt(1,0)+' L'+pt(1,1)+' L'+pt(0,1)+'Z';
  plates+='<path d="'+outline+'" transform="translate(0 7)" fill="#091426" stroke="#34506e" stroke-width="1.2"/><path d="'+outline+'" fill="url(#deck)" stroke="#527693" stroke-width="1.2"/>';
  const grid=Math.ceil(span/31);
  for(let i=1;i<grid;i++)plates+=svgPath('M'+pt(i/grid,0)+' L'+pt(i/grid,1),'#31465e',.8);
  for(let i=1;i<rows*5;i++)plates+=svgPath('M'+pt(0,i/(rows*5))+' L'+pt(1,i/(rows*5)),'#31465e',.8);
  plates+=svgPath('M'+pt(0,1)+' L'+pt(1,1)+' L'+pt(1,0),'#7292ac',1.5);
  const titleY=compact?offset+24:y0+rise+depth/2;
  const title=tr(floors[f]).split(' ');
  let titleBlock=tr(floors[f]);
  if(!compact&&titleBlock.length>12){
   const last=title.pop();
   titleBlock=title.join(' ')+'<tspan x="4" dy="21">'+last+'</tspan>';
  }
  nodes+='<text x="4" y="'+titleY+'" font-size="'+(narrow?15:17)+'" font-weight="700" fill="#e1edfc">'+titleBlock+'</text>';
  if(f===4)nodes+='<a href="#contact" class="future"><text x="'+(W-4)+'" y="'+(offset+(compact?24:14))+'" text-anchor="end" fill="#ffb57d" font-size="14">'+tr(narrow?'Next role':'Next · Junior Embedded Engineer')+'</text></a>';
  ps.forEach((p,i)=>{
   const row=Math.floor(i/cols),num=Math.min(cols,ps.length-row*cols);
   const u=(i%cols+.5)/num, v=(row*92+42)/depth;
   const [x,y]=xy(u,v);
   points.push({p,x,y,f,row,u,v});
   const label=narrow&&p.id==='agri'?'Agri 2025':tr(p.short),tw=Math.min(110,Math.max(51,label.length*7.5+10));
   const hint=tr(p.name)+' · '+Array.from(p.lines,k=>tr(tracks[k][0])).join(' / ');
   nodes+='<a '+href(p)+' class="pin'+dim(p)+'" transform="translate('+coord(x,y)+')"><title>'+hint+'</title><rect x="-32" y="-22" width="64" height="68" fill="transparent"/>'+ring(p)+
    '<rect x="'+(-tw/2)+'" y="23" width="'+tw+'" height="21" rx="4" fill="#0a1828" fill-opacity=".95"/><text y="38" text-anchor="middle" fill="#f3f7fd" font-size="13.5">'+label+'</text></a>';
  });
  offset=y0+rise+depth+(compact?18:12);
 }
 const active=values('line');
 // Along each floor, parallel cable runs enter a junction at slightly different heights.
 // Between floors, turn into a dedicated side riser to leave the centre readable.
 const links=[];
 Object.entries(tracks).forEach(([k,[,c]],idx)=>{
  const path=points.filter(v=>v.p.lines.includes(k)).sort((a,b)=>a.p.order-b.p.order);
  const side=[-1,-1,1,-1,1,1,1,-1,-1][idx];
  const gutter=4+[0,1,0,2,1,2,3,3,4][idx]*(narrow?3:6);
  const lane=side===1?W-gutter:left+gutter;
  const bend=narrow?6:11;
  const port=v=>(v.p.lines.indexOf(k)-(v.p.lines.length-1)/2)*7;
  path.slice(1).forEach((b,j)=>{
   const a=path[j];
   // Detour above unrelated stations instead of crossing their centres.
   const via=(v,end)=>{
    const dir=Math.sign(end-v.x);
    const skip=points.some(t=>t.f===v.f&&t.row===v.row&&(t.x-v.x)*dir>1&&(end-t.x)*dir>1&&!t.p.lines.includes(k));
    const gap=skip?25+[0,1,2,0,3,2,3,1,2][idx]*5:-port(v);
    const x=v.x+(skip?dir*29:0);
    return {x,y:v.y-gap-(x-v.x)*rise/span,edge:v.y-gap-(end-v.x)*rise/span};
   };
   const same=a.f===b.f&&a.row===b.row;
   const pa=via(a,same?b.x:lane),pb=via(b,same?a.x:lane);
   let d='M'+coord(a.x,a.y+port(a))+' L'+coord(pa.x,pa.y);
   if(!same){
    const ya=pa.edge,yb=pb.edge,sign=Math.sign(yb-ya);
    d+=' L'+coord(lane-side*bend,ya+side*bend*rise/span)+' Q'+coord(lane,ya)+' '+coord(lane,ya+sign*bend);
    d+=' V'+(yb-sign*bend)+' Q'+coord(lane,yb)+' '+coord(lane-side*bend,yb+side*bend*rise/span);
   }
   d+=' L'+coord(pb.x,pb.y)+' L'+coord(b.x,b.y+port(b));
   const bright=(!active.length||active.includes(k))&&(matches.has(a.p)||matches.has(b.p));
   links.push({d,c,bright});
  });
 });
 for(const {d,c,bright} of links.sort((a,b)=>a.bright-b.bright)){
  wires+='<g opacity="'+(bright ? .97 : .12)+'">'+svgPath(d,'#0d1b2b',5)+svgPath(d,c,2.7)+'</g>';
 }
 return '<svg class="floors" viewBox="0 0 '+W+' '+(offset+12)+'" aria-label="'+tr('Project floors')+'"><defs><linearGradient id="deck" x1="0" x2="0.9" y1="0" y2="1"><stop stop-color="#203650"/><stop offset="1" stop-color="#15263c"/></linearGradient></defs>'+plates+wires+nodes+'</svg>';
}
function render(){
 if(!map.clientWidth)return;
 map.className=mode;
 if(mode==='floors')map.innerHTML=drawFloors();
 if(mode==='tracks'){
  $('guide').textContent=tr(instructions.tracks);
  map.innerHTML=trackView();
  if(map.querySelector('.track-scroll').scrollWidth>map.clientWidth) $('guide').textContent=tr('Swipe along the rows. Start at 1 on the left, then follow the numbers back along the next row.');
 }
 if(mode==='gallery')map.innerHTML=projects.map(p=>'<a '+href(p)+' class="entry'+dim(p)+'"><small>'+tr(floors[p.floor])+'</small><h3>'+tr(p.name)+'</h3><p>'+tr(p.summary)+'</p></a>').join('');
 if(mode==='timeline'){
  const cuts=[0,4,12,20,25,projects.length];
  map.innerHTML=journey.map(([date,title,text],i)=>'<article><small>'+tr(date)+'</small><h3>'+tr(title)+'</h3><p>'+tr(text)+'</p>'+projects.slice(cuts[i],cuts[i+1]).map(p=>'<a '+href(p)+' class="'+dim(p)+'">'+tr(p.name)+'</a>').join('')+'</article>').join('');
 }
}
let drag;
map.onpointerdown=e=>{
 if(mode!=='floors'||e.target.closest('a'))return;
 drag=[e.clientX,turn];map.setPointerCapture(e.pointerId);
};
map.onpointermove=e=>{
 if(!drag)return;
 turn=Math.max(-1,Math.min(1,drag[1]+(e.clientX-drag[0])/220));
 render();
};
map.onpointerup=map.onpointercancel=()=>drag=null;
window.addEventListener('resize',render);
// bindPage initializes the map once labels are ready.
