(() => {
  const mobile = matchMedia('(max-width: 1120px)');
  const menu = document.getElementById('nav');
  const toggle = document.querySelector('.menu-btn');

  function closeMenu() {
    if (!menu.classList.contains('open')) return;
    toggle.click();
    menu.querySelector('.drop')?.removeAttribute('open');
  }
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });

  const contents = document.querySelector('.side .toc');
  const article = document.querySelector('.a-layout article');
  const side = contents?.parentElement;
  const details = document.createElement('details');
  if (contents && article) {
    details.className = 'article-contents';
    const summary = document.createElement('summary');
    summary.textContent = 'この記事の目次';
    details.appendChild(summary);
  }

  function adaptLayout() {
    if (!mobile.matches) closeMenu();
    if (!contents || !article) return;
    if (mobile.matches) {
      article.querySelector('.lede').after(details);
      details.appendChild(contents);
    } else {
      side.prepend(contents);
      details.remove();
    }
  }
  adaptLayout();
  mobile.addEventListener('change', adaptLayout);
})();
