const $=id=>document.getElementById(id);
const find=id=>projects.find(p=>p.id===id);
const cover=(id,file=photos[id],detail=false,caption='',poster='')=>{
 if(!detail && includeMedia && ['fdf','arduino'].includes(id)){
  const [label,video,still]=stories[id][0];
  const clip='<video class="demo" muted loop playsinline preload="none" poster="'+still+'" aria-label="'+label+'" src="'+video+'"></video>';
  return id==='arduino'?'<div class="split">'+clip+illustration(id)+'</div>':clip+'<span class="codeNote" translate="no">just a bunch of ints</span>';
 }
 if(!file)return illustration(id);
 const description=caption || mediaAlt[id] || find(id)?.name || life.find(x=>x[0]===id)?.[1] || id;
 const alt=detail?tr(description):description;
 if(/\.(mp4|webm)$/i.test(file))return '<video '+(detail?'controls':'muted')+' playsinline preload="none" '+(poster?'poster="'+poster+'" ':'')+'aria-label="'+alt+'" src="'+file+'"></video>';
 const img='<img loading="'+(detail?'eager':'lazy')+'" src="'+file+'" alt="'+alt+'">';
 return detail?'<a class="enlarge" target="_blank" rel="noopener" href="'+file+'" aria-label="'+tr('Open full image in a new tab')+' · '+alt+'">'+img+'<span aria-hidden="true">↗</span></a>':img;
};
const highlights={
 shell:"Team · C & Unix", arduino:"Solo · Arduino & C++", irc:"Team · C++ & TCP/IP",fdf:"Solo · C & MiniLibX",tetra:"Tech lead · Node.js & Socket.IO"
};
const tile=id=>{
 const p=find(id);
 const slides=stories[id]||[];
 const count=slides.length;
 const videos=slides.filter(([,file])=>/\.(mp4|webm)$/i.test(file)).length;
 const cue=count>1?'<span class="media-cue"><span aria-hidden="true">'+(videos?'▶':'▤')+'</span> '+count+' <span>'+(videos?'demos':'slides')+'</span></span>':'';
 const label=p.format==='Team'?'<strong>My contribution</strong> ':'';
 return '<a class="tile" href="#project/'+id+'"><div class="art">'+cover(id)+cue+'</div><div class="copy"><small>'+(eventInfo[id]||highlights[id])+'</small><h3>'+p.name+'</h3><p>'+p.summary+'</p><p class="contribution">'+label+p.role+'</p></div></a>';
};
$('intro').textContent=intro;
$('aboutText').textContent=about;
$('featured').innerHTML=featured.map(tile).join('');
$('hacks').innerHTML=hacks.map(tile).join('');
$('life').innerHTML=life.map(([id,n,t])=>'<article><div class="art">'+cover(id)+'</div><h3>'+n+'</h3><p>'+t+'</p></article>').join('');
$('steps').innerHTML=journey.map(([date,n,t],i)=>{
 const [skills,ids]=milestones[i];
 const urls=ids.map(id=>'<a href="#project/'+id+'">'+find(id).name+'</a>').join('');
 return '<article><small>'+date+'</small><h3>'+n+'</h3><p>'+t+'</p><div class="skills" translate="no">'+skills+'</div><div class="related">'+urls+'</div></article>';
}).join('');
$('update').innerHTML=updates.map(([n,t])=>'<article><h3>'+n+'</h3><p>'+t+'</p></article>').join('');
const dialog=$('details');
let pos=0,slides=[],selected,fromPage=false;
function page(delta=0){
 pos=(pos+slides.length+delta)%slides.length;
 let [caption,file,poster]=slides[pos];
 $('preview').innerHTML=cover(selected.id,file,true,caption,poster);
 $('caption').innerHTML=(caption?'<p>'+tr(caption)+'</p>':'')+(notes[selected.id]&&(!caption||selected.id!=='arduino')?'<p>'+tr(notes[selected.id])+'</p>':'');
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
 $('gameplay').hidden=id!=='tetra';
 const reflection=reflections[id];
 $('reflection').hidden=!reflection;
 if(reflection){
  $('reflection').querySelector('h3').textContent='// '+tr(reflection[0]);
  $('reflection').querySelector('p').textContent=tr(reflection[1]);
 }
 $('meta').textContent=tr(eventInfo[id]||floors[p.floor])+' · '+tr(p.format==='Work'?'Professional work':p.format)+(p.status==='active'?' · '+tr('In progress'):'');
 $('outcome').textContent=tr(p.summary);
 $('role').innerHTML='<strong>'+tr(p.status==='planned'?'My plan':'My contribution')+'</strong> '+tr(p.role);
 $('badges').textContent=p.tools.join(' · ')||'';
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
dialog.onkeydown=e=>{if(e.target.closest('video'))return;if(e.key==='ArrowRight')page(1);if(e.key==='ArrowLeft')page(-1)};
let touch;
$('preview').ontouchstart=e=>{touch=e.touches.length===1 && !e.target.closest('video')?e.touches[0]:null};
$('preview').ontouchend=e=>{
 if(!touch||slides.length<2)return;
 const d=e.changedTouches[0].clientX-touch.clientX;
 if(Math.abs(d)>Math.max(45,Math.abs(e.changedTouches[0].clientY-touch.clientY))){
  e.preventDefault();page(d>0?-1:1);
 }
 touch=null;
};
window.addEventListener('hashchange',route);
window.addEventListener('DOMContentLoaded',route);

// Render a lightweight preview even when the browser has no inline PDF viewer.
if(!includeCV){
 const button=$('viewCV');
 button.href='#work';
 button.removeAttribute('aria-haspopup');
 button.textContent='Explore my work';
}else $('viewCV').onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();
 $('cvPage').src='media/cv-en.png';
 $('resume').showModal();
 $('resume').scrollTop=0;
};
$('closeCV').onclick=()=>$('resume').close();
$('resume').onclick=e=>{if(e.target===$('resume'))$('resume').close()};

// Limit looping footage to visible tiles. Detailed videos keep native controls.
const demos=[...document.querySelectorAll('video.demo')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches||Boolean(navigator.connection?.saveData);
const visibleDemos=new Set();
function updateDemos(){
 $('motion').hidden=!demos.length;
 $('motion').textContent=tr(paused?'Play demos':'Pause demos');
 for(const clip of demos){
  if(paused||!visibleDemos.has(clip)||document.hidden||document.querySelector('dialog[open]')) clip.pause();
  else if(clip.paused){clip.muted=true;clip.play().catch(()=>{});}
 }
}
if(demos.length){
 $('motion').onclick=()=>{paused=!paused;updateDemos()};
 reduced.addEventListener('change',()=>{paused=reduced.matches;updateDemos()});
 document.addEventListener('visibilitychange',updateDemos);
 const watcher=new MutationObserver(updateDemos);
 for(const d of [dialog,$('resume')])watcher.observe(d,{attributes:true,attributeFilter:['open']});
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.isIntersecting)visibleDemos.add(entry.target);
   else visibleDemos.delete(entry.target);
  }
  updateDemos();
 },{threshold:.15});
 demos.forEach(clip=>observer.observe(clip));
}
