// 1. Play YouTube videos in place (privacy-enhanced embed, loaded only on click).
//    Without JS the link simply opens the video on YouTube.
document.querySelectorAll('a.video[data-yt]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${link.dataset.yt}?autoplay=1&rel=0`;
    iframe.title = link.dataset.title;
    iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    const box = document.createElement('div');
    box.className = 'video is-playing';
    box.appendChild(iframe);
    link.replaceWith(box);
    iframe.focus();
  });
});

// 2. Work index: show the hovered / focused project's still beside the list.
const preview = document.querySelector('.ledger-preview img');
document.querySelectorAll('.ledger-rows a[data-preview]').forEach((row) => {
  const show = () => {
    if (preview.getAttribute('src') === row.dataset.preview) return;
    preview.classList.add('is-swapping');
    setTimeout(() => {
      preview.src = row.dataset.preview;
      preview.classList.remove('is-swapping');
    }, 150);
  };
  row.addEventListener('mouseenter', show);
  row.addEventListener('focus', show);
});

// 3. Section parts rise in once as they enter the screen.
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => {
  const siblings = [...el.parentElement.querySelectorAll(':scope > [data-reveal]')];
  el.style.setProperty('--d', `${siblings.indexOf(el) * 80}ms`);
  io.observe(el);
});
