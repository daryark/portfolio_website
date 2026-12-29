/* Default portfolio design. Keep the programming jokes and code in English. */
if(document.documentElement.classList.contains("lab"))(()=>{
 const setup=()=>{
  const q=selector=>document.querySelector(selector);
  q('.brand').innerHTML='<span class="chip" aria-hidden="true"><b></b></span><span class="handle">daryark</span>';
  q('.hello').innerHTML='<span translate="no" lang="en">Hello, world!</span> <span>I’m</span>';
  q('h1 span').setAttribute('aria-hidden','true');
  q('#intro').textContent='I started with websites and kept asking what happens underneath. At 42 Wolfsburg I co-built a shell and a chat server. Now I’m learning assembly and making robots follow light.';
  const image=q('.portrait');
  const box=document.createElement('div');
  box.className='portrait-shell';
  image.replaceWith(box);
  box.innerHTML=`<div class="image-plane">
   <div id="photo"><span class="pointer" translate="no" lang="en" aria-hidden="true">valid pointer</span>
    <svg class="annotation" viewBox="0 0 84 80" aria-hidden="true">
     <path d="M22 4 Q78 1 72 69 M59 56 L72 72 L81 54" fill="none" stroke="#122444" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
   </div>
   <div id="source" hidden><pre translate="no" lang="en"><em>// daria.cpp</em>
<b>struct</b> Developer {
  <b>const char</b> *name, *focus, *offDuty;
};

<b>constexpr</b> Developer daria {
  <i>"Daria Yarkovska"</i>,
  <i>"C++, embedded systems, robotics"</i>,
  <i>"Volleyball. One more set?"</i>
};

<b>constexpr auto</b> ptr = &amp;daria;
<em>// Yep, a valid pointer.</em></pre></div>
  </div>
  <div class="file-bar" role="group" aria-label="Profile view">
   <button type="button" translate="no" aria-controls="photo" aria-pressed="true"><span aria-hidden="true">[ ]</span>daria.webp</button>
   <button type="button" translate="no" aria-controls="source" aria-pressed="false"><span aria-hidden="true">&lt;/&gt;</span>daria.cpp</button>
  </div>`;
  q('#photo').prepend(image);
  const buttons=box.querySelectorAll('button');
  buttons.forEach(btn=>btn.onclick=()=>buttons.forEach(b=>{
   b.setAttribute('aria-pressed',String(btn===b));
   document.getElementById(b.getAttribute('aria-controls')).hidden=b!==btn;
  }));
  if(document.documentElement.classList.contains('traces')){
   q('.annotation').innerHTML='<path d="M12 0H43L68 25V68" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="68" cy="68" r="4" fill="currentColor"/>';
   const sensor=q('#featured .tracker');
   if(sensor)bindTracker(sensor);
   return;
  }
  // In lab mode the interactive covers lead to the real demos.
  const art=id=>{
   const cover=q('#featured [href="#project/'+id+'"] .art');
   return cover?.querySelector('svg')?cover:null;
  };
  if(art('arduino'))tracker(art('arduino'));
  if(art('irc'))chat(art('irc'));
  if(art('fdf'))terrain(art('fdf'));
  if(art('tetra'))blocks(art('tetra'));
 };
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const panel=(bg,title,body)=>`<svg viewBox="0 0 640 360" translate="no" lang="en" aria-hidden="true" style="background:${bg}">
 <path d="M20 24h14m-7 -7v14 M606 24h14m-7 -7v14 M20 335h14m-7 -7v14 M606 335h14m-7 -7v14" stroke="#132448" opacity=".58" stroke-width="2"/>
 <text x="50" y="33" font-size="18" fill="#132448">${title}</text>${body}</svg>`;
 function tracker(el){
  el.querySelector('svg').outerHTML=panel('#cff3e9','light_tracker.ino',`
   <defs><pattern id="boardgrid" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="#38a797" opacity=".48"/></pattern></defs>
   <path d="M0 50H640V360H0Z" fill="url(#boardgrid)"/>
   <ellipse cx="329" cy="306" rx="120" ry="12" fill="#9ad7c9"/>
   <g stroke="#122444" stroke-width="4" stroke-linejoin="round">
    <path d="M279 205c-84 0-114 72-37 72h60" fill="none" stroke="#fa7550" stroke-width="8"/>
    <path d="M360 208c76 4 83 64-15 58" fill="none" stroke="#194ee9" stroke-width="8"/>
    <rect x="231" y="279" width="178" height="25" rx="8" fill="#fff"/>
    <rect x="266" y="222" width="108" height="62" rx="9" fill="#194ee9"/>
    <rect x="291" y="178" width="58" height="53" rx="6" fill="#fff"/>
    <circle cx="320" cy="252" r="16" fill="#e1edff"/><path d="M312 252h16"/>
   </g>
   <g class="sensor" stroke="#132448" stroke-width="4">
    <rect x="195" y="123" width="250" height="52" rx="14" fill="#ff8556"/>
    <rect x="212" y="87" width="216" height="124" rx="29" fill="#fff"/>
    <rect x="225" y="99" width="190" height="97" rx="21" fill="#122444"/>
    ${[278,362].map(x=>`<circle cx="${x}" cy="147" r="31" fill="#def9ef"/><g class="pupil"><circle cx="${x}" cy="147" r="16" fill="#142648"/><circle cx="${x-4}" cy="142" r="5" stroke="none" fill="#fff"/></g>`).join('')}
    <path d="M311 182q9 7 18 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
   </g>
   <g class="sun" stroke="#132448" stroke-width="3.4" stroke-linecap="round">
    ${seq(12,i=>'<path d="M494 43v-10" transform="rotate('+30*i+' 494 82)"/>')}
    <circle cx="494" cy="82" r="30" fill="#ffe266"/><path d="M485 77v4m18-4v4m-15 8q6 5 12 0" fill="none"/>
   </g>
   <text x="592" y="330" fill="#205359" text-anchor="end" font-family="Ink" font-size="30">follow the light!</text>`);
  const sun=el.querySelector('.sun'),head=el.querySelector('.sensor');
  const look=(x,y)=>{
   const a=Math.atan2(y-147,x-320);
   const v=Math.max(-1,Math.min(1,(x-320)/165));
   head.style.transform='rotate('+(v*-10)+'deg)';
   el.querySelectorAll('.pupil').forEach(p=>p.setAttribute('transform','translate('+Math.cos(a)*11+' '+Math.sin(a)*11+')'));
   sun.setAttribute('transform','translate('+(x-494)+' '+(y-82)+')');
  };
  look(501,90);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  el.onpointermove=e=>{
   const r=el.getBoundingClientRect();
   const x=(e.clientX-r.left)*640/r.width,y=(e.clientY-r.top)*360/r.height;
   look(Math.max(53,Math.min(587,x)),Math.max(52,Math.min(292,y)));
  };
  el.onpointerleave=()=>look(501,90);
 }
 function chat(el){
  el.querySelector('svg').outerHTML=panel('#dedfff','ft_irc.cpp',`
   <rect x="79" y="71" width="500" height="233" rx="13" fill="#a2abe9" stroke="#142549" stroke-width="3"/>
   <rect x="70" y="62" width="500" height="233" rx="13" fill="#132448" stroke="#142549" stroke-width="3"/>
   <path d="M70 105V75Q70 62 83 62H557Q570 62 570 75V105Z" fill="#fff" stroke="#142549" stroke-width="3"/>
   <circle cx="94" cy="84" r="6" fill="#fb825c"/><circle cx="115" cy="84" r="6" fill="#ffc744"/><circle cx="136" cy="84" r="6" fill="#23bd9b"/>
   <text x="320" y="91" fill="#122444" text-anchor="middle" font-size="19">#wolfsburg</text>
   <g font-size="22" fill="#fff"><text x="96" y="148"><tspan fill="#7beacb">&lt;daria&gt;</tspan> ping</text>
   <text x="96" y="186"><tspan fill="#ffc56b">&lt;server&gt;</tspan> pong</text>
   <text x="96" y="224"><tspan fill="#7beacb">&lt;daria&gt;</tspan> I prefer volleyball.</text>
   <text x="96" y="268" fill="#99bafa">&gt; _</text></g>`);
 }
 function terrain(el){
  const graph=el.querySelector('svg');
  graph.style.background='#ddeaff';
  graph.querySelectorAll('path').forEach(p=>{p.setAttribute('stroke',p.getAttribute('stroke')==='#0866c2'?'#215ceb':'#16347c')});
  graph.insertAdjacentHTML('beforeend','<text x="30" y="40" font-size="18" fill="#142549">heightmap.fdf</text><text x="601" y="325" font-family="Ink" font-size="32" fill="#194dcc" text-anchor="end" transform="rotate(-5 601 325)">just a bunch of ints</text>');
 }
 function blocks(el){
  const graph=el.querySelector('svg');
  graph.style.background='#ffead8';
  graph.insertAdjacentHTML('beforeend','<text x="30" y="40" font-size="18" fill="#132448">game.ts</text><text x="37" y="148" font-family="Ink" font-size="32" fill="#132448" transform="rotate(-7 37 148)">in sync?</text><path d="M155 140q45-45 133-55m-14-6 17 6-14 11" fill="none" stroke="#142549" stroke-width="3" stroke-linecap="round"/>');
 }
 if(document.readyState==='complete'||document.querySelector('#featured .tile'))setup();
 else window.addEventListener('DOMContentLoaded',setup,{once:true});
})();
