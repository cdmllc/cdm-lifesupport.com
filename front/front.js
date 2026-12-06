(() => {
  const groups = [];

  function makeTabs(nav, attribute) {
    if (!nav) return;
    const tabs = Array.from(nav.querySelectorAll('[' + attribute + ']'));
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute(attribute)));
    if (!tabs.length || panels.some(panel => !panel)) return;

    nav.setAttribute('role', 'tablist');
    function select(index) {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
    }

    tabs.forEach((tab, index) => {
      const panel = panels[index];
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;

      tab.addEventListener('click', event => {
        if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        select(index);
      });
      tab.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else if (event.key !== ' ') return;
        event.preventDefault();
        select(next);
        tabs[next].focus();
      });
    });
    select(Math.max(0, tabs.findIndex(tab => tab.hasAttribute('data-initial'))));
    nav.hidden = false;
    groups.push({panels, select});
  }

  makeTabs(document.querySelector('[data-choices]'), 'data-choice');
  document.querySelectorAll('[data-demo-nav]').forEach(nav => makeTabs(nav, 'data-scene'));
  makeTabs(document.querySelector('[data-copy-nav]'), 'data-copy-edition');

  makeTabs(document.querySelector('[data-kit-nav]'), 'data-kit');

  function showFragment() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    for (const {panels, select} of groups) {
      const index = panels.findIndex(panel => panel.contains(target));
      if (index >= 0) select(index);
    }
  }
  showFragment();
  window.addEventListener('hashchange', showFragment);
})();
