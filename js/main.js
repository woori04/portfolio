document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.querySelectorAll('#navLinks a');
  const progress = document.getElementById('progress');

  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggle.addEventListener('click', () => nav.classList.toggle('is-open'));
  links.forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

  const sectionMap = {
    about: 'about', education: 'about', competencies: 'competencies',
    projects: 'projects', project1: 'projects', project2: 'projects', project3: 'projects',
    training: 'training', university: 'university', highschool: 'highschool',
    vision: 'vision', contact: 'vision'
  };
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const key = sectionMap[entry.target.id];
      links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + key));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(sectionMap).forEach(id => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  const revealer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));

  document.querySelectorAll('[data-tabs]').forEach(group => {
    const buttons = group.querySelectorAll('.tabs__list button');
    const panels = group.querySelectorAll('.tabs__panel');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.toggle('is-active', b === btn));
        panels.forEach(p => p.classList.toggle('is-active', p.id === btn.dataset.tab));
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  let group = [];
  let index = 0;

  const show = i => {
    index = (i + group.length) % group.length;
    const fig = group[index];
    const img = fig.querySelector('img');
    const cap = fig.querySelector('figcaption');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = cap ? cap.innerText.replace(/\n+/g, ' · ') : img.alt;
  };

  const open = fig => {
    const scope = fig.closest('.tabs__panel, .project__summary, .club, .acad__card, .council, .contents, .split') || document;
    group = Array.from(scope.querySelectorAll('.shot')).filter(f => f.offsetParent !== null);
    show(group.indexOf(fig));
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.shot').forEach(fig => fig.addEventListener('click', () => open(fig)));
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', e => { e.stopPropagation(); show(index - 1); });
  document.getElementById('lbNext').addEventListener('click', e => { e.stopPropagation(); show(index + 1); });
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
});
