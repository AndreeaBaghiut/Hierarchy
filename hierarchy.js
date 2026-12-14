(function(){
  var d=document.documentElement,b=document.body,th=document.getElementById('theme'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var s=null;try{s=localStorage.getItem('theme')}catch(e){}
  function theme(t){d.setAttribute('data-theme',t);th.setAttribute('aria-pressed',t==='dark');try{localStorage.setItem('theme',t)}catch(e){}}
  theme(s||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
  th.addEventListener('click',function(){theme(d.getAttribute('data-theme')==='dark'?'light':'dark')});
  var nav=document.querySelector('.nav'),navToggle=document.getElementById('nav-toggle'),navLinks=document.getElementById('nav-links');
  function setNavOpen(open){nav.classList.toggle('nav-open',open);navToggle.setAttribute('aria-expanded',open)}
  navToggle.addEventListener('click',function(){setNavOpen(navToggle.getAttribute('aria-expanded')!=='true')});
  navToggle.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.repeat){e.preventDefault();navToggle.click()}});
  navLinks.addEventListener('click',function(e){if(e.target.closest('a'))setNavOpen(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&navToggle.getAttribute('aria-expanded')==='true'){setNavOpen(false);navToggle.focus()}});
  var navItems=navLinks.querySelectorAll('a'),sections=document.querySelectorAll('main .sec');
  function updateNav(){var current=sections[0].id;sections.forEach(function(section){if(section.getBoundingClientRect().top<=innerHeight*.35)current=section.id});navItems.forEach(function(link){if(link.hash==='#'+current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}
  window.addEventListener('scroll',updateNav,{passive:true});window.addEventListener('resize',updateNav);updateNav();
  /* dithered pixel art */
  var M=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  function bay(x,y){return (M[(y&3)*4+(x&3)]+.5)/16}
  function hs(x,y){var h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)}
  function nz(x,y){var xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return hs(xi,yi)*(1-u)*(1-v)+hs(xi+1,yi)*u*(1-v)+hs(xi,yi+1)*(1-u)*v+hs(xi+1,yi+1)*u*v}
  function fbm(x,y){return nz(x,y)*.55+nz(x*2,y*2)*.3+nz(x*4,y*4)*.15}
  function put(cv,w,h,fn){cv.width=w;cv.height=h;var c=cv.getContext('2d'),im=c.createImageData(w,h);
    for(var j=0;j<h;j++)for(var i=0;i<w;i++){var p=fn(i,j,w,h),o=(j*w+i)*4;im.data[o]=p[0];im.data[o+1]=p[1];im.data[o+2]=p[2];im.data[o+3]=255}
    c.putImageData(im,0,0)}
  function tin(x,y){var hf=(y-.1)*.5/.78;return hf>=0&&y<=.88&&Math.abs(x-.5)<=hf*.52}
  function backdrop(i,j,w,h){
    var x=(i+.5)/w,y=(j+.5)/h,bd=bay(i,j),n=fbm(x*4+1.3,y*3.2+.7);
    if(n+bd*.22>.8)return[255,111,142];
    if(n+bd*.22>.64)return bd<.5?[255,162,77]:[255,111,142];
    return bd<y*.9?[124,140,232]:[150,160,240]}
  function scene(i,j,w,h){
    var x=(i+.5)/w,y=(j+.5)/h,bd=bay(i,j);
    if(tin(x,y)){
      var e=!tin((i-1+.5)/w,y)||!tin((i+1.5)/w,y)||!tin(x,(j-1+.5)/h)||!tin(x,(j+1.5)/h);
      if(e)return[17,17,17];
      var t=(y-.1)/.78;if(t<.3)return bd<(.3-t)*2.5+.3?[255,214,77]:[255,166,43];
      var l=x<.5?.62:.3;return bd<l-t*.25?[245,233,214]:[216,164,127]}
    return backdrop(i,j,w,h)}
  function tri(i,j,w,h){
    var x=(i+.5)/w,y=(j+.5)/h,bd=bay(i,j);
    function ins(a,b){return Math.abs(a-.5)<=b*.5&&b<=1}
    var yi=(j+.5)/h,ok=ins(x,yi);if(!ok)return[0,0,0,0];
    var edge=!ins((i-1+.5)/w,yi)||!ins((i+1.5)/w,yi)||j>=h-1;
    if(edge)return[17,17,17];
    if(y<.3)return bd<.65-y?[255,214,77]:[255,166,43];
    return bd<.7-(y-.3)*.6?[183,156,255]:[227,214,255]}
  function drawTri(){var cv=document.getElementById('tri-px');var w=72,h=64;cv.width=w;cv.height=h;var c=cv.getContext('2d'),im=c.createImageData(w,h);
    for(var j=0;j<h;j++)for(var i=0;i<w;i++){var p=tri(i,j,w,h),o=(j*w+i)*4;im.data[o]=p[0];im.data[o+1]=p[1];im.data[o+2]=p[2];im.data[o+3]=p[3]===0?0:255}c.putImageData(im,0,0)}
  var hp=document.getElementById('hero-px'),steps=[18,30,48,80,150],timer=null;
  function res(k){var w=steps[k];put(hp,w,Math.round(w*.6875),scene)}
  function play(){clearTimeout(timer);if(still){res(4);return}var k=0;(function nx(){res(k);if(k<4){k++;timer=setTimeout(nx,170)}})()}
  function unpix(){if(still)return;clearTimeout(timer);res(4)}
  play();drawTri();
  var fpCanvas=document.getElementById('footer-px'),ft=fpCanvas.parentNode,ftTimer=null;
  function drawFooter(){var r=ft.getBoundingClientRect();put(fpCanvas,Math.max(1,Math.ceil(r.width/8)),Math.max(1,Math.ceil(r.height/8)),backdrop)}
  function resizeFooter(){clearTimeout(ftTimer);ftTimer=setTimeout(drawFooter,100)}
  drawFooter();window.addEventListener('resize',resizeFooter);
  var hw=document.getElementById('hw');hw.addEventListener('mouseenter',play);hw.addEventListener('mouseleave',unpix);hw.addEventListener('pointerdown',function(e){if(e.pointerType==='touch')play()});
  /* toggles */
  var modes=[['a1','same'],['a2','flip'],['a3','flat']],cur='',triButton=document.getElementById('tri'),restore=document.getElementById('restore-order');
  function sheets(off){Array.prototype.forEach.call(document.styleSheets,function(x){try{x.disabled=off}catch(e){}})}
  function setMode(m,anchor){
    var rows=document.querySelector('.rows');
    anchor=anchor||rows;
    var anchorTop=anchor.getBoundingClientRect().top;
    cur=m;
    restore.hidden=!m;
    triButton.setAttribute('aria-pressed',m==='flip');
    b.classList.toggle('same',m==='same');b.classList.toggle('flip',m==='flip');
    sheets(m==='flat');
    modes.forEach(function(p){var el=document.getElementById(p[0]),on=p[1]===m;el.setAttribute('aria-checked',on);el.textContent=m==='flat'?(on?'\u2611':'\u2610'):''});
    var scrollBehavior=d.style.scrollBehavior,scrollOffset=anchor.getBoundingClientRect().top-anchorTop;
    if(scrollOffset){d.style.scrollBehavior='auto';window.scrollBy(0,scrollOffset);d.style.scrollBehavior=scrollBehavior}
  }
  modes.forEach(function(p){document.getElementById(p[0]).addEventListener('click',function(){setMode(cur===p[1]?'':p[1])})});
  restore.addEventListener('click',function(){setMode('')});
  triButton.addEventListener('click',function(){setMode(cur==='flip'?'':'flip',triButton)});
  triButton.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();setMode(cur==='flip'?'':'flip',triButton)}});
  document.querySelectorAll('.bar u').forEach(function(control){
    var win=control.closest('.win');
    function setExpanded(expanded){
      win.classList.toggle('is-expanded',expanded);
      control.setAttribute('aria-expanded',expanded);
      control.setAttribute('aria-label',expanded?'Restore window':'Expand window');
    }
    function toggleExpanded(e){
      if(e)e.stopPropagation();
      var expanded=!win.classList.contains('is-expanded');
      document.querySelectorAll('.win.is-expanded').forEach(function(open){
        if(open!==win){open.classList.remove('is-expanded');var button=open.querySelector(':scope > .bar > u');if(button){button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Expand window')}}
      });
      setExpanded(expanded);
    }
    control.setAttribute('role','button');control.setAttribute('tabindex','0');control.setAttribute('aria-expanded','false');control.setAttribute('aria-label','Expand window');
    control.addEventListener('click',toggleExpanded);
    control.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();toggleExpanded(e)}});
  });
  var sc=document.getElementById('sc'),demo=document.getElementById('demo'),scValue=document.getElementById('sc-value');
  function setSc(){demo.style.setProperty('--sc',sc.value);scValue.value=sc.value<34?'whisper':sc.value<67?'balanced':'shout'}
  sc.addEventListener('input',setSc);setSc();
  var ul=document.getElementById('pins'),ni=document.getElementById('ni'),notes=[];
  try{notes=JSON.parse(localStorage.getItem('notes')||'[]');if(!Array.isArray(notes))notes=[]}catch(e){notes=[]}
  function save(){try{localStorage.setItem('notes',JSON.stringify(notes))}catch(e){}}
  function draw(){
    ul.textContent='';
    notes.forEach(function(t,i){
      var li=document.createElement('li'),sp=document.createElement('span'),x=document.createElement('button');
      sp.textContent=t;x.type='button';x.textContent='×';x.setAttribute('aria-label','Remove note');
      x.addEventListener('click',function(){notes.splice(i,1);save();draw()});
      li.appendChild(sp);li.appendChild(x);ul.appendChild(li);
    });
  }
  draw();
  document.getElementById('nf').addEventListener('submit',function(e){
    e.preventDefault();var v=ni.value.trim().slice(0,200);
    if(!v){ni.focus();return}
    notes.unshift(v);notes=notes.slice(0,20);save();draw();ni.value='';
  });
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(i){if(i.isIntersecting){i.target.classList.add('in');io.unobserve(i.target)}})},{threshold:.06});els.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in');io.observe(el)})}
  else els.forEach(function(el){el.classList.add('in')});
  var progress=document.getElementById('reading-progress');
  function updateProgress(){var max=d.scrollHeight-innerHeight,value=max>0?Math.round(window.scrollY/max*100):100;progress.style.setProperty('--progress',value+'%');progress.setAttribute('aria-valuenow',value)}
  window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
  document.documentElement.classList.add('js');
})();
