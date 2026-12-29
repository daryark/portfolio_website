const $=id=>document.getElementById(id);
const find=id=>projects.find(p=>p.id===id);
const cover=(id,file=photos[id],detail=false)=>{
 if(!file)return illustration(id);
 const alt=tr(find(id)?.name||life.find(x=>x[0]===id)?.[1]||id);
 if(/\.(mp4|webm)$/i.test(file))return '<video '+(detail?'controls':'muted')+' playsinline preload="metadata" aria-label="'+alt+'" src="'+file+'#t=0.1"></video>';
 return '<img loading="lazy" src="'+file+'" alt="'+alt+'">';
};
const highlights={
 arduino:"Solo · Arduino & C++", irc:"Team · C++ & TCP/IP",fdf:"Solo · C & MiniLibX",tetra:"Tech lead · Node.js & Socket.IO"
};
const tile=id=>{
 const p=find(id);
 return '<a class="tile" href="#project/'+id+'"><div class="art">'+cover(id)+'</div><small>'+(eventInfo[id]||highlights[id])+'</small><h3>'+p.name+'</h3><p>'+p.summary+'</p><p class="contribution">'+p.role+'</p></a>';
};
$('intro').textContent=intro;
$('aboutText').textContent=about;
$('featured').innerHTML=featured.map(tile).join('');
$('hacks').innerHTML=hacks.map(tile).join('');
$('life').innerHTML=life.map(([id,n,t])=>'<article><div class="art">'+cover(id)+'</div><h3>'+n+'</h3><p>'+t+'</p></article>').join('');
$('steps').innerHTML=journey.map(([date,n,t])=>'<article><small>'+date+'</small><h3>'+n+'</h3><p>'+t+'</p></article>').join('');
$('update').innerHTML=updates.map(([n,t])=>'<article><h3>'+n+'</h3><p>'+t+'</p></article>').join('');
const dialog=$('details');
let pos=0,slides=[],selected,fromPage=false;
function page(delta=0){
 pos=(pos+slides.length+delta)%slides.length;
 let [caption,file]=slides[pos];
 $('preview').innerHTML=cover(selected.id,file,true);
 $('caption').innerHTML=(caption?'<p>'+tr(caption)+'</p>':'')+(notes[selected.id]?'<p>'+tr(notes[selected.id])+'</p>':'');
 $('page').textContent=(pos+1)+' / '+slides.length;
 $('slideActions').hidden=slides.length===1;
}
function route(slide=0){
 const id=location.hash.split('#project/')[1];
 if(!find(id)){
  dialog.close();
  if(location.hash==='#gallery'){setMode('gallery');$('projects').scrollIntoView()}
  return;
 }
 selected=find(id);pos=Number.isInteger(slide)?slide:0;
 const p=selected;
 $('name').textContent=tr(p.name);
 $('meta').textContent=tr(eventInfo[id]||floors[p.floor])+' · '+tr(p.format==='Work'?'Professional work':p.format)+(p.status==='active'?' · '+tr('In progress'):'');
 $('outcome').textContent=tr(p.summary);
 $('role').innerHTML='<strong>'+tr(p.status==='planned'?'My plan':'My contribution')+'</strong> '+tr(p.role);
 $('badges').textContent=p.tools.map(tr).join(' · ')||'';
 $('repo').hidden=!p.repo;
 if(p.repo)$('repo').href='https://github.com/daryark/'+p.repo;
 slides=stories[id]?.length?stories[id]:[['',photos[id]]];
 page();if(!dialog.open){dialog.showModal();dialog.scrollTop=0}
}
function dismiss(){
 if(fromPage){fromPage=false;history.back()}else{history.replaceState(null,'',location.pathname+location.search);dialog.close()}
}
document.addEventListener('click',e=>{
 let link=e.target.closest('a');
 if(link?.getAttribute('href')?.startsWith('#project/'))fromPage=true;
 if(link?.getAttribute('href')==='#gallery'&&location.hash==='#gallery')route();
});
$('close').onclick=dismiss;
dialog.onclose=()=>{$('preview').replaceChildren()};
dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onclick=e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dismiss()};
$('prev').onclick=()=>page(-1);
$('next').onclick=()=>page(1);
dialog.onkeydown=e=>{if(e.key==='ArrowRight')page(1);if(e.key==='ArrowLeft')page(-1)};
let touch;
$('preview').ontouchstart=e=>touch=e.touches[0].clientX;
$('preview').ontouchend=e=>{const d=e.changedTouches[0].clientX-touch;if(Math.abs(d)>45)page(d>0?-1:1)};
window.addEventListener('hashchange',route);
window.addEventListener('DOMContentLoaded',route);
