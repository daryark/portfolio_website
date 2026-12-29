// Temporary cover diagrams, replaced by photos[id] without editing the layout.
function illustration(id) {
 if(typeof traceArt==="function" && document.documentElement.classList.contains("traces"))return traceArt(id);
 const blue='#0866c2',ink='#153760',mint='#088980',orange='#d96c29';
 let shape='', bg='#e2edfa';
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const path=(d,c=blue,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const box=(x,y,w,h,c,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const label=(x,y,t,c=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="monospace" font-size="21">'+t+'</text>';
 if(id==='fdf'){
  const point=(i,j)=>{const a=i-21,b=j-21,z=145*Math.exp(-(a*a+b*b)/118)+37*Math.sin(i/4)*Math.cos(j/5);return (320+(i-j)*7.35)+','+(221+(a+b)*3.1-z)};
  for(let i=0;i<43;i++) for(let flip=0;flip<2;flip++)shape+=path('M'+seq(43,j=>(j?'L':'')+(flip?point(j,i):point(i,j))),flip?blue:ink,1.35);
 }else if(id==='tetra'){
  bg='#e2e8fa';
  const blocks=[[0,0,1],[0,1,1],[0,2,1],[1,2,1],[2,2,2],[3,2,2],[2,1,2],[3,1,2],[4,2,0],[4,1,0],[4,0,0],[4,-1,0],[5,2,3],[6,2,3],[6,1,3],[7,1,3],[8,2,4],[8,1,4],[8,0,4],[7,0,4],[5,-3,0],[6,-3,0],[7,-3,0],[6,-2,0]];
  shape='<g transform="translate(130 202) skewY(-10)">'+blocks.map(([x,y,c])=>box(x*43+5,y*43+9,40,40,ink)+box(x*43,y*43,40,40,[blue,'#fff',orange,mint,'#7664c6'][c])).join('')+'</g>';
 }else if(id==='arduino'||id==='maker'){
  bg='#d8f1ed';
  shape='<g transform="translate(320 180) rotate(-13)">'+box(-148,-94,296,188,mint,16)+box(-48,-34,140,68,ink)+box(-165,-52,75,66,'#fff')+box(-162,36,65,41,ink)+seq(16,i=>box(-108+i*14,-83,9,13,ink,1)+box(-108+i*14,71,9,13,ink,1))+seq(6,i=>dot(-75+i*25,48,4,'#e6d9ac'))+path('M-34 -76V-137Q-34 -158 0 -158H161Q200 -158 200 -110V-60',orange,5)+path('M8 -76V-115Q8 -130 25 -130H157Q175 -130 175 -104V-60',blue,5)+dot(188,-48,23,orange)+dot(183,-53,8,'#ffd9a1')+label(-32,6,'ATmega', '#fff')+'</g>';
 }else if(id==='irc'){
  bg='#e0eaf2';shape=box(88,68,464,224,ink,12)+seq(3,i=>dot(113+i*18,91,5,['#ffaf7a','#ffd16b','#59d9b2'][i]))+label(113,145,'> JOIN #wolfsburg','#7becd0')+label(113,190,'<daria> hello, world!','#fff')+label(113,235,'<peer> hi, Daria','#a5d6ff');
 }else if(id==='agri'){
  bg='#e4efdf';shape=seq(13,i=>path('M'+(i*84-450)+' 370l450 -400','#9dc69d',25))+'<g transform="rotate(-12 320 180)">'+box(56,167,528,9,ink)+seq(12,i=>dot(70+45*i,178,6,blue)+path('M'+(70+45*i)+' 190l-12 30m12 -30l12 30',blue,3))+box(278,115,84,124,ink,19)+box(290,130,60,55,'white',10)+'</g>';
 }else if(id==='bcx'){
  bg='#fbe9da';shape=seq(72,i=>{let h=(Math.cos(i*.32)**2*95+14)*Math.sin(i/72*Math.PI);return box(33+i*8,180-h,5,h*2,i<36?ink:orange,3)});
 }else if(id==='volley'){
  bg='#f9e9d8';shape=dot(320,180,136,'white')+seq(3,i=>'<g transform="rotate('+(i*120)+' 320 180)">'+path('M320 180Q305 82 425 96M272 185Q241 82 351 49M228 236Q160 120 291 48',blue,7)+'</g>');
 }else {
  let n=id==='people'?5:8;
  shape=seq(n,i=>{let x=96+i*33,y=84+i*26;return path('M0 '+y+'H'+x+'l56 -56H'+(x+135)+'l65 65H640',[blue,ink,mint,orange][i%4],4)+dot(x+92,y-56,11,ink)+dot(x+92,y-56,6,'white')});
 }
 return '<svg viewBox="0 0 640 360" translate="no" lang="en" aria-hidden="true" style="background:'+bg+'">'+shape+'</svg>';
}
