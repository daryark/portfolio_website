const $=id=>document.getElementById(id);
const find=id=>projects.find(p=>p.id===id);
const cover=(id,file=photos[id],detail=false,caption='',poster='')=>{
 if(!detail && id==='arduino' && document.documentElement.classList.contains('lab'))return illustration(id);
 if(!file)return illustration(id);
 const description=caption || mediaAlt[id] || find(id)?.name || life.find(x=>x[0]===id)?.[1] || id;
 const alt=detail?tr(description):description;
 if(/\.(mp4|webm)$/i.test(file))return '<video '+(detail?'controls':'muted')+' playsinline preload="none" '+(poster?'poster="'+poster+'" ':'')+'aria-label="'+alt+'" src="'+file+'"></video>';
 const img='<img loading="'+(detail?'eager':'lazy')+'" src="'+file+'" alt="'+alt+'">';
 return detail?'<a class="enlarge" target="_blank" rel="noopener" href="'+file+'" aria-label="'+tr('Open full image in a new tab')+' · '+alt+'">'+img+'<span aria-hidden="true">↗</span></a>':img;
};
const highlights={
 arduino:"Solo · Arduino & C++", irc:"Team · C++ & TCP/IP",fdf:"Solo · C & MiniLibX",tetra:"Tech lead · Node.js & Socket.IO"
};
const tile=id=>{
 const p=find(id);
 const slides=stories[id]||[];
 const count=slides.length;
 const videos=slides.filter(([,file])=>/\.(mp4|webm)$/i.test(file)).length;
 const cue=count>1?'<span class="media-cue"><span aria-hidden="true">'+(videos?'▶':'▤')+'</span> '+count+' <span>'+(videos?'demos':'slides')+'</span></span>':'';
 return '<a class="tile" href="#project/'+id+'"><div class="art">'+cover(id)+cue+'</div><small>'+(eventInfo[id]||highlights[id])+'</small><h3>'+p.name+'</h3><p>'+p.summary+'</p><p class="contribution">'+p.role+'</p></a>';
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
