const ui = {
  navToggle: document.querySelector('[data-menu-toggle]'),
  navList: document.querySelector('[data-menu-list]'),
};

function initTheme() {
  document.documentElement.dataset.theme = 'neon';
}

function initNav() {
  if (!ui.navToggle || !ui.navList) return;
  ui.navToggle.addEventListener('click', () => {
    ui.navList.classList.toggle('is-open');
    ui.navToggle.setAttribute('aria-expanded', String(ui.navList.classList.contains('is-open')));
  });
}

function initAccordion() {
  const accordions = document.querySelectorAll('[data-accordion]');
  accordions.forEach((group) => {
    group.addEventListener('click', (event) => {
      const button = event.target.closest('[data-accordion-button]');
      if (!button) return;
      const panel = button.nextElementSibling;
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.style.maxHeight = expanded ? '0' : `${panel.scrollHeight}px`;
      }
    });
  });
}

function init() {
  initTheme();
  initNav();
  initAccordion();
}

document.addEventListener('DOMContentLoaded', init);
