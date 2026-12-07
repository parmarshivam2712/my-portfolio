(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},H=document.documentElement;
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,G=window.gsap,ST=window.ScrollTrigger,A=!!(G&&ST&&!RM),lenis=null;
function ic(){try{if(window.lucide)lucide.createIcons()}catch(e){}}

/* skills accordion */
var S=[['Frontend',['HTML5','CSS3','SCSS','Bootstrap 5','JavaScript ES6+']],['Backend',['PHP','Node.js','REST APIs','AJAX','JSON']],['Databases',['MySQL','SQLite','MongoDB']],['Libraries',['Three.js','occt-import-js','Chart.js','FPDF','PhpSpreadsheet']],['Tools',['Git','VS Code','XAMPP','Figma','AI-assisted development']],['Design and UX',['Responsive design','Mobile-first development','Cross-browser compatibility','UI/UX implementation']]];
var sl=$('#sl');
if(sl){
  S.forEach(function(s,i){
    var d=document.createElement('div');
    d.innerHTML='<button type="button" aria-expanded="'+(i==0)+'" aria-controls="sp'+i+'">'+s[0]+'<span>'+s[1].length+' items</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button><div class="sp'+(i==0?' o':'')+'" id="sp'+i+'"><div><div class="ch">'+s[1].map(function(x){return'<span>'+x+'</span>'}).join('')+'</div></div></div>';
    sl.appendChild(d);
  });
  sl.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    var open=b.getAttribute('aria-expanded')=='true';
    $$('button',sl).forEach(function(x){x.setAttribute('aria-expanded','false');x.nextElementSibling.classList.remove('o')});
    if(!open){b.setAttribute('aria-expanded','true');b.nextElementSibling.classList.add('o')}
    if(A)setTimeout(function(){ST.refresh()},650);
  });
}
ic();

/* contact form + copy email */
var f=$('#f');
if(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();var ok=true;
    function chk(el,er,bad,msg){el.setAttribute('aria-invalid',bad);$(er).textContent=bad?msg:'';if(bad)ok=false}
    chk(f.n,'#en',f.n.value.trim().length<2,'Please enter your name.');
    chk(f.m,'#em',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.m.value.trim()),'Enter a valid email address.');
    chk(f.t,'#et',f.t.value.trim().length<10,'Write at least 10 characters.');
    if(!ok)return;
    $('#ok').textContent='Opening your email app with the message ready to send.';
    location.href='mailto:shivparmar2712@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+f.n.value.trim())+'&body='+encodeURIComponent(f.t.value.trim()+'\n\n'+f.n.value.trim()+'\n'+f.m.value.trim());
  });
}
var cp=$('#cp');
if(cp){
  cp.addEventListener('click',function(){
    var email='shivparmar2712@gmail.com',okEl=$('#ok');
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(email).then(function(){if(okEl)okEl.textContent='Email copied: '+email},function(){if(okEl)okEl.textContent='Email: '+email});
    }else if(okEl){okEl.textContent='Email: '+email}
  });
}

/* projects filter + deep-link target highlight (projects.html) */
var fltBtns=$$('[data-filter]'),cards=$$('[data-cat]'),hashTarget=location.hash?$(location.hash):null;
if(hashTarget&&hashTarget.classList.contains('pcard'))hashTarget.classList.add('is-target');
if(fltBtns.length&&cards.length){
  fltBtns.forEach(function(btn){
    btn.addEventListener('click',function(){
      var cat=btn.dataset.filter;
      fltBtns.forEach(function(b){var on=b===btn;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
      cards.forEach(function(c){c.classList.toggle('is-hidden',cat!=='all'&&c.dataset.cat!==cat)});
      if(A){
        var vis=cards.filter(function(c){return!c.classList.contains('is-hidden')});
        vis.forEach(function(c){
          G.set(c,{clearProps:'opacity,transform','--ln':1});
          G.set(c.children,{clearProps:'opacity,transform,clipPath'});
        });
        G.fromTo(vis,{opacity:0,y:18},{opacity:1,y:0,duration:.5,stagger:.06,ease:'expo.out',overwrite:'auto',clearProps:'transform'});
        ST.refresh();
      }
    });
  });
}

/* menu + clean routes + anchors */
var IS_HTTP=/^https?:$/.test(location.protocol),ROUTES=['about','skills','work','experience','education','contact'];
var curScript=document.currentScript||$('script[src*="assets/js/main.js"]'),BASE_PATH='/';
if(curScript&&curScript.src){try{BASE_PATH=new URL(curScript.src).pathname.replace(/assets\/js\/main\.js$/,'')}catch(e){}}
var isHome=!!$('#hero'),relPath=location.pathname.indexOf(BASE_PATH)===0?location.pathname.slice(BASE_PATH.length):location.pathname.replace(/^\//,'');
relPath=relPath.replace(/\/+$/,'');
if(IS_HTTP){
  if(relPath==='index.html')history.replaceState(null,'',BASE_PATH+location.hash);
  else if(relPath==='projects.html')history.replaceState(null,'',BASE_PATH+'projects'+location.hash);
}else{
  $$('a[href]').forEach(function(a){
    var h=a.getAttribute('href')||'';
    if(h==='./')a.setAttribute('href','index.html');
    else if(ROUTES.indexOf(h)!==-1)a.setAttribute('href',(isHome?'#':'index.html#')+h);
    else if(h==='projects'||h.indexOf('projects#')===0)a.setAttribute('href',h.replace(/^projects/,'projects.html'));
  });
}
var storedRoute='';
if(IS_HTTP&&isHome){try{storedRoute=sessionStorage.getItem('sp_route')||'';if(storedRoute)sessionStorage.removeItem('sp_route')}catch(e){}}
var initialRoute=isHome?(ROUTES.indexOf(relPath)!==-1?relPath:(ROUTES.indexOf(storedRoute)!==-1?storedRoute:(ROUTES.indexOf(location.hash.slice(1))!==-1?location.hash.slice(1):''))):'';
if(IS_HTTP&&isHome&&initialRoute&&relPath!==initialRoute)history.replaceState(null,'',BASE_PATH+initialRoute);
var routeReady=!initialRoute;

var mb=$('#mb'),mn=$('#mn');
function menu(o){
  if(!mb||!mn)return;
  H.classList.toggle('menu',o);
  mb.setAttribute('aria-expanded',o);
  mn.setAttribute('aria-hidden',!o);
  mb.textContent=o?'Close':'Menu';
  if(lenis){o?lenis.stop():lenis.start()}
}
if(mb&&mn){
  mb.onclick=function(){menu(!H.classList.contains('menu'))};
  addEventListener('keydown',function(e){if(e.key=='Escape'&&H.classList.contains('menu')){menu(false);mb.focus()}});
}
var routeTimer=null;
function scrollToTarget(el,pushRoute){
  var was=H.classList.contains('menu');menu(false);
  if(routeTimer)clearTimeout(routeTimer);
  routeReady=false;
  setTimeout(function(){
    if(el){
      lenis?lenis.scrollTo(el,{duration:1.35,easing:function(x){return 1-Math.pow(1-x,5)}}):el.scrollIntoView({behavior:RM?'auto':'smooth'});
    }else{
      lenis?lenis.scrollTo(0,{duration:1.4}):scrollTo({top:0,behavior:RM?'auto':'smooth'});
    }
    if(IS_HTTP&&isHome&&pushRoute!==undefined){
      var nextUrl=BASE_PATH+(pushRoute&&pushRoute!=='hero'?pushRoute:'');
      if(location.pathname!==nextUrl)history.pushState(null,'',nextUrl);
    }
    routeTimer=setTimeout(function(){routeReady=true},1450);
  },was?300:0);
}
$$('a[href]').forEach(function(a){
  var h=a.getAttribute('href')||'';
  if(!h||/^(https?:|mailto:|tel:)/.test(h))return;
  if(h.charAt(0)==='#'){
    a.addEventListener('click',function(e){
      var t=$(h);if(!t)return;
      e.preventDefault();
      scrollToTarget(t,h==='#hero'?'':h.slice(1));
    });
  }else if(isHome&&(h==='./'||ROUTES.indexOf(h)!==-1)){
    a.addEventListener('click',function(e){
      var targetId=h==='./'?'hero':h,t=$('#'+targetId);
      if(!t)return;
      e.preventDefault();
      scrollToTarget(h==='./'?null:t,h==='./'?'':h);
    });
  }else if(!isHome&&h==='projects'){
    a.addEventListener('click',function(e){e.preventDefault();scrollToTarget(null)});
  }
});
if(IS_HTTP&&isHome){
  addEventListener('popstate',function(){
    var p=location.pathname.indexOf(BASE_PATH)===0?location.pathname.slice(BASE_PATH.length):'';
    p=p.replace(/\/+$/,'');
    var t=ROUTES.indexOf(p)!==-1?$('#'+p):null;
    routeReady=false;
    scrollToTarget(t);
    setTimeout(function(){routeReady=true},700);
  });
}
var topBtn=$('#top');
if(topBtn){topBtn.onclick=function(){scrollToTarget(null,isHome?'':undefined)}}

/* story step interaction */
var scr=$$('.scr'),st=$$('.st'),tabs=$$('.st-tabs button'),cur=1,storyST=null,step=null;
if(scr.length&&st.length){
  var showStaticStep=function(i){
    if(i==cur)return;cur=i;
    st.forEach(function(s,k){s.classList.toggle('on',k==i)});
    tabs.forEach(function(b,k){b.classList.toggle('on',k==i)});
    scr.forEach(function(x,k){x.classList.toggle('on',k==i)});
  };
  var goStep=function(i){
    if(storyST&&window.innerWidth>900){
      var target=storyST.start+((i+0.15)/4)*(storyST.end-storyST.start);
      lenis?lenis.scrollTo(target,{duration:1}):scrollTo({top:target,behavior:RM?'auto':'smooth'});
    }else if(A&&typeof step==='function'){step(i)}else{showStaticStep(i)}
  };
  st.forEach(function(el){
    el.addEventListener('click',function(){goStep(+el.dataset.step)});
    el.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();goStep(+el.dataset.step)}});
  });
  tabs.forEach(function(b){b.addEventListener('click',function(){goStep(+b.dataset.step)})});
}

/* nav contrast & scrolled state fallback when GSAP/reduced-motion is inactive */
var nav=$('#nav'),pre=$('#pre');
if(pre&&initialRoute){pre.remove();pre=null}
if(!A){
  if(pre)pre.remove();
  var updateNavNoGS=function(){
    var y=scrollY||pageYOffset;
    if(nav)nav.classList.toggle('sc',y>36);
    $$('section[data-bg]').forEach(function(s){
      var r=s.getBoundingClientRect();
      if(r.top<=52&&r.bottom>52){if(nav)nav.style.color=s.dataset.fg;H.style.setProperty('--nav-bg',s.dataset.bg)}
    });
  };
  addEventListener('scroll',updateNavNoGS,{passive:true});updateNavNoGS();
  if(initialRoute){var initEl=$('#'+initialRoute);if(initEl)initEl.scrollIntoView({behavior:'auto'})}
  return;
}

/* motion */
H.classList.add('gs');G.registerPlugin(ST);
function words(el,cls){if(!el)return;var t=el.textContent;el.setAttribute('aria-label',t);el.innerHTML=t.split(' ').map(function(w){return'<span class="'+cls+'" aria-hidden="true"><i>'+w+'</i></span>'}).join(' ')}
function chars(el){if(!el)return;var t=el.textContent;el.innerHTML=t.split('').map(function(c){return'<span class="cx" aria-hidden="true"><i>'+c+'</i></span>'}).join('')}
if(window.Lenis){lenis=new Lenis({lerp:.09});lenis.on('scroll',ST.update);G.ticker.add(function(t){lenis.raf(t*1000)});G.ticker.lagSmoothing(0);if(pre)lenis.stop()}

$$('[data-c]').forEach(chars);
$$('[data-split]').forEach(function(e){words(e,'sw')});
var scrubEl=$('[data-scrub]');if(scrubEl)words(scrubEl,'sw');

if($('.hn .cx i'))G.set('.hn .cx i',{yPercent:118});
if($('.ph .m'))G.set('.ph .m',{clipPath:'inset(100% 0 0 0)'});
if($('.ph img'))G.set('.ph img',{scale:1.35});
if($('.hm>*'))G.set('.hm>*',{opacity:0,y:24});
if(nav&&pre)G.set('#nav',{yPercent:-100});
if($('[data-split] .sw i'))G.set('[data-split] .sw i',{yPercent:110});
if($('[data-scrub] .sw i'))G.set('[data-scrub] .sw i',{opacity:.16});

if($('.pg-back'))G.set('.pg-back, .pg-head-row',{opacity:0,y:20});

function intro(){
  var tl=G.timeline({defaults:{ease:'expo.out'}});
  if($('.hn .cx i'))tl.to('.hn .cx i',{yPercent:0,duration:1.3,stagger:.04},0);
  if($('.ph .m'))tl.fromTo('.ph .m',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.4,ease:'expo.inOut'},.08);
  if($('.ph img'))tl.to('.ph img',{scale:1,duration:1.8},.08);
  if($('.hm>*'))tl.to('.hm>*',{opacity:1,y:0,duration:1,stagger:.08},.55);
  if($('.pg-back'))tl.to('.pg-back, .pg-head-row',{opacity:1,y:0,duration:.9,stagger:.1},.15);
  if(nav)tl.to('#nav',{yPercent:0,duration:1},pre?.65:0);
  tl.add(function(){if(!H.classList.contains('menu'))lenis&&lenis.start();ST.sort();ST.refresh()},pre?.85:.2);
}

if(pre){
  var pl=G.timeline({onComplete:function(){pre.remove();intro()}});
  pl.to('#pre i',{scaleX:1,duration:.75,ease:'power2.inOut'}).to('#pre b',{yPercent:-12,opacity:0,duration:.35,ease:'power2.in'},'+=.05').to(pre,{clipPath:'inset(0 0 100% 0)',duration:.8,ease:'expo.inOut'},'-=.2');
  setTimeout(function(){if(pre.parentNode){pl.progress(1)}},3500);
}else{
  intro();
}

/* hero scroll */
if($('#hero')){
  if($('.hn>span:nth-child(1)'))G.to('.hn>span:nth-child(1)',{xPercent:-6,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  if($('.hn>span:nth-child(2)'))G.to('.hn>span:nth-child(2)',{xPercent:5,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  if($('.ph img'))G.to('.ph img',{yPercent:9,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  if($('.ph'))G.to('.ph',{yPercent:-8,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
}

/* headings */
$$('[data-split]').forEach(function(h){G.to($$('.sw i',h),{yPercent:0,duration:1.15,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%',once:true}})});

/* about */
if(scrubEl)G.to($$('[data-scrub] .sw i'),{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'[data-scrub]',start:'top 80%',end:'bottom 45%',scrub:true}});
if($('#pa')){
  G.fromTo('#pa',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.4,ease:'expo.inOut',scrollTrigger:{trigger:'#pa',start:'top 84%',once:true}});
  G.fromTo('#pa img',{scale:1.25},{scale:1,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:'#pa',start:'top 84%',once:true}});
  G.to('#pa img',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'#pa',start:'top bottom',end:'bottom top',scrub:true}});
}

/* story (created before downstream triggers so pin-spacing is measured first) */
if($('#story')&&scr.length&&st.length){
  var enter=[
    function(){G.from('.dz',{scale:.95,duration:.8,ease:'expo.out',overwrite:'auto'});G.from('.fm span',{y:12,opacity:0,stagger:.07,duration:.6,overwrite:'auto'})},
    function(){G.fromTo('.dim',{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:1.2,stagger:.12,ease:'power2.inOut',overwrite:'auto'});G.from('.vv svg',{y:20,scale:.96,duration:1,ease:'expo.out',overwrite:'auto'});G.from('.sd>div',{x:16,opacity:0,stagger:.08,duration:.7,delay:.15,overwrite:'auto'})},
    function(){G.from('.pr .mt span',{y:14,opacity:0,stagger:.07,duration:.7,overwrite:'auto'});G.from('.pr>div:not(.mt)',{opacity:0,x:-14,stagger:.08,duration:.7,delay:.15,overwrite:'auto'});G.from('.tt .sk',{scaleX:0,transformOrigin:'right',duration:.85,delay:.35,ease:'expo.out',overwrite:'auto'})},
    function(){G.from('.bars i',{scaleY:0,stagger:.06,duration:.85,ease:'expo.out',overwrite:'auto'});G.from('.ad li',{x:-12,opacity:0,stagger:.07,duration:.6,overwrite:'auto'});G.from('.tg span',{y:8,opacity:0,stagger:.07,duration:.5,delay:.35,overwrite:'auto'})}
  ];
  step=function(i,first){
    if(i==cur&&!first)return;
    var o=scr[cur];cur=i;
    st.forEach(function(s,k){s.classList.toggle('on',k==i)});
    tabs.forEach(function(b,k){b.classList.toggle('on',k==i)});
    if(window.innerWidth<=900){scr.forEach(function(x,k){x.classList.toggle('on',k==i);G.set(x,{clearProps:'all'})});enter[i]();return}
    if(o&&o!==scr[i]){G.to(o,{opacity:0,y:-16,duration:.35,ease:'power2.in',onComplete:function(){o.classList.remove('on');G.set(o,{clearProps:'all'})}})}
    var n=scr[i];n.classList.add('on');G.fromTo(n,{opacity:0,y:22},{opacity:1,y:0,duration:.65,ease:'expo.out',delay:.2,overwrite:true});enter[i]();
  };
  var mm=G.matchMedia();
  mm.add('(min-width:901px)',function(){
    var s=$('#story');s.classList.add('pinned');scr.forEach(function(x){x.classList.remove('on')});cur=-1;step(0,true);
    storyST=ST.create({trigger:s,start:'top top',end:'+=280%',pin:true,refreshPriority:10,onUpdate:function(self){step(Math.min(3,Math.floor(self.progress*4)))}});
    G.to('#story .bgw',{xPercent:-12,ease:'none',scrollTrigger:{trigger:s,start:'top top',end:'+=280%',scrub:true,refreshPriority:9}});
    return function(){storyST=null;s.classList.remove('pinned');scr.forEach(function(x,k){x.classList.toggle('on',k==cur);G.set(x,{clearProps:'all'})});st.forEach(function(x,k){x.classList.toggle('on',k==cur)});tabs.forEach(function(b,k){b.classList.toggle('on',k==cur)})};
  });
}

/* featured project 2 */
if($('#f2'))G.fromTo('#f2',{clipPath:'inset(14% 0 0 0 round 16px)',y:50},{clipPath:'inset(0% 0 0 0 round 16px)',y:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'#f2',start:'top 86%',once:true}});
if($('.pj2 .bgw'))G.to('.pj2 .bgw',{xPercent:10,ease:'none',scrollTrigger:{trigger:'.pj2',start:'top bottom',end:'bottom top',scrub:true}});

/* timeline */
if($('#tln')&&$('#tl'))G.fromTo('#tln',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl',start:'top 70%',end:'bottom 70%',scrub:true}});
$$('#tl article').forEach(function(a){G.fromTo(a.children,{clipPath:'inset(0 0 100% 0)',y:24},{clipPath:'inset(0 0 -10% 0)',y:0,duration:1.1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:a,start:'top 84%',once:true}})});

/* rows + education + project cards */
$$('.rw').forEach(function(r){G.fromTo(r,{'--ln':0},{'--ln':1,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:r,start:'top 86%',once:true}});G.from(r.children,{y:32,opacity:0,duration:1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:r,start:'top 84%',once:true}})});
$$('.ed article').forEach(function(a){G.from(a.querySelector('b'),{yPercent:26,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:a,start:'top 86%',once:true}})});
$$('.pcard').forEach(function(c){
  if(c===hashTarget)return;
  G.fromTo(c,{'--ln':0},{'--ln':1,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 88%',once:true}});
  if(c.children[0])G.from(c.children[0],{y:30,opacity:0,duration:1.05,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 86%',once:true}});
  var fr=c.querySelector('.pcard-frame');
  if(fr){
    G.fromTo(fr,{clipPath:'inset(14% 0 0 0 round 16px)',y:44},{clipPath:'inset(0% 0 0 0 round 16px)',y:0,duration:1.25,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 86%',once:true}});
    G.to(fr,{yPercent:-4,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:true}});
  }
});

/* contact */
if($('#contact form'))G.from('#contact form>*',{opacity:0,y:24,stagger:.08,duration:.9,ease:'expo.out',scrollTrigger:{trigger:'#contact form',start:'top 86%',once:true}});
if($('.cl'))G.from('.cl a',{clipPath:'inset(0 0 100% 0)',y:18,stagger:.1,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.cl',start:'top 88%',once:true}});

/* section background + nav coordination (lowest priority so pin-spacing is already applied) */
var body=document.body,firstSec=$('section[data-bg]');
if(firstSec&&nav){nav.style.color=firstSec.dataset.fg;H.style.setProperty('--nav-bg',firstSec.dataset.bg)}
$$('section[data-bg]').forEach(function(s){
  ST.create({trigger:s,start:'top 68%',end:'bottom 68%',refreshPriority:-10,onToggle:function(x){
    if(x.isActive){
      G.to(body,{backgroundColor:s.dataset.bg,color:s.dataset.fg,duration:.75,ease:'power2.inOut',overwrite:true});
      if(nav)nav.style.color=s.dataset.fg;
      H.style.setProperty('--nav-bg',s.dataset.bg);
    }
  }});
});
$$('section[id]').forEach(function(s){
  ST.create({trigger:s,start:'top 45%',end:'bottom 45%',refreshPriority:-10,onToggle:function(x){
    if(x.isActive){
      $$('nav ul a').forEach(function(a){var href=a.getAttribute('href')||'';if(href==='./'||href==='#hero'||href.charAt(0)==='#'||ROUTES.indexOf(href)!==-1)a.classList.toggle('on',href===s.id||href==='#'+s.id)});
      if(IS_HTTP&&isHome&&routeReady&&(s.id==='hero'||ROUTES.indexOf(s.id)!==-1)){
        var nextUrl=BASE_PATH+(s.id==='hero'?'':s.id);
        if(location.pathname!==nextUrl)history.replaceState(null,'',nextUrl);
      }
    }
  }});
});
var last=0;
if(nav){
  ST.create({start:0,end:'max',refreshPriority:-10,onUpdate:function(s){var y=s.scroll();nav.classList.toggle('sc',y>36);nav.classList.toggle('h',y>last&&y>240&&!H.classList.contains('menu'));last=y}});
}

ST.sort();addEventListener('load',function(){
  ST.sort();ST.refresh();
  if(initialRoute){
    var initSec=$('#'+initialRoute);
    if(initSec){
      setTimeout(function(){
        lenis?lenis.scrollTo(initSec,{duration:1.1}):initSec.scrollIntoView({behavior:RM?'auto':'smooth'});
        setTimeout(function(){routeReady=true},650);
      },80);
    }else{routeReady=true}
  }
  if(hashTarget&&hashTarget.classList.contains('pcard')){
    setTimeout(function(){
      lenis?lenis.scrollTo(hashTarget,{offset:-96,duration:1.1}):hashTarget.scrollIntoView({behavior:RM?'auto':'smooth'});
      if(IS_HTTP&&location.hash)history.replaceState(null,'',BASE_PATH+'projects');
    },80);
  }
});
})();
