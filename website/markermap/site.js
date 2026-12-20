// Keep the original #ru and #en links working, including local file previews.
const root = document.documentElement;
function language() {
  const explicit = location.hash.slice(1);
  if (['en', 'ru'].includes(explicit)) return explicit;
  const query = new URLSearchParams(location.search).get('lang');
  if (['en', 'ru'].includes(query)) return query;
  return navigator.language.startsWith('ru') ? 'ru' : 'en';
}
root.lang = language();
root.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const title = document.title;
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#links');
  function closeNav() {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) closeNav();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeNav();
      menu.focus();
    }
  });

  const screen = document.querySelector('#screen');
  const play = document.querySelector('#play');
  function updateScreen() {
    const step = document.querySelector('[data-screen][aria-pressed=true]');
    screen.src = `media/${step.dataset.screen}-${root.lang}.webp`;
  }
  const internalLinks = document.querySelectorAll('a[href*="index.html"], a[href="#how"]');
  function localize() {
    root.lang = language();
    document.title = root.lang === 'ru' ? document.body.dataset.titleRu : title;
    for (const link of document.querySelectorAll('a[hreflang]')) {
      link.setAttribute('aria-current', String(link.hreflang === root.lang));
    }
    for (const link of internalLinks) {
      const url = new URL(link.href);
      if (location.protocol !== 'file:') url.pathname = url.pathname.replace(/index\.html$/, '');
      url.searchParams.set('lang', root.lang);
      link.href = url.href;
    }
    if (play) {
      play.href = `media/demo-${root.lang}.mp4`;
      updateScreen();
    }
  }
  localize();
  window.addEventListener('hashchange', localize);
  if (!play) return;

  const example = document.querySelector('.example');
  for (const button of document.querySelectorAll('[data-view], [data-screen]')) {
    button.addEventListener('click', () => {
      for (const item of button.parentElement.querySelectorAll('button')) {
        item.setAttribute('aria-pressed', String(item === button));
      }
      if (button.dataset.view) example.dataset.view = button.dataset.view;
      else {
        updateScreen();
        if (window.matchMedia('(max-width: 800px)').matches && screen.getBoundingClientRect().top < 0) {
          screen.scrollIntoView({ block: 'center' });
        }
      }
    });
  }

  const dialog = document.querySelector('dialog');
  const movie = dialog.querySelector('video');
  play.addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    movie.src = play.href;
    dialog.showModal();
    movie.play().catch(() => { /* Playback remains available through native controls. */ });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => movie.pause());
});
