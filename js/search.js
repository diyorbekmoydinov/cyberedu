/**
 * HunterEdu.uz — Global Search System (Ctrl+K)
 * Searches across courses, lessons, blog, CTF challenges
 */
(function() {
  'use strict';

  // Search data index
  const searchIndex = [];

  // Build search index from available data
  function buildIndex() {
    // Courses from lessonData
    if (typeof lessonData !== 'undefined') {
      Object.entries(lessonData).forEach(([courseId, course]) => {
        searchIndex.push({
          type: 'course', title: course.title, desc: course.description,
          url: `lesson.html?course=${courseId}`, icon: '📚', category: 'Kurs'
        });
        if (course.chapters) {
          course.chapters.forEach((ch, i) => {
            searchIndex.push({
              type: 'lesson', title: ch.title, desc: course.title,
              url: `lesson.html?course=${courseId}&lesson=${i}`, icon: '📖', category: 'Dars'
            });
          });
        }
      });
    }

    // CTF challenges
    if (typeof ctfData !== 'undefined') {
      window.ctfData.forEach(c => {
        searchIndex.push({
          type: 'ctf', title: c.title, desc: c.description.slice(0, 80) + '...',
          url: 'ctf.html', icon: c.icon || '🚩', category: 'CTF'
        });
      });
    }

    // Static pages
    const pages = [
      { title: 'Bosh sahifa', desc: 'HunterEdu.uz asosiy sahifasi', url: 'index.html', icon: '🏠' },
      { title: 'Kurslar', desc: 'Barcha kurslar katalogi', url: 'courses.html', icon: '🎓' },
      { title: 'Blog', desc: 'Texnologiya va xavfsizlik maqolalari', url: 'blog.html', icon: '📝' },
      { title: 'Kod yozish (Compiler)', desc: 'Python, JS, HTML muharriri', url: 'compiler.html', icon: '💻' },
      { title: 'CTF Mashqlar', desc: 'Capture The Flag topshiriqlari', url: 'ctf.html', icon: '🚩' },
      { title: 'Dashboard', desc: 'Shaxsiy panel va statistika', url: 'dashboard.html', icon: '📊' },
      { title: 'Reyting', desc: 'Eng faol o\'quvchilar reytingi', url: 'leaderboard.html', icon: '🏆' },
      { title: 'Sertifikat', desc: 'Sertifikatni yuklab olish', url: 'certificate.html', icon: '🎓' },
      { title: 'Biz haqimizda', desc: 'HunterEdu jamoasi', url: 'about.html', icon: '🏢' },
      { title: 'Aloqa', desc: 'Biz bilan bog\'laning', url: 'contact.html', icon: '📬' },
      { title: 'O\'yinlar', desc: 'Ta\'limiy o\'yinlar', url: 'games.html', icon: '🎮' },
      { title: 'Viktorina', desc: 'Bilimni sinash', url: 'quiz.html', icon: '❓' },
      { title: 'Asboblar', desc: 'Kiberxavfsizlik asboblari', url: 'tools.html', icon: '🛠️' },
      { title: 'Forum', desc: 'Jamiyat forumi', url: 'forum.html', icon: '💬' },
      { title: 'Terminal', desc: 'Linux terminal simulyatori', url: 'terminal.html', icon: '⬛' },
      { title: 'Kasb yo\'l xaritasi', desc: 'IT karyera rejasi', url: 'career.html', icon: '🗺️' },
      { title: 'Kirish / Ro\'yxat', desc: 'Tizimga kirish', url: 'login.html', icon: '🔑' },
    ];
    pages.forEach(p => {
      searchIndex.push({ type: 'page', ...p, category: 'Sahifa' });
    });
  }

  // Fuzzy match
  function fuzzyMatch(text, query) {
    const t = text.toLowerCase();
    const q = query.toLowerCase();
    if (t.includes(q)) return 100;
    // Check each word
    const words = q.split(/\s+/);
    let score = 0;
    words.forEach(w => { if (t.includes(w)) score += 50; });
    return score;
  }

  // Search function
  function search(query) {
    if (!query || query.length < 2) return [];
    return searchIndex
      .map(item => {
        const titleScore = fuzzyMatch(item.title, query) * 2;
        const descScore = fuzzyMatch(item.desc || '', query);
        const catScore = fuzzyMatch(item.category, query) * 0.5;
        const total = titleScore + descScore + catScore;
        return { ...item, score: total };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);
  }

  // Create search modal
  function createModal() {
    const overlay = document.createElement('div');
    overlay.id = 'search-overlay';
    overlay.innerHTML = `
      <div class="search-modal" id="search-modal">
        <div class="search-header">
          <div class="search-icon-wrap">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <input type="text" id="search-input" placeholder="Kurs, dars yoki sahifa qidiring..." autocomplete="off" spellcheck="false">
          <kbd class="search-kbd">ESC</kbd>
        </div>
        <div class="search-results" id="search-results">
          <div class="search-empty">
            <div class="search-empty-icon">🔍</div>
            <div>Qidiruv natijalarini ko'rish uchun yozing...</div>
            <div class="search-shortcuts">
              <span><kbd>↑↓</kbd> navigatsiya</span>
              <span><kbd>Enter</kbd> ochish</span>
              <span><kbd>Esc</kbd> yopish</span>
            </div>
          </div>
        </div>
        <div class="search-footer">
          <span>HunterEdu Qidiruv</span>
          <span class="search-hint"><kbd>Ctrl</kbd>+<kbd>K</kbd></span>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  // Render results
  function renderResults(results, query) {
    const container = document.getElementById('search-results');
    if (!results.length) {
      container.innerHTML = `
        <div class="search-empty">
          <div class="search-empty-icon">😕</div>
          <div>"<strong>${query}</strong>" bo'yicha natija topilmadi</div>
        </div>`;
      return;
    }

    let lastCat = '';
    let html = '';
    results.forEach((r, i) => {
      if (r.category !== lastCat) {
        lastCat = r.category;
        html += `<div class="search-category">${r.category}</div>`;
      }
      // Highlight matching text
      const titleHl = highlightText(r.title, query);
      html += `
        <a href="${r.url}" class="search-item ${i === 0 ? 'active' : ''}" data-index="${i}">
          <span class="search-item-icon">${r.icon}</span>
          <div class="search-item-info">
            <div class="search-item-title">${titleHl}</div>
            <div class="search-item-desc">${r.desc || ''}</div>
          </div>
          <svg class="search-item-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </a>`;
    });
    container.innerHTML = html;
  }

  function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }

  // Keyboard navigation
  let activeIndex = 0;

  function navigateResults(direction) {
    const items = document.querySelectorAll('.search-item');
    if (!items.length) return;
    items[activeIndex]?.classList.remove('active');
    activeIndex = (activeIndex + direction + items.length) % items.length;
    items[activeIndex]?.classList.add('active');
    items[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }

  function openSelected() {
    const item = document.querySelector('.search-item.active');
    if (item) window.location.href = item.href;
  }

  // Open/Close
  let isOpen = false;

  function openSearch() {
    if (isOpen) return;
    isOpen = true;
    const overlay = document.getElementById('search-overlay');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      document.getElementById('search-input').focus();
    }, 100);
  }

  function closeSearch() {
    if (!isOpen) return;
    isOpen = false;
    const overlay = document.getElementById('search-overlay');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    document.getElementById('search-input').value = '';
    activeIndex = 0;
  }

  // Init
  function init() {
    buildIndex();
    const overlay = createModal();

    // Input handler
    const input = document.getElementById('search-input');
    let debounceTimer;
    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const q = input.value.trim();
        activeIndex = 0;
        if (q.length >= 2) {
          const results = search(q);
          renderResults(results, q);
        } else {
          document.getElementById('search-results').innerHTML = `
            <div class="search-empty">
              <div class="search-empty-icon">🔍</div>
              <div>Qidiruv natijalarini ko'rish uchun yozing...</div>
            </div>`;
        }
      }, 150);
    });

    // Keyboard
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); navigateResults(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); navigateResults(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); openSelected(); }
    });

    // Close on overlay click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeSearch();
    });

    // Global keyboard shortcut
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? closeSearch() : openSearch();
      }
      if (e.key === 'Escape' && isOpen) closeSearch();
    });

    // Add search trigger button to navbar
    addNavSearchButton();
  }

  function addNavSearchButton() {
    const navActions = document.querySelector('.nav-actions') || document.querySelector('.navbar .container') || document.querySelector('.navbar');
    if (!navActions) return;
    const btn = document.createElement('button');
    btn.className = 'nav-search-btn';
    btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span class="nav-search-text">Qidirish...</span><kbd>⌘K</kbd>`;
    btn.addEventListener('click', openSearch);
    // Try to insert before auth button, else append
    const authBtn = navActions.querySelector('.nav-auth-btn, [href*="login"]');
    if (authBtn) {
      navActions.insertBefore(btn, authBtn);
    } else {
      navActions.appendChild(btn);
    }
  }

  // Auto init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
