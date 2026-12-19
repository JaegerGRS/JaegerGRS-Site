(function(){
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.getElementById('site-nav');
  if(toggle&&nav){
    const close=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');};
    toggle.addEventListener('click',()=>{
      const open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',String(open));
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();toggle.focus();}});
    document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))close();});
  }
  const year=document.getElementById('year');
  if(year)year.textContent=new Date().getFullYear();
  document.querySelectorAll('[data-years-since]').forEach(el=>{
    const n=new Date().getFullYear()-Number(el.getAttribute('data-years-since'));
    if(n>0)el.textContent=n;
  });
  // Scroll bar along the top of the page.
  const bar=document.createElement('div');
  bar.className='scroll-bar';bar.setAttribute('aria-hidden','true');
  document.body.prepend(bar);
  let queued=false;
  const draw=()=>{queued=false;const room=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(room>0?Math.min(1,scrollY/room):0)+')';};
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(draw);}};
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);draw();
  // Home page: play through the years once, then leave the choice to the visitor.
  const years=document.querySelector('[data-years]');
  if(years&&matchMedia('(prefers-reduced-motion: no-preference)').matches&&document.visibilityState==='visible'){
    const radios=[...years.querySelectorAll('input')];
    let i=0;
    const step=()=>{radios[i].checked=true;i++;if(i>=radios.length)stop();};
    const timer=setInterval(step,1100);
    const stop=()=>clearInterval(timer);
    ['pointerdown','keydown','focusin'].forEach(t=>years.addEventListener(t,stop,{once:true}));
    step();
  }
})();

(function(){
  var bar=document.querySelector('[data-filters]');
  var cards=document.querySelectorAll('[data-project-grid] [data-cat]');
  if(!bar||!cards.length)return;
  var sets=[['all','All projects'],['hardware','PC hardware'],['software','Software'],['systems','Systems'],['privacy','Privacy & security'],['ai','AI & automation'],['creative','Creative technology']];
  sets.forEach(function(s,i){
    var b=document.createElement('button');
    b.type='button';b.textContent=s[1];b.setAttribute('aria-pressed',i===0?'true':'false');
    b.addEventListener('click',function(){
      bar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
      cards.forEach(function(c){c.hidden=!(s[0]==='all'||c.dataset.cat.split(' ').indexOf(s[0])>-1);});
    });
    bar.appendChild(b);
  });
})();