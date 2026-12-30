document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.main-nav');
  const mobile = window.matchMedia('(max-width: 900px)');
  const submenuButtons = [...document.querySelectorAll('.submenu-toggle')];

  function setSubmenu(toggle, open) {
    const group = toggle.closest('.nav-group');
    const submenu = group?.querySelector('.submenu');
    if (!group || !submenu) return;
    group.classList.toggle('submenu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    // On touchscreens, explicitly override sticky :hover / :focus-within.
    if (mobile.matches) submenu.style.setProperty('display', open ? 'block' : 'none', 'important');
    else submenu.style.removeProperty('display');
  }

  submenuButtons.forEach(toggle => {
    setSubmenu(toggle, false);
    toggle.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const willOpen = toggle.getAttribute('aria-expanded') !== 'true';
      submenuButtons.forEach(other => { if (other !== toggle) setSubmenu(other, false); });
      setSubmenu(toggle, willOpen);
    });
  });

  // Clic fuori dalle voci: chiude le tendine senza navigare alle pagine intermedie.
  document.addEventListener('click', event => {
    if (!event.target.closest('.main-nav .nav-group')) {
      submenuButtons.forEach(toggle => setSubmenu(toggle, false));
    }
  });

  if (button && nav) {
    button.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
      button.setAttribute('aria-label', isOpen ? 'Chiudi il menu' : 'Apri il menu');
      if (!isOpen) submenuButtons.forEach(toggle => setSubmenu(toggle, false));
    });
  }

  window.addEventListener('resize', () => {
    submenuButtons.forEach(toggle => setSubmenu(toggle, toggle.getAttribute('aria-expanded') === 'true'));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      nav?.classList.remove('open');
      button?.setAttribute('aria-expanded', 'false');
      button?.setAttribute('aria-label', 'Apri il menu');
      submenuButtons.forEach(toggle => setSubmenu(toggle, false));
    }
  });
  // hero-gallery-interval: advance production photographs every three seconds.
  const heroSlides=[...document.querySelectorAll('.hero-home .hero-slide')];
  const heroPortrait=window.matchMedia('(max-width:600px) and (orientation:portrait)');
  const visibleSlides=()=>heroSlides.filter(slide =>
    !slide.dataset.heroLayout || slide.dataset.heroLayout===(heroPortrait.matches?'portrait':'wide'));
  let current=heroSlides.find(slide=>slide.classList.contains('is-active'));
  function syncHero(){
    const slides=visibleSlides();
    if(!slides.length)return;
    if(!slides.includes(current)){
      current=slides.find(slide=>slide.dataset.heroLayout)||slides[0];
    }
    heroSlides.forEach(slide=>slide.classList.toggle('is-active',slide===current));
  }
  if(heroSlides.length){
    syncHero();
    heroPortrait.addEventListener('change',syncHero);
  }
  if(heroSlides.length>1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    window.setInterval(()=>{
      if(document.hidden)return;
      const slides=visibleSlides();
      if(slides.length<2)return;
      current=slides[(slides.indexOf(current)+1)%slides.length];
      syncHero();
    },3000);
  }

});
