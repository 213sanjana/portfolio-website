(() => {
  const themeToggle = document.getElementById('themeToggle');
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (themeToggle) {
      themeToggle.textContent = theme === 'dark' ? 'Light' : 'Dark blue';
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark blue theme');
    }
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
  }
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('portfolio-theme') || 'light'; } catch (_) {}
  setTheme(savedTheme === 'dark' ? 'dark' : 'light');
  if (themeToggle) themeToggle.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  const navToggle = document.getElementById('navToggle'), navLinks = document.getElementById('navLinks');
  function setNav(open) { navLinks.classList.toggle('open', open); navToggle.setAttribute('aria-expanded', String(open)); }
  navToggle.addEventListener('click', () => setNav(navToggle.getAttribute('aria-expanded') !== 'true'));
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setNav(false); });
  window.matchMedia('(min-width: 881px)').addEventListener('change', () => setNav(false));
  const explorer = document.querySelector('.case-explorer');
  const tabs = [...explorer.querySelectorAll('[role="tab"]')];
  const panels = [...explorer.querySelectorAll('[role="tabpanel"]')];
  function playCarouselVideo(video) {
    if (!video) return;
    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  }
  function selectPanel(index, focus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
      if (i !== index) panels[i].querySelectorAll('video').forEach(video => video.pause());
    });
    playCarouselVideo(panels[index].querySelector('.explorer-development-videos figure:not([hidden]) video, .page-carousel-active video'));
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectPanel(index));
    tab.addEventListener('keydown', event => {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault(); selectPanel(next, true);
    });
  });
  const developmentVideos = document.querySelector('.explorer-development-videos');
  const developmentSlides = [...developmentVideos.querySelectorAll('figure')];
  const developmentStatus = developmentVideos.querySelector('.development-video-status');
  let developmentIndex = 0;
  function changeDevelopmentVideo(direction) {
    developmentSlides[developmentIndex].querySelector('video')?.pause();
    developmentIndex = (developmentIndex + direction + developmentSlides.length) % developmentSlides.length;
    developmentSlides.forEach((slide, index) => { slide.hidden = index !== developmentIndex; });
    developmentStatus.textContent = `${developmentIndex + 1} / ${developmentSlides.length}`;
    playCarouselVideo(developmentSlides[developmentIndex].querySelector('video'));
  }
  developmentVideos.querySelectorAll('[data-video-direction]').forEach(button => {
    button.addEventListener('click', () => changeDevelopmentVideo(Number(button.dataset.videoDirection)));
  });
  developmentVideos.addEventListener('keydown', event => {
    if (event.target.tagName === 'VIDEO') return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      changeDevelopmentVideo(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  function createCarousel(id, items) {
    const root = document.getElementById(id);
    const stage = document.createElement('div'); stage.className = 'page-carousel-stage';
    const thumbs = document.createElement('div'); thumbs.className = 'thumbnails';
    const status = document.createElement('span'); status.className = 'page-carousel-status'; status.setAttribute('aria-live', 'polite');
    root.append(stage, thumbs, status);
    let index = 0;
    function imageOrPlaceholder(item, active) {
      if (active && item.video) {
        const video = document.createElement('video'); video.src = item.src;
        video.controls = true; video.playsInline = true; video.preload = 'metadata';
        if (item.poster) video.poster = item.poster;
        video.setAttribute('aria-label', item.label); return video;
      }
      const src = item.video ? item.poster : item.src;
      if (src) { const image = document.createElement('img'); image.src = src; image.alt = active ? item.label : ''; return image; }
      const placeholder = document.createElement('span'); placeholder.className = 'page-media-placeholder'; placeholder.textContent = item.video ? '▷' : '▧'; return placeholder;
    }
    function show(next, direction = 0, autoplay = true) {
      stage.querySelector('video')?.pause();
      index = (next + items.length) % items.length;
      stage.replaceChildren();
      for (const offset of [-1, 1, 0]) {
        const card = document.createElement('div');
        card.className = offset === 0 ? 'page-carousel-active' : `page-carousel-preview ${offset < 0 ? 'previous' : 'next'}`;
        if (offset) card.setAttribute('aria-hidden', 'true');
        card.append(imageOrPlaceholder(items[(index + offset + items.length) % items.length], offset === 0)); stage.append(card);
      }
      for (const offset of [-1, 1]) {
        const button = document.createElement('button'); button.type = 'button';
        button.className = `page-carousel-arrow ${offset < 0 ? 'previous' : 'next'}`;
        button.textContent = offset < 0 ? '‹' : '›'; button.setAttribute('aria-label', offset < 0 ? 'Previous media' : 'Next media');
        button.addEventListener('click', () => { show(index + offset, offset); stage.querySelector(`.page-carousel-arrow.${offset < 0 ? 'previous' : 'next'}`).focus(); }); stage.append(button);
      }
      [...thumbs.children].forEach((button, i) => { button.classList.toggle('active', i === index); button.setAttribute('aria-current', String(i === index)); });
      status.textContent = `${index + 1} / ${items.length}`;
      if (autoplay) playCarouselVideo(stage.querySelector('.page-carousel-active video'));
      if (direction && !matchMedia('(prefers-reduced-motion: reduce)').matches) stage.querySelector('.page-carousel-active').animate([{transform:`translateX(${direction * 60}%)`,opacity:0},{transform:'translateX(0)',opacity:1}],{duration:400,easing:'ease-out'});
    }
    items.forEach((item, i) => { const button = document.createElement('button'); button.type = 'button'; button.setAttribute('aria-label', `Show ${item.label}`); button.append(imageOrPlaceholder(item, false)); button.addEventListener('click', () => show(i, i >= index ? 1 : -1)); thumbs.append(button); });
    root.addEventListener('keydown', event => { if (event.target.tagName === 'VIDEO') return; if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); const offset = event.key === 'ArrowRight' ? 1 : -1; show(index + offset, offset); } });
    show(0, 0, false);
  }
  const demo = {src:'Video/liftassist-demo1.mp4',poster:'images/liftassist-video-thumbnail.jpg',label:'Prototype demonstration',video:true};
  createCarousel('overviewCarousel', [
    {src:'images/liftassist-1.jpg',label:'LiftAssist prototype'},
    {src:'images/liftassist-2.PNG',label:'Load-handling mechanism'},
    demo
  ]);
})();
