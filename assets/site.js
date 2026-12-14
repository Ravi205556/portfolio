(function(){
  var d=document,r=d.documentElement;
  // theme (query ?theme=dark|light overrides, used for screenshots)
  var q=null;try{q=new URLSearchParams(location.search).get('theme')}catch(e){}
  var t=d.getElementById('theme');
  function setTheme(m,save){r.dataset.theme=m;if(t){t.setAttribute('aria-label',m==='dark'?'Switch to light mode':'Switch to dark mode');t.setAttribute('aria-pressed',m==='dark')}if(save){try{localStorage.setItem('theme',m)}catch(e){}}}
  var saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
  setTheme(q==='dark'||q==='light'?q:(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')));
  if(t)t.addEventListener('click',function(){setTheme(r.dataset.theme==='dark'?'light':'dark',true)});
  // nav
  var nav=d.querySelector('.nav'),menu=d.getElementById('menu'),mb=d.getElementById('menu-btn');
  function onScroll(){if(nav)nav.classList.toggle('scrolled',scrollY>8)}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(mb&&menu){mb.addEventListener('click',function(){var o=menu.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');mb.setAttribute('aria-expanded','false')})});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){menu.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}})}
  // reveal
  var rv=d.querySelectorAll('.rv'),IO='IntersectionObserver' in window;
  if(IO){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.05});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
  // scrollspy (nav on home, toc on case pages)
  var spy=[].slice.call(d.querySelectorAll('[data-spy] a[href^="#"]'));
  if(IO&&spy.length){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){spy.forEach(function(l){var on=l.getAttribute('href')==='#'+e.target.id;l.classList.toggle('on',on);if(on){l.setAttribute('aria-current','true');var c=l.closest('ol');if(c&&c.scrollWidth>c.clientWidth){c.scrollTo({left:l.offsetLeft-c.clientWidth/2+l.offsetWidth/2,behavior:'smooth'})}}else l.removeAttribute('aria-current')})}})},{rootMargin:'-30% 0px -60% 0px'});
    spy.forEach(function(l){var x=d.getElementById(l.getAttribute('href').slice(1));if(x)so.observe(x)})}
  // legacy anchors: highlight the card a deep link lands on
  function hl(){if(!location.hash)return;var el=null;try{el=d.getElementById(decodeURIComponent(location.hash.slice(1)))}catch(e){}
    if(!el)return;el.classList.add('in');if(el.matches('.case,.product')){el.classList.remove('hl');void el.offsetWidth;el.classList.add('hl')}}
  addEventListener('hashchange',hl);hl();
  // reading progress
  var pb=d.querySelector('.progress-top');
  if(pb){var upd=function(){var h=r.scrollHeight-innerHeight;pb.style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%'};addEventListener('scroll',upd,{passive:true});upd()}
  // copy email
  d.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var v=b.getAttribute('data-copy');if(navigator.clipboard){navigator.clipboard.writeText(v).then(function(){b.setAttribute('data-done','Copied');setTimeout(function(){b.removeAttribute('data-done')},1600)},function(){})}})});
  // slide viewers
  d.querySelectorAll('[data-viewer]').forEach(function(v){
    var list=v.querySelector('.slides'),items=list.children,n=items.length,cnt=v.querySelector('.cnt'),cap=v.querySelector('.cap'),bar=v.querySelector('.prog i'),pv=v.querySelector('[data-prev]'),nx=v.querySelector('[data-next]'),cur=0;
    function idx(){return Math.round(list.scrollLeft/list.clientWidth)}
    function paint(i){cur=i;cnt.textContent=(i+1)+' / '+n;if(cap){var im=items[i].querySelector('img');cap.textContent=im?im.getAttribute('data-cap')||'':''}if(bar)bar.style.width=((i+1)/n*100)+'%';pv.disabled=i<=0;nx.disabled=i>=n-1}
    function go(i){i=Math.max(0,Math.min(n-1,i));list.scrollTo({left:i*list.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
    pv.addEventListener('click',function(){go(cur-1)});nx.addEventListener('click',function(){go(cur+1)});
    var raf;list.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){var i=idx();if(i!==cur)paint(i)})},{passive:true});
    list.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(cur+1);e.preventDefault()}else if(e.key==='ArrowLeft'){go(cur-1);e.preventDefault()}else if(e.key==='Home'){go(0);e.preventDefault()}else if(e.key==='End'){go(n-1);e.preventDefault()}});
    addEventListener('resize',function(){list.scrollLeft=cur*list.clientWidth});
    paint(0)});
})();
