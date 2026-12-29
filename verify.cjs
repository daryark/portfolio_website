const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const run=n=>fs.readFileSync('dist/'+n+'.js','utf8');
const index=fs.readFileSync('dist/index.html','utf8');
assert.match(index, /<html[^>]*class="lab traces"/);
assert.match(index, /id="theme" role="switch"/);
assert.deepEqual([...index.matchAll(/data-color="(.*?)"/g)].map(m=>m[1]),['blue','green']);
for(const palette of ['blue','green','copper','red','petrol','']){
 const root={dataset:{}};
 vm.runInNewContext(run('palettes'),{document:{documentElement:root,addEventListener(){}},location:{search:'?palette='+palette},URLSearchParams});
 assert.equal(root.dataset.palette,palette==='green'?'green':'blue');
}
for(const joke of ['Hello, world!', 'valid pointer', 'I prefer volleyball.', 'just a bunch of ints', 'in sync?', 'follow the light!', 'daria.cpp'])assert.ok(run('lab').includes(joke),joke);
const root={classList:{contains:()=>true},lang:'en',style:{},dataset:{}};
const ctx={assert,fs,console,document:{documentElement:root},window:{addEventListener(){}}};
vm.runInNewContext(run('translations')+'\n'+run('language'),ctx);
vm.runInNewContext(run('collection')+'\n'+run('content')+'\n'+run('traces')+'\n'+run('art')+'\n'+run('map').split('function checkboxes')[0].replace("const map=$('map');","const map={clientWidth:1024};")+'\n'+run('map').split('const dim=')[1].split('function render')[0].replace(/^/,'const dim=')+`
 const matches=new Set(projects);
 const values=()=>[];
 assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
 for (const p of projects) {
   for(const k of p.lines)assert.ok(tracks[k]);
   assert.match(illustration(p.id), /schematic/);assert.ok(!/NaN|undefined/.test(illustration(p.id)));
 }
 for (const [id,slides] of Object.entries(stories)){
  assert.ok(projects.some(p=>p.id===id));
  for (const [caption,img,poster] of slides){
   for(const file of [img,poster])if(file)assert.ok(fs.existsSync('dist/'+file),file);
   if(img?.endsWith('.mp4'))assert.ok(poster);
  }
 }
 assert.equal(milestones.length,journey.length);
 for(const [,ids] of milestones)for(const id of ids)assert.ok(projects.some(p=>p.id===id));
 for(const id of Object.keys(reflections))assert.ok(projects.some(p=>p.id===id));
 assert.deepEqual(Object.keys(instructions),['floors','tracks','gallery']);
 const required=[intro,about,...Object.values(reflections).flat(),'English CV','Download CV','View CV','Open PDF','Play demos','Pause demos','What’s next','My journey',...life.flatMap(x=>x.slice(1)),...updates.flat(),...journey.flatMap(x=>x.slice(1)),
  ...Object.values(notes),...Object.values(stories).flat().map(x=>x[0]),...projects.flatMap(p=>[p.summary,p.role]),
  ...Object.values(instructions),...Object.values(mediaAlt),...Object.values(eventInfo),'I’m','Open full image in a new tab','slides','demos'];
 for(const text of required)for(const locale of ['de','uk'])assert.ok(translations[text]?.[locale],text);
 for(const file of Object.values(photos))assert.ok(fs.existsSync('dist/'+file),file);
 if(includeMedia){
   assert.equal(stories.arduino.length,2);
   assert.equal(stories.bcx.length,4);
   assert.equal(stories.twin.length,4);
 }else{
   assert.ok(!JSON.stringify({photos,stories}).includes('media/gallery/'));
 }
 for(const lang of ['en','de','uk']){
 document.documentElement.lang=lang;
 for(const t of ['Hello, world!', 'valid pointer','I prefer volleyball.','just a bunch of ints','in sync?','follow the light!',
    ...projects.flatMap(p=>p.tools),...Object.values(tracks).map(t=>t[0])])assert.equal(tr(t),t);
 for(const w of [288,350,600,820,1100]){
   map.clientWidth=w;
   const floors=drawFloors(),tracks2d=trackView();
   for(const p of projects){
     assert.ok(!['api','pipex'].includes(p.id));
     for(const k of p.lines){
       const color=tracks[k][1];
       for(const source of [floors,tracks2d]){
         const nodes=source.split('#project/'+p.id+'"').slice(1);
         assert.ok(nodes.length);
         for(const node of nodes)assert.ok(node.split('</a>')[0].includes('stroke="'+color+'"'));
       }
     }
   }
   for (turn of [-1,0,1]){
     const projection=drawFloors();
     assert.ok(!/NaN|undefined/.test(projection));
     const planes=[...projection.matchAll(/<path d="M([0-9.]+) ([0-9.]+) L([0-9.]+) ([0-9.]+)[^"]+Z" fill="url/g)];
     assert.equal(planes.length,5);
     for(const plane of planes)assert.ok(+plane[2]>+plane[4]);
   }
   turn=0;
   assert.ok(!/NaN|undefined/.test(floors+tracks2d));
   assert.equal(floors.split('#project/').length-1,projects.length);
   for(const [i,k] of Object.keys(tracks).entries()){
     let group=tracks2d.split('class="track"')[i+1];
     const ids=Array.from(group.matchAll(/#project\\/([^"]+)/g),m=>m[1]);
     assert.deepEqual(ids,projects.filter(p=>p.lines.includes(k)).map(p=>p.id));
     if(group.split('class="nodes"').length===3){
       const left=Array.from(group.split('class="nodes"')[2].matchAll(/left:([0-9.]+)%/g),m=>Number(m[1])).slice(1);
       assert.equal(Math.min(...left),left.at(-1));
     }
   }
 }
 }
 console.log('Verified in en/de/uk',projects.length,'entries and',Object.keys(tracks).length,'tracks at five viewport widths.');
`,ctx);

function checkPreferences(blocked) {
 const html={lang:'en',style:{},dataset:{}}, data=new Map(), listeners={};
 const events={addEventListener:(name,fn)=>{listeners[name]=fn},dispatchEvent:()=>{}};
 const dark={matches:true,...events}, navigator={languages:['fr-FR','uk-UA','de-AT']};
 const localStorage={
   getItem(k){if(blocked)throw Error();return data.get(k)},
   setItem(k,v){if(blocked)throw Error();data.set(k,v)},
   removeItem(k){if(blocked)throw Error();data.delete(k)}
 };
 const boot=()=>vm.runInNewContext(run('preferences')+'\npreferences',
   {document:{documentElement:html},matchMedia:()=>dark,window:events,Event:class {},navigator,localStorage});
 let api=boot();
 const check=(lang,theme)=>assert.deepEqual([html.lang,html.dataset.theme,html.style.colorScheme],[lang,theme,theme]);
 check('uk','dark');
 api.toggleTheme();check('uk','light');
 api.toggleTheme();check('uk','dark');assert.equal(api.choice.theme,'auto');
 navigator.languages=['DE-at','en-US'];listeners.languagechange();check('de','dark');
 dark.matches=false;listeners.change();check('de','light');
 api.set('theme','dark');api.set('language','uk');check('uk','dark');
 if(!blocked){api=boot();check('uk','dark')}
 navigator.languages=['fr'];listeners.languagechange();listeners.change();check('uk','dark');
 api.set('language','auto');check('en','dark');
 api.set('theme','auto');check('en','light');assert.equal(data.size,0);
 navigator.language='uk-UA';navigator.languages=[];listeners.languagechange();check('uk','light');
}
checkPreferences(false);
checkPreferences(true);
console.log('Verified auto defaults, live changes, overrides and unavailable storage.');

assert.ok(!index.includes('data-view="timeline"'));
assert.match(index,/download="Daria_Yarkovska_CV.pdf"/);
if(vm.runInNewContext(run("collection")+"\nincludeCV")){
assert.equal(fs.readFileSync('dist/Daria_Yarkovska_CV.pdf').subarray(0,5).toString(),'%PDF-');
assert.ok(fs.existsSync('dist/media/cv-en.png'));
}
