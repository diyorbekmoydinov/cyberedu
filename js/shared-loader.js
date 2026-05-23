/**
 * HunterEdu.uz — Shared Resources Loader
 * Injects necessary JS/CSS files across all pages to maintain consistency
 */
(function() {
  'use strict';

  // Yopiq hudud himoyasi: agar paket tanlanmagan bo'lsa va foydalanuvchi index.html da bo'lmasa, uni qaytaramiz
  const currentPage = window.location.pathname.split('/').pop() || '';
  if (!localStorage.getItem('hasAccessGranted') && currentPage !== 'index.html' && currentPage !== 'premium.html' && currentPage !== 'checkout.html' && currentPage !== '') {
    window.location.replace('index.html');
    return; // Qolgan kodni ishga tushirmaslik
  }

  // Files to be loaded on every page
  const jsFiles = [
    'js/api.js',
    'js/lessons-data.js',
    'js/ctf-data.js', 
    'js/search.js',
    'js/theme-components.js',
    'js/notifications.js',
    'js/theme-toggle.js',
    'js/onboarding.js',
    'js/comments.js',
    'js/ai-mentor.js',
    'js/skill-radar.js',
    'js/weekly-challenge.js',
    'js/nav-pages-dropdown.js'
  ];

  const cssFiles = [
    'css/theme-components.css',
    'css/notifications.css',
    'css/search.css',
    'css/onboarding.css',
    'css/comments.css',
    'css/ai-mentor.css',
    'css/skill-radar.css',
    'css/weekly-challenge.css'
  ];

  // Helper to check if a file is already loaded
  const isLoaded = (src, type) => {
    if (type === 'script') {
      return Array.from(document.scripts).some(s => s.src.includes(src));
    }
    return Array.from(document.styleSheets).some(s => s.href && s.href.includes(src));
  };

  // Load JS sequentially
  let chain = Promise.resolve();
  jsFiles.forEach(src => {
    chain = chain.then(() => {
      if (isLoaded(src, 'script')) return;
      return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = resolve;
        document.body.appendChild(script);
      });
    });
  });

  // Load CSS
  cssFiles.forEach(href => {
    if (isLoaded(href, 'style')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  });

  console.log('🚀 Shared resources loaded successfully');
})();
