document.addEventListener('DOMContentLoaded', () => {

  /* NAV SCROLL */
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* HAMBURGER */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  }));

  /* SCROLL REVEAL */
  const revealEls = document.querySelectorAll('.reveal');
  const ro = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => ro.observe(el));

  /* ACTIVE NAV LINK */
  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav__links a');
  const so = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--electric-light)' : '';
        });
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => so.observe(s));

  /* LIGHTBOX — reads src from the <img> inside each gallery-item */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox     = document.getElementById('lightbox');
  const lbWrap       = document.getElementById('lightboxImgWrap');
  const lbCap        = document.getElementById('lightboxCaption');
  let current        = 0;
  let sources        = [];

  // Build sources array from actual <img> tags in gallery
  galleryItems.forEach(item => {
    const img = item.querySelector('img');
    sources.push({
      src: img ? img.src : null,
      alt: img ? img.alt : ''
    });
  });

  function renderLb(i) {
    lbWrap.innerHTML = '';
    const d = sources[i];
    if (d && d.src) {
      const img = document.createElement('img');
      img.src = d.src;
      img.alt = d.alt || '';
      lbWrap.appendChild(img);
    }
    lbCap.textContent = d ? d.alt : '';
    document.getElementById('lightboxPrev').style.opacity = i === 0 ? '0.3' : '1';
    document.getElementById('lightboxNext').style.opacity = i === sources.length - 1 ? '0.3' : '1';
  }

  function openLb(i) {
    current = i;
    renderLb(current);
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lbWrap.innerHTML = '';
  }

  galleryItems.forEach((item, i) => item.addEventListener('click', () => openLb(i)));
  document.getElementById('lightboxClose').addEventListener('click', closeLb);
  document.getElementById('lightboxPrev').addEventListener('click', () => { if (current > 0) { current--; renderLb(current); } });
  document.getElementById('lightboxNext').addEventListener('click', () => { if (current < sources.length - 1) { current++; renderLb(current); } });
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft' && current > 0) { current--; renderLb(current); }
    if (e.key === 'ArrowRight' && current < sources.length - 1) { current++; renderLb(current); }
  });

  // Touch swipe
  let tx = 0;
  lightbox.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    const dx = tx - e.changedTouches[0].screenX;
    if (Math.abs(dx) > 50) { dx > 0 ? (current < sources.length - 1 && current++) : (current > 0 && current--); renderLb(current); }
  }, { passive: true });

});
