(() => {
  'use strict';

  const icons = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
    book: '<path d="M4 4h6a2 2 0 0 1 2 2v15a3 3 0 0 0-3-2H4Zm16 0h-6a2 2 0 0 0-2 2v15a3 3 0 0 1 3-2h5Z"/>',
    'book-open': '<path d="M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1Zm0 0v14"/>',
    library: '<path d="M4 4v16m4-16v16M12 4v16m4-16v16M3 20h18"/>',
    'library-big': '<path d="M4 4v16m4-16v16M12 4v16m4-16v16M3 20h18"/>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>',
    sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Zm7 14 .7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7Z"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m2-15a3 3 0 0 1 0 6m2 9v-2a5 5 0 0 0-3-4.6"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    tool: '<path d="M14.5 6.5a4 4 0 0 0-5-5L12 4 9 7 6.5 4.5a4 4 0 0 0 5 5L20 18a2.1 2.1 0 0 1-3 3l-8.5-8.5a4 4 0 0 0-5-5L6 10l3 3-3 3a4 4 0 0 0 5 5"/>',
    chrome: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5h8.5M8.5 10.3 4 17m8.5-3.7L9 20"/>',
    'wand-sparkles': '<path d="m4 20 12-12 4 4L8 24Zm9-15 3-3 6 6-3 3M5 3v4M3 5h4m13 10v4m-2-2h4"/>',
    'graduation-cap': '<path d="m2 9 10-5 10 5-10 5Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/>',
    'gamepad-2': '<path d="M7 7h10a4 4 0 0 1 3.9 3.1l1.1 6a2.5 2.5 0 0 1-4.3 2.2L15 16H9l-2.7 2.3a2.5 2.5 0 0 1-4.3-2.2l1.1-6A4 4 0 0 1 7 7Z"/><path d="M7 10v4m-2-2h4m7-1h.01m2 3h.01"/>',
    'audio-lines': '<path d="M3 10v4m4-7v10m4-13v16m4-12v8m4-6v4"/>',
    'code-2': '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
    'folder-search': '<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v4M3 7v12a2 2 0 0 0 2 2h5m4-5 3 3 5-5a4 4 0 0 0-3-6 4 4 0 0 0-5 2"/>',
    landmark: '<path d="m3 9 9-6 9 6M4 10h16M5 10v8m5-8v8m4-8v8m5-8v8M3 21h18"/>',
    'briefcase-business': '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18m-9-2v4"/>',
    earth: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18Z"/>',
    'file-chart-column': '<path d="M14 3H5v18h14V8Zm0 0v5h5M8 17v-3m4 3v-6m4 6v-4"/>',
    'chart-no-axes-combined': '<path d="M4 4v16h16M8 15l4-5 4 3 4-7"/>',
    microscope: '<path d="m9 3 4 4-3 3-4-4Zm4 7 5 5m-7-2 2 2a4 4 0 0 1-6 5l-3-3a4 4 0 0 1 5-5l2-1M13 3l3-1 5 5-1 3"/>',
    'chart-column': '<path d="M4 20V10m5 10V4m5 16v-7m5 7V7"/>',
    'book-open-check': '<path d="M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1Zm-4 5 2 2 4-4"/>',
    languages: '<path d="M3 5h10M8 3v2m-3 4c1 4 4 7 8 9m-1-9c-1 4-4 7-8 9m10 4 4-11 4 11m-6-4h4"/>',
    'book-heart': '<path d="M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1Zm0 6 2-2c2-2 4 0 2 2l-2 2-2-2c-2-2 0-4 2-2Z"/>',
    rss: '<path d="M4 4a16 16 0 0 1 16 16M4 11a9 9 0 0 1 9 9"/><circle cx="5" cy="19" r="1"/>',
    'pen-line': '<path d="m15 4 5 5M4 20l5-1L20 8a2 2 0 0 0-4-4L5 15Z"/>',
    wrench: '<path d="M14.5 6.5a4 4 0 0 0-5-5L12 4 9 7 6.5 4.5a4 4 0 0 0 5 5L20 18a2.1 2.1 0 0 1-3 3l-8.5-8.5a4 4 0 0 0-5-5L6 10l3 3-3 3a4 4 0 0 0 5 5"/>',
    images: '<rect x="5" y="3" width="15" height="15" rx="2"/><path d="m5 14 4-4 4 4 2-2 5 5M2 21h15"/><circle cx="9" cy="7" r="1"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/>',
    graduation: '<path d="m2 9 10-5 10 5-10 5Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/>',
    game: '<path d="M7 7h10a4 4 0 0 1 3.9 3.1l1.1 6a2.5 2.5 0 0 1-4.3 2.2L15 16H9l-2.7 2.3a2.5 2.5 0 0 1-4.3-2.2l1.1-6A4 4 0 0 1 7 7Z"/><path d="M7 10v4m-2-2h4m7-1h.01m2 3h.01"/>',
    mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8"/>',
    music: '<path d="M9 18V5l11-2v13M9 8l11-2"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v5m6-5v5M9 18v5m6-5v5M1 9h5m-5 6h5m12-6h5m-5 6h5"/><rect x="10" y="10" width="4" height="4"/>',
    folder: '<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    newspaper: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h4v4H7Zm6 0h4m-4 4h4M7 16h10"/>',
    pen: '<path d="m15 4 5 5M4 20l5-1L20 8a2 2 0 0 0-4-4L5 15Z"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1.1-2.6H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"/><path d="M7 10h.01M10 6.5h.01M15 7h.01M17.5 11h.01"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.globe}</svg>`;
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const categories = window.NAV_DATA?.categories || [];
  const categoryMap = new Map();
  const allSites = [];

  function flatten(items, parent = null) {
    items.forEach(category => {
      categoryMap.set(category.id, { ...category, parent });
      (category.sites || []).forEach(site => allSites.push({ ...site, categoryId: category.id, categoryTitle: category.title, parentTitle: parent?.title || '' }));
      if (category.children?.length) flatten(category.children, category);
    });
  }
  flatten(categories);

  function readStorage(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function writeStorage(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be unavailable in private contexts. */ }
  }
  const favorites = new Set(readStorage('stk-favorites', []));
  const visited = readStorage('stk-visited', []);
  const urlKey = url => url.replace(/\/$/, '');
  const countSites = category => (category.sites?.length || 0) + (category.children || []).reduce((sum, child) => sum + countSites(child), 0);
  const totalSites = categories.reduce((sum, category) => sum + countSites(category), 0);
  const uniqueSites = new Set(allSites.map(site => urlKey(site.url))).size;

  const navTree = document.getElementById('nav-tree');
  const main = document.getElementById('main');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('scrim');
  const menuButton = document.getElementById('menu-button');
  const themeToggle = document.getElementById('theme-toggle');
  const themeMenu = document.getElementById('theme-menu');
  const themeChoices = [...document.querySelectorAll('[data-theme-choice]')];
  const globalSearch = document.getElementById('global-search');
  const globalInput = document.getElementById('global-search-input');
  let localFilter = '';
  let onlyFavorites = false;
  let toastTimer;

  document.getElementById('site-total').textContent = `${totalSites} 个网站 · ${categories.length} 个分类`;
  document.getElementById('footer-count').textContent = `${uniqueSites} 个精选链接`;

  const themeLabels = { light: '白天模式', dark: '夜间模式', sunset: '暖阳主题' };
  const themeColors = { light: '#f8f7fc', dark: '#141218', sunset: '#fff6eb' };
  function applyTheme(theme) {
    if (!themeLabels[theme]) theme = 'light';
    document.documentElement.dataset.theme = theme;
    themeToggle.innerHTML = icon(theme === 'dark' ? 'moon' : theme === 'sunset' ? 'sparkles' : 'sun');
    themeToggle.title = `当前：${themeLabels[theme]}`;
    themeToggle.setAttribute('aria-label', `选择显示主题，当前为${themeLabels[theme]}`);
    themeChoices.forEach(choice => choice.setAttribute('aria-checked', String(choice.dataset.themeChoice === theme)));
    document.querySelector('meta[name="theme-color"]').content = themeColors[theme];
  }
  function closeThemeMenu() {
    themeMenu.hidden = true;
    themeToggle.setAttribute('aria-expanded', 'false');
  }
  const savedTheme = readStorage('stk-theme', null);
  applyTheme(savedTheme || 'sunset');
  themeToggle.addEventListener('click', () => {
    themeMenu.hidden = !themeMenu.hidden;
    themeToggle.setAttribute('aria-expanded', String(!themeMenu.hidden));
  });
  themeChoices.forEach(choice => choice.addEventListener('click', () => {
    applyTheme(choice.dataset.themeChoice);
    writeStorage('stk-theme', choice.dataset.themeChoice);
    closeThemeMenu();
    showToast(`已切换为${themeLabels[choice.dataset.themeChoice]}`);
  }));
  document.addEventListener('click', event => {
    if (!event.target.closest('.theme-picker')) closeThemeMenu();
  });

  const inPagesDirectory = Boolean(document.body.dataset.category || document.body.hasAttribute('data-category-index'));
  const homeHref = inPagesDirectory ? '../index.html' : 'index.html';
  const categoryHref = id => inPagesDirectory ? `${id}.html` : `categories/${id}.html`;
  function navItem(category, depth = 0) {
    const active = location.hash ? location.hash === `#/category/${category.id}` : document.body.dataset.category === category.id;
    return `<a class="nav-item${active ? ' active' : ''}" href="${categoryHref(category.id)}" ${active ? 'aria-current="page"' : ''}>
      ${icon(category.icon)}<span class="nav-label">${escapeHTML(category.title)}</span><span class="nav-count">${countSites(category)}</span>
    </a>${category.children?.length ? `<div class="nav-children">${category.children.map(child => navItem(child, depth + 1)).join('')}</div>` : ''}`;
  }
  function renderNav() {
    const isHome = !location.hash && !document.body.dataset.category;
    navTree.innerHTML = `<div class="nav-heading">浏览</div>
      <a class="nav-item${isHome ? ' active' : ''}" href="${homeHref}" ${isHome ? 'aria-current="page"' : ''}>${icon('home')}<span class="nav-label">主页</span></a>
      <a class="nav-item${location.hash === '#/favorites' ? ' active' : ''}" href="#/favorites" ${location.hash === '#/favorites' ? 'aria-current="page"' : ''}>${icon('star')}<span class="nav-label">我的收藏</span><span class="nav-count">${favorites.size}</span></a>
      <div class="nav-heading">全部分类</div>${categories.map(category => navItem(category)).join('')}`;
  }
  function setMenu(open) {
    sidebar.classList.toggle('open', open);
    scrim.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menuButton.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));
  scrim.addEventListener('click', () => setMenu(false));
  document.querySelector('.skip-link').addEventListener('click', event => {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      setMenu(false);
      closeThemeMenu();
    }
    if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      event.preventDefault();
      globalInput.focus();
    }
  });

  function domain(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
  }
  const tones = [
    ['#e6e0ff', '#40356e'], ['#d7eee4', '#245844'], ['#ffe2d6', '#713b25'],
    ['#dce9ff', '#304e77'], ['#f4dfef', '#69405f'], ['#fff0c9', '#6c5119']
  ];
  function logo(site) {
    const hash = [...site.name].reduce((sum, char) => sum + char.codePointAt(0), 0);
    const [bg, fg] = tones[hash % tones.length];
    const host = domain(site.url);
    const iconFile = window.SITE_ICONS?.[host];
    const iconSrc = iconFile ? `${inPagesDirectory ? '../' : ''}assets/icons/${iconFile}` : '';
    return `<span class="site-logo" style="--tone-bg:${bg};--tone-fg:${fg}" aria-hidden="true"><span class="logo-fallback">${escapeHTML(site.name.slice(0, 1).toUpperCase())}</span>${iconSrc ? `<img src="${iconSrc}" alt="" loading="lazy" onload="this.parentElement.classList.add('has-icon')" onerror="this.parentElement.classList.remove('has-icon');this.remove()">` : ''}</span>`;
  }
  function favoriteButton(site) {
    const active = favorites.has(urlKey(site.url));
    return `<button class="favorite-button${active ? ' is-favorite' : ''}" data-favorite="${escapeHTML(site.url)}" aria-label="${active ? '取消收藏' : '收藏'} ${escapeHTML(site.name)}" aria-pressed="${active}">${icon('star')}</button>`;
  }
  function siteCard(site) {
    return `<article class="site-card">${logo(site)}<a class="site-content" href="${escapeHTML(site.url)}" target="_blank" rel="noopener noreferrer" data-site="${escapeHTML(site.name)}">
      <h3>${escapeHTML(site.name)}</h3><p>${escapeHTML(site.description || '')}</p><span class="site-domain">${escapeHTML(domain(site.url))}</span>
    </a>${favoriteButton(site)}</article>`;
  }
  function emptyState(title, message, action = '') {
    return `<section class="empty-state"><span class="page-icon">${icon('search')}</span><h2>${escapeHTML(title)}</h2><p>${escapeHTML(message)}</p>${action}</section>`;
  }
  function collectSites(category) {
    return [...(category.sites || []), ...(category.children || []).flatMap(collectSites)];
  }
  function categoryCard(category) {
    const preview = collectSites(category).slice(0, 3);
    return `<article class="category-card">
      <a class="category-main" href="${categoryHref(category.id)}"><span class="category-icon">${icon(category.icon)}</span><span class="category-copy"><h3>${escapeHTML(category.title)}</h3><p>${escapeHTML(category.description || '')}</p></span></a>
      <div class="category-preview">${preview.length ? preview.map(site => `<a class="preview-link" href="${escapeHTML(site.url)}" target="_blank" rel="noopener noreferrer" data-site="${escapeHTML(site.name)}"><span class="preview-dot" aria-hidden="true"></span><span>${escapeHTML(site.name)}</span></a>`).join('') : '<span class="preview-empty">暂无网站</span>'}</div>
      <a class="category-foot" href="${categoryHref(category.id)}"><span>${countSites(category)} 个网站 · 查看全部</span>${icon('arrow')}</a>
    </article>`;
  }
  function quickCard(site) {
    return `<a class="quick-card" href="${escapeHTML(site.url)}" target="_blank" rel="noopener noreferrer" data-site="${escapeHTML(site.name)}">${logo(site)}<span class="quick-text"><strong>${escapeHTML(site.name)}</strong><small>${escapeHTML(site.categoryTitle)}</small></span></a>`;
  }

  function renderHome() {
    document.title = 'STK 导航站 · 我的网站收藏夹';
    const recentSites = visited.map(url => allSites.find(site => urlKey(site.url) === url)).filter(Boolean).slice(0, 4);
    const popularIds = ['deepseek', 'kimi-chat', 'doubao', 'chat', 'pixabay', 'unsplash', 'github', 'gitee'];
    const quick = [];
    popularIds.forEach(id => {
      const site = allSites.find(item => item.name.toLowerCase().replace(/[^a-z0-9]/g, '-').includes(id) || item.url.toLowerCase().includes(id));
      if (site && !quick.some(item => item.url === site.url)) quick.push(site);
    });
    while (quick.length < 4 && allSites.length) {
      const site = allSites[quick.length * 13];
      if (site && !quick.some(item => item.url === site.url)) quick.push(site); else break;
    }
    const featuredIds = ['artificial-intelligence', 'productivity', 'learning', 'computing', 'web-tools', 'third-party-resources'];
    const featuredCategories = featuredIds.map(id => categoryMap.get(id)).filter(Boolean);
    main.innerHTML = `<section class="home-hero" aria-labelledby="home-title">
      <img src="assets/images/welcome/tom-jerry-sunset.jpg" alt="汤姆与杰瑞坐在乡间木栅栏上，一起眺望金色夕阳">
      <div class="home-hero-shade"></div>
      <div class="home-hero-content">
        <p class="home-hero-kicker">STK PERSONAL COLLECTION</p>
        <h1 id="home-title">STK 导航站</h1>
        <p class="home-hero-subtitle">把好网站，收进一个页面。</p>
      </div>
      <div class="home-hero-meta"><span>${uniqueSites} 个网站</span><span>${categories.length} 个分类</span></div>
    </section>
    ${recentSites.length ? `<section class="section"><div class="section-head"><div><h2>最近访问</h2><p>继续上次的探索</p></div><button class="text-link" style="border:0;background:none;cursor:pointer" data-clear-history>清空记录</button></div><div class="quick-grid">${recentSites.map(quickCard).join('')}</div></section>` : `<section class="section"><div class="section-head"><div><h2>快速访问</h2><p>常用的网站，一步直达</p></div></div><div class="quick-grid">${quick.slice(0, 4).map(quickCard).join('')}</div></section>`}
    <section class="section"><div class="section-head"><div><h2>精选分类</h2><p>每类精选 3 个网站，完整列表见分类页面</p></div><a class="text-link" href="categories/index.html">全部分类 ${icon('chevron')}</a></div><div class="category-grid">${featuredCategories.map(categoryCard).join('')}</div></section>`;
    main.querySelector('[data-clear-history]')?.addEventListener('click', () => {
      writeStorage('stk-visited', []);
      visited.length = 0;
      renderHome();
      showToast('访问记录已清空');
    });
  }

  function renderCategoryIndex() {
    document.title = '全部分类 · STK 导航站';
    main.innerHTML = `<nav class="breadcrumb" aria-label="面包屑"><a href="${homeHref}">主页</a>${icon('chevron')}<span>全部分类</span></nav>
      <header class="page-heading"><div><div class="title-line"><span class="page-icon">${icon('layers')}</span><h1>全部分类</h1></div><p>选择分类进入二级页面，查看该分类下的完整网站列表。</p></div><span class="count-pill">${categories.length} 个分类</span></header>
      <div class="category-grid">${categories.map(categoryCard).join('')}</div>`;
  }

  function renderCategory(id) {
    const category = categoryMap.get(id);
    if (!category) return renderNotFound();
    localFilter = '';
    onlyFavorites = false;
    const parent = category.parent;
    document.title = `${category.title} · STK 导航站`;
    main.innerHTML = `<nav class="breadcrumb" aria-label="面包屑"><a href="${homeHref}">主页</a>${icon('chevron')}${parent ? `<a href="${categoryHref(parent.id)}">${escapeHTML(parent.title)}</a>${icon('chevron')}` : ''}<span>${escapeHTML(category.title)}</span></nav>
      <header class="page-heading"><div><div class="title-line"><span class="page-icon">${icon(category.icon)}</span><h1>${escapeHTML(category.title)}</h1></div><p>${escapeHTML(category.description || '精心整理的网站收藏，点击即可在新标签页打开。')}</p></div><span class="count-pill">${countSites(category)} 个网站</span></header>
      ${category.children?.length ? `<section class="section" style="margin-top:0"><div class="section-head"><div><h2>子分类</h2><p>继续深入，找到更精准的资源</p></div></div><div class="subcategory-grid">${category.children.map(child => `<a class="subcategory-card" href="${categoryHref(child.id)}"><span class="site-logo">${icon(child.icon)}</span><span><strong>${escapeHTML(child.title)}</strong><small>${countSites(child)} 个网站</small></span>${icon('chevron')}</a>`).join('')}</div></section>` : ''}
      <section class="section"><div class="toolbar"><label class="local-search">${icon('search')}<input id="local-search" type="search" placeholder="筛选当前分类" aria-label="筛选当前分类"></label><button class="filter-button" id="favorite-filter">${icon('star')}仅看收藏</button><span class="result-summary" id="result-summary"></span></div><div id="site-results"></div></section>`;
    const results = document.getElementById('site-results');
    const updateResults = () => {
      const query = localFilter.trim().toLowerCase();
      const sites = (category.sites || []).filter(site => (!onlyFavorites || favorites.has(urlKey(site.url))) && (!query || `${site.name} ${site.description} ${site.url}`.toLowerCase().includes(query)));
      document.getElementById('result-summary').textContent = `显示 ${sites.length} / ${category.sites?.length || 0} 个网站`;
      results.innerHTML = sites.length ? `<div class="site-grid">${sites.map(siteCard).join('')}</div>` : emptyState('没有找到匹配的网站', '试试其他关键词，或取消“仅看收藏”。');
    };
    document.getElementById('local-search').addEventListener('input', event => { localFilter = event.target.value; updateResults(); });
    document.getElementById('favorite-filter').addEventListener('click', event => {
      onlyFavorites = !onlyFavorites;
      event.currentTarget.classList.toggle('active', onlyFavorites);
      updateResults();
    });
    updateResults();
  }

  function renderSearch(query) {
    const normalized = query.trim().toLowerCase();
    document.title = normalized ? `搜索：${query} · STK 导航站` : '搜索 · STK 导航站';
    const sites = normalized ? allSites.filter(site => `${site.name} ${site.description} ${site.url} ${site.categoryTitle} ${site.parentTitle}`.toLowerCase().includes(normalized)) : [];
    const matchingCategories = normalized ? categories.filter(category => `${category.title} ${category.description} ${category.children?.map(child => child.title).join(' ') || ''}`.toLowerCase().includes(normalized)) : [];
    main.innerHTML = `<nav class="breadcrumb" aria-label="面包屑"><a href="${homeHref}">主页</a>${icon('chevron')}<span>搜索</span></nav><header class="page-heading"><div><div class="title-line"><span class="page-icon">${icon('search')}</span><h1>搜索结果</h1></div><p>${normalized ? `“${escapeHTML(query)}” 共找到 ${sites.length} 个网站${matchingCategories.length ? `、${matchingCategories.length} 个分类` : ''}` : '输入关键词，查找你收藏的网站。'}</p></div></header>
      ${matchingCategories.length ? `<section class="section" style="margin-top:0"><div class="section-head"><div><h2>相关分类</h2></div></div><div class="subcategory-grid">${matchingCategories.map(category => `<a class="subcategory-card" href="${categoryHref(category.id)}"><span class="site-logo">${icon(category.icon)}</span><span><strong>${escapeHTML(category.title)}</strong><small>${countSites(category)} 个网站</small></span>${icon('chevron')}</a>`).join('')}</div></section>` : ''}
      ${sites.length ? `<div class="site-grid">${sites.map(siteCard).join('')}</div>` : emptyState(normalized ? '没有找到相关网站' : '开始搜索吧', normalized ? '换一个更简短的关键词试试，例如“AI”“设计”或“学习”。' : '你可以搜索网站名称、用途、域名或所属分类。')}`;
  }

  function renderFavorites() {
    document.title = '我的收藏 · STK 导航站';
    const sites = allSites.filter(site => favorites.has(urlKey(site.url)));
    main.innerHTML = `<nav class="breadcrumb" aria-label="面包屑"><a href="${homeHref}">主页</a>${icon('chevron')}<span>我的收藏</span></nav><header class="page-heading"><div><div class="title-line"><span class="page-icon">${icon('star')}</span><h1>我的收藏</h1></div><p>点击网站卡片右上角的星标，把常用网站留在这里。收藏仅保存在当前浏览器。</p></div><span class="count-pill">${sites.length} 个网站</span></header>
      ${sites.length ? `<div class="site-grid">${sites.map(siteCard).join('')}</div>` : emptyState('还没有收藏网站', '在任意分类或搜索结果中，点击星标即可收藏。', '<a class="primary-button" href="${homeHref}">去探索分类</a>')}`;
  }
  function renderNotFound() {
    document.title = '页面未找到 · STK 导航站';
    main.innerHTML = emptyState('这个页面不存在', '分类可能已被移动，回到主页重新选择吧。', '<a class="primary-button" href="${homeHref}">返回主页</a>');
  }

  function parseRoute() {
    const hash = location.hash.slice(1);
    if (hash) {
      const [path, query = ''] = hash.split('?');
      return { path, params: new URLSearchParams(query) };
    }
    const physicalCategory = document.body.dataset.category;
    if (document.body.hasAttribute('data-category-index')) return { path: '/categories', params: new URLSearchParams() };
    return { path: physicalCategory ? `/category/${physicalCategory}` : '/', params: new URLSearchParams() };
  }
  function render() {
    setMenu(false);
    const { path, params } = parseRoute();
    const isHome = path === '/' || path === '';
    document.body.classList.toggle('is-home', isHome);
    if (isHome) renderHome();
    else if (path === '/categories') renderCategoryIndex();
    else if (path.startsWith('/category/')) renderCategory(decodeURIComponent(path.slice('/category/'.length)));
    else if (path === '/search') renderSearch(params.get('q') || '');
    else if (path === '/favorites') renderFavorites();
    else renderNotFound();
    renderNav();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  globalSearch.addEventListener('submit', event => {
    event.preventDefault();
    const query = globalInput.value.trim();
    if (location.hash === `#/search?q=${encodeURIComponent(query)}`) render();
    else location.hash = `/search?q=${encodeURIComponent(query)}`;
  });
  main.addEventListener('submit', event => {
    if (!event.target.matches('[data-search-form]')) return;
    event.preventDefault();
    const query = event.target.querySelector('input').value.trim();
    globalInput.value = query;
    location.hash = `/search?q=${encodeURIComponent(query)}`;
  });
  document.addEventListener('click', event => {
    const favorite = event.target.closest('[data-favorite]');
    if (favorite) {
      const url = urlKey(favorite.dataset.favorite);
      if (favorites.has(url)) { favorites.delete(url); showToast('已取消收藏'); }
      else { favorites.add(url); showToast('已加入收藏'); }
      writeStorage('stk-favorites', [...favorites]);
      favorite.classList.toggle('is-favorite', favorites.has(url));
      favorite.setAttribute('aria-pressed', String(favorites.has(url)));
      const siteName = favorite.closest('.site-card')?.querySelector('h3')?.textContent || favorite.dataset.favorite;
      favorite.setAttribute('aria-label', `${favorites.has(url) ? '取消收藏' : '收藏'} ${siteName}`);
      renderNav();
      if (parseRoute().path === '/favorites') renderFavorites();
      return;
    }
    const link = event.target.closest('a[data-site]');
    if (link) {
      const url = urlKey(link.href);
      const nextVisited = [url, ...visited.filter(item => item !== url)].slice(0, 12);
      visited.length = 0;
      visited.push(...nextVisited);
      writeStorage('stk-visited', nextVisited);
    }
  });
  window.addEventListener('hashchange', render);
  render();
})();
