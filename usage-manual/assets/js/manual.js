(() => {
  const sidebar = document.getElementById('sidebar');
  const menu = document.getElementById('mobileMenu');
  const chapters = [
    ['Start here', [['index.html', 'Overview & Quick Start'], ['setup.html', 'Installation & Setup']]],
    ['Configure the plugin', [['configuration.html', 'CSV Settings'], ['sources.html', 'Result Sources']]],
    ['Operate the plugin', [['operations.html', 'Recording & Monitoring'], ['data.html', 'Download & Data Care']]],
    ['Support', [['troubleshooting.html', 'Troubleshooting'], ['reference.html', 'Reference & Checklist']]]
  ];
  sidebar.innerHTML = `<div class="brand"><a href="index.html" aria-label="Nova Result Recording manual home"><img src="assets/images/sick-logo-transparent.png" alt="SICK" width="1920" height="828"></a><div class="brand-title">Nova Result Recording</div><p>End-user manual 1.0.0<br>Application 1.0.0<br>SICK</p></div>`;
  const nav = document.createElement('nav');
  nav.className = 'nav';
  nav.setAttribute('aria-label', 'Chapters');
  for (const [group, pages] of chapters) {
    const heading = document.createElement('div');
    heading.className = 'nav-group';
    heading.textContent = group;
    nav.append(heading);
    for (const [file, title] of pages) {
      const link = document.createElement('a');
      link.href = file;
      link.textContent = title;
      if (file === document.body.dataset.page) {
        link.className = 'active';
        link.setAttribute('aria-current', 'page');
      }
      nav.append(link);
    }
  }
  sidebar.append(nav);
  const closeMenu = () => {
    document.body.classList.remove('nav-open');
    menu.setAttribute('aria-expanded', 'false');
  };
  menu.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    menu.setAttribute('aria-expanded', String(open));
    if (open) sidebar.querySelector('a').focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!sidebar.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  sidebar.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
})();