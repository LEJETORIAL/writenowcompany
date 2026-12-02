document.body.classList.remove('no-js');
document.querySelectorAll('template[data-inactive]').forEach(template=>template.replaceWith(template.content));
const siteData=JSON.parse(document.getElementById('siteData').textContent);
const publishedProjectRoutes=new Set(siteData.projectRoutes);
const publishedPostRoutes=new Set(siteData.postRoutes);

function plainLinkClick(event){
  return !event.defaultPrevented&&event.button===0&&!event.metaKey&&!event.altKey&&!event.ctrlKey&&!event.shiftKey;
}

const COPY={
  heroFooter:'©2021 - 2026 WRITE NOW COMPANY',
  siteFooter:'©2021 - 2026 WRITE NOW COMPANY',
  contactEmail:'leboratorial@gmail.com',
  instagramHandle:'@write_now_company',
  instagramUrl:'https://instagram.com/write_now_company',
  mailSubject:'WRITE NOW COMPANY - Project inquiry'
};
function applyCopy(){
  const hero=document.getElementById('heroFooterLine');
  if(hero) hero.textContent=COPY.heroFooter;
  const site=document.getElementById('siteFooterLine');
  if(site) site.textContent=COPY.siteFooter;
  const em=document.getElementById('contactEmailLink');
  if(em){em.textContent=COPY.contactEmail;em.setAttribute('href',`mailto:${COPY.contactEmail}`);}
  const ig=document.getElementById('instagramLink');
  if(ig){ig.textContent=COPY.instagramHandle;ig.setAttribute('href',COPY.instagramUrl);}
}
if(window.gsap&&window.TextPlugin){
  window.gsap.registerPlugin(window.TextPlugin);
}
applyCopy();
const cur=document.getElementById('cur'),cRing=document.getElementById('curRing');
let mx=0,my=0,rx=0,ry=0;
const coarsePointer=(function(){
  try{return window.matchMedia&&window.matchMedia('(pointer: coarse)').matches;}catch(e){return false;}
})();
function setCursorPos(x,y){
  mx=x;my=y;
  cur.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`;
}
document.addEventListener('mousemove',e=>{setCursorPos(e.clientX,e.clientY);});
document.addEventListener('pointermove',e=>{
  if(e.pointerType!=='touch') return;
  setCursorPos(e.clientX,e.clientY);
  cur.classList.add('h');
});
document.addEventListener('touchstart',e=>{
  const t=e.touches&&e.touches[0];
  if(!t) return;
  setCursorPos(t.clientX,t.clientY);
  cur.classList.add('h');
},{passive:true});
document.addEventListener('touchend',()=>{if(coarsePointer) cur.classList.remove('h');},{passive:true});
(function tick(){
  rx+=(mx-rx)*.12;ry+=(my-ry)*.12;
  cRing.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;
  requestAnimationFrame(tick);
})();
document.addEventListener('mouseover',e=>{const t=e.target.closest('a,button,.wk-item,.w2-row,.w2-dot,.w2-back,.w2-still,.project-card,.project-dot,.project-detail-back,.col-row,.f-btn,.wk-add-btn,.btn-primary,.wk-play-btn,.about-folder-tile,.services-phone-wrap,.about-scatter-stone-wrap,.col-detail-close');if(t){cur.classList.add('h');cRing.classList.add('h');}else{cur.classList.remove('h');cRing.classList.remove('h');}});
const heroSplashEl=document.getElementById('heroSplash');
const initialPageName=document.body.dataset.page;
const heroVisible=!!heroSplashEl&&!heroSplashEl.classList.contains('hero-splash--hidden')&&heroSplashEl.getAttribute('aria-hidden')!=='true';
document.body.classList.toggle('home-clean-chrome',initialPageName==='home');
document.body.classList.toggle('js-hero-lock',initialPageName==='home'&&heroVisible);
function syncAboutMobileDissolve(){
  const aboutActive=!!document.querySelector('#page-about.page.active');
  const mq=window.matchMedia?window.matchMedia('(max-width:900px)'):{matches:window.innerWidth<=900};
  const immersive=document.body.classList.contains('nav-immersive-chrome');
  document.body.classList.toggle('about-mobile-dissolve',aboutActive&&mq.matches&&immersive);
}
syncAboutMobileDissolve();
let heroSplashDismissed=false;
function dismissHeroSplash(){
  if(!heroSplashEl||heroSplashEl.classList.contains('hero-splash--hidden')) return;
  heroSplashEl.classList.add('hero-splash--hidden');
  heroSplashEl.setAttribute('aria-hidden','true');
  document.body.classList.remove('js-hero-lock');
}
function updateNavSharedIndicator(pageName){
  const indicator=document.getElementById('navSharedIndicator');
  const nav=document.querySelector('.nav-links');
  if(!indicator||!nav) return;
  const target=pageName?nav.querySelector('a[data-page="'+pageName+'"]'):nav.querySelector('a.active');
  if(!target){indicator.style.width='0px';return;}
  const navRect=nav.getBoundingClientRect();
  const tRect=target.getBoundingClientRect();
  indicator.style.width=tRect.width+'px';
  indicator.style.transform='translateX('+(tRect.left-navRect.left)+'px)';
}
function closeMobileNav(){
  const navEl=document.querySelector('nav');
  const btn=document.getElementById('navToggleBtn');
  if(navEl) navEl.classList.remove('nav-open');
  if(btn){
    btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-label','메뉴 열기');
  }
}
function toggleMobileNav(){
  const navEl=document.querySelector('nav');
  const btn=document.getElementById('navToggleBtn');
  if(!navEl||!btn) return;
  const next=!navEl.classList.contains('nav-open');
  navEl.classList.toggle('nav-open',next);
  btn.setAttribute('aria-expanded',next?'true':'false');
  btn.setAttribute('aria-label',next?'메뉴 닫기':'메뉴 열기');
}
window.initAboutWorkReelHeadingReveal=function(){
  if(!document.body.classList.contains('about-with-work')) return;
  const el=document.querySelector('#page-work .about-work-reel-heading');
  if(!el) return;
  if(el._aboutReelIo) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    el.classList.add('is-revealed');
    return;
  }
  el.classList.remove('is-revealed');
  if(!('IntersectionObserver' in window)){
    el.classList.add('is-revealed');
    return;
  }
  el._aboutReelIo=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        requestAnimationFrame(function(){ el.classList.add('is-revealed'); });
        if(el._aboutReelIo){
          try{ el._aboutReelIo.disconnect(); }catch(e){}
        }
        el._aboutReelIo=null;
      }
    });
  },{threshold:[0,0.1,0.18],rootMargin:'0px 0px -6% 0px'});
  el._aboutReelIo.observe(el);
};
window.resetAboutWorkReelHeadingReveal=function(){
  const el=document.querySelector('#page-work .about-work-reel-heading');
  if(!el) return;
  if(el._aboutReelIo){
    try{ el._aboutReelIo.disconnect(); }catch(e){}
  }
  el._aboutReelIo=null;
  el.classList.remove('is-revealed');
};
window.resetServicesDocReveal=function(){
  const root=document.getElementById('page-services');
  if(!root) return;
  if(typeof window.stopServicesCosmic==='function') window.stopServicesCosmic();
  root.scrollTop=0;
  root.querySelectorAll('.services-doc__pane').forEach(el=>{el.scrollTop=0;});
  root.querySelectorAll('.services-doc__reveal').forEach(el=>{el.classList.remove('is-inview');});
  if(root._servicesDocIo){
    try{root._servicesDocIo.disconnect();}catch(e){}
    root._servicesDocIo=null;
  }
};
function runPageHooks(n){
  document.body.classList.toggle('about-with-work', n==='about');
  document.body.classList.toggle('services-page-lock', n==='services');
  document.body.classList.toggle('services-mobile-nav-solid', n==='services');
  if(n!=='services'&&typeof window.resetServicesDocReveal==='function') window.resetServicesDocReveal();
  if(n!=='about'&&typeof window.resetAboutWorkReelHeadingReveal==='function') window.resetAboutWorkReelHeadingReveal();
  if(n!=='about'&&typeof window.resetAboutMobileSequence==='function') window.resetAboutMobileSequence();
  if(n!=='about') syncAboutWorkReel();
  if(typeof window.resetAboutWorkServiceReveal==='function') window.resetAboutWorkServiceReveal();
  if(n!=='about'&&typeof window.resetAboutScatterReveal==='function') window.resetAboutScatterReveal();
  if(n==='about'){
    if(typeof window.initAboutMobileSequence==='function') window.initAboutMobileSequence();
    if(typeof window.resetAboutFolderStack==='function') window.resetAboutFolderStack();
    if(typeof window.startAboutIntro==='function') window.startAboutIntro();
    window.setTimeout(function(){
      if(typeof window.initAboutRevealFromHook==='function') window.initAboutRevealFromHook();
      if(typeof window.initAboutWorkReelHeadingReveal==='function') window.initAboutWorkReelHeadingReveal();
    },360);
  }else if(typeof window.stopAboutIntro==='function'){
    window.stopAboutIntro();
  }
  if(n==='services'){
    const servicesPage=document.getElementById('page-services');
    if(servicesPage){
      servicesPage.scrollTop=0;
      servicesPage.querySelectorAll('.services-doc__pane').forEach(el=>{el.scrollTop=0;});
    }
    if(typeof window.stopServicesCosmic==='function') window.stopServicesCosmic();
  }
  window.requestAnimationFrame(()=>{
    if(n==='about'&&typeof window.initAboutWorkServiceReveal==='function') window.initAboutWorkServiceReveal();
    if(n==='typing') initTyping();
  });
}
window.addEventListener('resize',()=>updateNavSharedIndicator());
window.addEventListener('load',()=>updateNavSharedIndicator());
window.addEventListener('resize',()=>syncAboutWorkReel());
window.addEventListener('resize',()=>{
  if(window.innerWidth>560) closeMobileNav();
  syncAboutMobileDissolve();
});
document.getElementById('navToggleBtn')?.addEventListener('click',toggleMobileNav);
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',closeMobileNav));
document.addEventListener('click',e=>{
  const navEl=document.querySelector('nav');
  if(!navEl||!navEl.classList.contains('nav-open')) return;
  if(e.target&&e.target.closest('nav')) return;
  closeMobileNav();
});
function goHeroPage(){if(initialPageName!=='home') location.assign(sitePaths.home);}
function linkServiceAboutTargets(){
  const activateOnKey=function(el,handler){
    el.addEventListener('keydown',function(ev){
      if(ev.key==='Enter'||ev.key===' '){
        ev.preventDefault();
        handler();
      }
    });
  };

  const goToServicePhone=function(){
    location.assign(sitePaths.services+'#servicesPhoneLink');
  };
  const stoneTargets=[
    ...document.querySelectorAll('[data-about-stone-link]'),
    ...document.querySelectorAll('#aboutStoneLink')
  ];
  if(!stoneTargets.length) return;
  stoneTargets.forEach(function(aboutStone){
    if(aboutStone.matches('a[href]')) return;
    aboutStone.addEventListener('click',goToServicePhone);
    activateOnKey(aboutStone,goToServicePhone);
  });
}
linkServiceAboutTargets();
(function initServicesPaneScrollBridge(){
  const page=document.getElementById('page-services');
  const leftPane=document.querySelector('#page-services .services-doc__pane--top');
  const rightPane=document.querySelector('#page-services .services-doc__pane--bottom');
  if(!page||!leftPane||!rightPane) return;
  if(leftPane._servicesBridgeBound) return;
  leftPane._servicesBridgeBound=true;
  function paneMax(el){
    return Math.max(0, el.scrollHeight-el.clientHeight);
  }
  function totalMax(){
    return paneMax(leftPane)+paneMax(rightPane);
  }
  function getTotalScroll(){
    return leftPane.scrollTop+rightPane.scrollTop;
  }
  function setTotalScroll(total){
    const leftMax=paneMax(leftPane);
    const rightMax=paneMax(rightPane);
    const clamped=Math.max(0,Math.min(total,leftMax+rightMax));
    const nextLeft=Math.min(clamped,leftMax);
    const nextRight=Math.min(Math.max(0,clamped-leftMax),rightMax);
    leftPane.scrollTop=nextLeft;
    rightPane.scrollTop=nextRight;
  }
  function onPaneWheel(ev){
    if(!page.classList.contains('active')) return;
    const dy=ev.deltaY||0;
    if(!dy) return;
    ev.preventDefault();
    const next=getTotalScroll()+dy;
    setTotalScroll(Math.max(0,Math.min(next,totalMax())));
  }
  leftPane.addEventListener('wheel',onPaneWheel,{passive:false});
  rightPane.addEventListener('wheel',onPaneWheel,{passive:false});
})();
(function initServicesCosmic(){
  const page=document.getElementById('page-services');
  const phone=document.getElementById('servicesPhoneLink');
  const canvas=document.getElementById('servicesStarsCanvas');
  const dismiss=document.getElementById('servicesCosmicDismiss');
  if(!page||!phone||!canvas||!dismiss) return;
  const ENTER_MS=220;
  let enterTimer=0;
  let rafId=0;
  let twinkle=[];
  let meteors=[];
  let pageW=0;
  let pageH=0;
  const ctx=canvas.getContext('2d',{alpha:true});
  let audioCtx=null;
  let cosmicMasterGain=null;
  let cosmicFadeOutTimer=null;
  let cosmicChimeTimer=null;
  const spray={cx:0,cy:0,r0:100,r1:420,phoneLeft:0,phoneRight:0,phoneTop:0,phoneBottom:0};
  function prefersReduced(){
    return window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  }
  function isServicesActive(){
    return page.classList.contains('active');
  }
  function measurePage(){
    pageW=Math.max(1,page.offsetWidth||page.clientWidth);
    pageH=Math.max(
      window.innerHeight,
      page.scrollHeight,
      page.offsetHeight
    );
  }
  function resizeCanvas(){
    if(!ctx) return;
    measurePage();
    const w=pageW;
    const h=pageH;
    let dpr=Math.min(window.devicePixelRatio||1,2);
    dpr=Math.min(dpr,4096/Math.max(1,w),4096/Math.max(1,h));
    canvas.width=Math.floor(w*dpr);
    canvas.height=Math.floor(h*dpr);
    canvas.style.width=w+'px';
    canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function updateSprayFromPhone(){
    const r=phone.getBoundingClientRect();
    const prect=page.getBoundingClientRect();
    const span=Math.max(r.width,r.height,1);
    const pad=span*0.14;
    spray.cx=(r.left+r.right)*0.5-prect.left;
    spray.cy=(r.top+r.bottom)*0.5-prect.top;
    spray.phoneLeft=r.left-prect.left;
    spray.phoneRight=r.right-prect.left;
    spray.phoneTop=r.top-prect.top;
    spray.phoneBottom=r.bottom-prect.top;
    spray.r0=Math.max(48,span*0.42+pad);
    spray.r1=Math.max(spray.r0+120,Math.hypot(pageW,pageH)*0.52);
    if(!isFinite(spray.cx)||!isFinite(spray.cy)){
      spray.cx=pageW*0.5;
      spray.cy=Math.min(pageH*0.45,Math.max(pageH*0.15,pageH*0.32));
    }
    if(!isFinite(spray.phoneBottom)){
      spray.phoneLeft=0;
      spray.phoneRight=pageW;
      spray.phoneTop=Math.max(0,pageH*0.72);
      spray.phoneBottom=pageH;
    }
  }
  function randomTwinkleXY(){
    const w=pageW,h=pageH;
    if(Math.random()>0.78){
      return{x:Math.random()*w,y:Math.random()*h};
    }
    const ang=Math.random()*Math.PI*2;
    const t=Math.random();
    const rad=spray.r0+(spray.r1-spray.r0)*Math.pow(t,0.52);
    let x=spray.cx+Math.cos(ang)*rad;
    let y=spray.cy+Math.sin(ang)*rad;
    return{
      x:Math.max(2,Math.min(w-2,x)),
      y:Math.max(2,Math.min(h-2,y)),
    };
  }
  function initTwinkles(){
    updateSprayFromPhone();
    measurePage();
    const w=pageW,h=pageH;
    const count=prefersReduced()?52:Math.max(120,Math.min(420,Math.floor(w*h/4800)));
    twinkle=[];
    for(let i=0;i<count;i++){
      const p=randomTwinkleXY();
      twinkle.push({
        x:p.x,
        y:p.y,
        r:0.16+Math.random()*1.68,
        p:Math.random()*Math.PI*2,
        s:0.19+Math.random()*1.42,
        s2:0.31+Math.random()*2.45,
        q:Math.random()*Math.PI*2,
        s3:0.07+Math.random()*0.26,
        q3:Math.random()*Math.PI*2,
        b:0.2+Math.random()*0.8,
        rk:0.05+Math.random()*0.26,
      });
    }
  }
  function spawnBottomMeteorFromPhone(){
    if(!page.classList.contains('services-cosmic-on')) return;
    measurePage();
    updateSprayFromPhone();
    const h=pageH,w=pageW;
    if(w<8||h<8) return;
    const spd=0.38+Math.random()*0.62;
    const longTail=Math.random()<0.52;
    const len=longTail
      ? 280+Math.random()*760
      : 58+Math.random()*105;
    const tailStretch=longTail
      ? 0.052+Math.random()*0.038
      : 0.036+Math.random()*0.018;
    const lw=longTail
      ? Math.max(1.05,1.55-Math.min(0.42,len/2200))
      : 1.45+Math.random()*0.35;
    const pl=spray.phoneLeft;
    const pr=spray.phoneRight;
    const pb=spray.phoneBottom;
    const bandW=Math.max(80,pr-pl);
    let x=pl+Math.random()*bandW+(Math.random()-0.5)*Math.min(320,w*0.38);
    x=Math.max(-120,Math.min(w+120,x));
    const y=h+28+Math.random()*Math.min(520,h*0.32)+(Math.random()<0.42?0:-Math.min(140,(pb-pl)*0.35+40));
    meteors.push({
      x:x,
      y:y,
      vx:-(0.28+Math.random()*1.25)*spd,
      vy:-(1.55+Math.random()*3.45)*spd,
      len:len,
      tailStretch:tailStretch,
      lw:lw,
      a:0.2+Math.random()*0.5,
    });
  }
  function spawnMeteor(){
    const h=pageH,w=pageW;
    if(w<8||h<8) return;
    const spd=0.38+Math.random()*0.62;
    const longTail=Math.random()<0.48;
    const len=longTail
      ? 260+Math.random()*720
      : 52+Math.random()*110;
    const tailStretch=longTail
      ? 0.052+Math.random()*0.038
      : 0.036+Math.random()*0.018;
    const lw=longTail
      ? Math.max(1.05,1.55-Math.min(0.42,len/2200))
      : 1.45+Math.random()*0.35;
    const aMet=0.18+Math.random()*0.52;
    const roll=Math.random();
    let x;
    if(roll<0.58){
      x=spray.cx+(Math.random()-0.5)*w*0.96;
    }else if(roll<0.86){
      x=Math.random()*w*0.96+w*0.02;
    }else{
      x=Math.random()<0.5?-60-Math.random()*220:w+60+Math.random()*220;
    }
    x=Math.max(-220,Math.min(w+220,x));
    const y=-(48+Math.random()*Math.min(980,h*0.5));
    meteors.push({
      x:x,
      y:y,
      vx:-(0.32+Math.random()*1.45)*spd,
      vy:(1.75+Math.random()*3.85)*spd,
      len:len,
      tailStretch:tailStretch,
      lw:lw,
      a:aMet,
    });
  }
  function cancelCosmicChimeTimer(){
    if(cosmicChimeTimer){
      clearTimeout(cosmicChimeTimer);
      cosmicChimeTimer=null;
    }
  }
  function stopAudio(immediate){
    cancelCosmicChimeTimer();
    if(cosmicFadeOutTimer){
      clearTimeout(cosmicFadeOutTimer);
      cosmicFadeOutTimer=null;
    }
    if(!audioCtx) return;
    if(immediate||!cosmicMasterGain){
      try{ audioCtx.close(); }catch(e){}
      audioCtx=null;
      cosmicMasterGain=null;
      try{ window.__wncCosmicAC=null; }catch(e2){}
      return;
    }
    const ctxRef=audioCtx;
    const gRef=cosmicMasterGain;
    try{
      const t=ctxRef.currentTime;
      gRef.gain.cancelScheduledValues(t);
      gRef.gain.setValueAtTime(gRef.gain.value,t);
      gRef.gain.linearRampToValueAtTime(0,t+2);
    }catch(e){}
    cosmicFadeOutTimer=window.setTimeout(function(){
      cosmicFadeOutTimer=null;
      try{
        if(audioCtx===ctxRef) ctxRef.close();
      }catch(e2){}
      if(audioCtx===ctxRef){
        audioCtx=null;
        cosmicMasterGain=null;
        try{ window.__wncCosmicAC=null; }catch(e3){}
      }
    },2050);
  }
  function playCosmicOpenTing(c,toBus,tBase){
    const t=tBase+0.001;
    const f0=1720+Math.random()*520;
    const osc=c.createOscillator();
    osc.type='triangle';
    osc.frequency.setValueAtTime(f0,t);
    osc.frequency.exponentialRampToValueAtTime(f0*1.036,t+0.062);
    const bp=c.createBiquadFilter();
    bp.type='bandpass';
    bp.frequency.value=f0;
    bp.Q=3.75;
    const env=c.createGain();
    env.gain.setValueAtTime(0.0001,t);
    env.gain.exponentialRampToValueAtTime(0.078,t+0.0032);
    env.gain.exponentialRampToValueAtTime(0.0001,t+0.2);
    osc.connect(bp).connect(env).connect(toBus);
    osc.start(t);
    osc.stop(t+0.22);
    requestAnimationFrame(spawnBottomMeteorFromPhone);
  }
  function playResnSpaceGesture(c,toBus){
    if(!audioCtx||audioCtx!==c||c.state==='closed') return;
    const t=c.currentTime+0.02;
    const r=Math.random();
    if(r<0.4){
      const f0=1480+Math.random()*920;
      const osc=c.createOscillator();
      osc.type='triangle';
      osc.frequency.setValueAtTime(f0,t);
      osc.frequency.exponentialRampToValueAtTime(f0*1.045,t+0.07);
      const bp=c.createBiquadFilter();
      bp.type='bandpass';
      bp.frequency.value=f0;
      bp.Q=4.2;
      const env=c.createGain();
      env.gain.setValueAtTime(0.0001,t);
      env.gain.exponentialRampToValueAtTime(0.052,t+0.0038);
      env.gain.exponentialRampToValueAtTime(0.0001,t+0.2);
      osc.connect(bp).connect(env).connect(toBus);
      osc.start(t);
      osc.stop(t+0.22);
    }else if(r<0.72){
      const n=c.createBuffer(1,Math.ceil(c.sampleRate*0.042),c.sampleRate);
      const nd=n.getChannelData(0);
      for(let i=0;i<nd.length;i++){
        nd[i]=(Math.random()*2-1)*(1-i/nd.length)*(1-i/nd.length);
      }
      const src=c.createBufferSource();
      src.buffer=n;
      const hp=c.createBiquadFilter();
      hp.type='highpass';
      hp.frequency.value=880;
      hp.Q=0.75;
      const env=c.createGain();
      env.gain.setValueAtTime(0.0001,t);
      env.gain.exponentialRampToValueAtTime(0.058,t+0.0016);
      env.gain.exponentialRampToValueAtTime(0.0001,t+0.032);
      src.connect(hp).connect(env).connect(toBus);
      src.start(t);
      src.stop(t+0.045);
    }else{
      const fLo=88+Math.random()*22;
      const oL=c.createOscillator();
      oL.type='sine';
      oL.frequency.setValueAtTime(fLo,t);
      const lpL=c.createBiquadFilter();
      lpL.type='lowpass';
      lpL.frequency.value=112;
      lpL.Q=0.55;
      const gL=c.createGain();
      gL.gain.setValueAtTime(0.0001,t);
      gL.gain.exponentialRampToValueAtTime(0.04,t+0.032);
      gL.gain.exponentialRampToValueAtTime(0.0001,t+0.52);
      oL.connect(lpL).connect(gL).connect(toBus);
      oL.start(t);
      oL.stop(t+0.54);
      const oH=c.createOscillator();
      oH.type='sine';
      oH.frequency.value=720+Math.random()*220;
      const gH=c.createGain();
      gH.gain.setValueAtTime(0.0001,t+0.006);
      gH.gain.exponentialRampToValueAtTime(0.022,t+0.012);
      gH.gain.exponentialRampToValueAtTime(0.0001,t+0.12);
      oH.connect(gH).connect(toBus);
      oH.start(t+0.006);
      oH.stop(t+0.14);
    }
    requestAnimationFrame(spawnBottomMeteorFromPhone);
  }
  function queueSpaceGestures(c,toBus){
    cancelCosmicChimeTimer();
    const run=function(){
      if(!audioCtx||audioCtx!==c) return;
      if(c.state==='closed') return;
      playResnSpaceGesture(c,toBus);
      cosmicChimeTimer=window.setTimeout(run,4100+Math.random()*9900);
    };
    cosmicChimeTimer=window.setTimeout(run,2600+Math.random()*2200);
  }
  function makeSpaceReverbIR(ctx){
    const rate=ctx.sampleRate;
    const len=Math.floor(rate*8);
    const ir=ctx.createBuffer(2,len,rate);
    const decay=1.72;
    for(let ch=0;ch<2;ch++){
      const d=ir.getChannelData(ch);
      for(let i=0;i<len;i++){
        d[i]=(Math.random()*2-1)*Math.pow(1-i/len,decay)*0.42;
      }
    }
    return ir;
  }
  function startAudio(){
    if(prefersReduced()) return;
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC) return;
    stopAudio(true);
    try{
      const c=new AC();
      audioCtx=c;
      try{ window.__wncCosmicAC=c; }catch(eW){}
      const presetDrone=0.8;
      const presetTex=0.2;
      const presetRev=0.95;
      const presetBright=0.1;
      const presetMove=0.1;
      const presetVol=0.65;
      const peakMain=0.4*presetVol;
      const sumFinal=c.createGain();
      sumFinal.gain.value=1;
      const droneFade=c.createGain();
      droneFade.gain.value=0;
      const tingBus=c.createGain();
      tingBus.gain.value=0.68;
      const volBreath=c.createGain();
      volBreath.gain.value=peakMain*0.92;
      cosmicMasterGain=volBreath;
      const preRev=c.createGain();
      preRev.gain.value=1;
      const droneSum=c.createGain();
      droneSum.gain.value=1;
      const freqs=[55,82,110,138,165];
      const types=['sine','triangle','sine','triangle','sine'];
      const moveDepthHz=1.35*presetMove;
      for(let i=0;i<freqs.length;i++){
        const o=c.createOscillator();
        o.type=types[i];
        o.frequency.value=freqs[i];
        const lp=c.createBiquadFilter();
        lp.type='lowpass';
        lp.frequency.value=500;
        lp.Q=0.72;
        const g=c.createGain();
        g.gain.value=0.1;
        const lfo=c.createOscillator();
        lfo.type='sine';
        lfo.frequency.value=0.05+Math.random()*0.1;
        const lfa=c.createGain();
        lfa.gain.value=moveDepthHz*(0.85+Math.random()*0.3);
        lfo.connect(lfa).connect(o.frequency);
        lfo.start();
        o.connect(lp).connect(g).connect(droneSum);
        o.start();
      }
      const droneBus=c.createGain();
      droneBus.gain.value=presetDrone;
      droneSum.connect(droneBus);
      droneBus.connect(preRev);
      const nzLen=Math.floor(2.2*c.sampleRate);
      const nzBuf=c.createBuffer(1,nzLen,c.sampleRate);
      const nzD=nzBuf.getChannelData(0);
      for(let i=0;i<nzLen;i++) nzD[i]=Math.random()*2-1;
      const nz=c.createBufferSource();
      nz.buffer=nzBuf;
      nz.loop=true;
      const texBP=c.createBiquadFilter();
      texBP.type='bandpass';
      texBP.frequency.value=300;
      texBP.Q=0.5;
      const texG=c.createGain();
      texG.gain.value=0.085;
      nz.connect(texBP).connect(texG);
      const texBus=c.createGain();
      texBus.gain.value=presetTex;
      texG.connect(texBus);
      texBus.connect(preRev);
      nz.start();
      const conv=c.createConvolver();
      conv.buffer=makeSpaceReverbIR(c);
      const dryG=c.createGain();
      dryG.gain.value=Math.max(0.04,1-presetRev);
      const wetG=c.createGain();
      wetG.gain.value=presetRev;
      const revMer=c.createGain();
      revMer.gain.value=1;
      preRev.connect(dryG).connect(revMer);
      preRev.connect(conv).connect(wetG).connect(revMer);
      const bright=c.createBiquadFilter();
      bright.type='lowpass';
      bright.frequency.value=520+2200*presetBright;
      bright.Q=0.55;
      revMer.connect(bright).connect(droneFade);
      droneFade.connect(sumFinal);
      const convT=c.createConvolver();
      convT.buffer=conv.buffer;
      const wetTing=c.createGain();
      wetTing.gain.value=0.78;
      const dryTing=c.createGain();
      dryTing.gain.value=0.04;
      tingBus.connect(convT).connect(wetTing).connect(sumFinal);
      tingBus.connect(dryTing).connect(sumFinal);
      sumFinal.connect(volBreath);
      volBreath.connect(c.destination);
      const breathHz=1/4.5;
      const lfoBreath=c.createOscillator();
      lfoBreath.type='sine';
      lfoBreath.frequency.value=breathHz;
      const brVol=c.createGain();
      brVol.gain.value=peakMain*0.22;
      const brTing=c.createGain();
      brTing.gain.value=-0.26;
      const brWet=c.createGain();
      brWet.gain.value=-0.09;
      const brWetTing=c.createGain();
      brWetTing.gain.value=0.11;
      const flipWT=c.createGain();
      flipWT.gain.value=-1;
      lfoBreath.connect(brVol).connect(volBreath.gain);
      lfoBreath.connect(brTing).connect(tingBus.gain);
      lfoBreath.connect(brWet).connect(wetG.gain);
      lfoBreath.connect(flipWT).connect(brWetTing).connect(wetTing.gain);
      lfoBreath.start();
      c._spaceTingBus=tingBus;
      c._spaceDroneFade=droneFade;
      c._spaceVolBreath=volBreath;
      c._spacePeak=peakMain;
      c.resume().then(function(){
        const t=c.currentTime;
        if(c._spaceDroneFade){
          c._spaceDroneFade.gain.cancelScheduledValues(t);
          c._spaceDroneFade.gain.linearRampToValueAtTime(1,t+3);
        }
        if(c._spaceTingBus) playCosmicOpenTing(c,c._spaceTingBus,t);
        queueSpaceGestures(c,c._spaceTingBus);
      }).catch(function(){
        try{
          if(!audioCtx||audioCtx!==c) return;
          const t2=c.currentTime;
          if(c._spaceDroneFade){
            c._spaceDroneFade.gain.cancelScheduledValues(t2);
            c._spaceDroneFade.gain.linearRampToValueAtTime(1,t2+3);
          }
          if(c._spaceTingBus) playCosmicOpenTing(c,c._spaceTingBus,t2);
          queueSpaceGestures(c,c._spaceTingBus);
        }catch(err){}
      });
    }catch(e){
      audioCtx=null;
      cosmicMasterGain=null;
      try{ window.__wncCosmicAC=null; }catch(e4){}
    }
  }
  function frame(timeMs){
    if(!page.classList.contains('services-cosmic-on')){
      rafId=0;
      return;
    }
    if(!ctx){
      if(page.classList.contains('services-cosmic-on')) rafId=requestAnimationFrame(frame);
      return;
    }
    const w=pageW,h=pageH;
    if(w>=2&&h>=2){
      const dprRaw=Math.min(window.devicePixelRatio||1,2);
      const dpr=Math.min(dprRaw,4096/Math.max(1,w),4096/Math.max(1,h));
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,w,h);
      const now=timeMs*0.001;
      for(let i=0;i<twinkle.length;i++){
        const st=twinkle[i];
        const tw0=0.5+0.5*Math.sin(now*st.s+st.p);
        const tw1=0.74+0.26*Math.sin(now*st.s2+st.q);
        const tw2=0.86+0.14*Math.sin(now*st.s3+st.q3);
        const tw3=0.9+0.1*Math.sin(now*(st.s*0.37+st.s2*0.29)+st.p*1.7);
        const tw=Math.max(0.05,Math.min(1.28,tw0*tw1*tw2*tw3*(0.88+st.rk*Math.sin(now*(st.s+st.s2)*0.21+st.q3))));
        const a=st.b*tw;
        ctx.beginPath();
        ctx.arc(st.x,st.y,st.r,0,6.2831853);
        ctx.fillStyle='rgba(218,232,255,'+(a*0.9)+')';
        ctx.fill();
      }
      const spawnBase=prefersReduced()?0.012:Math.min(0.12,0.064+68000/(w*h+1));
      const spawnChance=spawnBase/3;
      if(Math.random()<spawnChance) spawnMeteor();
      const keep=[];
      for(let i=0;i<meteors.length;i++){
        const m=meteors[i];
        m.x+=m.vx*0.2;
        m.y+=m.vy*0.32;
        const ts=m.tailStretch==null?0.052:m.tailStretch;
        const tx=m.x-m.vx*m.len*ts;
        const ty=m.y-m.vy*m.len*ts;
        const grd=ctx.createLinearGradient(m.x,m.y,tx,ty);
        grd.addColorStop(0,'rgba(255,255,255,'+m.a+')');
        grd.addColorStop(1,'rgba(255,255,255,0)');
        ctx.strokeStyle=grd;
        ctx.lineWidth=m.lw==null?1.65:m.lw;
        ctx.beginPath();
        ctx.moveTo(m.x,m.y);
        ctx.lineTo(tx,ty);
        ctx.stroke();
        if(m.y<h+400&&m.y>-420&&m.x>-300&&m.x<w+300) keep.push(m);
      }
      meteors=keep;
    }
    rafId=requestAnimationFrame(frame);
  }
  function cancelEnter(){
    if(enterTimer){ clearTimeout(enterTimer); enterTimer=0; }
  }
  function onWindowResizeCosmic(){
    resizeCanvas();
    updateSprayFromPhone();
    initTwinkles();
  }
  function onWindowScrollCosmic(){
    updateSprayFromPhone();
  }
  function deactivateCosmic(){
    cancelEnter();
    if(!page.classList.contains('services-cosmic-on')) return;
    page.classList.remove('services-cosmic-on');
    document.body.classList.remove('services-cosmic-chrome');
    dismiss.setAttribute('aria-hidden','true');
    window.removeEventListener('resize',onWindowResizeCosmic);
    window.removeEventListener('scroll',onWindowScrollCosmic,true);
    if(rafId){
      cancelAnimationFrame(rafId);
      rafId=0;
    }
    if(ctx){
      ctx.save();
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.restore();
    }
    meteors=[];
    stopAudio();
  }
  function activateCosmic(){
    if(!isServicesActive()||page.classList.contains('services-cosmic-on')) return;
    cancelEnter();
    page.classList.add('services-cosmic-on');
    document.body.classList.add('services-cosmic-chrome');
    dismiss.setAttribute('aria-hidden','false');
    resizeCanvas();
    initTwinkles();
    meteors=[];
    window.addEventListener('resize',onWindowResizeCosmic,{passive:true});
    window.addEventListener('scroll',onWindowScrollCosmic,{passive:true,capture:true});
    if(!rafId) rafId=requestAnimationFrame(frame);
    startAudio();
  }
  function scheduleEnter(){
    if(!isServicesActive()) return;
    if(page.classList.contains('services-cosmic-on')) return;
    cancelEnter();
    enterTimer=window.setTimeout(activateCosmic,ENTER_MS);
  }
  function onPhoneLeave(){
    if(page.classList.contains('services-cosmic-on')) return;
    cancelEnter();
  }
  phone.addEventListener('pointerenter',scheduleEnter);
  phone.addEventListener('pointerleave',onPhoneLeave);
  phone.addEventListener('pointerdown',function(ev){
    if(ev.pointerType!=='touch') return;
    activateCosmic();
  });
  phone.addEventListener('click',function(){
    if(page.classList.contains('services-cosmic-on')) return;
    activateCosmic();
  });
  dismiss.addEventListener('click',function(ev){
    ev.preventDefault();
    ev.stopPropagation();
    deactivateCosmic();
  });
  document.addEventListener('keydown',function(ev){
    if(ev.key==='Escape'&&page.classList.contains('services-cosmic-on')){
      ev.preventDefault();
      deactivateCosmic();
    }
  });
  window.stopServicesCosmic=deactivateCosmic;
})();
(function initProjectStars(){
  const page=document.getElementById('page-project');
  const canvas=document.getElementById('projectStarsCanvas');
  if(!page||!canvas) return;
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx) return;
  let stars=[];
  let meteors=[];
  function resize(){
    const w=window.innerWidth;
    const h=window.innerHeight;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.floor(w*dpr);
    canvas.height=Math.floor(h*dpr);
    canvas.style.width=w+'px';
    canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.max(90,Math.min(220,Math.floor(w*h/7800)));
    stars=Array.from({length:count},()=>({
      x:Math.random()*w,
      y:Math.random()*h,
      r:0.2+Math.random()*1.7,
      s:0.18+Math.random()*1.45,
      p:Math.random()*Math.PI*2,
      a:0.24+Math.random()*0.7
    }));
  }
  function spawnMeteor(){
    const w=window.innerWidth;
    meteors.push({
      x:Math.random()*w*1.2-w*0.1,
      y:-40-Math.random()*140,
      vx:-(0.28+Math.random()*1.25),
      vy:1.4+Math.random()*3.1,
      len:100+Math.random()*280,
      a:0.2+Math.random()*0.45
    });
  }
  let rafId=0;
  function frame(tms){
    if(!page.classList.contains('active')){
      rafId=0;
      return;
    }
    const w=window.innerWidth;
    const h=window.innerHeight;
    ctx.clearRect(0,0,w,h);
    const t=tms*0.001;
    for(let i=0;i<stars.length;i++){
      const s=stars[i];
      const tw=0.44+0.56*Math.sin(t*s.s+s.p);
      ctx.fillStyle='rgba(228,236,255,'+(s.a*tw)+')';
      ctx.beginPath();
      ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fill();
    }
    if(Math.random()<0.028) spawnMeteor();
    const keep=[];
    for(let i=0;i<meteors.length;i++){
      const m=meteors[i];
      m.x+=m.vx*0.25;
      m.y+=m.vy*0.32;
      const tx=m.x-m.vx*m.len*0.06;
      const ty=m.y-m.vy*m.len*0.06;
      const g=ctx.createLinearGradient(m.x,m.y,tx,ty);
      g.addColorStop(0,'rgba(255,255,255,'+m.a+')');
      g.addColorStop(1,'rgba(255,255,255,0)');
      ctx.strokeStyle=g;
      ctx.lineWidth=1.45;
      ctx.beginPath();
      ctx.moveTo(m.x,m.y);
      ctx.lineTo(tx,ty);
      ctx.stroke();
      if(m.y<h+260&&m.x>-200) keep.push(m);
    }
    meteors=keep;
    rafId=requestAnimationFrame(frame);
  }
  function startIfActive(){
    if(!page.classList.contains('active')||rafId) return;
    rafId=requestAnimationFrame(frame);
  }
  resize();
  window.addEventListener('resize',resize,{passive:true});
  startIfActive();
  new MutationObserver(startIfActive).observe(page,{attributes:true,attributeFilter:['class']});
})();
document.addEventListener('pointerdown',function(){
  try{
    const x=window.__wncCosmicAC;
    if(x&&x.state==='suspended') x.resume();
  }catch(e){}
},{once:true,capture:true});
document.addEventListener('click',function(e){
  if(e.defaultPrevented) return;
  if(e.button!==0) return;
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  const t=e.target;
  if(!(t instanceof Element)) return;
  if(t.closest('a,button,input,textarea,select,label,summary,video,audio,[contenteditable="true"],nav,canvas')) return;
  if(t.closest('#heroStage')) return;
  if(t.closest('#page-typing')) return;
  if(t.closest('#page-project,.project-card,#projectDetail')) return;
  if(t.closest('.services-doc,.col-header,.col-post,.col-list')) return;
  if(t.closest('#page-about,.about-folder-tile,.about-folder-insert')) return;
  if(t.closest('.wk-item,.w2-row,.w2-dot,.w2-back,.w2-still,.col-post,.f-btn,.wk-add-btn,.btn-primary,.wk-play-btn,.modal-bd,.contact-bd,.editor-bd,.col-detail-bd,.tp-modal,#tpStartOverlay,#w2Detail,#w2Lightbox,#w2Preview,.w2-split')) return;
  if(document.querySelector('.modal-bd.open, .contact-bd.open, .editor-bd.open, .col-detail-bd.open, .tp-modal.on, #tpStartOverlay.on, #w2Lightbox.on, #w2Detail.on')) return;
  if(document.body.classList.contains('services-cosmic-chrome')) return;
  goHeroPage();
});
let heroNavigatingFromPress=false;
function goWorkFromHero(event){
  if(!plainLinkClick(event)) return;
  event.preventDefault();
  if(heroNavigatingFromPress) return false;
  const stage=document.getElementById('heroStage');
  heroNavigatingFromPress=true;
  stage.classList.add('is-pressing');
  window.setTimeout(()=>{
    stage.classList.remove('is-pressing');
    location.assign(stage.href);
  },120);
  return false;
}
document.getElementById('heroStage')?.addEventListener('click',goWorkFromHero);
window.addEventListener('pageshow',()=>{heroNavigatingFromPress=false;});
;(function(){
  const stage=document.getElementById('heroStage');
  if(!stage) return;

  let raf=0,px=0,py=0;
  const MAX_DEG=9.5;
  const MAX_PX=20;

  function apply(){
    raf=0;
    if(heroSplashDismissed) return;
    const r=stage.getBoundingClientRect();
    const cx=r.left + r.width/2;
    const cy=r.top + r.height/2;
    const nx=(px - cx) / (r.width/2);
    const ny=(py - cy) / (r.height/2);
    const clampedX=Math.max(-1, Math.min(1, nx));
    const clampedY=Math.max(-1, Math.min(1, ny));

    const ry = clampedX * MAX_DEG;
    const rx = -clampedY * MAX_DEG;
    const tx = clampedX * MAX_PX;
    const ty = clampedY * MAX_PX;

    stage.style.setProperty('--kb-rx', rx.toFixed(3)+'deg');
    stage.style.setProperty('--kb-ry', ry.toFixed(3)+'deg');
    stage.style.setProperty('--kb-x', tx.toFixed(2)+'px');
    stage.style.setProperty('--kb-y', ty.toFixed(2)+'px');
  }

  function queue(e){
    if(heroSplashDismissed) return;
    px=e.clientX; py=e.clientY;
    stage.classList.add('is-tilting');
    if(!raf) raf=requestAnimationFrame(apply);
  }

  function reset(){
    stage.classList.remove('is-tilting');
    stage.classList.remove('is-pressing');
    stage.style.setProperty('--kb-rx','0deg');
    stage.style.setProperty('--kb-ry','0deg');
    stage.style.setProperty('--kb-x','0px');
    stage.style.setProperty('--kb-y','0px');
    stage.style.setProperty('--kb-press-y','0px');
    stage.style.setProperty('--kb-scale','1');
  }

  stage.addEventListener('pointerenter', reset);
  stage.addEventListener('pointerleave', reset);
  stage.addEventListener('pointermove', queue, {passive:true});
})();
document.getElementById('navCta')?.addEventListener('click',e=>{e.preventDefault();dismissHeroSplash();openModal('contactModal');});
document.getElementById('srvContactBtn')?.addEventListener('click',e=>{e.preventDefault();dismissHeroSplash();openModal('contactModal');});
[
  ...document.querySelectorAll('#aboutWorkStartBtnInline'),
  ...document.querySelectorAll('[data-about-start-btn]')
].forEach(el=>el.addEventListener('click',e=>{e.preventDefault();dismissHeroSplash();openModal('contactModal');}));
document.getElementById('wCat').addEventListener('change',toggleWEditorialGallery);
const STORAGE_KEYS={works:'wnc_works_v1',worksBackup:'wnc_works_v1_backup',posts:'wnc_posts_v1'};
const ASSET_PATHS={
  root:'assets/site',
  uploadsRoot:'assets/site/uploads',
  workUploads:'assets/site/uploads/work',
  postUploads:'assets/site/uploads/posts',
  projectUploads:'assets/site/uploads/project'
};
function normalizeAssetPath(input){
  const raw=String(input||'').trim();
  if(!raw) return '';
  const normalized=raw.replace(/\\/g,'/').replace(/^\.?\//,'');
  return normalized;
}
function isAssetPath(input){
  return normalizeAssetPath(input).startsWith('assets/');
}
function normalizeAssetLines(value){
  return String(value||'').split('\n').map(x=>normalizeAssetPath(x)).filter(Boolean);
}
function normalizeBehindAssetLines(lines){
  return lines.map(line=>{
    const idx=line.indexOf('|');
    if(idx===-1) return {src:normalizeAssetPath(line),cap:''};
    return {src:normalizeAssetPath(line.slice(0,idx)),cap:line.slice(idx+1).trim()};
  }).filter(it=>it.src);
}
function loadJSON(key,fallback){
  try{
    const raw=localStorage.getItem(key);
    if(!raw) return fallback;
    const parsed=JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  }catch{return fallback;}
}
function saveJSON(key,value){
  try{localStorage.setItem(key, JSON.stringify(value));return true;}catch(e){console.warn('saveJSON failed',key,e);return false;}
}
function nextId(list){
  const max=list.reduce((m,x)=>Math.max(m, Number(x?.id)||0), 0);
  return max+1;
}
const catGrad={branding:'linear-gradient(135deg,#1c1917,#44403c)',branded:'linear-gradient(135deg,#1c1917,#44403c)',interview:'linear-gradient(135deg,#0c1a2e,#1e3a5f)',editorial:'linear-gradient(135deg,#1a0a0a,#3a1c1c)',advertorial:'linear-gradient(135deg,#0a1a0a,#1c3a1c)'};

const DATA_DEFAULT={
  works:[
    {id:1,title:'브랜드 필름 — 오설록',cat:'branded',orient:'horizontal',client:'—',year:'2024',role:'Director',hero:false,thumb:'',videoUrl:'',desc:'제주 감귤과 차의 이야기를 담은 브랜드 필름.',agency:'WRITE NOW COMPANY',intro:'브랜드와 제품의 톤을 맞춘 단편 필름으로, 오설록이 지향하는 감각을 영상 언어로 풀어냈습니다.',context:'브랜드가 전하고자 하는 감각을 영상으로 번역하기 위해 기획되었습니다. 짧은 러닝타임 안에서 서사와 제품이 동시에 읽히도록 구조를 잡았습니다.',insightTitle:'왜 이 프로젝트인가',insightBody:'시청자가 머무는 시간이 짧아질수록, 첫 장면에서 브랜드의 정체성이 드러나야 합니다. 그 전제에서 장면 순서와 리듬을 설계했습니다.',concept:'미니멀한 룩과 자연광 위주의 톤으로 시리즈 전반의 일관성을 유지했습니다.',strategyTitle:'제작 전략',strategyBody:'크루 구성과 촬영 스케줄을 최소 단위로 나누어 현장 변수를 줄이고, 편집 단계에서 톤이 흐트러지지 않도록 라인을 고정했습니다.',execution:'촬영–편집–컬러까지 한 팀 라인으로 진행해 톤 드리프트를 줄였습니다.',result:'클라이언트 내부 프레젠테이션과 온라인 채널에서 순차 공개되었습니다.',tags:['브랜딩','영상','2024'],images:[],stills:[],behind:[],audio:null},
    {id:2,title:'CEO 인터뷰 시리즈',cat:'interview',orient:'vertical',client:'—',year:'2024',role:'',hero:false,thumb:'',videoUrl:'',desc:'국내 스타트업 창업자 10인 인터뷰 시리즈.',context:'창업자의 언어와 제스처가 그대로 전달되도록 인터뷰 공간과 조명을 단순하게 유지했습니다.',execution:'질문 리스트는 가이드일 뿐, 현장 리듬에 맞춰 대화가 이어지도록 촬영했습니다.',tags:['인터뷰','숏폼'],images:[],stills:[],behind:[],audio:null},
    {id:3,title:'매거진 에디토리얼',cat:'editorial',orient:'horizontal',client:'',year:'',role:'',hero:false,thumb:'',videoUrl:'',desc:'패션 브랜드 협업 에디토리얼.',tags:['에디토리얼','패션'],images:[],stills:[],behind:[],audio:null},
    {id:4,title:'뷰티 애드버토리얼',cat:'advertorial',orient:'vertical',client:'',year:'',role:'',hero:false,thumb:'',videoUrl:'',desc:'럭셔리 스킨케어 브랜드 애드버토리얼.',tags:['광고','뷰티'],images:[],stills:[],behind:[],audio:null},
    {id:5,title:'라이프스타일 캠페인',cat:'branded',orient:'horizontal',client:'',year:'2024',role:'',hero:false,thumb:'',videoUrl:'',desc:'홈 리빙 브랜드 봄 시즌 캠페인.',tags:['캠페인','2024'],images:[],stills:[],behind:[],audio:null},
    {id:6,title:'아티스트 인터뷰',cat:'interview',orient:'vertical',client:'',year:'',role:'',hero:false,thumb:'',videoUrl:'',desc:'국내 신진 작가와의 작업실 인터뷰.',tags:['아티스트'],images:[],stills:[],behind:[],audio:null}
  ],
  posts:[
    {id:1,cat:'Essay',title:'좋은 인터뷰는 침묵으로 완성된다',author:'WRITE NOW COMPANY',media:'Essay',date:'2026. 03. 15',excerpt:'촬영장에서 가장 오래 기억에 남는 순간은 말이 아닌 침묵에서 비롯됩니다. 질문이 끝나고 카메라가 돌아가는 사이, 사람들은 진짜 표정을 드러냅니다.',content:'촬영장에서 가장 오래 기억에 남는 순간은 말이 아닌 침묵에서 비롯됩니다.\n\n질문이 끝나고 카메라가 돌아가는 사이, 사람들은 진짜 표정을 드러냅니다. 그 틈을 잡아야 합니다.\n\n좋은 인터뷰 영상을 만들기 위해 가장 먼저 해야 할 일은 질문지를 완성하는 것이 아닙니다. 침묵을 허용하는 연습입니다.',img:'',hasImg:false},
    {id:2,cat:'Behind the Scenes',title:'겨울 제주, 오설록 촬영 비하인드',author:'WRITE NOW COMPANY',media:'Behind the Scenes',date:'2026. 02. 28',excerpt:'2월의 제주는 서울과 전혀 다른 시간을 갖고 있었습니다. 새벽 5시, 안개가 채 걷히지 않은 차밭에서 우리는 조명을 설치했습니다.',content:'2월의 제주는 서울과 전혀 다른 시간을 갖고 있었습니다.\n\n새벽 5시, 안개가 채 걷히지 않은 차밭에서 우리는 조명을 설치했습니다.\n\n촬영 감독이 말했습니다. \"오늘 안개 운이 좋네요.\" 운이라고 불렀지만, 사실 그것은 며칠치 일기예보를 분석한 결과였습니다.',img:'',hasImg:false}
  ],
  projects:[
    {id:8,title:'SKS SEOUL',cat:'branding',agencyClient:'WRITE NOW COMPANY + SKS SEOUL',year:'2025',role:'Editorial Director',desc:'브랜드와 공간의 분위기를 장면과 문장으로 함께 설계한 프로젝트입니다.',intro:'브랜드의 결을 공간 경험으로 번역하고, 그 경험이 다시 이미지와 카피로 환원되도록 설계했습니다.',context:'공간을 처음 마주하는 순간의 감각과 브랜드가 남기고 싶은 인상을 같은 밀도로 맞추는 데 집중했습니다.',insightTitle:'Brand and Space',insightBody:'브랜드의 메시지가 평면을 넘어 실제 체류 경험으로 이어질 때, 콘텐츠는 단순한 기록이 아니라 경험의 연장이 됩니다.',concept:'공간의 질감과 텍스트의 리듬이 한 장면 안에서 같이 읽히도록 구성했습니다.',strategyTitle:'Editorial Flow',strategyBody:'장소를 보여주는 방식보다, 그 안에서 사람이 무엇을 느끼는지에 더 가까운 시선으로 풀었습니다.',execution:'공간, 디테일, 텍스트를 같은 호흡 안에서 정리했습니다.',result:'브랜드가 전달하고 싶은 정서와 현장의 경험이 하나의 에디토리얼 흐름으로 정리되었습니다.',thumb:'assets/site/project/sks-seoul.webp',videoUrl:'',videoFile:'',videoLocalKey:null,stills:[],images:[],behind:[],caseImages:[],sectionImages:null,isPrivate:false},
    {id:7,title:'CHANEL ADV 2025. 12',cat:'advertorial',agencyClient:'WRITE NOW COMPANY + 마리끌레르 / 샤넬',year:'2025',role:'Editor',desc:'2025년 12월 매거진 마리끌레르의 샤넬 애드버토리얼입니다.',intro:'2025년 12월 매거진 마리끌레르의 샤넬 애드버토리얼입니다.',context:'브랜드 고유의 밀도와 매거진 지면의 리듬을 함께 살리는 방향으로 장면을 구성했습니다.',insightTitle:'Editorial Balance',insightBody:'광고 같기만 하거나, 에디토리얼 같기만 한 톤을 피하고 두 성격이 자연스럽게 겹치도록 조정했습니다.',concept:'샤넬의 클래식한 결을 현대적인 프레이밍 안에 배치했습니다.',strategyTitle:'Visual Restraint',strategyBody:'과한 장식보다 제품과 분위기가 동시에 보이게 하는 최소한의 연출에 집중했습니다.',execution:'지면과 디지털을 함께 고려해 컷과 카피의 밀도를 정리했습니다.',result:'브랜드 톤과 매체 톤이 충돌하지 않으면서도 선명하게 남는 결과물을 만들었습니다.',thumb:'assets/site/project/chanel-2025.webp',videoUrl:'',videoFile:'',videoLocalKey:null,stills:[],images:[],behind:[],caseImages:[],sectionImages:null,isPrivate:false},
    {id:1,title:'JTBC 서울마라톤 슬로건',cat:'branding',agencyClient:'WRITE NOW COMPANY + JTBC',year:'2022',role:'Copy / Editorial',desc:'행사의 에너지와 대중성을 동시에 담는 슬로건 프로젝트입니다.',intro:'수많은 참가자가 같은 방향으로 움직이는 장면의 힘을 문장으로 압축하는 작업이었습니다.',context:'스포츠 이벤트의 긴장감과 축제성을 함께 담을 수 있는 언어가 필요했습니다.',insightTitle:'One Line, One Emotion',insightBody:'짧은 문장이지만 현장의 공기와 기대감을 동시에 불러와야 했습니다.',concept:'기억에 남는 한 줄, 그리고 현장에서 다시 살아나는 한 줄을 목표로 했습니다.',strategyTitle:'Public Voice',strategyBody:'누구나 바로 이해하면서도, 현장에서는 더 크게 들리도록 음성적 리듬을 고려했습니다.',execution:'문구 테스트와 시각 적용을 병행하며 최종 톤을 고정했습니다.',result:'행사의 대표 문장으로 기능하면서 홍보 콘텐츠 전반의 기준점 역할을 하게 됐습니다.',thumb:'assets/site/project/jtbc-2022.webp',videoUrl:'',videoFile:'',videoLocalKey:null,stills:[],images:[],behind:[],caseImages:[],sectionImages:null,isPrivate:false},
    {id:2,title:'STILL LIFE, STILL LOVE',cat:'editorial',agencyClient:'WRITE NOW COMPANY',year:'2024',role:'Editor',desc:'정물의 고요함 속에서 감정의 결을 읽어내는 에디토리얼입니다.',intro:'보는 속도를 일부러 늦추게 만드는 이미지와 문장의 결을 정리했습니다.',context:'정적인 오브젝트가 오히려 더 많은 감정을 담을 수 있다는 전제를 두고 시작했습니다.',insightTitle:'Slow Gaze',insightBody:'멈춰서 보는 경험 자체가 메시지가 되는 구조를 목표로 했습니다.',concept:'고요한 프레임 속에 감정의 미세한 흔들림을 남기는 방향으로 진행했습니다.',strategyTitle:'Tone Control',strategyBody:'과장 없이 밀도를 유지하는 것이 핵심이었습니다.',execution:'오브젝트, 조명, 문장 사이의 간격을 섬세하게 조정했습니다.',result:'정지된 장면이지만 오래 머무르게 하는 리듬을 만든 작업으로 남았습니다.',thumb:'assets/site/project/still-life.webp',videoUrl:'',videoFile:'',videoLocalKey:null,stills:[],images:[],behind:[],caseImages:[],sectionImages:null,isPrivate:false},
    {id:3,title:'SKS CHEF RECIPE 정지선 셰프의 수정딤섬',cat:'branded',agencyClient:'WRITE NOW COMPANY + SKS',year:'2024',role:'Content Director',desc:'레시피와 브랜드 톤을 함께 전달하는 브랜디드 콘텐츠 프로젝트입니다.',intro:'요리의 과정이 정보로만 보이지 않고, 브랜드의 태도까지 전달되도록 설계했습니다.',context:'레시피 콘텐츠는 실용성과 분위기를 동시에 가져야 했습니다.',insightTitle:'Useful but Desirable',insightBody:'보는 사람이 따라 하고 싶으면서도, 브랜드가 가진 감각을 함께 기억해야 했습니다.',concept:'셰프의 손, 재료의 질감, 문장의 속도가 하나의 인상으로 남도록 만들었습니다.',strategyTitle:'Readable Motion',strategyBody:'실행 단계가 잘 읽히되 화면의 미감이 무너지지 않도록 컷의 호흡을 조정했습니다.',execution:'음식의 디테일과 브랜드의 결을 동시에 담는 화면 언어를 만들었습니다.',result:'실용 정보와 브랜드 감도가 자연스럽게 연결되는 콘텐츠가 되었습니다.',thumb:'assets/site/project/sks-chef.webp',videoUrl:'',videoFile:'',videoLocalKey:null,stills:[],images:[],behind:[],caseImages:[],sectionImages:null,isPrivate:false},
    {id:4,title:'여름 밤, 단 둘이',cat:'editorial',agencyClient:'WRITE NOW COMPANY',year:'2024',role:'Editor',desc:'사적인 온도와 계절의 공기를 담아낸 감성 에디토리얼입니다.',intro:'한 계절의 분위기를 과장 없이 붙잡는 데 집중한 프로젝트입니다.',context:'정서적 밀도가 높은 장면을 만들되, 지나치게 설명적이지 않게 유지하고자 했습니다.',insightTitle:'Seasonal Mood',insightBody:'계절감은 배경이 아니라 감정을 움직이는 핵심 장치였습니다.',concept:'여름 밤의 온도와 거리감을 이미지의 호흡으로 번역했습니다.',strategyTitle:'Quiet Narrative',strategyBody:'강한 사건 없이도 장면이 이어지도록 작은 단서들을 배치했습니다.',execution:'정서의 결이 끊기지 않도록 컷과 문장 배열을 신중하게 맞췄습니다.',result:'짧지만 오래 남는 계절의 인상을 만들어낸 작업이 되었습니다.',thumb:'assets/site/project/summer-night.webp',videoUrl:'',videoFile:'',videoLocalKey:null,stills:[],images:[],behind:[],caseImages:[],sectionImages:null,isPrivate:false},
    {id:5,title:'2023 JTBC 서울마라톤 캠페인',cat:'branded',agencyClient:'WRITE NOW COMPANY + JTBC',year:'2023',role:'Campaign Editor',desc:'행사의 확산과 참여를 이끄는 캠페인형 콘텐츠 프로젝트입니다.',intro:'현장의 에너지와 참여 욕구를 동시에 끌어올리는 콘텐츠 흐름을 설계했습니다.',context:'캠페인 단계에서는 정보 전달보다 먼저 움직이고 싶게 만드는 감정이 중요했습니다.',insightTitle:'Momentum',insightBody:'사람을 움직이는 건 설명보다 리듬일 때가 많습니다.',concept:'속도감, 집합성, 긴장감을 짧고 명확한 장면으로 압축했습니다.',strategyTitle:'Campaign Rhythm',strategyBody:'캠페인 전반에서 일관된 톤을 유지하면서도 매체별 변주가 가능하도록 만들었습니다.',execution:'슬로건, 비주얼, 장면의 리듬을 같은 방향으로 맞췄습니다.',result:'행사 브랜딩과 홍보 커뮤니케이션이 하나의 톤으로 이어질 수 있도록 정리했습니다.',thumb:'assets/site/project/jtbc-2023.webp',videoUrl:'',videoFile:'',videoLocalKey:null,stills:[],images:[],behind:[],caseImages:[],sectionImages:null,isPrivate:false},
    {id:6,title:'Interview Project',cat:'interview',agencyClient:'WRITE NOW COMPANY',year:'2024',role:'Editor',desc:'인물의 말과 표정, 맥락을 함께 기록하는 인터뷰 프로젝트입니다.',intro:'인터뷰는 말만 기록하는 형식이 아니라, 그 사람이 서 있는 맥락까지 보여주는 작업이라고 생각합니다.',context:'질문과 답의 내용만큼이나 표정, 침묵, 공간의 분위기가 중요했습니다.',insightTitle:'Voice and Context',insightBody:'인물의 언어가 힘을 가지려면 그 말이 놓이는 장면도 함께 설계되어야 합니다.',concept:'말이 중심이되, 화면은 그 말을 더 멀리 데려갈 수 있게 구성했습니다.',strategyTitle:'Human Tempo',strategyBody:'인터뷰의 자연스러운 호흡을 해치지 않으면서도 콘텐츠로서 읽히게 만드는 데 집중했습니다.',execution:'공간, 시선, 리듬을 정리해 인물의 존재감이 가장 잘 보이도록 촬영했습니다.',result:'한 사람의 이야기가 하나의 장면으로 기억되도록 만드는 인터뷰 포맷을 구축했습니다.',thumb:'',videoUrl:'',videoFile:'',videoLocalKey:null,stills:[],images:[],behind:[],caseImages:[],sectionImages:null,isPrivate:false}
  ]
};
function scoreWorks(list){
  if(!Array.isArray(list)) return -1;
  return list.reduce((acc,w)=>{
    if(!w||typeof w!=='object') return acc;
    let s=0;
    if(w.thumb) s+=4;
    if(w.desc) s+=1;
    if(Array.isArray(w.images)&&w.images.length) s+=w.images.length*2;
    if(Array.isArray(w.stills)&&w.stills.length) s+=w.stills.length*2;
    if(Array.isArray(w.behind)&&w.behind.length) s+=w.behind.length*2;
    if(w.videoUrl||w.videoFile||w.videoLocalKey) s+=3;
    if(w.client||w.role||w.year) s+=1;
    return acc+s;
  },0);
}
const worksCandidates=[
  loadJSON(STORAGE_KEYS.works, null),
  loadJSON(STORAGE_KEYS.worksBackup, null),
  loadJSON('wnc_works_backup', null),
  loadJSON('wnc_works_v1_bak', null),
  DATA_DEFAULT.works
].filter(Array.isArray);
let works=worksCandidates.reduce((best,cur)=>scoreWorks(cur)>scoreWorks(best)?cur:best, DATA_DEFAULT.works);
if(works!==worksCandidates[0]){ try{ localStorage.setItem(STORAGE_KEYS.works, JSON.stringify(works)); }catch(e){} }
(function normalizeWorksHero(){
  const heroes=works.filter(w=>w.hero);
  if(heroes.length>1){
    heroes.slice(1).forEach(w=>{ w.hero=false; });
    persistWorks();
  }
})();
let posts=loadJSON(STORAGE_KEYS.posts, DATA_DEFAULT.posts);
let workNextId=nextId(works),workFilter='all',workView='list',editWorkId=null,workImgData=null,workGalleryData=[],workBehindData=[],workStillsData=[],workAudioData=null,workAudioMeta={name:'',type:'',size:0},workVideoBlob=null,workVideoMeta={name:'',type:'',size:0},workVideoRemove=false;
let postNextId=nextId(posts),editPostId=null,postImgData=null;
const PROJECT_STORAGE_KEY='wnc_projects_v1';
const PROJECTS_DATA_URL='projects.json';
const POSTS_DATA_URL='posts.json';
function persistWorks(){
  const okMain=saveJSON(STORAGE_KEYS.works, works);
  const okBackup=saveJSON(STORAGE_KEYS.worksBackup, works);
  return !!(okMain||okBackup);
}
function saveBrowserEdits(key,items){
  const saved=saveJSON(key,items);
  if(saved){
    try{sessionStorage.setItem(key,'edited');}catch(e){}
  }
  return saved;
}
function restoreBrowserEdits(key,items,normalize,edited){
  if(!document.body.classList.contains('is-admin')) return items;
  try{
    if(sessionStorage.getItem(key)!=='edited') return items;
  }catch(e){return items;}
  const drafts=normalize(loadJSON(key,null));
  if(!drafts) return items;
  const originalById=new Map(items.map(item=>[item.id,JSON.stringify(item)]));
  drafts.forEach(item=>{
    if(JSON.stringify(item)!==originalById.get(item.id)) edited.add(item);
  });
  return drafts;
}
function persistPosts(){return saveBrowserEdits(STORAGE_KEYS.posts,posts);}
function persistProjects(){return saveBrowserEdits(PROJECT_STORAGE_KEY,projects);}
function clonePostList(list){
  if(!Array.isArray(list)) return [];
  try{return JSON.parse(JSON.stringify(list));}
  catch(e){return list.map(item=>item&&typeof item==='object'?{...item}:item);}
}
posts=clonePostList(normalizePostListData(posts)||DATA_DEFAULT.posts);
postNextId=nextId(posts);
async function loadPostsFromJson(){
  try{
    const url=new URL(POSTS_DATA_URL, document.baseURI);
    const res=await fetch(url.href,{cache:'no-store'});
    if(!res.ok) throw new Error(`Failed to load ${POSTS_DATA_URL}: ${res.status}`);
    return normalizePostListData(await res.json());
  }catch(e){
    console.warn('posts.json load skipped', e);
    return null;
  }
}
async function hydratePostsFromJson(){
  const jsonPosts=await loadPostsFromJson();
  if(!Array.isArray(jsonPosts)) return posts;
  posts=restoreBrowserEdits(STORAGE_KEYS.posts,jsonPosts,normalizePostListData,locallyEditedPosts);
  postNextId=nextId(posts);
  return posts;
}
function cloneProjectList(list){
  if(!Array.isArray(list)) return [];
  try{return JSON.parse(JSON.stringify(list));}
  catch(e){return list.map(item=>item&&typeof item==='object'?{...item}:item);}
}
function scoreProjects(list){
  if(!Array.isArray(list)) return -1;
  return list.reduce((acc,p)=>{
    if(!p||typeof p!=='object') return acc;
    const sec=normalizeProjectRecord(p);
    let s=0;
    if(p.thumb) s+=4;
    if(p.intro||p.desc) s+=2;
    if(p.context) s+=1;
    if(p.insightTitle||p.insightBody) s+=1;
    if(p.concept) s+=1;
    if(p.strategyTitle||p.strategyBody) s+=1;
    if(p.execution) s+=1;
    if(p.result) s+=1;
    if(p.videoUrl||p.videoFile||p.videoLocalKey) s+=3;
    if(sec.leadImage||sec.contextImage||sec.insightImage||sec.insightStrategyVideo||sec.conceptImage||sec.conceptPairA||sec.conceptPairB||sec.strategyImage) s+=2;
    if(Array.isArray(sec.executionImages)&&sec.executionImages.length) s+=sec.executionImages.length;
    return acc+s;
  },0);
}
const projectCandidates=[
  loadJSON(PROJECT_STORAGE_KEY, null),
  DATA_DEFAULT.projects
].filter(Array.isArray);
let projects=cloneProjectList(normalizeProjectListData(projectCandidates.reduce((best,cur)=>scoreProjects(cur)>scoreProjects(best)?cur:best, DATA_DEFAULT.projects))||DATA_DEFAULT.projects);
async function loadProjectsFromJson(){
  try{
    const url=new URL(PROJECTS_DATA_URL, document.baseURI);
    const res=await fetch(url.href,{cache:'no-store'});
    if(!res.ok) throw new Error(`Failed to load ${PROJECTS_DATA_URL}: ${res.status}`);
    return normalizeProjectListData(await res.json());
  }catch(e){
    console.warn('projects.json load skipped', e);
    return null;
  }
}
async function hydrateProjectsFromJson(){
  const jsonProjects=await loadProjectsFromJson();
  if(!Array.isArray(jsonProjects)) return projects;
  projects=restoreBrowserEdits(PROJECT_STORAGE_KEY,jsonProjects,normalizeProjectListData,locallyEditedProjects);
  return projects;
}
function normalizeBehindEntries(input){
  if(!Array.isArray(input)) return [];
  return input.map((raw)=>{
    if(typeof raw==='string'){
      const src=raw.trim();
      return {src,cap:''};
    }
    if(!raw||typeof raw!=='object') return {src:'',cap:''};
    const src=String(raw.src||raw.url||raw.image||'').trim();
    const cap=String(raw.cap||raw.caption||'').trim();
    return {src,cap};
  }).filter(it=>it.src||it.cap);
}

// ── IndexedDB for local video uploads ──
const WNC_DB_NAME='wnc_media_v1';
const WNC_DB_STORE='work_videos';
function wncOpenDb(){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(WNC_DB_NAME,1);
    req.onupgradeneeded=()=>{
      const db=req.result;
      if(!db.objectStoreNames.contains(WNC_DB_STORE)) db.createObjectStore(WNC_DB_STORE);
    };
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
}
async function wncPutVideo(key, blob){
  const db=await wncOpenDb();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(WNC_DB_STORE,'readwrite');
    tx.objectStore(WNC_DB_STORE).put(blob, key);
    tx.oncomplete=()=>{db.close();resolve();};
    tx.onerror=()=>{db.close();reject(tx.error);};
  });
}
async function wncGetVideo(key){
  const db=await wncOpenDb();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(WNC_DB_STORE,'readonly');
    const req=tx.objectStore(WNC_DB_STORE).get(key);
    req.onsuccess=()=>{db.close();resolve(req.result||null);};
    req.onerror=()=>{db.close();reject(req.error);};
  });
}
async function wncDelVideo(key){
  const db=await wncOpenDb();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(WNC_DB_STORE,'readwrite');
    tx.objectStore(WNC_DB_STORE).delete(key);
    tx.oncomplete=()=>{db.close();resolve();};
    tx.onerror=()=>{db.close();reject(tx.error);};
  });
}

let w2ActiveVideoUrl='';
async function w2ResolveLocalVideoUrl(key){
  if(!key) return '';
  const blob=await wncGetVideo(key);
  if(!blob) return '';
  if(w2ActiveVideoUrl) try{URL.revokeObjectURL(w2ActiveVideoUrl);}catch(e){}
  w2ActiveVideoUrl=URL.createObjectURL(blob);
  return w2ActiveVideoUrl;
}
function wncIsLocalDev(){
  try{
    if(String(location.protocol||'').toLowerCase()==='file:') return true;
  }catch(e){}
  try{
    const host=String(location.host||'').toLowerCase();
    if(host.startsWith('127.0.0.1')) return true;
    if(host.startsWith('localhost')) return true;
    if(host.startsWith('[::1]')) return true;
  }catch(e){}
  const h=String(location.hostname||'').toLowerCase();
  if(!h||h==='localhost'||h==='127.0.0.1'||h==='[::1]'||h==='0.0.0.0') return true;
  if(h.indexOf('localhost')!==-1) return true;
  if(h.indexOf('127.0.0.1')!==-1) return true;
  if(h.endsWith('.local')||h.endsWith('.lan')||h.endsWith('.test')) return true;
  if(/^192\.168\.\d{1,3}\.\d{1,3}$/.test(h)) return true;
  if(/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(h)) return true;
  if(/^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(h)) return true;
  return false;
}
/** 로컬(호스트 판별) 또는 ?admin=1·localStorage wnc_admin=1 이면 관리자 UI. ?admin=0 으로 해제·저장 삭제. */
function wncApplyAdminMode(){
  const p=new URLSearchParams(location.search);
  const byOn=p.get('admin')==='1';
  const byOff=p.get('admin')==='0';
  let persisted=false;
  try{
    if(byOff) localStorage.removeItem('wnc_admin');
    else if(byOn) localStorage.setItem('wnc_admin','1');
    persisted=localStorage.getItem('wnc_admin')==='1';
  }catch(e){}
  const admin=wncIsLocalDev()||persisted||byOn;
  document.body.classList.toggle('is-admin',!!admin);
}
function wncEnableAdminMode(){
  document.body.classList.add('is-admin');
  try{ localStorage.setItem('wnc_admin','1'); }catch(e){}
}
function w2InitOnce(){
  if(w2InitOnce._done) return;
  w2InitOnce._done=true;

  document.getElementById('w2BackBtn')?.addEventListener('click', ()=>w2ShowIndex());
  const lb=document.getElementById('w2Lightbox');
  lb?.addEventListener('click',(e)=>{ if(e.target===lb || (e.target && e.target.classList?.contains('x'))) w2CloseLb(); });
  document.addEventListener('mousemove', e=>{w2MouseX=e.clientX;w2MouseY=e.clientY;});

  // resizable split
  const grid=document.getElementById('w2Grid');
  const split=document.getElementById('w2Split');
  if(grid && split){
    const KEY='wnc_work_split_left_pct_v1';
    const saved=localStorage.getItem(KEY);
    if(saved) grid.style.setProperty('--w2-left-pct', saved);

    let dragging=false;
    const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
    const onMove=(e)=>{
      if(!dragging) return;
      const r=grid.getBoundingClientRect();
      const x=clamp((e.clientX - r.left)/r.width, 0.25, 0.8);
      const pct=(x*100).toFixed(2)+'%';
      grid.style.setProperty('--w2-left-pct', pct);
      localStorage.setItem(KEY, pct);
    };
    const stop=()=>{
      if(!dragging) return;
      dragging=false;
      grid.classList.remove('is-resizing');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
    split.addEventListener('pointerdown',(e)=>{
      dragging=true;
      grid.classList.add('is-resizing');
      split.setPointerCapture?.(e.pointerId);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', stop);
      window.addEventListener('pointercancel', stop);
      onMove(e);
    });
  }
}

let w2MouseX=0,w2MouseY=0,w2PX=0,w2PY=0,w2PrevRaf=0,w2PrevVisible=false;
function w2TickPreview(){
  const wrap=document.getElementById('w2Preview');
  if(!wrap) return;
  w2PX += (w2MouseX - w2PX)*0.12;
  w2PY += (w2MouseY - w2PY)*0.12;
  wrap.style.left=w2PX+'px';
  wrap.style.top=w2PY+'px';
  w2PrevRaf=requestAnimationFrame(w2TickPreview);
}
function w2ShowPreview(item){
  const wrap=document.getElementById('w2Preview');
  const inner=document.getElementById('w2PrevInner');
  if(!wrap||!inner) return;
  if(!w2PrevVisible){
    w2PrevVisible=true;
    wrap.classList.add('on');
    w2PX=w2MouseX; w2PY=w2MouseY;
    if(!w2PrevRaf) w2PrevRaf=requestAnimationFrame(w2TickPreview);
  }
  const tag=catLabel[item.cat]||item.cat||'';
  const src=item.thumb || (item.images && item.images[0]) || '';
  inner.innerHTML = `${src?`<img src="${src}" alt="">`:`<div style="width:100%;height:100%;background:${catGrad[item.cat]};"></div>`}<div class="w2-prev-tag">${tag}</div>`;
}
function w2HidePreview(){
  const wrap=document.getElementById('w2Preview');
  if(!wrap) return;
  w2PrevVisible=false;
  wrap.classList.remove('on');
}

let w2ReelTimer=0,w2ReelIdx=0,w2Current=null;
function w2StopReel(){ if(w2ReelTimer){clearInterval(w2ReelTimer);w2ReelTimer=0;} }
function w2GoReel(i){
  w2ReelIdx=i;
  document.querySelectorAll('#w2Reel .w2-slide').forEach((s,idx)=>s.classList.toggle('on', idx===i));
  document.querySelectorAll('#w2Dots .w2-dot').forEach((d,idx)=>d.classList.toggle('on', idx===i));
}
function w2BuildDetail(item){
  w2Current=item;
  document.getElementById('w2Title').textContent=item.title||'—';
  document.getElementById('w2Client').textContent=item.client||'—';
  document.getElementById('w2Year').textContent=item.year||'—';
  document.getElementById('w2Cat').textContent=catLabel[item.cat]||item.cat||'—';
  document.getElementById('w2Role').textContent=item.role||'—';
  document.getElementById('w2Desc').textContent=item.desc||'—';

  const reel=document.getElementById('w2Reel');
  const dots=document.getElementById('w2Dots');
  if(reel) reel.innerHTML='';
  if(dots) dots.innerHTML='';
  w2StopReel();
  w2ReelIdx=0;

  const slides=[];
  if(item.images && item.images.length){
    item.images.slice(0,6).forEach(src=>slides.push({type:'img',src}));
  }else if(item.thumb){
    slides.push({type:'img',src:item.thumb});
  }
  if(item.videoLocalKey){
    slides.unshift({type:'video_local',key:item.videoLocalKey});
  }else if(item.videoFile){
    slides.unshift({type:'video_file',src:item.videoFile});
  }else{
    const embed = toEmbedUrl(item.videoUrl);
    if(embed){
      slides.unshift({type:'iframe',src:embed});
    }
  }
  if(!slides.length){
    slides.push({type:'ph',src:''});
  }

  slides.forEach((s,idx)=>{
    const div=document.createElement('div');
    div.className='w2-slide'+(idx===0?' on':'');
    if(s.type==='img') div.innerHTML=`<img src="${s.src}" alt="">`;
    else if(s.type==='iframe') div.innerHTML=`<iframe src="${s.src}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
    else if(s.type==='video_local') div.innerHTML=`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.25);font-family:'League Spartan',sans-serif;font-weight:900;letter-spacing:2px;text-transform:uppercase;">Loading video…</div>`;
    else if(s.type==='video_file') div.innerHTML=`<video src="${s.src}" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block"></video>`;
    else div.innerHTML=`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.25);font-family:'League Spartan',sans-serif;font-weight:900;letter-spacing:2px;text-transform:uppercase;">No media</div>`;
    reel?.appendChild(div);
    if(slides.length>1){
      const dot=document.createElement('div');
      dot.className='w2-dot'+(idx===0?' on':'');
      dot.addEventListener('click',()=>w2GoReel(idx));
      dots?.appendChild(dot);
    }
  });

  if(slides.length>1){
    w2ReelTimer=setInterval(()=>{w2GoReel((w2ReelIdx+1)%slides.length);}, 2800);
  }

  const stills=document.getElementById('w2Stills');
  if(stills){
    const arr = (item.stills && item.stills.length) ? item.stills.slice(0,12)
      : (item.images && item.images.length) ? item.images.slice(0,6)
      : (item.thumb ? [item.thumb] : []);
    stills.innerHTML = arr.length ? arr.map(src=>`<div class="w2-still" data-src="${src}"><img src="${src}" alt=""></div>`).join('') : `<div class="w2-ph"><span>No stills</span></div>`;
    stills.querySelectorAll('.w2-still').forEach(el=>el.addEventListener('click',()=>w2OpenLb(el.getAttribute('data-src')||'')));
  }

  // main cut click -> lightbox (active image slide only)
  if(reel){
    reel.onclick = ()=>{
      const active=reel.querySelector('.w2-slide.on img');
      if(active && active.getAttribute('src')) w2OpenLb(active.getAttribute('src'));
    };
  }

  // If local video exists, resolve after DOM insertion
  const localIdx = slides.findIndex(x=>x.type==='video_local');
  if(localIdx>=0 && reel){
    w2ResolveLocalVideoUrl(slides[localIdx].key).then(url=>{
      if(!url) return;
      const slideEl=reel.querySelectorAll('.w2-slide')[localIdx];
      if(!slideEl) return;
      slideEl.innerHTML = `<video src="${url}" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block"></video>`;
    }).catch(()=>{});
  }

  // Right column: behind items with captions + optional audio
  const right=document.getElementById('detailRightW2');
  if(right){
    const behindArr = normalizeBehindEntries(item.behind);
    const behindHtml = behindArr.length ? `
      <div class="w2-behind">
        ${behindArr.map(it=>`
          <div class="w2-bitem">
            <div class="w2-brow">
              <div class="w2-bimg">${it.src?`<img src="${it.src}" alt="">`:''}</div>
              <div class="w2-bcap">${((it.cap && String(it.cap).trim().length)? it.cap : '샘플 캡션 텍스트가 여기에 들어갑니다.').replace(/</g,'&lt;')}</div>
            </div>
          </div>
        `).join('')}
      </div>
    ` : `
      <div class="w2-sec"><div class="w2-sec-h">Planning</div><div class="w2-ph"><span>Concept / Notes</span></div></div>
      <div class="w2-sec"><div class="w2-sec-h">Storyboard</div><div class="w2-ph"><span>Frames</span></div></div>
      <div class="w2-sec"><div class="w2-sec-h">On Set</div><div class="w2-ph"><span>Making</span></div></div>
    `;

    const audio = item.audio && item.audio.src ? item.audio : null;
    const audioHtml = audio ? `
      <div class="w2-sec" style="margin-top:18px">
        <div class="w2-sec-h">Audio</div>
        <div class="audio-block" id="w2AudioBlock" style="cursor:none">
          <div class="audio-play-btn" id="w2PlayBtn" style="border-color:rgba(10,10,10,.55)"></div>
          <div class="audio-info">
            <div class="audio-title" id="w2AudioTitle" style="font-family:'League Spartan',sans-serif;font-weight:900;letter-spacing:1.8px;text-transform:uppercase;font-size:10px">${(audio.name||'Audio').replace(/</g,'&lt;')}</div>
            <div class="audio-dur" id="w2AudioDur" style="font-family:'League Spartan',sans-serif;letter-spacing:1.6px;text-transform:uppercase;font-size:9px">0:00</div>
          </div>
        </div>
        <audio id="w2AudioEl" preload="metadata"></audio>
      </div>
    ` : '';

    const footerHtml = `
      <div class="w2-endpad"></div>
      <div class="w2-detail-footer">
        <div class="l">©2021 - 2026 WRITE NOW COMPANY</div>
        <div class="i">General inquiries: <a href="mailto:${COPY.contactEmail}">${COPY.contactEmail}</a></div>
        <div class="i">Instagram: <a href="${COPY.instagramUrl}" target="_blank" rel="noopener noreferrer">${COPY.instagramHandle}</a></div>
      </div>
      <div class="w2-endpad"></div>
    `;

    right.innerHTML = `<div class="w2-behind-title">Case Study</div>${behindHtml}${audioHtml}${footerHtml}`;

    // behind image click to lightbox
    right.querySelectorAll('.w2-bimg img').forEach(img=>img.addEventListener('click',()=>w2OpenLb(img.getAttribute('src')||'')));

    if(audio){
      const fmt=(t)=>{t=Math.max(0,Math.floor(t||0));const m=Math.floor(t/60);const s=String(t%60).padStart(2,'0');return `${m}:${s}`;};
      const el=right.querySelector('#w2AudioEl');
      const block=right.querySelector('#w2AudioBlock');
      const playBtn=right.querySelector('#w2PlayBtn');
      const dur=right.querySelector('#w2AudioDur');
      if(playBtn){
        playBtn.innerHTML = `<svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1L9 6L1 11V1Z" fill="currentColor"/></svg>`;
      }
      if(el){
        el.src=audio.src;
        el.onloadedmetadata=()=>{ if(dur) dur.textContent = `${fmt(0)} / ${fmt(el.duration||0)}`; };
        el.ontimeupdate=()=>{ if(dur) dur.textContent = `${fmt(el.currentTime)} / ${fmt(el.duration||0)}`; };
      }
      if(block && el){
        block.onclick=()=>{
          if(el.paused){ el.play(); if(playBtn) playBtn.innerHTML=`<svg width="10" height="12" viewBox="0 0 10 12" fill="none"><rect x="1" y="1" width="3" height="10" fill="currentColor"/><rect x="6" y="1" width="3" height="10" fill="currentColor"/></svg>`; }
          else { el.pause(); if(playBtn) playBtn.innerHTML=`<svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1L9 6L1 11V1Z" fill="currentColor"/></svg>`; }
        };
        el.onended=()=>{ if(playBtn) playBtn.innerHTML=`<svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1L9 6L1 11V1Z" fill="currentColor"/></svg>`; };
      }
    }
  }
}
function w2ShowDetail(item){
  w2HidePreview();
  w2BuildDetail(item);
  const dv=document.getElementById('w2Detail');
  const workPage=document.getElementById('page-work');
  if(workPage) workPage.classList.add('work-detail-open');
  document.body.classList.add('work-detail-open');
  dv?.classList.add('on');
  dv?.setAttribute('aria-hidden','false');
}
function w2ShowIndex(){
  w2StopReel();
  const dv=document.getElementById('w2Detail');
  const workPage=document.getElementById('page-work');
  if(workPage) workPage.classList.remove('work-detail-open');
  document.body.classList.remove('work-detail-open');
  dv?.classList.remove('on');
  dv?.setAttribute('aria-hidden','true');
}
function w2OpenLb(src){
  const lb=document.getElementById('w2Lightbox');
  const img=document.getElementById('w2LbImg');
  if(!lb||!img) return;
  img.src=src;
  lb.classList.add('on');
  lb.setAttribute('aria-hidden','false');
}
function w2CloseLb(){
  const lb=document.getElementById('w2Lightbox');
  const img=document.getElementById('w2LbImg');
  if(img) img.src='';
  lb?.classList.remove('on');
  lb?.setAttribute('aria-hidden','true');
}
function syncAboutWorkReel(listEl){
  const list=listEl||document.getElementById('wkList');
  if(!list) return;
  const aw=document.body.classList.contains('about-with-work');
  if(!aw){
    if(!list.classList.contains('about-work-reel-ready') && !list.querySelector('.w2-row[data-reel-clone="true"]')) return;
    [...list.querySelectorAll('.w2-row[data-reel-clone="true"]')].forEach(el=>el.remove());
    list.classList.remove('about-work-reel-ready');
    return;
  }
  [...list.querySelectorAll('.w2-row[data-reel-clone="true"]')].forEach(el=>el.remove());
  list.classList.remove('about-work-reel-ready');
  const disableReel=(
    (window.matchMedia&&window.matchMedia('(max-width:980px)').matches)||
    (window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );
  if(disableReel) return;
  const originals=[...list.querySelectorAll('.w2-row')];
  if(!originals.length) return;
  originals.forEach((row)=>{
    const clone=row.cloneNode(true);
    clone.setAttribute('data-reel-clone','true');
    list.appendChild(clone);
  });
  list.classList.add('about-work-reel-ready');
}

function renderWork(){
  const workPage=document.getElementById('page-work');
  if(!workPage) return;
  w2InitOnce();
  const isAdmin=document.body.classList.contains('is-admin');
  const filtered=workFilter==='all'?works:works.filter(w=>w.cat===workFilter);
  document.getElementById('wkCount').textContent=`— ${String(filtered.length).padStart(2,'0')} COLUMNS`;

  const wkIndex=document.getElementById('wkIndex');
  const list=document.getElementById('wkList');
  const grid=document.getElementById('wkGrid');
  const thumbBtn=document.getElementById('workViewThumbBtn');
  const listBtn=document.getElementById('workViewListBtn');
  if(thumbBtn) thumbBtn.classList.toggle('active',workView==='thumb');
  if(listBtn) listBtn.classList.toggle('active',workView==='list');
  if(list){
    wkIndex?.classList.toggle('is-list', workView==='list');
    list.innerHTML='';
    if(!filtered.length){
      list.innerHTML='<div class="empty-state" style="padding:40px 24px"><p>아직 작업물이 없습니다</p></div>';
      if(grid) grid.style.display='none';
      return;
    }
    filtered.forEach((item,i)=>{
      const row=document.createElement('div');
      row.className='w2-row';
      if(workView==='thumb' && item.hero) row.classList.add('w2-row--hero');
      if(workView==='thumb'){
        const ars=item.orient==='vertical' ? ['3/4','4/5','2/3'] : ['4/3','5/4','3/2'];
        let ar=ars[i % ars.length];
        if(item.hero){
          ar=item.orient==='vertical' ? '3/4' : '16/9';
        }
        row.style.setProperty('--card-ar', ar);
      }else{
        row.style.removeProperty('--card-ar');
      }
      const thumb=item.thumb
        ? `<img src="${item.thumb}" alt="${item.title||'project thumbnail'}" loading="lazy">`
        : `<div class="w2-card-ph" style="background:${catGrad[item.cat]||'var(--dark)'}">${catLabel[item.cat]||'Project'}</div>`;
      const catBadgeText=(catLabel[item.cat]||item.cat||'').trim();
      const desc=(item.desc||'').trim() || '프로젝트 설명이 여기에 표시됩니다.';
      row.innerHTML = `
        ${workView==='list'
          ? `
            <span class="w2-num">${String(i+1).padStart(2,'0')}</span>
            <span class="w2-title">${item.title||'—'}</span>
            <span class="w2-cat">${catLabel[item.cat]||item.cat||'—'}</span>
            <span class="w2-year">${item.year||'—'}</span>
          `
          : `
            <div class="w2-card-thumb">${thumb}
              ${catBadgeText?`<span class="w2-cat-badge">${catBadgeText}</span>`:''}
              <div class="w2-card-overlay">
                <div class="w2-card-overlay-k">Description</div>
                <div class="w2-card-overlay-p">${desc}</div>
              </div>
            </div>
            <div class="w2-card-meta">
              <div class="w2-title">${item.title||'—'}</div>
            </div>
          `
        }
      `;
      if(workView==='list'){
        row.addEventListener('mouseenter',()=>w2ShowPreview(item));
        row.addEventListener('mouseleave',()=>w2HidePreview());
      }
      row.addEventListener('click',()=>w2ShowDetail(item));
      if(isAdmin) row.addEventListener('contextmenu',e=>{e.preventDefault();openWorkEditor(item.id);});
      list.appendChild(row);
    });
    syncAboutWorkReel(list);
    if(grid) grid.style.display='none';
    return;
  }

  // fallback to old grid if list not present
  if(!grid) return;
  grid.style.display='';
  grid.innerHTML='';
  if(!filtered.length){grid.innerHTML='<div class="empty-state" style="grid-column:1/-1"><p>아직 작업물이 없습니다</p></div>';return;}
  filtered.forEach(item=>{const d=document.createElement('div');d.className='wk-item';d.dataset.orient=item.orient;d.innerHTML=`<div class="wk-thumb-wrap">${item.thumb?`<img class="wk-thumb" src="${item.thumb}" alt="${item.title}">`:`<div class="wk-thumb wk-ph" style="background:${catGrad[item.cat]};width:100%;height:100%;">${catLabel[item.cat]}</div>`}<div class="wk-overlay"><div class="wk-ov-title">${item.title}</div><div class="wk-ov-cat">${catLabel[item.cat]}</div></div>${item.videoUrl?`<div class="wk-play-btn"><svg class="play-icon" viewBox="0 0 10 12"><polygon points="0,0 10,6 0,12"/></svg></div>`:''}</div><div class="wk-meta"><div class="wk-meta-title">${item.title}</div><div class="wk-meta-cat">${catLabel[item.cat]}</div></div>`;d.querySelector('.wk-thumb-wrap').addEventListener('click',()=>openWkModal(item));if(isAdmin)d.addEventListener('contextmenu',e=>{e.preventDefault();openWorkEditor(item.id);});grid.appendChild(d);});
}
let projectMedia=[];
let projectMediaIdx=0;
let projectMediaTimer=0;
let projectDetailInited=false;
let editProjectId=null;
let projectInlineMediaObserver=null;
let projectCurrentItem=null;
function projectStopAuto(){
  if(projectMediaTimer){
    clearInterval(projectMediaTimer);
    projectMediaTimer=0;
  }
}
function projectRenderMedia(){
  const reel=document.getElementById('projectReel');
  const dots=document.getElementById('projectDots');
  if(!reel||!dots) return;
  reel.innerHTML=projectHeroMedia(projectCurrentItem,projectMedia[projectMediaIdx]);
  dots.innerHTML=projectMedia.map((_,idx)=>`<button type="button" class="project-dot ${idx===projectMediaIdx?'on':''}" data-i="${idx}" aria-label="slide ${idx+1}"></button>`).join('');
  dots.querySelectorAll('.project-dot').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const next=Number(btn.getAttribute('data-i'));
      if(!Number.isFinite(next)) return;
      projectMediaIdx=next;
      projectRenderMedia();
    });
  });
}
function projectBuildDetail(item){
  const main=document.getElementById('projectDetailMain');
  if(main) main.innerHTML=renderProjectDetail(item);
  startProjectMedia(item);
}
function startProjectMedia(item){
  projectMedia=getProjectMedia(item);
  projectMediaIdx=0;
  projectCurrentItem=item;
  projectRenderMedia();
  projectStopAuto();
  if(projectMedia.length>1){
    projectMediaTimer=window.setInterval(()=>{
      projectMediaIdx=(projectMediaIdx+1)%projectMedia.length;
      projectRenderMedia();
    },4200);
  }
}
function projectOpenDetail(item){
  const detail=document.getElementById('projectDetail');
  const page=document.getElementById('page-project');
  const grid=document.getElementById('projectGrid');
  if(!detail||!page) return;
  const isAdmin=document.body.classList.contains('is-admin');
  if(projectIsPrivate(item)&&!isAdmin) return;
  projectBuildDetail(item);
  const main=document.getElementById('projectDetailMain');
  const sc=document.getElementById('projectDetailScroll');
  if(sc) sc.scrollTop=0;
  main?.querySelectorAll(':scope > *').forEach(el=>{
    el.classList.add('enter-element');
    el.classList.remove('visible');
    el.style.transitionDelay='0ms';
  });
  const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  detail.inert=false;
  detail.classList.add('on');
  detail.setAttribute('aria-hidden','false');
  page.classList.add('project-detail-open');
  document.body.classList.add('project-detail-open');
  if(!reduceMotion&&main){
    requestAnimationFrame(()=>{
      const els=[...main.querySelectorAll('.enter-element')];
      els.forEach((el)=>{el.style.transitionDelay='0ms';});
      main.offsetHeight;
      els.forEach(el=>el.classList.add('visible'));
    });
  }else if(main){
    main.querySelectorAll('.enter-element').forEach(el=>el.classList.add('visible'));
  }
  projectInitInlineMediaAutoplay();
  if(grid){
    window.setTimeout(()=>{
      grid.classList.remove('is-picking');
      grid.querySelectorAll('.project-card.is-press').forEach(c=>c.classList.remove('is-press'));
      grid.querySelectorAll('.project-card.is-picked').forEach(c=>c.classList.remove('is-picked'));
      grid.querySelectorAll('.card-inner.flipped').forEach(el=>el.classList.remove('flipped'));
    },260);
  }
}
function projectStopInlineMediaAutoplay(){
  if(projectInlineMediaObserver){
    try{projectInlineMediaObserver.disconnect();}catch(e){}
    projectInlineMediaObserver=null;
  }
  const root=document.getElementById('projectDetailMain');
  if(!root) return;
  root.querySelectorAll('video[data-pd-autoplay="video"]').forEach(v=>{
    try{v.pause();}catch(e){}
  });
}
function projectInitInlineMediaAutoplay(){
  projectStopInlineMediaAutoplay();
  const root=document.getElementById('projectDetailMain');
  const scroller=document.getElementById('projectDetailScroll');
  if(!root||!scroller) return;
  const targets=[...root.querySelectorAll('[data-pd-autoplay]')];
  if(!targets.length) return;
  if(!('IntersectionObserver' in window)){
    targets.forEach(el=>{
      if(el.tagName==='VIDEO'){
        try{el.play()?.catch(()=>{});}catch(e){}
      }else if(el.tagName==='IFRAME'){
        const src=el.getAttribute('data-autoplay-src')||'';
        if(src && el.getAttribute('src')!==src) el.setAttribute('src',src);
      }
    });
    return;
  }
  projectInlineMediaObserver=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      const el=entry.target;
      const visible=entry.isIntersecting&&entry.intersectionRatio>=0.5;
      if(el.tagName==='VIDEO'){
        if(visible){
          try{
            if(el.ended || (Number.isFinite(el.duration) && el.duration>0 && el.currentTime >= Math.max(0,el.duration-.12))){
              el.currentTime=0;
            }
          }catch(e){}
          try{el.play()?.catch(()=>{});}catch(e){}
        }else{
          try{el.pause();}catch(e){}
        }
      }else if(el.tagName==='IFRAME'){
        const src=el.getAttribute('data-autoplay-src')||'';
        if(visible && src && el.getAttribute('src')!==src){
          el.setAttribute('src',src);
        }else if(!visible && el.getAttribute('src')!=='about:blank'){
          el.setAttribute('src','about:blank');
        }
      }
    });
  },{root:scroller,threshold:[0.5,0.8],rootMargin:'0px'});
  targets.forEach(el=>projectInlineMediaObserver.observe(el));
}
function projectCloseDetail(){
  projectStopInlineMediaAutoplay();
  const detail=document.getElementById('projectDetail');
  const page=document.getElementById('page-project');
  const grid=document.getElementById('projectGrid');
  document.querySelector('#page-project .project-shell')?.classList.remove('project-shell--fade');
  if(grid){
    grid.classList.remove('is-picking');
    grid.querySelectorAll('.project-card.is-press').forEach(c=>c.classList.remove('is-press'));
    grid.querySelectorAll('.project-card.is-picked').forEach(c=>c.classList.remove('is-picked'));
    grid.querySelectorAll('.card-inner.flipped').forEach(el=>el.classList.remove('flipped'));
  }
  if(detail){
    detail.inert=true;
    detail.classList.remove('on');
    detail.setAttribute('aria-hidden','true');
  }
  if(page) page.classList.remove('project-detail-open');
  document.body.classList.remove('project-detail-open');
  projectStopAuto();
}
function projectInitDetailOnce(){
  if(projectDetailInited) return;
  projectDetailInited=true;
  document.getElementById('projectBackBtn')?.addEventListener('click',event=>{
    if(!plainLinkClick(event)||document.body.dataset.detail==='project') return;
    event.preventDefault();
    projectCloseDetail();
  });
  document.addEventListener('keydown',function(ev){
    if(ev.key==='Escape'&&document.getElementById('projectDetail')?.classList.contains('on')){
      ev.preventDefault();
      if(document.body.dataset.detail==='project') location.assign(sitePaths.project);
      else projectCloseDetail();
    }
    if(!document.getElementById('projectDetail')?.classList.contains('on')) return;
    if(ev.key==='ArrowRight'&&projectMedia.length>1){
      ev.preventDefault();
      projectMediaIdx=(projectMediaIdx+1)%projectMedia.length;
      projectRenderMedia();
    }else if(ev.key==='ArrowLeft'&&projectMedia.length>1){
      ev.preventDefault();
      projectMediaIdx=(projectMediaIdx-1+projectMedia.length)%projectMedia.length;
      projectRenderMedia();
    }
  });
}
function openProjectEditor(id){
  if(!document.body.classList.contains('is-admin')) wncEnableAdminMode();
  const isNew=id==null;
  const item=isNew?{}:(projects.find(p=>Number(p.id)===Number(id))||null);
  if(!isNew&&!item) return;
  editProjectId=isNew?null:item.id;
  document.getElementById('eTitleProject').textContent=isNew?'ADD PROJECT':'EDIT PROJECT';
  document.getElementById('prjTitle').value=item?.title||'';
  document.getElementById('prjCat').value=item?.cat||'branding';
  const agencyClient=String(
    (item?.agencyClient!=null && String(item.agencyClient).trim())
      ? item.agencyClient
      : [item?.agency||'WRITE NOW COMPANY', item?.client||''].map(x=>String(x||'').trim()).filter(Boolean).join(' + ')
  ).trim();
  document.getElementById('prjAgencyClient').value=agencyClient;
  document.getElementById('prjYear').value=item?.year||'';
  document.getElementById('prjRole').value=item?.role||'';
  document.getElementById('prjPrivate').checked=projectIsPrivate(item);
  document.getElementById('prjThumb').value=item?.thumb||'';
  document.getElementById('prjIntro').value=item?.intro||item?.desc||'';
  document.getElementById('prjContext').value=item?.context||'';
  document.getElementById('prjInsightTitle').value=item?.insightTitle||'';
  document.getElementById('prjInsightBody').value=item?.insightBody||'';
  document.getElementById('prjConcept').value=item?.concept||'';
  document.getElementById('prjStrategyTitle').value=item?.strategyTitle||'';
  document.getElementById('prjStrategyBody').value=item?.strategyBody||'';
  const rawEx=item?.execution;
  document.getElementById('prjExecution').value=Array.isArray(rawEx)
    ?rawEx.map(v=>String(v||'').trim()).filter(Boolean).join('\n')
    :String(rawEx||'');
  document.getElementById('prjResult').value=item?.result||'';
  const norm=normalizeProjectRecord(item||{});
  document.getElementById('prjLeadImage').value=norm.leadImage||'';
  document.getElementById('prjContextImage').value=norm.contextImage||'';
  document.getElementById('prjInsightImage').value=norm.insightImage||'';
  document.getElementById('prjInsightStrategyVideo').value=norm.insightStrategyVideo||'';
  document.getElementById('prjConceptImage').value=norm.conceptImage||'';
  document.getElementById('prjConceptPairA').value=norm.conceptPairA||'';
  document.getElementById('prjConceptPairB').value=norm.conceptPairB||'';
  document.getElementById('prjStrategyImage').value=norm.strategyImage||'';
  const execLines=Array.isArray(norm.executionImages)?norm.executionImages:[];
  document.getElementById('prjExecutionImages').value=execLines.join('\n');
  openModal('projectEditorBd');
}
function saveProjectEdit(){
  if(!document.body.classList.contains('is-admin')) return;
  const isNew=!editProjectId;
  const idx=isNew?-1:projects.findIndex(p=>Number(p.id)===Number(editProjectId));
  if(!isNew&&idx<0){alert('프로젝트를 찾을 수 없습니다.');return;}
  const prev=isNew?{
    id:nextId(projects),
    title:'',
    cat:'branding',
    agencyClient:'WRITE NOW COMPANY',
    year:'',
    role:'',
    intro:'',
    context:'',
    insightTitle:'',
    insightBody:'',
    concept:'',
    strategyTitle:'',
    strategyBody:'',
    execution:'',
    result:'',
    thumb:'',
    leadImage:'',
    contextImage:'',
    insightImage:'',
    insightStrategyVideo:'',
    conceptImage:'',
    conceptPairA:'',
    conceptPairB:'',
    strategyImage:'',
    executionImages:[],
    isPrivate:false
  }:(projects[idx]||{});
  const title=document.getElementById('prjTitle').value.trim();
  if(!title){alert('제목을 입력해주세요.');return;}
  const executionImages=(document.getElementById('prjExecutionImages').value||'')
    .split('\n').map(v=>v.trim()).filter(Boolean);
  const next={
    ...prev,
    title,
    cat:document.getElementById('prjCat').value,
    agencyClient:document.getElementById('prjAgencyClient').value.trim(),
    year:document.getElementById('prjYear').value.trim(),
    role:document.getElementById('prjRole').value.trim(),
    thumb:document.getElementById('prjThumb').value.trim(),
    intro:document.getElementById('prjIntro').value.trim(),
    desc:document.getElementById('prjIntro').value.trim(),
    context:document.getElementById('prjContext').value.trim(),
    insightTitle:document.getElementById('prjInsightTitle').value.trim(),
    insightBody:document.getElementById('prjInsightBody').value.trim(),
    concept:document.getElementById('prjConcept').value.trim(),
    strategyTitle:document.getElementById('prjStrategyTitle').value.trim(),
    strategyBody:document.getElementById('prjStrategyBody').value.trim(),
    execution:document.getElementById('prjExecution').value.trim(),
    result:document.getElementById('prjResult').value.trim(),
    isPrivate:!!document.getElementById('prjPrivate').checked,
    leadImage:document.getElementById('prjLeadImage').value.trim(),
    contextImage:document.getElementById('prjContextImage').value.trim(),
    insightImage:document.getElementById('prjInsightImage').value.trim(),
    insightStrategyVideo:toEmbedUrl(document.getElementById('prjInsightStrategyVideo').value.trim()),
    conceptImage:document.getElementById('prjConceptImage').value.trim(),
    conceptPairA:document.getElementById('prjConceptPairA').value.trim(),
    conceptPairB:document.getElementById('prjConceptPairB').value.trim(),
    strategyImage:document.getElementById('prjStrategyImage').value.trim(),
    executionImages:executionImages,
  };
  if(isNew) projects.unshift(next);
  else projects[idx]=next;
  const ok=persistProjects();
  if(!ok){alert('프로젝트 저장에 실패했습니다. 브라우저 저장공간을 확인해주세요.');return;}
  closeModal('projectEditorBd');
  editProjectId=null;
  locallyEditedProjects.add(next);
  renderProjectPage();
}
function projectPickThenOpen(grid,card,item,href){
  const open=()=>href?location.assign(href):projectOpenDetail(item);
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!grid){
    open();
    return;
  }
  if(grid.classList.contains('is-picking')) return;
  const inner=card.querySelector('.card-inner');
  const shell=document.querySelector('#page-project .project-shell');
  grid.classList.add('is-picking');
  card.classList.add('is-press');
  card.classList.add('is-picked');
  inner?.classList.add('flipped');
  shell?.classList.add('project-shell--fade');
  window.setTimeout(open,700);
}
function projectReorderProjectsFromDom(grid){
  const cards=[...grid.querySelectorAll('.project-card[data-project-id]')];
  if(!cards.length) return false;
  const nextOrder=cards.map(c=>Number(c.getAttribute('data-project-id'))).filter(Number.isFinite);
  if(!nextOrder.length) return false;
  const map=new Map(projects.map(p=>[Number(p.id),p]));
  const next=[];
  for(let i=0;i<nextOrder.length;i++){
    const it=map.get(nextOrder[i]);
    if(it) next.push(it);
  }
  if(next.length!==projects.length) return false;
  let changed=false;
  for(let i=0;i<next.length;i++){
    if(Number(next[i].id)!==Number(projects[i].id)){
      changed=true;
      break;
    }
  }
  if(!changed) return null;
  projects=next;
  return true;
}
function projectWireReorderDnD(grid){
  if(!grid||grid._wncProjectDnD) return;
  grid._wncProjectDnD=true;
  let dragId=null;
  function clearOver(){
    grid.querySelectorAll('.project-card.is-drag-over').forEach(c=>c.classList.remove('is-drag-over'));
  }
  grid.addEventListener('dragstart',(e)=>{
    if(!document.body.classList.contains('is-admin')) return;
    if(document.getElementById('projectDetail')?.classList.contains('on')) return;
    const card=e.target && e.target.closest && e.target.closest('.project-card[data-project-id]');
    if(!card||!grid.contains(card)) return;
    dragId=Number(card.getAttribute('data-project-id'));
    if(!Number.isFinite(dragId)) return;
    card.classList.add('is-dragging');
    try{
      e.dataTransfer.effectAllowed='move';
      e.dataTransfer.setData('text/plain', String(dragId));
    }catch(err){}
  });
  grid.addEventListener('dragend',(e)=>{
    const card=e.target && e.target.closest && e.target.closest('.project-card[data-project-id]');
    if(card) card.classList.remove('is-dragging');
    clearOver();
    dragId=null;
  });
  grid.addEventListener('dragover',(e)=>{
    if(!document.body.classList.contains('is-admin')) return;
    if(document.getElementById('projectDetail')?.classList.contains('on')) return;
    if(!dragId) return;
    e.preventDefault();
    try{e.dataTransfer.dropEffect='move';}catch(err){}
    const card=e.target && e.target.closest && e.target.closest('.project-card[data-project-id]');
    clearOver();
    if(card&&grid.contains(card)) card.classList.add('is-drag-over');
  });
  grid.addEventListener('dragleave',(e)=>{
    const related=e.relatedTarget;
    if(related && grid.contains(related)) return;
    clearOver();
  });
  grid.addEventListener('drop',(e)=>{
    if(!document.body.classList.contains('is-admin')) return;
    if(document.getElementById('projectDetail')?.classList.contains('on')) return;
    e.preventDefault();
    let id=dragId;
    try{
      const raw=e.dataTransfer.getData('text/plain');
      const n=Number(raw);
      if(Number.isFinite(n)) id=n;
    }catch(err){}
    if(!Number.isFinite(id)) return;
    const dragged=grid.querySelector(`.project-card[data-project-id="${id}"]`);
    if(!dragged) return;
    const target=e.target && e.target.closest && e.target.closest('.project-card[data-project-id]');
    clearOver();
    dragged.classList.remove('is-dragging');
    dragId=null;
    if(target&&grid.contains(target)&&target!==dragged){
      const rect=target.getBoundingClientRect();
      const before=e.clientX < rect.left + rect.width/2;
      if(before) grid.insertBefore(dragged,target);
      else grid.insertBefore(dragged,target.nextSibling);
    }else{
      grid.appendChild(dragged);
    }
    const reordered=projectReorderProjectsFromDom(grid);
    if(reordered===false) return;
    if(reordered===null) return;
    const ok=persistProjects();
    if(!ok){
      alert('순서 저장에 실패했습니다. 브라우저 저장공간을 확인해주세요.');
      renderProjectPage();
      return;
    }
    renderProjectPage();
  });
}
const locallyEditedProjects=new WeakSet();
const locallyEditedPosts=new WeakSet();
function renderProjectPage(){
  projectInitDetailOnce();
  const isAdmin=document.body.classList.contains('is-admin');
  const grid=document.getElementById('projectGrid');
  if(!grid) return;
  if(!document.getElementById('projectDetail')?.classList.contains('on')){
    document.querySelector('#page-project .project-shell')?.classList.remove('project-shell--fade');
  }
  grid.classList.remove('is-picking');
  grid.querySelectorAll('.project-card.is-picked').forEach(c=>c.classList.remove('is-picked'));
  grid.innerHTML='';
  grid.classList.toggle('project-grid--reorder', isAdmin);
  const listForDisplay=isAdmin?projects:projects.filter(p=>!projectIsPrivate(p));
  if(!listForDisplay.length){
    grid.innerHTML='<div class="empty-state" style="grid-column:1/-1"><p>프로젝트가 아직 없습니다</p></div>';
    return;
  }
  const frag=document.createDocumentFragment();
  listForDisplay.forEach((item,idx)=>{
    const route=contentPath('project',item.id);
    const href=!projectIsPrivate(item)&&!locallyEditedProjects.has(item)&&publishedProjectRoutes.has(route)?route:'';
    const card=document.createElement('article');
    card.className='project-card';
    if(isAdmin&&projectIsPrivate(item)) card.classList.add('project-card--private');
    card.style.setProperty('--card-i',String(idx));
    card.dataset.projectId=item.id;
    card.draggable=isAdmin;
    card.innerHTML=projectCardMarkup(item,href);
    card.addEventListener('click',event=>{
      if(!plainLinkClick(event)) return;
      event.preventDefault();
      projectPickThenOpen(grid,card,item,href);
    });
    card.addEventListener('contextmenu',e=>{
      e.preventDefault();
      wncEnableAdminMode();
      openProjectEditor(item.id);
    });
    frag.appendChild(card);
  });
  grid.appendChild(frag);
  projectWireReorderDnD(grid);
}
function runWorkViewTransition(updateFn){
  const workPage=document.getElementById('page-work');
  const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canTransition=!!document.startViewTransition&&!!workPage&&workPage.classList.contains('active')&&!reduceMotion;
  if(canTransition){document.startViewTransition(()=>updateFn());}
  else updateFn();
}
function filterWork(f){
  runWorkViewTransition(()=>{
    workFilter=f;
    document.querySelectorAll('.f-btn').forEach(b=>b.classList.toggle('active',b.dataset.filter===f));
    renderWork();
  });
}
function setWorkView(mode){
  if(mode!=='list') return;
  runWorkViewTransition(()=>{
    workView='list';
    renderWork();
  });
}
function openWkModal(item){
  document.getElementById('mCat').textContent=catLabel[item.cat];
  document.getElementById('mTitle').textContent=item.title;
  document.getElementById('mDesc').textContent=item.desc;
  document.getElementById('mChips').innerHTML=item.tags.map(t=>`<span class="m-chip">${t}</span>`).join('');
  const vw=document.getElementById('mVideoWrap');
  vw.classList.remove('m-video--gallery');
  if(item.cat==='editorial'&&item.images&&item.images.length){
    vw.classList.add('m-video--gallery');
    vw.innerHTML=`<div class="m-gallery">${item.images.map(src=>`<img src="${src}" alt="">`).join('')}</div>`;
  }else if(item.videoLocalKey){
    vw.innerHTML=`<div style="background:var(--dark);width:100%;height:100%;display:flex;align-items:center;justify-content:center;aspect-ratio:16/9;"><span style="font-family:'League Spartan',sans-serif;font-weight:900;font-size:12px;color:rgba(255,255,255,.22);letter-spacing:2px;text-transform:uppercase;">Loading video…</span></div>`;
    w2ResolveLocalVideoUrl(item.videoLocalKey).then(url=>{
      if(!url) return;
      vw.innerHTML=`<video src="${url}" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;aspect-ratio:16/9;"></video>`;
    }).catch(()=>{});
  }else if(item.videoFile){
    vw.innerHTML=`<video src="${item.videoFile}" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;aspect-ratio:16/9;"></video>`;
  }else if(item.videoUrl){
    const embed=toEmbedUrl(item.videoUrl);
    vw.innerHTML=`<iframe src="${embed}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
  }else if(item.thumb){
    vw.innerHTML=`<img src="${item.thumb}" style="width:100%;height:100%;object-fit:cover;">`;
  }else{
    vw.innerHTML=`<div style="background:${catGrad[item.cat]};width:100%;height:100%;display:flex;align-items:center;justify-content:center;"><div class="play-circle"><svg width="18" height="20" viewBox="0 0 10 12" fill="rgba(255,255,255,.55)"><polygon points="0,0 10,6 0,12"/></svg></div></div>`;
  }
  openModal('wkModal');
}
function openWorkEditor(id){
  if(!document.body.classList.contains('is-admin')) return;
  editWorkId=id;
  workImgData=null;
  workGalleryData=[];
  workBehindData=[];
  workStillsData=[];
  workAudioData=null;
  workAudioMeta={name:'',type:'',size:0};
  workVideoBlob=null;
  workVideoMeta={name:'',type:'',size:0};
  workVideoRemove=false;
  document.getElementById('wGalleryPreview').innerHTML='';
  document.getElementById('wStillsPreview').innerHTML='';
  document.getElementById('wBehindList').innerHTML='';
  document.getElementById('wAudioName').textContent='No file';
  document.getElementById('wAudioSub').textContent='mp3/wav/m4a';
  const audioInput=document.getElementById('wAudioInput');
  if(audioInput) audioInput.value='';
  document.getElementById('wVideoName').textContent='No file';
  document.getElementById('wVideoSub').textContent='mp4/mov/webm';
  const vidInput=document.getElementById('wVideoFileInput');
  if(vidInput) vidInput.value='';
  document.getElementById('eTitleWork').textContent=id?'EDIT WORK':'ADD WORK';
  if(id){
    const w=works.find(x=>x.id===id);
    document.getElementById('wTitle').value=w.title;
    document.getElementById('wCat').value=w.cat;
    document.getElementById('wOrient').value=w.orient;
    const wHeroEl=document.getElementById('wHero');
    if(wHeroEl) wHeroEl.checked=!!w.hero;
    document.getElementById('wClient').value=w.client||'';
    document.getElementById('wYear').value=w.year||'';
    document.getElementById('wRole').value=w.role||'';
    document.getElementById('wVideoUrl').value=w.videoUrl||'';
    document.getElementById('wDesc').value=w.desc;
    document.getElementById('wTags').value=w.tags.join(', ');
    const img=document.getElementById('workImgPrevImg');
    if(w.thumb){img.src=w.thumb;img.style.display='block';workImgData=w.thumb;}else img.style.display='none';
    if(w.cat==='editorial'&&w.images&&w.images.length){workGalleryData=w.images.slice();renderWGalleryPreview();}
    if(w.behind&&Array.isArray(w.behind)){workBehindData=normalizeBehindEntries(w.behind);renderWBehindList();}
    if(w.stills&&Array.isArray(w.stills)){workStillsData=w.stills.slice();renderWStillsPreview();}
    if(w.audio&&w.audio.src){workAudioData=w.audio.src;workAudioMeta={name:w.audio.name||'Audio',type:w.audio.type||'',size:w.audio.size||0};renderWorkAudioMeta();}
    if(w.videoLocalKey){
      document.getElementById('wVideoName').textContent = w.videoLocalMeta?.name || 'Saved video';
      document.getElementById('wVideoSub').textContent = w.videoLocalMeta?.type || 'video';
    }

    // deploy asset paths (optional)
    document.getElementById('wThumbPath').value = isAssetPath(w.thumb) ? normalizeAssetPath(w.thumb) : '';
    document.getElementById('wVideoFilePath').value = isAssetPath(w.videoFile) ? normalizeAssetPath(w.videoFile) : '';
    document.getElementById('wAudioPath').value = (w.audio && isAssetPath(w.audio.src)) ? normalizeAssetPath(w.audio.src) : '';
    document.getElementById('wStillsPaths').value = (w.stills && w.stills.length && isAssetPath(w.stills[0])) ? w.stills.map(normalizeAssetPath).join('\n') : '';
    document.getElementById('wBehindPaths').value = (w.behind && w.behind.length && w.behind[0].src && isAssetPath(w.behind[0].src))
      ? w.behind.map(b=>`${b.src} | ${b.cap||''}`).join('\n')
      : '';
  }else{
    ['wTitle','wClient','wYear','wRole','wVideoUrl','wDesc','wTags'].forEach(i=>document.getElementById(i).value='');
    document.getElementById('wCat').value='branding';
    document.getElementById('wOrient').value='horizontal';
    const wHeroNew=document.getElementById('wHero');
    if(wHeroNew) wHeroNew.checked=false;
    document.getElementById('workImgPrevImg').style.display='none';
    ['wThumbPath','wVideoFilePath','wAudioPath','wStillsPaths','wBehindPaths'].forEach(i=>{const el=document.getElementById(i); if(el) el.value='';});
  }
  toggleWEditorialGallery();
  openModal('workEditorBd');
}

function prevWorkStills(input){
  if(!input.files||!input.files.length)return;
  Array.from(input.files).forEach(file=>{
    const r=new FileReader();
    r.onload=e=>{workStillsData.push(e.target.result);renderWStillsPreview();};
    r.readAsDataURL(file);
  });
  input.value='';
}
function renderWStillsPreview(){
  const el=document.getElementById('wStillsPreview');
  if(!el)return;
  el.innerHTML=workStillsData.map((src,i)=>`<div class="w-gallery-preview-item"><img src="${src}" alt=""><button type="button" class="w-gallery-remove" data-i="${i}" aria-label="remove">×</button></div>`).join('');
  el.querySelectorAll('.w-gallery-remove').forEach(btn=>btn.addEventListener('click',()=>{workStillsData.splice(parseInt(btn.getAttribute('data-i'),10),1);renderWStillsPreview();}));
}

function renderWBehindList(){
  const el=document.getElementById('wBehindList');
  if(!el) return;
  workBehindData=normalizeBehindEntries(workBehindData);
  el.innerHTML='';
  workBehindData.forEach((it,idx)=>{
    const row=document.createElement('div');
    row.className='w-behind-item';
    row.innerHTML = `
      <div>
        <div class="w-behind-thumb">${it.src?`<img src="${it.src}" alt="">`:''}</div>
        <button class="w-behind-rm" type="button" data-i="${idx}">Remove</button>
      </div>
      <textarea class="w-behind-cap" data-i="${idx}" placeholder="캡션을 입력하세요">${it.cap||''}</textarea>
    `;
    row.querySelector('.w-behind-rm').addEventListener('click',()=>{
      workBehindData.splice(idx,1);
      renderWBehindList();
    });
    row.querySelector('.w-behind-cap').addEventListener('input',(e)=>{
      const i=Number(e.target.getAttribute('data-i'));
      if(Number.isFinite(i)&&workBehindData[i]) workBehindData[i].cap=e.target.value;
    });
    el.appendChild(row);
  });
}
function prevWorkBehind(input){
  const files=[...(input.files||[])];
  if(!files.length) return;
  files.forEach(f=>{
    const r=new FileReader();
    r.onload=()=>{workBehindData.push({src:r.result,cap:''});renderWBehindList();};
    r.readAsDataURL(f);
  });
  input.value='';
}

function renderWorkAudioMeta(){
  const n=document.getElementById('wAudioName');
  const s=document.getElementById('wAudioSub');
  if(n) n.textContent = workAudioMeta.name || (workAudioData?'Audio':'No file');
  if(s){
    if(!workAudioData){s.textContent='mp3/wav/m4a';}
    else{
      const kb = workAudioMeta.size ? Math.round(workAudioMeta.size/1024) : 0;
      s.textContent = `${workAudioMeta.type||'audio'}${kb?` · ${kb}KB`:''}`;
    }
  }
}
function prevWorkAudio(input){
  const f=(input.files&&input.files[0])||null;
  if(!f) return;
  const r=new FileReader();
  r.onload=()=>{
    workAudioData=r.result;
    workAudioMeta={name:f.name,type:f.type||'audio',size:f.size||0};
    renderWorkAudioMeta();
  };
  r.readAsDataURL(f);
}
function clearWorkAudio(){
  workAudioData=null;
  workAudioMeta={name:'',type:'',size:0};
  const audioInput=document.getElementById('wAudioInput');
  if(audioInput) audioInput.value='';
  renderWorkAudioMeta();
}

function renderWorkVideoMeta(){
  const n=document.getElementById('wVideoName');
  const s=document.getElementById('wVideoSub');
  if(n) n.textContent = workVideoMeta.name || (workVideoBlob?'Video':'No file');
  if(s){
    if(!workVideoBlob){s.textContent='mp4/mov/webm';}
    else{
      const mb = workVideoMeta.size ? (workVideoMeta.size/(1024*1024)).toFixed(1) : '';
      s.textContent = `${workVideoMeta.type||'video'}${mb?` · ${mb}MB`:''}`;
    }
  }
}
function prevWorkVideo(input){
  const f=(input.files&&input.files[0])||null;
  if(!f) return;
  workVideoBlob=f;
  workVideoMeta={name:f.name,type:f.type||'video',size:f.size||0};
  workVideoRemove=false;
  // If user uploads a file, clear embed URL to avoid confusion
  const urlEl=document.getElementById('wVideoUrl');
  if(urlEl) urlEl.value='';
  renderWorkVideoMeta();
}
function clearWorkVideo(){
  workVideoBlob=null;
  workVideoMeta={name:'',type:'',size:0};
  workVideoRemove=true; // remove previously saved video for this work when saving
  const vidInput=document.getElementById('wVideoFileInput');
  if(vidInput) vidInput.value='';
  renderWorkVideoMeta();
}
function prevWorkGallery(input){
  if(!input.files||!input.files.length)return;
  Array.from(input.files).forEach(file=>{
    const r=new FileReader();
    r.onload=e=>{workGalleryData.push(e.target.result);renderWGalleryPreview();};
    r.readAsDataURL(file);
  });
  input.value='';
}
function renderWGalleryPreview(){
  const el=document.getElementById('wGalleryPreview');
  if(!el)return;
  el.innerHTML=workGalleryData.map((src,i)=>`<div class="w-gallery-preview-item"><img src="${src}" alt=""><button type="button" class="w-gallery-remove" data-i="${i}" aria-label="remove">×</button></div>`).join('');
  el.querySelectorAll('.w-gallery-remove').forEach(btn=>btn.addEventListener('click',()=>{workGalleryData.splice(parseInt(btn.getAttribute('data-i'),10),1);renderWGalleryPreview();}));
}
function toggleWEditorialGallery(){
  const wrap=document.getElementById('wEditorialGalleryWrap');
  if(!wrap)return;
  wrap.style.display=document.getElementById('wCat').value==='editorial'?'block':'none';
}
function prevWorkImg(input){if(!input.files[0])return;const r=new FileReader();r.onload=e=>{workImgData=e.target.result;const img=document.getElementById('workImgPrevImg');img.src=e.target.result;img.style.display='block';};r.readAsDataURL(input.files[0]);}
async function saveWork(){
  if(!document.body.classList.contains('is-admin')) return;
  const title=document.getElementById('wTitle').value.trim();
  if(!title){alert('제목을 입력해주세요.');return;}
  const cat=document.getElementById('wCat').value;
  const id = editWorkId||workNextId++;
  const wantHero=!!document.getElementById('wHero')?.checked;
  if(wantHero){
    works.forEach(w=>{ if(w.id!==id) w.hero=false; });
  }
  const item={
    id,
    title,
    cat,
    orient:document.getElementById('wOrient').value,
    hero:wantHero,
    client:document.getElementById('wClient').value.trim(),
    year:document.getElementById('wYear').value.trim(),
    role:document.getElementById('wRole').value.trim(),
    thumb:workImgData||'',
    videoUrl:toEmbedUrl(document.getElementById('wVideoUrl').value),
    videoFile:'',
    desc:document.getElementById('wDesc').value.trim(),
    tags:document.getElementById('wTags').value.split(',').map(t=>t.trim()).filter(Boolean),
    images:cat==='editorial'?workGalleryData.slice():[],
    stills:workStillsData.slice(),
    behind:normalizeBehindEntries(workBehindData),
    audio:workAudioData?{src:workAudioData,name:workAudioMeta.name,type:workAudioMeta.type,size:workAudioMeta.size}:null,
    videoLocalKey:null,
    videoLocalMeta:null
  };
  // Deploy asset paths override (assets/...)
  const thumbPath=normalizeAssetPath(document.getElementById('wThumbPath')?.value||'');
  const videoFilePath=normalizeAssetPath(document.getElementById('wVideoFilePath')?.value||'');
  const audioPath=normalizeAssetPath(document.getElementById('wAudioPath')?.value||'');
  const stillsPaths=normalizeAssetLines(document.getElementById('wStillsPaths')?.value||'');
  const behindLines=normalizeAssetLines(document.getElementById('wBehindPaths')?.value||'');

  if(isAssetPath(thumbPath)) item.thumb=thumbPath;
  if(isAssetPath(videoFilePath)){ item.videoFile=videoFilePath; item.videoUrl=''; }
  if(isAssetPath(audioPath)) item.audio={src:audioPath,name:item.audio?.name||'Audio',type:'audio',size:0};
  if(stillsPaths.length && stillsPaths.every(isAssetPath)) item.stills=stillsPaths;
  if(behindLines.length && behindLines.every(line=>isAssetPath(line.split('|')[0]))){
    item.behind = normalizeBehindEntries(normalizeBehindAssetLines(behindLines));
  }

  // Persist local video to IndexedDB (optional)
  const existing = editWorkId ? works.find(w=>w.id===editWorkId) : null;
  const existingKey = existing?.videoLocalKey || null;
  if(workVideoRemove && existingKey){
    try{await wncDelVideo(existingKey);}catch(e){}
  }
  if(workVideoBlob){
    const key = `work-video-${id}`;
    try{
      await wncPutVideo(key, workVideoBlob);
      item.videoLocalKey = key;
      item.videoLocalMeta = {name:workVideoMeta.name,type:workVideoMeta.type,size:workVideoMeta.size};
      // when local video exists, ignore embed URL
      item.videoUrl = '';
      item.videoFile = '';
    }catch(e){
      alert('영상 저장에 실패했어요. 파일 용량이 너무 크거나 브라우저 저장공간이 부족할 수 있어요.');
    }
  }else if(existingKey && !workVideoRemove){
    item.videoLocalKey = existingKey;
    item.videoLocalMeta = existing?.videoLocalMeta || null;
  }

  if(editWorkId){const i=works.findIndex(w=>w.id===editWorkId);works[i]=item;}else works.unshift(item);
  const persisted=persistWorks();
  if(!persisted){
    alert('프로젝트 저장에 실패했어요. 브라우저 저장공간(localStorage) 부족 가능성이 큽니다.\n썸네일은 assets 경로로 넣거나 이미지 용량을 줄여 다시 저장해주세요.');
    return;
  }
  closeModal('workEditorBd');
  renderWork();
}
function renderPosts(){
  const list=document.getElementById('colList');
  const selCat=document.getElementById('colFilterCat');
  const selYear=document.getElementById('colFilterYear');
  const inpQ=document.getElementById('colFilterQ');
  const btnReset=document.getElementById('colFilterReset');
  const countEl=document.getElementById('colCount');
  list.innerHTML='';
  if(!posts.length){list.innerHTML='<div class="empty-state"><p>아직 작성된 글이 없습니다</p></div>';return;}
  const isAdmin=document.body.classList.contains('is-admin');
  const uniq=function(arr){
    const s=new Set(arr.filter(Boolean));
    return Array.from(s);
  };
  const cats=uniq(posts.map(p=>p.cat)).sort((a,b)=>String(a).localeCompare(String(b)));
  const years=uniq(posts.map(getPostYear)).filter(y=>y!=='—').sort((a,b)=>b.localeCompare(a));

  function ensureOptions(){
    if(selCat){
      const current=selCat.value;
      selCat.innerHTML = `<option value="">All</option>` + cats.map(c=>`<option value="${String(c).replace(/"/g,'&quot;')}">${c}</option>`).join('');
      if(cats.includes(current)) selCat.value=current;
    }
    if(selYear){
      const current=selYear.value;
      selYear.innerHTML = `<option value="">All</option>` + years.map(y=>`<option value="${y}">${y}</option>`).join('');
      if(years.includes(current)) selYear.value=current;
    }
    if(btnReset && !btnReset.dataset.ready){
      btnReset.addEventListener('click',()=>{
        if(selCat) selCat.value='';
        if(selYear) selYear.value='';
        if(inpQ) inpQ.value='';
        renderPosts();
      });
      btnReset.dataset.ready='1';
    }
    if(selCat && !selCat.dataset.bound){
      selCat.addEventListener('change',()=>renderPosts());
      selCat.dataset.bound='1';
    }
    if(selYear && !selYear.dataset.bound){
      selYear.addEventListener('change',()=>renderPosts());
      selYear.dataset.bound='1';
    }
    if(inpQ && !inpQ.dataset.bound){
      inpQ.addEventListener('input',()=>renderPosts());
      inpQ.dataset.bound='1';
    }
  }
  ensureOptions();

  const q=(inpQ?.value||'').trim().toLowerCase();
  const wantCat=(selCat?.value||'').trim();
  const wantYear=(selYear?.value||'').trim();
  const filtered=posts.filter(p=>{
    if(wantCat && p.cat!==wantCat) return false;
    if(wantYear && getPostYear(p)!==wantYear) return false;
    if(q){
      const hay=(String(p.title||'')+' '+String(p.excerpt||'')+' '+getPostAuthor(p)+' '+getPostMedia(p)).toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });

  if(countEl) countEl.textContent=`${String(filtered.length).padStart(2,'0')} WRITINGS`;
  filtered.forEach((post,idx)=>{
    const route=contentPath('column',post.id);
    const href=!locallyEditedPosts.has(post)&&publishedPostRoutes.has(route)?route:'';
    const d=document.createElement(href?'a':'div');
    d.className='col-row'+(isAdmin?' col-row--admin':'');
    d.innerHTML=postRowMarkup(post,idx);
    if(href) d.href=href;
    else if(post.id!=null) d.addEventListener('click',()=>openPostFull(post.id));
    if(isAdmin&&post.id!=null){
      d.addEventListener('contextmenu',e=>{
        e.preventDefault();
        openPostEditor(post.id);
      });
    }
    list.appendChild(d);
  });
}
function openPostFull(id){
  const p=posts.find(x=>x.id===id);
  if(!p) return;
  const fields=postDetailFields(p);
  Object.entries(fields).forEach(([key,value])=>{
    document.getElementById('colDetail'+key[0].toUpperCase()+key.slice(1)).innerHTML=value;
  });
  openModal('colDetailBd');
}
document.getElementById('colDetailClose')?.addEventListener('click',event=>{
  if(!plainLinkClick(event)||document.body.dataset.detail==='column') return;
  event.preventDefault();
  closeModal('colDetailBd');
});
function openPostEditor(id){if(!document.body.classList.contains('is-admin'))return;editPostId=id;postImgData=null;document.getElementById('eTitlePost').textContent=id?'EDIT POST':'NEW POST';if(id){const p=posts.find(x=>x.id===id);document.getElementById('pCat').value=p.cat;document.getElementById('pTitle').value=p.title;document.getElementById('pAuthor').value=getPostAuthor(p);document.getElementById('pMedia').value=getPostMedia(p);document.getElementById('pExcerpt').value=p.excerpt;document.getElementById('pContent').value=p.content;const img=document.getElementById('postImgPrevImg');if(p.hasImg&&p.img){img.src=p.img;img.style.display='block';postImgData=p.img;}else img.style.display='none';}else{['pTitle','pAuthor','pMedia','pExcerpt','pContent'].forEach(i=>document.getElementById(i).value='');document.getElementById('pCat').value='Essay';document.getElementById('pAuthor').value='WRITE NOW COMPANY';document.getElementById('pMedia').value='Essay';document.getElementById('postImgPrevImg').style.display='none';}openModal('postEditorBd');}
function prevPostImg(input){if(!input.files[0])return;const r=new FileReader();r.onload=e=>{postImgData=e.target.result;const img=document.getElementById('postImgPrevImg');img.src=e.target.result;img.style.display='block';};r.readAsDataURL(input.files[0]);}
function savePost(){if(!document.body.classList.contains('is-admin'))return;const title=document.getElementById('pTitle').value.trim();if(!title){alert('제목을 입력해주세요.');return;}const now=new Date();const ds=`${now.getFullYear()}. ${String(now.getMonth()+1).padStart(2,'0')}. ${String(now.getDate()).padStart(2,'0')}`;const existing=editPostId?posts.find(p=>p.id===editPostId):null;const post={id:editPostId||postNextId++,cat:document.getElementById('pCat').value,title,author:document.getElementById('pAuthor').value.trim()||'WRITE NOW COMPANY',media:document.getElementById('pMedia').value.trim()||document.getElementById('pCat').value,date:existing?existing.date:ds,excerpt:document.getElementById('pExcerpt').value.trim(),content:document.getElementById('pContent').value.trim(),img:postImgData||(existing&&existing.img)||'',imageAlt:existing?.imageAlt||'',hasImg:!!(postImgData||(existing&&existing.img))};if(editPostId){const i=posts.findIndex(p=>p.id===editPostId);posts[i]=post;}else posts.unshift(post);locallyEditedPosts.add(post);if(!persistPosts()){alert('글 저장에 실패했어요. 브라우저 저장공간을 확인해주세요.');return;}closeModal('postEditorBd');renderPosts();}
function deletePost(id){if(!document.body.classList.contains('is-admin'))return;if(!confirm('이 글을 삭제할까요?'))return;posts=posts.filter(p=>p.id!==id);persistPosts();renderPosts();}
function openModal(id){
  const dialog=document.getElementById(id);
  dialog.inert=false;
  dialog.classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(id){
  const dialog=document.getElementById(id);
  dialog.inert=true;
  dialog.classList.remove('open');
  document.body.style.overflow='';
  if(id==='wkModal'){
    const vw=document.getElementById('mVideoWrap');
    if(vw){vw.innerHTML='';vw.classList.remove('m-video--gallery');}
  }
  if(id==='colDetailBd'){
    const cover=document.getElementById('colDetailCover');
    const summary=document.getElementById('colDetailSummary');
    const article=document.getElementById('colDetailArticle');
    if(cover) cover.innerHTML='';
    if(summary) summary.innerHTML='';
    if(article) article.innerHTML='';
  }
  if(id==='contactModal'){document.getElementById('cSuccess').style.display='none';document.getElementById('cForm').style.display='block';}
}
document.querySelectorAll('.modal-bd,.contact-bd,.editor-bd,.col-detail-bd').forEach(el=>el.addEventListener('click',e=>{if(e.target===el)closeModal(el.id);}));
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape') return;
  if(document.body.dataset.detail==='column'&&!document.querySelector('.editor-bd.open,.contact-bd.open')){
    location.assign(sitePaths.column);
    return;
  }
  const dialogs=['wkModal','contactModal','postEditorBd','workEditorBd','projectEditorBd'];
  if(document.body.dataset.detail!=='column') dialogs.push('colDetailBd');
  dialogs.forEach(closeModal);
});
let workResizeVtTimer=0;
window.addEventListener('resize',()=>{
  clearTimeout(workResizeVtTimer);
  workResizeVtTimer=window.setTimeout(()=>{
    const workPage=document.getElementById('page-work');
    if(!workPage||!workPage.classList.contains('active')) return;
    if(workView!=='thumb') return;
    runWorkViewTransition(()=>renderWork());
  },150);
});
function submitContact(){
  const ins=document.querySelectorAll('#cForm input,#cForm textarea');
  let ok=true;
  ins.forEach(i=>{if(!i.value.trim())ok=false;});
  if(!ok){alert('모든 항목을 입력해주세요.');return;}

  const name=ins[0].value.trim();
  const email=ins[1].value.trim();
  const msg=ins[2].value.trim();

  const subject=encodeURIComponent(COPY.mailSubject);
  const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);

  // Quick feedback UI
  document.getElementById('cForm').style.display='none';
  document.getElementById('cSuccess').style.display='block';

  // Open mail client immediately
  window.location.href=`mailto:${COPY.contactEmail}?subject=${subject}&body=${body}`;
}

// Typing practice (falling sentence)
const TYPING_KEYS={
  best:'wnc_typing_best_wpm_v2',
  list:'wnc_typing_lines_v1',
  rank:'wnc_typing_rank_v1'
};
// NOTE: 1 line = 1 sentence/word, max 20 characters (incl. spaces)
const TYPING_DEFAULT_LINES=[
  'Van cleef & arpels',
  'ADV _4p',
  '이토록 아름다운 행운',
  '행운은 다양한 얼굴',
  '우리에게 찾아온다',
  '곁에 오래 머물기도',
  '미소로 스쳐가기도',
  '어떤 얼굴이든',
  '우리는 사랑한다',
  '우리는 염원한다',
  '행운의 아이콘',
  '알함브라 컬렉션',
  '계절의 표정처럼',
  '우아한 변주',
  'Contributing editor',
  'Lee eunjae',
  '매직 알함브라',
  '롱 네크리스',
  '1968 알함브라',
  '끊임없이 새롭게',
  '혁신과 지속가능',
  '변형 가능한 작품',
  '다양한 소재',
  '새로운 미학',
  '다채롭게 착용',
  '핵심 가치',
  '착용 방식의 조화',
  '독창적 스타일',
  '비대칭 배열',
  '새로운 움직임',
  '역동적 매혹',
  '최초의 작품',
  '더욱 특별하다',
  '심혈을 기울여',
  '정밀하게 연구',
  '우아하게 흐르듯',
  '자연스럽고 우아',
  '두 가지 소재',
  '로즈 골드',
  '화이트 골드',
  '화이트 마더펄',
  '그레이 마더펄',
  '무지갯빛 광채',
  '칼세도니',
  '기요셰 패턴',
  '방사형 라인',
  '강렬한 흐름',
  '브레이슬릿 변형',
  '클래스프를 숨기다',
  '스위트 알함브라',
  '워치',
  '프레셔스 스톤',
  '미러 폴리싱',
  '골든 비즈',
  '은은한 빛',
  '다이아몬드 세팅',
  '조화를 빛내다',
  '빈티지 알함브라',
  '리버서블 링',
  '모티프를 회전',
  '두 가지 아름다움',
  '깊이감',
  '부드러운 톤',
  '편안함을 배려',
  '반원의 마감',
  '소재의 전통',
  '자연은 영감',
  '완벽한 소재',
  '엄격한 기준',
  '균일함',
  '진주빛',
  '고유의 미학',
  '변형 가능함',
  '롱과 숏',
  '브로치로도',
  '알함브라의 전통'
];
function loadTypingLines(){
  try{
    const raw=localStorage.getItem(TYPING_KEYS.list);
    if(!raw) return TYPING_DEFAULT_LINES.slice();
    const arr=JSON.parse(raw);
    if(!Array.isArray(arr)) return TYPING_DEFAULT_LINES.slice();
    const cleaned=arr.map(x=>String(x||'').trim()).filter(Boolean);
    return cleaned.length? cleaned : TYPING_DEFAULT_LINES.slice();
  }catch{return TYPING_DEFAULT_LINES.slice();}
}
function saveTypingLines(lines){
  try{localStorage.setItem(TYPING_KEYS.list, JSON.stringify(lines));}catch{}
}
function getBestWpm(){try{return Number(localStorage.getItem(TYPING_KEYS.best))||0;}catch{return 0;}}
function setBestWpm(v){try{localStorage.setItem(TYPING_KEYS.best,String(v));}catch{}}

let tpLines=[];
let tpTarget='';
let tpIdx=0;
let tpY=0;
let tpRaf=0;
let tpLast=0;
let tpStartAt=0;
let tpRunning=false;
let tpDone=false;
let tpPaused=false;
const TP_MAX_LIVES=1;
const TP_START_Y=220; // start a bit higher within the lane
const TP_SPEED_MAX_POINTS=48;
let tpTimerIds=[];
let tpSpeedHistory=[];
function tpIsTypingPageActive(){
  const page=document.getElementById('page-typing');
  return !!(page && page.classList.contains('active'));
}
function tpDelay(fn, ms){
  const id=window.setTimeout(()=>{
    tpTimerIds=tpTimerIds.filter(t=>t!==id);
    fn();
  }, ms);
  tpTimerIds.push(id);
  return id;
}
function tpClearDelayQueue(){
  tpTimerIds.forEach(id=>window.clearTimeout(id));
  tpTimerIds=[];
}
function tpDrawSpeedGraph(){
  const svg=document.getElementById('tpSpeedGraph');
  const nowEl=document.getElementById('tpSpeedNow');
  const peakEl=document.getElementById('tpSpeedPeak');
  if(!svg||!nowEl||!peakEl) return;
  if(!tpSpeedHistory.length){
    tpSpeedHistory=Array.from({length:TP_SPEED_MAX_POINTS},()=>0);
  }
  const w=320, h=110, pad=8;
  const peak=Math.max(0,...tpSpeedHistory);
  const max=Math.max(80, Math.ceil(peak/10)*10);
  const step=(w-(pad*2))/Math.max(1,tpSpeedHistory.length-1);
  const pts=tpSpeedHistory.map((v,i)=>{
    const x=pad+(step*i);
    const y=h-pad-((Math.max(0,v)/max)*(h-(pad*2)));
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(' ');
  const area=`${pad},${h-pad} ${pts} ${w-pad},${h-pad}`;
  svg.innerHTML=`<line x1="${pad}" y1="${h-pad}" x2="${w-pad}" y2="${h-pad}" stroke="rgba(115,139,172,.45)" stroke-width="1"/>
<line x1="${pad}" y1="${(h-pad)*0.66}" x2="${w-pad}" y2="${(h-pad)*0.66}" stroke="rgba(115,139,172,.18)" stroke-width="1"/>
<line x1="${pad}" y1="${(h-pad)*0.33}" x2="${w-pad}" y2="${(h-pad)*0.33}" stroke="rgba(115,139,172,.18)" stroke-width="1"/>
<polygon points="${area}" fill="rgba(43,87,154,.14)"/>
<polyline points="${pts}" fill="none" stroke="#2b579a" stroke-width="2"/>`;
  const now=Math.round(tpSpeedHistory[tpSpeedHistory.length-1]||0);
  nowEl.textContent=`${now} WPM`;
  peakEl.textContent=`신기록 ${Math.round(peak)}`;
}
function tpPushSpeedPoint(v){
  const n=Number.isFinite(v)?Math.max(0,v):0;
  tpSpeedHistory.push(n);
  if(tpSpeedHistory.length>TP_SPEED_MAX_POINTS) tpSpeedHistory.shift();
  tpDrawSpeedGraph();
}
function tpResetSpeedGraph(){
  tpSpeedHistory=Array.from({length:TP_SPEED_MAX_POINTS},()=>0);
  tpDrawSpeedGraph();
}

// game state
let tpLevel=1;            // 1..5
let tpLives=3;            // misses allowed
let tpCleared=0;          // success count
let tpScore=0;
let tpCombo=0;
let tpMiss=0;
let tpAccOk=0;
let tpAccTotal=0;
let tpLevelCleared=0;
let tpDeck=[];
let tpDeckPos=0;
let tpLastLineIdx=-1;

const TP_LEVELS=[
  {lv:1, pxPerSec:30, target:2},
  {lv:2, pxPerSec:50, target:2},
  {lv:3, pxPerSec:70, target:2},
  {lv:4, pxPerSec:90, target:2},
  {lv:5, pxPerSec:100, target:2}
];
function tpGetSpeed(){
  const idx=Math.max(0, Math.min(4, tpLevel-1));
  return TP_LEVELS[idx].pxPerSec;
}
function tpGetTarget(){
  const idx=Math.max(0, Math.min(4, tpLevel-1));
  return TP_LEVELS[idx].target;
}

function tpSetStatus(s){
  const el=document.getElementById('tpStatus');
  if(el) el.textContent=s;
}
function tpPop(text,kind){
  const el=document.getElementById('tpPop');
  if(!el) return;
  el.classList.remove('perfect','ok','miss','on');
  el.textContent=text;
  el.classList.add(kind||'ok');
  // restart anim
  void el.offsetWidth;
  el.classList.add('on');
  window.clearTimeout(el._t);
  el._t=window.setTimeout(()=>el.classList.remove('on'), 520);
}
function tpSetMeta(){
  const lv=document.getElementById('tpLevel');
  if(lv) lv.textContent=String(tpLevel);
  const lives=document.getElementById('tpLives');
  if(lives){
    const hearts=Array.from({length:TP_MAX_LIVES},(_,i)=> i<tpLives ? '♥' : '♡').join(' ');
    lives.textContent=hearts;
  }
  const i=document.getElementById('tpIdx');
  if(i) i.textContent=tpTarget? String(tpIdx+1) : '—';
  const sc=document.getElementById('tpScore');
  if(sc) sc.textContent=String(tpScore);
  const cb=document.getElementById('tpCombo');
  if(cb) cb.textContent=String(tpCombo);
  const cl=document.getElementById('tpCleared');
  if(cl) cl.textContent=`${tpLevelCleared}/${tpGetTarget()}`;
}
function tpRenderLine(){
  const el=document.getElementById('tpLine');
  if(!el) return;
  el.textContent=tpTarget||'';
  el.style.setProperty('--tp-y', tpY.toFixed(1)+'px');
}

function tpShuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}
function tpBuildDeck(){
  tpLines=loadTypingLines();
  if(!tpLines.length) tpLines=TYPING_DEFAULT_LINES.slice();
  const idxs=tpLines.map((_,i)=>i);
  tpDeck=tpShuffle(idxs);
  // avoid immediate repeat across deck boundaries
  if(tpDeck.length>1 && tpDeck[0]===tpLastLineIdx){
    [tpDeck[0],tpDeck[1]]=[tpDeck[1],tpDeck[0]];
  }
  tpDeckPos=0;
}
function tpNextLineIdx(){
  if(!tpDeck.length || tpDeckPos>=tpDeck.length) tpBuildDeck();
  const idx=tpDeck[tpDeckPos++];
  tpLastLineIdx=idx;
  return idx;
}
function tpResetInput(focus=true){
  const input=document.getElementById('tpInput');
  if(!input) return;
  input.value='';
  input.classList.remove('is-wrong');
  if(focus) input.focus();
}
function tpPickNext(){
  tpIdx = tpNextLineIdx();
  tpTarget = (tpLines[tpIdx] || '').trim();
  tpY = TP_START_Y;
  tpLast = performance.now();
  tpStartAt = 0;
  tpDone = false;
  tpRunning = true;
  tpPaused=false;
  tpSetStatus('READY');
  tpSetMeta();
  tpResetInput(true);
  tpRenderLine();
  tpLoop();
}
function tpNewRandom(){
  tpIdx = tpNextLineIdx();
  tpTarget = (tpLines[tpIdx] || '').trim();
  tpY = TP_START_Y;
  tpLast = performance.now();
  tpStartAt = 0;
  tpDone = false;
  tpRunning = true;
  tpPaused=false;
  tpSetStatus('READY');
  tpSetMeta();
  tpResetInput(true);
  tpRenderLine();
  tpLoop();
}
function tpStop(){
  tpRunning=false;
  if(tpRaf){cancelAnimationFrame(tpRaf);tpRaf=0;}
}
function tpSetPaused(on){
  tpPaused=!!on;
  const p=document.getElementById('tpPause');
  if(p) p.classList.toggle('on', tpPaused);
  if(tpPaused){
    tpSetStatus('PAUSED');
    if(tpRaf){cancelAnimationFrame(tpRaf);tpRaf=0;}
  }else{
    tpSetStatus(tpStartAt?'GO':'READY');
    if(tpRunning){
      tpLast=performance.now();
      tpLoop();
    }
  }
}
function tpTogglePause(){
  if(!tpRunning) return;
  tpSetPaused(!tpPaused);
}
function tpGameReset(){
  tpLevel=1;
  tpLives=TP_MAX_LIVES;
  tpCleared=0;
  tpLevelCleared=0;
  tpScore=0;
  tpCombo=0;
  tpMiss=0;
  tpAccOk=0;
  tpAccTotal=0;
  tpSetPaused(false);
  tpSetStatus('READY');
  tpSetMeta();
  tpResetSpeedGraph();
}
function tpMaybeLevelUp(){
  const target=tpGetTarget();
  if(tpLevelCleared < target) return false;
  tpPop('COMPLETE','perfect');
  if(tpLevel < 5){
    tpLevel += 1;
    tpLevelCleared = 0;
    tpPop(`LEVEL ${tpLevel}`,'ok');
    tpSetMeta();
    return false;
  }else{
    tpLevelCleared = target;
    tpSetMeta();
    return true;
  }
}

function tpLoadRank(){
  try{
    const raw=localStorage.getItem(TYPING_KEYS.rank);
    if(!raw) return [];
    const arr=JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  }catch{return [];}
}
function tpSaveRank(list){
  try{localStorage.setItem(TYPING_KEYS.rank, JSON.stringify(list));}catch{}
}
function tpRenderRank(){
  const bd=document.getElementById('tpRankBody');
  if(!bd) return;
  const esc=(s)=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const items=tpLoadRank()
    .filter(x=>x && typeof x==='object')
    .sort((a,b)=>(Number(b.score)||0)-(Number(a.score)||0))
    .slice(0,10);
  bd.innerHTML = items.map((it,idx)=>{
    const displayName=String(it.name||'ANON').slice(0,16);
    const score=Number(it.score)||0;
    const level=Number(it.level)||1;
    const date=String(it.date||'').replace(/\./g,'-');
    const fileName=`${esc(displayName)}.RANK`;
    return `<div class="tp-rank-item">
      <div class="idx">#${idx+1}</div>
      <div class="file">${fileName}</div>
      <div class="meta">S${score} · LV${level}${date?` · ${date}`:''}</div>
    </div>`;
  }).join('') || `<div class="tp-rank-empty">No records yet.</div>`;
}
function tpShowRankModal(){
  if(!tpIsTypingPageActive()) return;
  const m=document.getElementById('tpRankModal');
  const sum=document.getElementById('tpRankSummary');
  const nm=document.getElementById('tpRankName');
  if(!m||!sum||!nm) return;
  const acc = tpAccTotal ? Math.round((tpAccOk/tpAccTotal)*100) : 0;
  sum.textContent = `Score ${tpScore} · Level ${tpLevel} · Cleared ${tpCleared} · Acc ${acc}%`;
  m.classList.add('on');
  m.setAttribute('aria-hidden','false');
  nm.value='';
  tpDelay(()=>nm.focus(), 50);
}
function tpHideRankModal(){
  const m=document.getElementById('tpRankModal');
  if(!m) return;
  m.classList.remove('on');
  m.setAttribute('aria-hidden','true');
}
function tpGameOver(){
  tpStop();
  tpSetPaused(false);
  tpSetStatus('OVER');
  tpPop('SESSION END','miss');
  tpShowRankModal();
}
function tpFail(){
  tpStop();
  tpSetStatus('MISS');
  tpCombo=0;
  tpMiss++;
  tpLives=Math.max(0, tpLives-1);
  tpSetMeta();
  tpPop('MISS','miss');
  if(tpLives<=0){tpGameOver();return;}
  tpDelay(()=>{
    if(!tpIsTypingPageActive()) return;
    tpNewRandom();
  }, 720);
}
function tpSuccess(wpm,judgement){
  tpStop();
  tpSetStatus(judgement||'OK');
  const best=getBestWpm();
  const nextBest=Math.max(best, wpm);
  if(nextBest!==best){setBestWpm(nextBest);}
  const bestEl=document.getElementById('tpBest');
  if(bestEl) bestEl.textContent=String(nextBest);
  const bonus = (judgement==='PERFECT') ? 250 : 120;
  tpCombo += 1;
  tpScore += bonus + Math.min(30, tpCombo*3);
  tpCleared += 1;
  tpLevelCleared += 1;
  const allClear=tpMaybeLevelUp();
  tpSetMeta();
  tpPop(judgement==='PERFECT'?'PERFECT':'OK', judgement==='PERFECT'?'perfect':'ok');
  if(allClear){
    tpSetStatus('CLEAR');
    tpDelay(()=>tpShowRankModal(), 260);
    return;
  }
  tpDelay(()=>{
    if(!tpIsTypingPageActive()) return;
    tpNewRandom();
  }, 520);
}
function tpSuspendOnPageLeave(){
  tpClearDelayQueue();
  tpStop();
  tpSetPaused(false);
  tpHideRankModal();
  const startOverlay=document.getElementById('tpStartOverlay');
  if(startOverlay){
    startOverlay.classList.remove('on');
    startOverlay.setAttribute('aria-hidden','true');
  }
  tpSetStatus('PAUSED');
}
window.tpSuspendOnPageLeave=tpSuspendOnPageLeave;
function tpUpdateStats(){
  const input=document.getElementById('tpInput');
  const wpmEl=document.getElementById('tpWpm');
  const accEl=document.getElementById('tpAcc');
  const errEl=document.getElementById('tpErr');
  const bestEl=document.getElementById('tpBest');
  if(!input||!wpmEl||!accEl||!errEl||!bestEl) return;
  bestEl.textContent=String(getBestWpm());

  const typed=input.value||'';
  let ok=0,err=0;
  for(let i=0;i<typed.length;i++){
    if(typed[i]===tpTarget[i]) ok++; else err++;
  }
  const total=Math.max(1, typed.length);
  const acc=Math.round((ok/total)*100);

  const now=Date.now();
  const elapsedMs = tpStartAt ? (now - tpStartAt) : 0;
  const minutes = Math.max(1/60, elapsedMs/60000);
  const wpm = Math.max(0, Math.round((typed.length/5)/minutes));

  wpmEl.textContent=String(tpStartAt? wpm : 0);
  accEl.textContent=String(tpStartAt? acc : 100)+'%';
  errEl.textContent=String(tpStartAt? err : 0);
  tpAccOk=ok;
  tpAccTotal=typed.length;
  tpPushSpeedPoint(tpStartAt? wpm : 0);
  return wpm;
}
function tpLoop(){
  if(!tpRunning || tpPaused) return;
  const lane=document.getElementById('tpLane');
  const line=document.getElementById('tpLine');
  if(!lane||!line) return;
  const now=performance.now();
  const dt=Math.min(0.05, (now - tpLast)/1000);
  tpLast=now;

  const laneH=lane.clientHeight;
  const lineH=line.getBoundingClientRect().height || 36;
  const bottomLimit = laneH - lineH - 8;
  const basePxPerSec = tpGetSpeed();
  tpY += basePxPerSec * dt;
  tpRenderLine();

  if(tpY >= bottomLimit){
    tpFail();
    return;
  }
  tpRaf=requestAnimationFrame(tpLoop);
}
function initTyping(){
  const input=document.getElementById('tpInput');
  const listArea=document.getElementById('tpListArea');
  const saveListBtn=document.getElementById('tpSaveListBtn');
  const defaultBtn=document.getElementById('tpDefaultListBtn');
  const lane=document.getElementById('tpLane');
  const startBtn=document.getElementById('tpStartBtn');
  const startOverlay=document.getElementById('tpStartOverlay');
  const startCenterBtn=document.getElementById('tpStartCenterBtn');
  const modal=document.getElementById('tpRankModal');
  const saveBtn=document.getElementById('tpRankSaveBtn');
  const skipBtn=document.getElementById('tpRankSkipBtn');
  const nameInput=document.getElementById('tpRankName');
  if(!input||!listArea||!saveListBtn||!defaultBtn) return;

  // list UI
  const lines=loadTypingLines();
  listArea.value = lines.join('\n');
  saveListBtn.onclick=()=>{
    const next=listArea.value.split('\n').map(x=>x.trim()).filter(Boolean);
    saveTypingLines(next);
    tpLines=next.slice();
    tpSetStatus('SAVED');
    window.setTimeout(()=>tpSetStatus('READY'), 500);
  };
  defaultBtn.onclick=()=>{
    saveTypingLines(TYPING_DEFAULT_LINES.slice());
    listArea.value=TYPING_DEFAULT_LINES.join('\n');
    tpLines=TYPING_DEFAULT_LINES.slice();
    tpSetStatus('DEFAULT');
    window.setTimeout(()=>tpSetStatus('READY'), 500);
  };

  // typing behavior
  input.onpaste=(e)=>{e.preventDefault();};
  input.onkeydown=(e)=>{
    if(e.key==='Enter'){
      e.preventDefault();
      if(tpPaused) return;
      if(!tpTarget){tpNewRandom();return;}
      const typed=(input.value||'').replace(/\n/g,'');
      input.value=typed;
      if(!tpStartAt && typed.length>0){tpStartAt=Date.now();tpSetStatus('GO');}
      const okPrefix = tpTarget.startsWith(typed);
      input.classList.toggle('is-wrong', !okPrefix);
      const wpm=tpUpdateStats()||0;
      if(typed===tpTarget){
        tpDone=true;
        const lane=document.getElementById('tpLane');
        const line=document.getElementById('tpLine');
        const laneH=lane?lane.clientHeight:240;
        const lineH=line?(line.getBoundingClientRect().height||36):36;
        const bottomLimit = laneH - lineH - 8;
        const perfect = tpY < (bottomLimit * 0.55) && !input.classList.contains('is-wrong');
        tpSuccess(wpm, perfect?'PERFECT':'OK');
      }else{
        tpPop('TYPE MORE','ok');
      }
    }
  };
  input.oninput=()=>{
    if(!tpTarget){tpNewRandom();return;}
    if(tpPaused) return;
    if(!tpStartAt && input.value.length>0){tpStartAt=Date.now();tpSetStatus('GO');}
    const typed=(input.value||'').replace(/\n/g,'');
    if(typed!==input.value) input.value=typed;
    const okPrefix = tpTarget.startsWith(typed);
    input.classList.toggle('is-wrong', !okPrefix);
    const wpm=tpUpdateStats()||0;
    if(!tpDone && typed.length>=tpTarget.length){
      tpDone=true;
      const exact = typed===tpTarget;
      if(exact){
        const lane=document.getElementById('tpLane');
        const line=document.getElementById('tpLine');
        const laneH=lane?lane.clientHeight:240;
        const lineH=line?(line.getBoundingClientRect().height||36):36;
        const bottomLimit = laneH - lineH - 8;
        const perfect = tpY < (bottomLimit * 0.55) && !input.classList.contains('is-wrong');
        tpSuccess(wpm, perfect?'PERFECT':'OK');
      }
      else input.classList.add('is-wrong');
    }
  };

  if(lane){
    lane.onclick=()=>tpTogglePause();
  }
  if(startBtn){
    startBtn.onclick=()=>{
      tpGameReset();
      tpNewRandom();
      if(startOverlay){startOverlay.classList.remove('on');startOverlay.setAttribute('aria-hidden','true');}
    };
  }
  if(startCenterBtn){
    startCenterBtn.onclick=()=>{
      tpGameReset();
      tpNewRandom();
      if(startOverlay){startOverlay.classList.remove('on');startOverlay.setAttribute('aria-hidden','true');}
    };
  }
  tpRenderRank();
  if(saveBtn && nameInput){
    saveBtn.onclick=()=>{
      const name=String(nameInput.value||'').trim() || 'ANON';
      const date=new Date();
      const ds=`${date.getFullYear()}.${String(date.getMonth()+1).padStart(2,'0')}.${String(date.getDate()).padStart(2,'0')}`;
      const list=tpLoadRank();
      list.push({name,score:tpScore,level:tpLevel,date:ds});
      tpSaveRank(list);
      tpHideRankModal();
      tpRenderRank();
      tpGameReset();
    };
    nameInput.onkeydown=(e)=>{
      if(e.key==='Enter'){e.preventDefault();saveBtn.click();}
      if(e.key==='Escape'){e.preventDefault();tpHideRankModal();}
    };
  }
  if(skipBtn){
    skipBtn.onclick=()=>{
      tpHideRankModal();
      tpGameReset();
    };
  }
  if(modal){
    modal.addEventListener('click',e=>{if(e.target===modal) tpHideRankModal();});
  }

  document.getElementById('tpBest').textContent=String(getBestWpm());
  if(!tpTarget){
    tpGameReset();
    tpRenderLine();
    tpUpdateStats();
  }
  if(startOverlay){
    // always show on entering Typing tab
    tpClearDelayQueue();
    startOverlay.classList.add('on');
    startOverlay.setAttribute('aria-hidden','false');
  }
  tpResetSpeedGraph();
  tpUpdateStats();
}
;(function initAboutPage(){
  const typedEl=document.getElementById('aboutTyped');
  const koLine=document.getElementById('aboutKoLine');
  if(!typedEl||!koLine) return;

  const TYPE_STR='We design context.';
  const CARET_BLINKS=4;
  const BLINK_MS=530;

  function applyTypedFinish(){
    typedEl.innerHTML='We design <span class="about-invert">context</span>.';
  }

  let typeAudioCtx=null;
  let aboutTimers=[];

  function playTypeTick(){
    try{
      if(!typeAudioCtx) typeAudioCtx=new (window.AudioContext||window.webkitAudioContext)();
      if(typeAudioCtx.state==='suspended') typeAudioCtx.resume();
      const ctx=typeAudioCtx;
      const o=ctx.createOscillator();
      const g=ctx.createGain();
      o.type='sine';
      o.frequency.value=600+Math.random()*120;
      o.connect(g);g.connect(ctx.destination);
      const t0=ctx.currentTime;
      g.gain.setValueAtTime(0,t0);
      g.gain.linearRampToValueAtTime(0.032,t0+0.002);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+0.042);
      o.start(t0);o.stop(t0+0.05);
    }catch(_){}
  }

  function clearTimers(){
    aboutTimers.forEach(id=>clearTimeout(id));
    aboutTimers=[];
  }

  function runTyping(){
    typedEl.textContent='';
    let i=0;
    function step(){
      if(i>=TYPE_STR.length){
        aboutTimers.push(setTimeout(()=>{
          applyTypedFinish();
          aboutTimers.push(setTimeout(()=>{
            koLine.classList.add('is-in');
          },CARET_BLINKS*BLINK_MS));
        },440));
        return;
      }
      typedEl.textContent=TYPE_STR.slice(0,i+1);
      playTypeTick();
      i++;
      aboutTimers.push(setTimeout(step,92));
    }
    aboutTimers.push(setTimeout(step,360));
  }

  window.startAboutIntro=function(){
    clearTimers();
    typedEl.innerHTML='';
    koLine.classList.remove('is-in');
    window.scrollTo(0,0);

    const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce){
      applyTypedFinish();
      koLine.classList.add('is-in');
      return;
    }
    runTyping();
  };

  window.stopAboutIntro=function(){
    clearTimers();
  };
})();
;(function initAboutFolderStack(){
  const grid=document.getElementById('aboutFolderGrid');
  if(!grid) return;
  let spreadDone=false;
  function spreadOnce(){
    const koLine=document.getElementById('aboutKoLine');
    if(!koLine||!koLine.classList.contains('is-in')) return;
    if(spreadDone) return;
    const tiles=[...grid.querySelectorAll('.about-folder-tile')];
    if(!tiles.length) return;
    spreadDone=true;
    disarm();
    const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce){
      grid.classList.remove('about-folder-grid--stacked');
      grid.classList.add('about-folder-grid--spread');
      applyAboutFolderDragPositions();
      return;
    }
    const first=tiles.map(t=>t.getBoundingClientRect());
    grid.classList.remove('about-folder-grid--stacked');
    grid.classList.add('about-folder-grid--spread');
    void grid.offsetWidth;
    const last=tiles.map(t=>t.getBoundingClientRect());
    tiles.forEach((el,i)=>{
      const dx=first[i].left-last[i].left;
      const dy=first[i].top-last[i].top;
      el.style.transition='transform 0s';
      el.style.transform='translate('+dx+'px,'+dy+'px)';
    });
    requestAnimationFrame(()=>{
      requestAnimationFrame(()=>{
        tiles.forEach(el=>{
          el.style.transition='transform .68s cubic-bezier(.22,.61,.36,1)';
          el.style.transform='translate(0,0)';
        });
      });
    });
    window.setTimeout(()=>{
      tiles.forEach(el=>{
        el.style.transition='';
        el.style.transform='';
      });
      applyAboutFolderDragPositions();
    },780);
  }
  const ABOUT_DRAG_LS='wncAboutFolderDrag';
  function parseDragNum(tile,prop){
    const v=tile.style.getPropertyValue(prop);
    const n=parseFloat(v);
    return Number.isFinite(n)?n:0;
  }
  function applyAboutFolderDragPositions(){
    let map={};
    try{map=JSON.parse(localStorage.getItem(ABOUT_DRAG_LS))||{};}catch(e){}
    grid.querySelectorAll('.about-folder-tile').forEach(tile=>{
      const id=tile.getAttribute('aria-labelledby');
      if(!id||!map[id]){tile.style.setProperty('--drag-x','0px');tile.style.setProperty('--drag-y','0px');return;}
      const p=map[id];
      tile.style.setProperty('--drag-x',(Number(p.x)||0)+'px');
      tile.style.setProperty('--drag-y',(Number(p.y)||0)+'px');
    });
  }
  window.applyAboutFolderDragPositions=applyAboutFolderDragPositions;
  function saveAboutFolderDragPositions(){
    const map={};
    grid.querySelectorAll('.about-folder-tile').forEach(tile=>{
      const id=tile.getAttribute('aria-labelledby');
      if(!id)return;
      const x=parseDragNum(tile,'--drag-x');
      const y=parseDragNum(tile,'--drag-y');
      if(x||y) map[id]={x,y};
    });
    try{localStorage.setItem(ABOUT_DRAG_LS,JSON.stringify(map));}catch(e){}
  }
  let dragState=null;
  function endFolderDrag(e){
    if(!dragState)return;
    const{tile,sx,sy,ox,oy}=dragState;
    const dist=Math.hypot(e.clientX-sx,e.clientY-sy);
    if(dragState.locked&&dist>=8){
      saveAboutFolderDragPositions();
    }else{
      tile.style.setProperty('--drag-x',ox+'px');
      tile.style.setProperty('--drag-y',oy+'px');
    }
    tile.classList.remove('about-folder-tile--dragging');
    tile.removeEventListener('pointermove',onFolderDragMove,{passive:false});
    tile.removeEventListener('pointerup',endFolderDrag,true);
    tile.removeEventListener('pointercancel',endFolderDrag,true);
    try{tile.releasePointerCapture(dragState.pid);}catch(err){}
    dragState=null;
  }
  function onFolderDragMove(e){
    if(!dragState)return;
    const{tile,sx,sy,ox,oy}=dragState;
    const nx=ox+(e.clientX-sx);
    const ny=oy+(e.clientY-sy);
    if(!dragState.locked){
      if(Math.hypot(e.clientX-sx,e.clientY-sy)<6)return;
      dragState.locked=true;
    }
    tile.style.setProperty('--drag-x',nx+'px');
    tile.style.setProperty('--drag-y',ny+'px');
    e.preventDefault();
  }
  function onFolderPointerDown(e){
    if(!grid.classList.contains('about-folder-grid--spread'))return;
    if(e.button!==0||e.isPrimary===false)return;
    const tile=e.target.closest('.about-folder-tile');
    if(!tile||!grid.contains(tile))return;
    const ins=e.target.closest('.about-folder-insert');
    if(ins){
      const op=parseFloat(getComputedStyle(ins).opacity)||0;
      if(op>.5)return;
    }
    const ox=parseDragNum(tile,'--drag-x');
    const oy=parseDragNum(tile,'--drag-y');
    dragState={tile,sx:e.clientX,sy:e.clientY,ox,oy,pid:e.pointerId,locked:false};
    tile.classList.add('about-folder-tile--dragging');
    tile.addEventListener('pointermove',onFolderDragMove,{passive:false});
    tile.addEventListener('pointerup',endFolderDrag,true);
    tile.addEventListener('pointercancel',endFolderDrag,true);
    try{tile.setPointerCapture(e.pointerId);}catch(err){}
  }
  grid.addEventListener('pointerdown',onFolderPointerDown);
  function arm(){
    grid.addEventListener('pointerover',spreadOnce);
    grid.addEventListener('focusin',spreadOnce);
  }
  function disarm(){
    grid.removeEventListener('pointerover',spreadOnce);
    grid.removeEventListener('focusin',spreadOnce);
  }
  window.resetAboutFolderStack=function(){
    spreadDone=false;
    grid.classList.add('about-folder-grid--stacked');
    grid.classList.remove('about-folder-grid--spread');
    try{localStorage.removeItem(ABOUT_DRAG_LS);}catch(e){}
    [...grid.querySelectorAll('.about-folder-tile')].forEach(el=>{
      el.style.transition='';
      el.style.transform='';
      el.style.removeProperty('--drag-x');
      el.style.removeProperty('--drag-y');
    });
    disarm();
    arm();
  };
  arm();
})();
;(function(){
  var page=document.getElementById('page-about');
  if(!page) return;
  var desktopGrid=page.querySelector('.about-scatter-grid--desktop');
  var leftEl=desktopGrid?desktopGrid.querySelector('.about-scatter-tl'):null;
  var stoneEl=desktopGrid?desktopGrid.querySelector('.about-scatter-reveal-stone'):null;
  var rightBlockEl=desktopGrid?desktopGrid.querySelector('.about-scatter-mr'):null;
  var rightHeadingEl=desktopGrid?desktopGrid.querySelector('.about-scatter-heading'):null;
  var rightParagraphEls=desktopGrid?Array.prototype.slice.call(desktopGrid.querySelectorAll('.about-scatter-mr-body p')):[];
  var bottomEl=desktopGrid?desktopGrid.querySelector('.about-scatter-bottom'):null;
  var serviceBlockEl=desktopGrid?desktopGrid.querySelector('.about-work-service-mock'):null;
  var revealStep=0;
  var ABOUT_DESKTOP_STONE_TRIGGER_RATIO=0.12;
  var ABOUT_DESKTOP_STONE_TRIGGER_MIN_PX=92;
  var ABOUT_DESKTOP_RIGHT_GAP_RATIO=0.46;
  var ABOUT_DESKTOP_RIGHT_GAP_MIN_PX=312;
  var ABOUT_DESKTOP_BOTTOM_GAP_RATIO=0.34;
  var ABOUT_DESKTOP_BOTTOM_GAP_MIN_PX=228;
  var ABOUT_DESKTOP_SERVICE_GAP_RATIO=0.34;
  var ABOUT_DESKTOP_SERVICE_GAP_MIN_PX=228;
  var ABOUT_SCROLL_STEP_RATIO_MOBILE=0.72;
  var ABOUT_SCROLL_STEP_MIN_PX_MOBILE=340;
  var ABOUT_STONE_SETTLE_MS=1500;
  var ABOUT_STONE_LINE_DELAY_MS=520;
  var ABOUT_STONE_LINE_SCROLL_HOLD_MS=860;
  var ABOUT_STONE_SCROLL_HOLD_MS_DESKTOP=2320;
  var ABOUT_STONE_POST_LINE_SCROLL_RATIO_MOBILE=0.4;
  var ABOUT_STONE_POST_LINE_SCROLL_MIN_PX_MOBILE=220;
  var ABOUT_BLOCK_REVEAL_DELAY_MS=260;
  var stoneHoldConsumed=false;
  var stoneSettleTimer=0;
  var stoneSettled=false;
  var stoneLinesTimer=0;
  var stoneLinesShown=false;
  var stoneLineScrollHoldUntil=0;
  var stoneReleaseScrollTop=-1;
  var rightRevealTimer=0;
  var bottomRevealTimer=0;
  var serviceRevealTimer=0;
  function reduceMotionEnabled(){
    try{
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }catch(e){
      return false;
    }
  }
  function isCompactAboutMobile(){
    try{
      return window.matchMedia('(max-width:900px)').matches;
    }catch(e){
      return false;
    }
  }
  function clearStoneSettleTimer(){
    if(stoneSettleTimer){
      clearTimeout(stoneSettleTimer);
      stoneSettleTimer=0;
    }
  }
  function clearStoneLineTimer(){
    if(stoneLinesTimer){
      clearTimeout(stoneLinesTimer);
      stoneLinesTimer=0;
    }
  }
  function clearRevealTimer(name){
    if(name==='right'&&rightRevealTimer){
      clearTimeout(rightRevealTimer);
      rightRevealTimer=0;
    }else if(name==='bottom'&&bottomRevealTimer){
      clearTimeout(bottomRevealTimer);
      bottomRevealTimer=0;
    }else if(name==='service'&&serviceRevealTimer){
      clearTimeout(serviceRevealTimer);
      serviceRevealTimer=0;
    }
  }
  function getScrollTop(){
    return window.scrollY||window.pageYOffset||0;
  }
  function nowMs(){
    return Date.now();
  }
  function isStoneLineScrollHoldActive(){
    return page.classList.contains('active')
      && page.classList.contains('about-stage-stone-hold')
      && stoneLineScrollHoldUntil>nowMs();
  }
  function getDesktopRevealThresholds(vh){
    var stone=Math.max(ABOUT_DESKTOP_STONE_TRIGGER_MIN_PX,vh*ABOUT_DESKTOP_STONE_TRIGGER_RATIO);
    var right=stone+Math.max(ABOUT_DESKTOP_RIGHT_GAP_MIN_PX,vh*ABOUT_DESKTOP_RIGHT_GAP_RATIO);
    var bottom=right+Math.max(ABOUT_DESKTOP_BOTTOM_GAP_MIN_PX,vh*ABOUT_DESKTOP_BOTTOM_GAP_RATIO);
    var service=bottom+Math.max(ABOUT_DESKTOP_SERVICE_GAP_MIN_PX,vh*ABOUT_DESKTOP_SERVICE_GAP_RATIO);
    return {
      stone:stone,
      right:right,
      bottom:bottom,
      service:service
    };
  }
  function getStonePostLineScrollDistance(){
    var vh=window.innerHeight||1;
    return Math.max(ABOUT_STONE_POST_LINE_SCROLL_MIN_PX_MOBILE,vh*ABOUT_STONE_POST_LINE_SCROLL_RATIO_MOBILE);
  }
  function syncDelayedReveal(name,el,shouldShow){
    if(!el) return;
    if(!shouldShow){
      clearRevealTimer(name);
      el.classList.remove('is-revealed');
      return;
    }
    if(el.classList.contains('is-revealed')) return;
    if((name==='right'&&rightRevealTimer)||(name==='bottom'&&bottomRevealTimer)||(name==='service'&&serviceRevealTimer)) return;
    var timer=setTimeout(function(){
      if(name==='right') rightRevealTimer=0;
      else if(name==='bottom') bottomRevealTimer=0;
      else if(name==='service') serviceRevealTimer=0;
      if(!page.classList.contains('active')) return;
      el.classList.add('is-revealed');
    },ABOUT_BLOCK_REVEAL_DELAY_MS);
    if(name==='right') rightRevealTimer=timer;
    else if(name==='bottom') bottomRevealTimer=timer;
    else if(name==='service') serviceRevealTimer=timer;
  }
  function syncStoneSettleState(){
    var compactMobile=isCompactAboutMobile();
    var settleTriggerStep=compactMobile?2:1;
    if(!page.classList.contains('active')||reduceMotionEnabled()||revealStep<settleTriggerStep){
      clearStoneSettleTimer();
      stoneSettled=false;
      return;
    }
    if(stoneSettled||stoneSettleTimer) return;
    stoneSettleTimer=window.setTimeout(function(){
      stoneSettleTimer=0;
      if(!page.classList.contains('active')||revealStep<settleTriggerStep) return;
      stoneSettled=true;
      syncStoneLineDelay();
    },ABOUT_STONE_SETTLE_MS);
  }
  function syncStoneLineDelay(){
    if(!page.classList.contains('active')||reduceMotionEnabled()){
      clearStoneSettleTimer();
      stoneSettled=false;
      clearStoneLineTimer();
      stoneLinesShown=false;
      stoneLineScrollHoldUntil=0;
      stoneReleaseScrollTop=-1;
      page.classList.remove('about-stage-stone-lines');
      return;
    }
    if(!page.classList.contains('about-stage-stone-hold')){
      clearStoneSettleTimer();
      stoneSettled=false;
      clearStoneLineTimer();
      stoneLinesShown=false;
      stoneLineScrollHoldUntil=0;
      stoneReleaseScrollTop=-1;
      page.classList.remove('about-stage-stone-lines');
      return;
    }
    if(!stoneSettled) return;
    if(stoneLinesShown) return;
    if(stoneLinesTimer) return;
    stoneLinesTimer=window.setTimeout(function(){
      stoneLinesTimer=0;
      if(!page.classList.contains('active')||!page.classList.contains('about-stage-stone-hold')) return;
      stoneLinesShown=true;
      stoneLineScrollHoldUntil=nowMs()+ABOUT_STONE_LINE_SCROLL_HOLD_MS;
      stoneReleaseScrollTop=getScrollTop()+getStonePostLineScrollDistance();
      page.classList.add('about-stage-stone-lines');
    },ABOUT_STONE_LINE_DELAY_MS);
  }
  function maybeTriggerStoneHold(){
    if(!page.classList.contains('active')||reduceMotionEnabled()) return;
    var compactMobile=isCompactAboutMobile();
    var holdTriggerStep=compactMobile?2:1;
    if(revealStep<holdTriggerStep){
      stoneHoldConsumed=false;
      if(!compactMobile) stoneLineScrollHoldUntil=0;
      return;
    }
    if(revealStep===holdTriggerStep&&!stoneHoldConsumed){
      stoneHoldConsumed=true;
      if(!compactMobile){
        stoneLineScrollHoldUntil=nowMs()+ABOUT_STONE_SCROLL_HOLD_MS_DESKTOP;
      }
    }
  }
  function resolveRevealStepFromScroll(){
    var scrollTop=window.scrollY||window.pageYOffset||0;
    var pageTop=page.getBoundingClientRect().top+scrollTop;
    var scrolled=Math.max(0,scrollTop-pageTop);
    var vh=window.innerHeight||1;
    var compactMobile=isCompactAboutMobile();
    if(!compactMobile){
      var thresholds=getDesktopRevealThresholds(vh);
      var desktopStep=0;
      if(scrolled>=thresholds.service) desktopStep=4;
      else if(scrolled>=thresholds.bottom) desktopStep=3;
      else if(scrolled>=thresholds.right) desktopStep=2;
      else if(scrolled>=thresholds.stone) desktopStep=1;
      if(desktopStep>=2&&(!stoneLinesShown||isStoneLineScrollHoldActive())) return 1;
      return desktopStep;
    }
    var stepRatio=ABOUT_SCROLL_STEP_RATIO_MOBILE;
    var stepMinPx=ABOUT_SCROLL_STEP_MIN_PX_MOBILE;
    var stepSize=Math.max(stepMinPx,vh*stepRatio);
    var stepped=Math.floor(scrolled/stepSize);
    if(compactMobile&&stepped>=3){
      if(!stoneLinesShown) return 2;
      if(stoneReleaseScrollTop>0&&scrollTop<stoneReleaseScrollTop) return 2;
    }
    return Math.max(0,Math.min(7,stepped));
  }
  function syncRevealStepFromScroll(){
    if(!page.classList.contains('active')||reduceMotionEnabled()||isCompactAboutMobile()) return;
    var nextStep=resolveRevealStepFromScroll();
    if(nextStep===revealStep) return;
    revealStep=nextStep;
    applyRevealStep();
  }
  function applyRevealStep(){
    if(isCompactAboutMobile()) return;
    if(reduceMotionEnabled()){
      revealStep=7;
    }
    var compactMobile=isCompactAboutMobile();
    var heroOut=compactMobile&&stoneLinesShown&&revealStep>=4;
    var desktopRightReady=(!compactMobile)&&stoneLinesShown&&revealStep>=2;
    var desktopBottomReady=(!compactMobile)&&stoneLinesShown&&revealStep>=3;
    var desktopServiceReady=(!compactMobile)&&stoneLinesShown&&revealStep>=4;
    page.classList.toggle('about-stage-hero-out',heroOut);
    if(leftEl){
      if(revealStep>=0){
        leftEl.classList.add('is-revealed');
      }
    }
    if(stoneEl){
      stoneEl.classList.toggle('is-revealed',revealStep>=1);
    }
    var showRightBlock=compactMobile ? (stoneLinesShown&&revealStep>=2) : desktopRightReady;
    var showBottomBlock=compactMobile ? (stoneLinesShown&&revealStep>=3) : desktopBottomReady;
    var showServiceBlock=compactMobile ? (stoneLinesShown&&revealStep>=4) : desktopServiceReady;
    syncDelayedReveal('right',rightBlockEl,showRightBlock);
    if(rightHeadingEl){
      if(showRightBlock) rightHeadingEl.classList.add('is-revealed');
      else rightHeadingEl.classList.remove('is-revealed');
    }
    if(rightParagraphEls.length){
      rightParagraphEls.forEach(function(el){
        el.classList.toggle('is-revealed',showRightBlock);
      });
    }
    syncDelayedReveal('bottom',bottomEl,showBottomBlock);
    syncDelayedReveal('service',serviceBlockEl,showServiceBlock);
    page.classList.toggle('about-stage-intro-hold',revealStep<2);
    page.classList.toggle('about-stage-stone-hold',revealStep>=1);
    page.classList.toggle('about-stage-copy-hold',compactMobile ? (showRightBlock&&revealStep>=2&&revealStep<3) : showRightBlock);
    page.classList.toggle('about-stage-bottom-hold',compactMobile ? (showBottomBlock&&revealStep===3) : showBottomBlock);
    page.classList.toggle('about-stage-notstone',revealStep>=2&&stoneLinesShown);
    page.classList.toggle('about-stage-alltags',revealStep>=2&&stoneLinesShown);
    page.classList.toggle('about-stone-ui-enabled',revealStep>=2&&stoneLinesShown);
    syncStoneSettleState();
    syncStoneLineDelay();
    maybeTriggerStoneHold();
  }
  function onAboutWheel(e){
    if(!page.classList.contains('active')) return;
    if(isStoneLineScrollHoldActive()){
      e.preventDefault();
    }
  }
  function onTouchMove(e){
    if(!page.classList.contains('active')) return;
    if(isStoneLineScrollHoldActive()){
      e.preventDefault();
    }
  }
  applyRevealStep();
  window.addEventListener('wheel',onAboutWheel,{passive:false});
  window.addEventListener('touchmove',onTouchMove,{passive:false});
  window.addEventListener('scroll',syncRevealStepFromScroll,{passive:true});
  window.addEventListener('resize',syncRevealStepFromScroll,{passive:true});
  window.addEventListener('load',syncRevealStepFromScroll);
  window.initAboutRevealFromHook=function(){
    if(isCompactAboutMobile()) return;
    revealStep=0;
    stoneHoldConsumed=false;
    clearStoneSettleTimer();
    stoneSettled=false;
    clearStoneLineTimer();
    clearRevealTimer('right');
    clearRevealTimer('bottom');
    clearRevealTimer('service');
    stoneLinesShown=false;
    stoneLineScrollHoldUntil=0;
    stoneReleaseScrollTop=-1;
    page.classList.remove('about-stage-intro-hold','about-stage-stone-hold','about-stage-hero-out','about-stage-copy-hold','about-stage-bottom-hold','about-stage-stone-lines','about-stage-notstone','about-stage-alltags','about-stone-ui-enabled');
    [leftEl,stoneEl,rightBlockEl,rightHeadingEl,bottomEl,serviceBlockEl].forEach(function(el){
      if(el) el.classList.remove('is-revealed');
    });
    rightParagraphEls.forEach(function(el){
      el.classList.remove('is-revealed');
    });
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        applyRevealStep();
        syncRevealStepFromScroll();
      });
    });
  };
window.resetAboutScatterReveal=function(){
    if(isCompactAboutMobile()) return;
    revealStep=0;
    stoneHoldConsumed=false;
    clearStoneSettleTimer();
    stoneSettled=false;
    clearStoneLineTimer();
    clearRevealTimer('right');
    clearRevealTimer('bottom');
    clearRevealTimer('service');
    stoneLinesShown=false;
    stoneLineScrollHoldUntil=0;
    stoneReleaseScrollTop=-1;
    page.classList.remove('about-stage-intro-hold','about-stage-stone-hold','about-stage-hero-out','about-stage-copy-hold','about-stage-bottom-hold','about-stage-stone-lines','about-stage-notstone','about-stage-alltags','about-stone-ui-enabled');
    [leftEl,stoneEl,rightBlockEl,rightHeadingEl,bottomEl,serviceBlockEl].forEach(function(el){
      if(el) el.classList.remove('is-revealed');
    });
    rightParagraphEls.forEach(function(el){
      el.classList.remove('is-revealed');
    });
  };
})();
;(function initAboutMobileSequence(){
  const page=document.getElementById('page-about');
  const sequence=page?page.querySelector('[data-about-mobile-sequence]'):null;
  if(!page||!sequence) return;
  const track=sequence.querySelector('.about-mobile-sequence__track');
  const stack=sequence.querySelector('[data-about-mobile-stack]');
  const intro=sequence.querySelector('[data-about-mobile-intro]');
  const stone=sequence.querySelector('[data-about-mobile-stone]');
  const copy=sequence.querySelector('[data-about-mobile-copy]');
  if(!track||!stack||!intro||!stone||!copy) return;

  const BREAKPOINT=900;
  const STONE_IN_START=0.12;
  const STONE_IN_END=0.46;
  const LINE_SHOW_START=0.52;
  const COPY_IN_START=0.855;
  const COPY_IN_END=0.975;
  const LIFT_OUT_START=0.992;
  const LIFT_OUT_END=1;
  let rafId=0;

  function isMobile(){
    try{
      return window.matchMedia('(max-width:'+BREAKPOINT+'px)').matches;
    }catch(e){
      return window.innerWidth<=BREAKPOINT;
    }
  }
  function reduceMotionEnabled(){
    try{
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }catch(e){
      return false;
    }
  }
  function clamp01(value){
    return Math.max(0,Math.min(1,value));
  }
  function mapRange(value,start,end){
    if(end<=start) return value>=end?1:0;
    return clamp01((value-start)/(end-start));
  }
  function resetScene(){
    sequence.classList.remove('is-intro-entered','is-lines-visible','is-copy-visible','is-outro');
    stack.style.transform='';
    intro.style.opacity='';
    intro.style.transform='';
    stone.style.opacity='';
    stone.style.transform='';
    copy.style.opacity='';
    copy.style.transform='';
  }
  function applyProgress(progress){
    const vh=window.innerHeight||1;
    const stoneProgress=mapRange(progress,STONE_IN_START,STONE_IN_END);
    const copyProgress=mapRange(progress,COPY_IN_START,COPY_IN_END);
    const liftProgress=mapRange(progress,LIFT_OUT_START,LIFT_OUT_END);
    const stackShift=-0.22*vh*liftProgress;
    const stoneShift=(1-stoneProgress)*0.34*vh;
    const copyShift=(1-copyProgress)*0.14*vh;
    const stoneOpacity=clamp01((stoneProgress*1.06)-(liftProgress*0.12));
    const introOpacity=clamp01(1-(liftProgress*0.94));
    const copyOpacity=copyProgress;
    const stoneScale=1-((1-stoneProgress)*0.022)-(liftProgress*0.03);

    stack.style.transform='translate3d(0,'+stackShift+'px,0)';
    intro.style.opacity=String(introOpacity);
    intro.style.transform='translate3d(0,0,0)';
    stone.style.opacity=String(stoneOpacity);
    stone.style.transform='translate3d(0,'+stoneShift+'px,0) scale('+stoneScale.toFixed(4)+')';
    copy.style.opacity=String(copyOpacity);
    copy.style.transform='translate3d(0,'+copyShift+'px,0)';

    sequence.classList.toggle('is-lines-visible',progress>=LINE_SHOW_START);
    sequence.classList.toggle('is-copy-visible',copyProgress>0.01);
    sequence.classList.toggle('is-outro',liftProgress>0.01);
  }
  function updateNow(){
    rafId=0;
    if(!page.classList.contains('active')||!isMobile()){
      resetScene();
      return;
    }
    if(reduceMotionEnabled()){
      sequence.classList.add('is-intro-entered','is-lines-visible','is-copy-visible');
      stack.style.transform='translate3d(0,0,0)';
      intro.style.opacity='1';
      intro.style.transform='translate3d(0,0,0)';
      stone.style.opacity='1';
      stone.style.transform='translate3d(0,0,0) scale(1)';
      copy.style.opacity='1';
      copy.style.transform='translate3d(0,0,0)';
      return;
    }
    const rect=track.getBoundingClientRect();
    const travel=Math.max(1,track.offsetHeight-(window.innerHeight||1));
    const progress=clamp01((-rect.top)/travel);
    applyProgress(progress);
  }
  function requestUpdate(){
    if(rafId) return;
    rafId=requestAnimationFrame(updateNow);
  }

  window.initAboutMobileSequence=function(){
    resetScene();
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        sequence.classList.add('is-intro-entered');
        updateNow();
      });
    });
  };
  window.resetAboutMobileSequence=function(){
    resetScene();
  };

  window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',requestUpdate);
  window.addEventListener('load',requestUpdate);
})();
;(function initAboutScrollParallax(){
  const page=document.getElementById('page-about');
  const stage=page?page.querySelector('.about-tyrsa'):null;
  if(!page||!stage) return;
  let rafId=0;
  function reduceMotionEnabled(){
    try{
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }catch(e){
      return false;
    }
  }
  function clamp(n,min,max){
    return Math.max(min,Math.min(max,n));
  }
  function applyShift(name,value){
    page.style.setProperty(name,Math.round(value)+'px');
  }
  function resetShift(){
    applyShift('--about-parallax-tl',0);
    applyShift('--about-parallax-stone',0);
    applyShift('--about-parallax-copy',0);
    applyShift('--about-parallax-bottom',0);
    applyShift('--about-parallax-work',0);
  }
  function updateNow(){
    rafId=0;
    if(!page.classList.contains('active')||reduceMotionEnabled()){
      resetShift();
      return;
    }
    const vh=window.innerHeight||1;
    const scrollTop=window.scrollY||window.pageYOffset||0;
    const stageRect=stage.getBoundingClientRect();
    const stageTop=stageRect.top+scrollTop;
    const startAt=stageTop-(vh*0.14);
    const travel=Math.max(1,stage.scrollHeight+(vh*0.22));
    const raw=clamp((scrollTop-startAt)/travel,0,1);
    const progress=1-Math.pow(1-raw,1.18);
    let compactMobile=false;
    try{
      compactMobile=window.matchMedia('(max-width:900px)').matches;
    }catch(e){
      compactMobile=false;
    }
    applyShift('--about-parallax-tl',progress*28);
    applyShift('--about-parallax-stone',compactMobile?0:progress*52);
    applyShift('--about-parallax-copy',progress*36);
    applyShift('--about-parallax-bottom',progress*22);
    applyShift('--about-parallax-work',progress*32);
  }
  function requestUpdate(){
    if(rafId) return;
    rafId=requestAnimationFrame(updateNow);
  }
  window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',requestUpdate);
  window.addEventListener('load',requestUpdate);
  requestAnimationFrame(updateNow);
})();
;(function(){
  var mock=document.querySelector('#page-work .about-work-service-mock');
  var watchTarget=document.querySelector('#page-work .about-work-service-top');
  if(!mock) return;
  var io=null;
  var started=false;
  var reduce=function(){
    try{return window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}
  };
  function triggerSplit(){
    if(started) return;
    started=true;
    if(reduce()){
      mock.classList.add('is-split');
      return;
    }
    window.setTimeout(function(){
      if(document.body.classList.contains('about-with-work')){
        mock.classList.add('is-split');
      }
    },260);
  }
  window.initAboutWorkServiceReveal=function(){
    started=false;
    mock.classList.remove('is-split');
    if(reduce()){
      mock.classList.add('is-split');
      return;
    }
    if(!io && watchTarget && 'IntersectionObserver' in window){
      io=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting && entry.intersectionRatio>=0.35 && document.body.classList.contains('about-with-work')){
            triggerSplit();
          }
        });
      },{threshold:[0.35,0.55],rootMargin:'0px 0px -10% 0px'});
      io.observe(watchTarget);
    }
  };
  window.resetAboutWorkServiceReveal=function(){
    started=false;
    mock.classList.remove('is-split');
  };
})();
wncApplyAdminMode();
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',function(){ wncApplyAdminMode(); },{once:true});
}
window.addEventListener('pageshow',function(){ wncApplyAdminMode(); });
;(function(){
  const stoneEl=document.getElementById('heroStoneFrame');
  if(!stoneEl) return;
  const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduceMotion) return;
  const frames=[
    'assets/ui/stone-12-frames/stone-02_result.webp',
    'assets/ui/stone-12-frames/stone-03_result.webp',
    'assets/ui/stone-12-frames/stone-04_result.webp',
    'assets/ui/stone-12-frames/stone-05_result.webp',
    'assets/ui/stone-12-frames/stone-06_result.webp',
    'assets/ui/stone-12-frames/stone-07_result.webp',
    'assets/ui/stone-12-frames/stone-08_result.webp',
    'assets/ui/stone-12-frames/stone-09_result.webp',
    'assets/ui/stone-12-frames/stone-10_result.webp',
    'assets/ui/stone-12-frames/stone-11_result.webp',
    'assets/ui/stone-12-frames/stone-12_result.webp'
  ];
  frames.forEach(src=>{const img=new Image();img.src=src;});
  let idx=0;
  window.setInterval(function(){
    idx=(idx+1)%frames.length;
    stoneEl.src=frames[idx];
  }, 127);
})();
;(function initAboutV2SectionMotion(){
  const page=document.getElementById('page-about');
  const root=page?page.querySelector('.about-v2'):null;
  if(!page||!root) return;
  const sections=Array.from(root.querySelectorAll('.about-v2__section'));
  const storySection=root.querySelector('.about-v2__section--story');
  const stoneSystems=Array.from(root.querySelectorAll('.about-v2__stone-system'));
  const storyStone=storySection?storySection.querySelector('.about-v2__stone-stage'):null;
  const storyLineLayer=storySection?storySection.querySelector('.about-v2__stone-line-layer'):null;
  const storyTagLayer=storySection?storySection.querySelector('.about-v2__stone-tag-layer'):null;
  const storyNoteLines=storySection?Array.from(storySection.querySelectorAll('.about-v2__stone-note-line.about-v2-motion')):[];
  const storyNoteLabels=storySection?Array.from(storySection.querySelectorAll('.about-v2__stone-note-label.about-v2-motion:not(.about-v2__stone-note-label--not-stone)')):[];
  const storyNotStoneLabel=storySection?storySection.querySelector('.about-v2__stone-note-label--not-stone.about-v2-motion'):null;
  const storyCopyBlock=storySection?storySection.querySelector('.about-v2__copy-block'):null;
  const storyCopyHeading=storySection?storySection.querySelector('.about-v2__copy-block .about-v2-heading.about-v2-motion'):null;
  const storyCopyGroups=storySection?Array.from(storySection.querySelectorAll('.about-v2__copy-block .about-v2__copy-group.about-v2-motion')):[];
  const captionChip=root.querySelector('.about-v2-chip');
  if(!sections.length) return;
  const motionQuery=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
  let observer=null;
  let storyPlayed=false;
  let storyTimers=[];
  let observedSectionIndex=-1;
  let lastActiveState=page.classList.contains('active');
  let lastViewportWidth=window.innerWidth||0;
  const STORY_SEQUENCE_TOTAL_MS=5400;
  const STORY_TRIGGER_RATIO=0.22;
  const STORY_TRIGGER_TOP_RATIO=0.62;
  const captionChipWords=['하고싶은 말','해야하는 말','지금 하고 있는 말'];
  let captionChipTimer=null;
  let captionChipIndex=0;

  function reduceMotionEnabled(){
    try{
      return !!(motionQuery&&motionQuery.matches);
    }catch(e){
      return false;
    }
  }
  function syncStoneSystems(){
    stoneSystems.forEach(function(system){
      const img=system.querySelector('.about-v2-stone-image');
      if(!img) return;
      const systemRect=system.getBoundingClientRect();
      const imgRect=img.getBoundingClientRect();
      const imgLeft=imgRect.left-systemRect.left;
      const imgTop=imgRect.top-systemRect.top;
      const imgWidth=imgRect.width;
      const imgHeight=imgRect.height;
      const notes=Array.from(system.querySelectorAll('.about-v2__stone-line-layer .about-v2__stone-note'));
      notes.forEach(function(note){
        const styles=getComputedStyle(note);
        const anchorX=imgLeft + imgWidth * parseFloat(styles.getPropertyValue('--about-v2-anchor-pct-x') || '0.5');
        const anchorY=imgTop + imgHeight * parseFloat(styles.getPropertyValue('--about-v2-anchor-pct-y') || '0.5');
        const lineLength=parseFloat(styles.getPropertyValue('--about-v2-line-length') || '0');
        const angleDeg=parseFloat(styles.getPropertyValue('--about-v2-line-angle') || '0');
        const angleRad=angleDeg * Math.PI / 180;
        const endX=anchorX + Math.cos(angleRad) * lineLength;
        const endY=anchorY + Math.sin(angleRad) * lineLength;
        const labelOffsetX=parseFloat(styles.getPropertyValue('--about-v2-label-offset-x') || '0');
        const labelOffsetY=parseFloat(styles.getPropertyValue('--about-v2-label-offset-y') || '0');
        note.style.left=anchorX + 'px';
        note.style.top=anchorY + 'px';
        const suffix=Array.from(note.classList).find(function(cls){ return cls.indexOf('about-v2__stone-note--')===0; });
        if(!suffix) return;
        const label=system.querySelector('.about-v2__stone-tag-layer .' + suffix.replace('about-v2__stone-note--','about-v2__stone-note-label--'));
        if(label){
          label.style.left=(endX + labelOffsetX) + 'px';
          label.style.top=(endY + labelOffsetY) + 'px';
        }
      });
    });
  }
  function clearStoryTimers(){
    storyTimers.forEach(function(timerId){
      window.clearTimeout(timerId);
    });
    storyTimers=[];
  }
  function stopCaptionChipCycle(){
    if(captionChipTimer){
      window.clearInterval(captionChipTimer);
      captionChipTimer=null;
    }
  }
  function startCaptionChipCycle(){
    if(!captionChip) return;
    stopCaptionChipCycle();
    captionChipIndex=0;
    captionChip.textContent=captionChipWords[captionChipIndex];
    captionChipTimer=window.setInterval(function(){
      captionChipIndex=(captionChipIndex+1)%captionChipWords.length;
      captionChip.textContent=captionChipWords[captionChipIndex];
    },1800);
  }
  function disconnectObserver(){
    if(observer){
      observer.disconnect();
      observer=null;
    }
    observedSectionIndex=-1;
  }
  function observeSectionAt(index){
    if(!observer) return;
    if(index<0 || index>=sections.length) return;
    if(observedSectionIndex===index) return;
    observedSectionIndex=index;
    observer.observe(sections[index]);
  }
  function pageIsActive(){
    return page.classList.contains('active');
  }
  function mobileStoryMode(){
    return window.innerWidth<=768;
  }
  function resetStoryState(){
    clearStoryTimers();
    storyPlayed=false;
    if(storySection) delete storySection.dataset.storyPlayed;
    if(!storySection) return;
    storySection.classList.remove('is-story-collapse','is-story-content');
    if(storyStone){
      storyStone.style.transform='';
    }
    if(storyLineLayer){
      storyLineLayer.style.opacity='';
      storyLineLayer.style.display='';
    }
    if(storyTagLayer){
      storyTagLayer.style.opacity='';
      storyTagLayer.style.display='';
    }
    storyNoteLines.forEach(function(line){
      line.style.animation='';
      line.style.opacity='';
      line.style.transform='';
    });
    storyNoteLabels.forEach(function(label){
      label.style.animation='';
      label.style.opacity='';
      label.style.transform='';
      label.style.display='';
    });
    if(storyNotStoneLabel){
      storyNotStoneLabel.style.animation='';
      storyNotStoneLabel.style.opacity='';
      storyNotStoneLabel.style.transform='';
      storyNotStoneLabel.style.display='';
    }
    if(storyCopyBlock){
      storyCopyBlock.style.display='';
      storyCopyBlock.style.opacity='';
      storyCopyBlock.style.transform='';
      storyCopyBlock.style.animation='';
    }
    if(storyCopyHeading){
      storyCopyHeading.style.opacity='';
      storyCopyHeading.style.transform='';
      storyCopyHeading.style.animation='';
    }
    storyCopyGroups.forEach(function(group){
      group.style.opacity='';
      group.style.transform='';
      group.style.animation='';
    });
  }
  function playStorySequence(){
    if(!storySection || storyPlayed || reduceMotionEnabled() || storySection.dataset.storyPlayed==='true') return;
    storyPlayed=true;
    storySection.dataset.storyPlayed='true';
    clearStoryTimers();
    storyTimers.push(window.setTimeout(function(){
      storySection.classList.add('is-story-collapse');
      storyNoteLines.forEach(function(line,index){
        line.style.animation='none';
        void line.offsetWidth;
        line.style.animation='aboutV2StoneLineCollapse 720ms cubic-bezier(.55,.08,.68,.53) '+(index*70)+'ms both';
      });
      storyNoteLabels.forEach(function(label,index){
        label.style.animation='none';
        void label.offsetWidth;
        label.style.animation='aboutV2StoneLabelFade 420ms ease '+(index*55)+'ms both';
      });
    },4200));
    storyTimers.push(window.setTimeout(function(){
      storySection.classList.add('is-story-content');
      if(storyStone){
        storyStone.style.animation='none';
        storyStone.style.opacity='1';
        void storyStone.offsetWidth;
        storyStone.style.setProperty('transform','translate3d(-72px,0,0)','important');
      }
      if(storyLineLayer){
        storyLineLayer.style.animation='none';
        storyLineLayer.style.opacity='0';
        storyLineLayer.style.display='none';
      }
      if(storyTagLayer){
        storyTagLayer.style.animation='none';
        storyTagLayer.style.opacity='1';
        storyTagLayer.style.display='block';
      }
      storyNoteLabels.forEach(function(label){
        label.style.animation='none';
        label.style.opacity='0';
        label.style.transform='translate(-50%,-50%)';
      });
      if(storyNotStoneLabel){
        storyNotStoneLabel.style.display='inline-flex';
        storyNotStoneLabel.style.animation='none';
        storyNotStoneLabel.style.opacity='1';
        storyNotStoneLabel.style.transform='translate(-100%,-50%)';
        void storyNotStoneLabel.offsetWidth;
        storyNotStoneLabel.style.animation='aboutV2StoneLabelRight 720ms cubic-bezier(.22,1,.36,1) both';
        storyTimers.push(window.setTimeout(function(){
          storyNotStoneLabel.style.animation='aboutV2FloatTag 7.8s ease-in-out infinite alternate';
        },820));
      }
      if(storyCopyBlock){
        storyCopyBlock.style.animation='none';
        storyCopyBlock.style.display='flex';
        void storyCopyBlock.offsetWidth;
        storyCopyBlock.style.opacity='';
        storyCopyBlock.style.transform='';
        storyCopyBlock.style.animation='aboutV2ContentBlock 980ms cubic-bezier(.22,1,.36,1) both';
      }
      if(storyCopyHeading){
        storyCopyHeading.style.animation='none';
        void storyCopyHeading.offsetWidth;
        storyCopyHeading.style.opacity='';
        storyCopyHeading.style.transform='';
        storyCopyHeading.style.animation='aboutV2ContentHeading 940ms cubic-bezier(.22,1,.36,1) 120ms both';
      }
      storyCopyGroups.forEach(function(group,index){
        group.style.animation='none';
        void group.offsetWidth;
        group.style.opacity='';
        group.style.transform='';
        group.style.animation='aboutV2ContentCopy 980ms cubic-bezier(.22,1,.36,1) '+(index===0?240:(index===1?860:1480))+'ms both';
      });
      if(storyCopyBlock){
        storyTimers.push(window.setTimeout(function(){
          storyCopyBlock.style.animation='aboutV2FloatContentGroup 8.2s ease-in-out infinite alternate';
        },1700));
      }
    },5200));
  }
  function revealAll(){
    root.classList.remove('is-motion-ready');
    sections.forEach(function(section){
      section.classList.add('is-visible');
    });
    if(storySection){
      storySection.classList.add('is-story-content');
    }
  }
  function clearVisible(){
    sections.forEach(function(section){
      section.classList.remove('is-visible');
    });
    resetStoryState();
  }
  function refresh(){
    syncStoneSystems();
    if(!pageIsActive()){
      disconnectObserver();
      clearVisible();
      root.classList.remove('is-motion-ready');
      stopCaptionChipCycle();
      return;
    }
    startCaptionChipCycle();
    if(reduceMotionEnabled()){
      disconnectObserver();
      revealAll();
      return;
    }
    clearVisible();
    root.classList.add('is-motion-ready');
    disconnectObserver();
    if(!('IntersectionObserver' in window)){
      revealAll();
      return;
    }
    observer=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(!entry.isIntersecting) return;
        if(entry.target===storySection){
          const storyRatio=mobileStoryMode()?0.12:STORY_TRIGGER_RATIO;
          const storyTopRatio=mobileStoryMode()?0.82:STORY_TRIGGER_TOP_RATIO;
          if(entry.intersectionRatio<storyRatio) return;
          if(entry.boundingClientRect.top > window.innerHeight * storyTopRatio) return;
        }else if(entry.intersectionRatio<0.08) return;
        entry.target.classList.add('is-visible');
        if(entry.target===storySection){
          playStorySequence();
          observer.unobserve(entry.target);
          observedSectionIndex=-1;
          window.setTimeout(function(){
            if(!pageIsActive() || reduceMotionEnabled()) return;
            observeSectionAt(sections.indexOf(entry.target)+1);
          },STORY_SEQUENCE_TOTAL_MS);
          return;
        }
        observer.unobserve(entry.target);
        observedSectionIndex=-1;
        observeSectionAt(sections.indexOf(entry.target)+1);
      });
    },{
      threshold:[0.08,0.18,0.32],
      rootMargin:'0px 0px -20% 0px'
    });
    sections.forEach(function(section,index){
      if(index===0){
        section.classList.add('is-visible');
        return;
      }
      if(index===1){
        observeSectionAt(index);
      }
    });
  }

  refresh();
  window.addEventListener('resize',function(){
    const nextWidth=window.innerWidth||0;
    const widthChanged=Math.abs(nextWidth-lastViewportWidth)>2;
    lastViewportWidth=nextWidth;
    syncStoneSystems();
    if(widthChanged){
      refresh();
    }
  });
  window.addEventListener('load',syncStoneSystems);
  window.addEventListener('pageshow',syncStoneSystems);

  if(motionQuery){
    if(typeof motionQuery.addEventListener==='function'){
      motionQuery.addEventListener('change',refresh);
    }else if(typeof motionQuery.addListener==='function'){
      motionQuery.addListener(refresh);
    }
  }

  window.setInterval(function(){
    const nowActive=pageIsActive();
    if(nowActive===lastActiveState) return;
    lastActiveState=nowActive;
    if(nowActive){
      refresh();
      return;
    }
    disconnectObserver();
    clearVisible();
    root.classList.remove('is-motion-ready');
    stopCaptionChipCycle();
  },220);
})();
function initPublishedPage(){
  updateNavSharedIndicator();
  runPageHooks(initialPageName);
  if(siteData.project){
    projectInitDetailOnce();
    startProjectMedia(siteData.project);
    projectInitInlineMediaAutoplay();
  }else if(initialPageName==='project'){
    hydrateProjectsFromJson().then(()=>renderProjectPage());
  }else if(initialPageName==='column'&&document.body.dataset.detail!=='column'){
    hydratePostsFromJson().then(()=>renderPosts());
  }
  if(initialPageName==='services'&&location.hash==='#servicesPhoneLink'){
    window.requestAnimationFrame(()=>{
      const target=document.getElementById('servicesPhoneLink');
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'center'});
    });
  }
}
initPublishedPage();
window.addEventListener('pagehide',()=>{if(initialPageName==='typing') tpSuspendOnPageLeave();});
window.addEventListener('pageshow',event=>{
  if(event.persisted&&initialPageName==='project'&&!siteData.project) renderProjectPage();
});
