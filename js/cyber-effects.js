// ========================================
// HunterEdu.uz — Cyber Effects System v1.0
// Custom cursor, ripple, parallax, sound, fullscreen, search, theme
// ========================================

(function() {
  'use strict';

  // ===========================
  // 1. CUSTOM CYBER CURSOR
  // ===========================
  const cursorOuter = document.createElement('div');
  cursorOuter.id = 'cyber-cursor-outer';
  const cursorInner = document.createElement('div');
  cursorInner.id = 'cyber-cursor-inner';
  document.body.appendChild(cursorOuter);
  document.body.appendChild(cursorInner);

  let mouseX = 0, mouseY = 0;
  let outerX = 0, outerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorInner.style.left = mouseX + 'px';
    cursorInner.style.top = mouseY + 'px';
  });

  function animateCursor() {
    outerX += (mouseX - outerX) * 0.15;
    outerY += (mouseY - outerY) * 0.15;
    cursorOuter.style.left = outerX + 'px';
    cursorOuter.style.top = outerY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor interactions
  document.addEventListener('mousedown', () => {
    cursorOuter.classList.add('clicking');
    cursorInner.classList.add('clicking');
  });
  document.addEventListener('mouseup', () => {
    cursorOuter.classList.remove('clicking');
    cursorInner.classList.remove('clicking');
  });

  // Hover on interactive elements
  const interactiveSelectors = 'a, button, .btn, .card, input, textarea, select, .filter-btn, .tab, .nav-toggle, [onclick]';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      cursorOuter.classList.add('hovering');
      cursorInner.classList.add('hovering');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      cursorOuter.classList.remove('hovering');
      cursorInner.classList.remove('hovering');
    }
  });

  // Hide on mobile / touch
  if ('ontouchstart' in window) {
    cursorOuter.style.display = 'none';
    cursorInner.style.display = 'none';
  }

  // ===========================
  // 2. BUTTON RIPPLE EFFECT
  // ===========================
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn, button, .filter-btn, .tab');
    if (!btn) return;

    const ripple = document.createElement('span');
    ripple.className = 'cyber-ripple';
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });

  // ===========================
  // 3. INTERACTIVE PARALLAX BACKGROUND
  // ===========================
  const gridBg = document.querySelector('.grid-bg');
  if (gridBg) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      gridBg.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  // ===========================
  // 4. SOUND EFFECTS (Subtle cyber clicks)
  // ===========================
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      try { audioCtx = new AudioCtx(); } catch (e) { /* no audio support */ }
    }
  }

  function playCyberClick() {
    initAudio();
    if (!audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
      osc.start(audioCtx.currentTime);
      osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) {}
  }

  function playCyberHover() {
    initAudio();
    if (!audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2200, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(2600, audioCtx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      osc.start(audioCtx.currentTime);
      osc.stop(audioCtx.currentTime + 0.05);
    } catch (e) {}
  }

  function playSuccessSound() {
    initAudio();
    if (!audioCtx) return;
    try {
      const notes = [523, 659, 784]; // C, E, G
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.1);
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.1 + 0.2);
        osc.start(audioCtx.currentTime + i * 0.1);
        osc.stop(audioCtx.currentTime + i * 0.1 + 0.2);
      });
    } catch (e) {}
  }

  // Attach sounds
  document.addEventListener('click', (e) => {
    if (e.target.closest('.btn, button, .filter-btn, .tab, a, .card')) {
      playCyberClick();
    }
  });

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.nav-links a, .btn-primary, .btn-secondary')) {
      playCyberHover();
    }
  });

  // Expose for use
  window.playSuccessSound = playSuccessSound;
  window.playCyberClick = playCyberClick;

  // ===========================
  // 5. FULLSCREEN MODE
  // ===========================
  window.toggleFullscreen = function() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      showToast && showToast('To\'liq ekran rejimi yoqildi 🖥️');
    } else {
      document.exitFullscreen().catch(() => {});
      showToast && showToast('To\'liq ekran rejimidan chiqildi');
    }
    updateFullscreenIcon();
  };

  function updateFullscreenIcon() {
    const icon = document.getElementById('fullscreen-icon');
    if (!icon) return;
    if (document.fullscreenElement) {
      icon.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`;
    } else {
      icon.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`;
    }
  }

  document.addEventListener('fullscreenchange', updateFullscreenIcon);

  // ===========================
  // 6. GLOBAL SEARCH OVERLAY
  // ===========================
  const searchData = [
    { title: "Python dasturlash", url: "courses.html", type: "Kurs", icon: "🐍" },
    { title: "Kiberxavfsizlik asoslari", url: "courses.html", type: "Kurs", icon: "🛡️" },
    { title: "Linux va tarmoq", url: "courses.html", type: "Kurs", icon: "🐧" },
    { title: "Web hacking", url: "courses.html", type: "Kurs", icon: "🌐" },
    { title: "CTF musobaqalar", url: "ctf.html", type: "O'yin", icon: "🏴" },
    { title: "Password Cracker", url: "games.html", type: "O'yin", icon: "🔓" },
    { title: "Network Scanner", url: "games.html", type: "O'yin", icon: "📡" },
    { title: "Kriptografiya", url: "games.html", type: "O'yin", icon: "🔐" },
    { title: "Base64 Encoder", url: "tools.html", type: "Asbob", icon: "🔧" },
    { title: "Hash Generator", url: "tools.html", type: "Asbob", icon: "🔑" },
    { title: "IP Lookup", url: "tools.html", type: "Asbob", icon: "🌍" },
    { title: "Online Compiler", url: "compiler.html", type: "Asbob", icon: "💻" },
    { title: "Blog", url: "blog.html", type: "Sahifa", icon: "📝" },
    { title: "Forum", url: "forum.html", type: "Sahifa", icon: "💬" },
    { title: "Yo'l xaritasi", url: "roadmap.html", type: "Sahifa", icon: "🗺️" },
    { title: "Sertifikatlar", url: "certificate.html", type: "Sahifa", icon: "📜" },
    { title: "Profil", url: "profile.html", type: "Sahifa", icon: "👤" },
    { title: "Dashboard", url: "dashboard.html", type: "Sahifa", icon: "📊" },
    { title: "Leaderboard", url: "leaderboard.html", type: "Sahifa", icon: "🏆" },
    { title: "FAQ", url: "faq.html", type: "Sahifa", icon: "❓" },
    { title: "Terminal", url: "terminal.html", type: "Asbob", icon: "⌨️" },
  ];

  // Create search overlay
  const searchOverlay = document.createElement('div');
  searchOverlay.id = 'search-overlay';
  searchOverlay.innerHTML = `
    <div class="search-overlay-backdrop"></div>
    <div class="search-overlay-content">
      <div class="search-overlay-header">
        <div class="search-overlay-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </div>
        <input type="text" id="global-search-input" placeholder="Qidirish... (kurslar, asboblar, sahifalar)" autocomplete="off" spellcheck="false">
        <div class="search-overlay-shortcut">ESC</div>
      </div>
      <div id="search-results" class="search-results"></div>
      <div class="search-overlay-footer">
        <span>🔍 Qidirish</span>
        <span>↑↓ Tanlash</span>
        <span>⏎ Ochish</span>
        <span>⎋ Yopish</span>
      </div>
    </div>
  `;
  document.body.appendChild(searchOverlay);

  const searchInput = document.getElementById('global-search-input');
  const searchResults = document.getElementById('search-results');
  let selectedIndex = -1;

  window.openSearch = function() {
    searchOverlay.classList.add('active');
    setTimeout(() => searchInput.focus(), 100);
    renderSearchResults('');
    playCyberClick();
  };

  window.closeSearch = function() {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    selectedIndex = -1;
  };

  searchOverlay.querySelector('.search-overlay-backdrop').addEventListener('click', closeSearch);

  searchInput.addEventListener('input', (e) => {
    selectedIndex = -1;
    renderSearchResults(e.target.value.toLowerCase());
  });

  searchInput.addEventListener('keydown', (e) => {
    const items = searchResults.querySelectorAll('.search-result-item');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
      updateSelection(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
      updateSelection(items);
    } else if (e.key === 'Enter' && selectedIndex >= 0 && items[selectedIndex]) {
      e.preventDefault();
      items[selectedIndex].click();
    } else if (e.key === 'Escape') {
      closeSearch();
    }
  });

  function updateSelection(items) {
    items.forEach((item, i) => {
      item.classList.toggle('selected', i === selectedIndex);
    });
    if (items[selectedIndex]) {
      items[selectedIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  function renderSearchResults(query) {
    const filtered = query
      ? searchData.filter(item =>
          item.title.toLowerCase().includes(query) ||
          item.type.toLowerCase().includes(query)
        )
      : searchData;

    if (filtered.length === 0) {
      searchResults.innerHTML = `
        <div class="search-empty">
          <div style="font-size:2rem;margin-bottom:8px;">🔍</div>
          <p>"${query}" bo'yicha hech narsa topilmadi</p>
        </div>`;
      return;
    }

    // Group by type
    const grouped = {};
    filtered.forEach(item => {
      if (!grouped[item.type]) grouped[item.type] = [];
      grouped[item.type].push(item);
    });

    let html = '';
    for (const [type, items] of Object.entries(grouped)) {
      html += `<div class="search-result-group"><div class="search-result-label">${type}</div>`;
      items.forEach(item => {
        html += `<a href="${item.url}" class="search-result-item" onclick="closeSearch()">
          <span class="search-result-emoji">${item.icon}</span>
          <span class="search-result-title">${item.title}</span>
          <span class="search-result-type">${item.type}</span>
        </a>`;
      });
      html += '</div>';
    }
    searchResults.innerHTML = html;
  }

  // Keyboard shortcut: Ctrl+K or /
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && !e.target.closest('input, textarea, [contenteditable]'))) {
      e.preventDefault();
      if (searchOverlay.classList.contains('active')) {
        closeSearch();
      } else {
        openSearch();
      }
    }
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
      closeSearch();
    }
  });

  // ===========================
  // 7. THEME SWITCHER
  // ===========================
  const themes = {
    green: {
      name: 'Cyber Green',
      accent: '#00ff88',
      accentDim: 'rgba(0, 255, 136, 0.08)',
      gradient: 'linear-gradient(135deg, #00ff88, #00b4ff)',
      glowShadow: '0 0 30px rgba(0, 255, 136, 0.15)',
      borderHover: 'rgba(0, 255, 136, 0.2)',
      scrollThumb: 'rgba(0,255,136,0.15)',
      scrollThumbHover: 'rgba(0,255,136,0.3)',
    },
    blue: {
      name: 'Hacker Blue',
      accent: '#00b4ff',
      accentDim: 'rgba(0, 180, 255, 0.08)',
      gradient: 'linear-gradient(135deg, #00b4ff, #0077ff)',
      glowShadow: '0 0 30px rgba(0, 180, 255, 0.15)',
      borderHover: 'rgba(0, 180, 255, 0.2)',
      scrollThumb: 'rgba(0,180,255,0.15)',
      scrollThumbHover: 'rgba(0,180,255,0.3)',
    },
    purple: {
      name: 'Neon Purple',
      accent: '#bf5cff',
      accentDim: 'rgba(191, 92, 255, 0.08)',
      gradient: 'linear-gradient(135deg, #bf5cff, #ff5cf6)',
      glowShadow: '0 0 30px rgba(191, 92, 255, 0.15)',
      borderHover: 'rgba(191, 92, 255, 0.2)',
      scrollThumb: 'rgba(191,92,255,0.15)',
      scrollThumbHover: 'rgba(191,92,255,0.3)',
    }
  };

  function applyTheme(themeKey) {
    const theme = themes[themeKey];
    if (!theme) return;

    const root = document.documentElement;
    root.style.setProperty('--accent-green', theme.accent);
    root.style.setProperty('--accent-green-dim', theme.accentDim);
    root.style.setProperty('--gradient-primary', theme.gradient);
    root.style.setProperty('--shadow-glow-green', theme.glowShadow);
    root.style.setProperty('--border-hover', theme.borderHover);

    localStorage.setItem('HunterEdu_theme', themeKey);

    // Update cursor colors
    cursorOuter.style.borderColor = theme.accent;
    cursorInner.style.background = theme.accent;

    // Update active theme button
    document.querySelectorAll('.theme-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.theme === themeKey);
    });

    playCyberClick();
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('HunterEdu_theme');
  if (savedTheme && themes[savedTheme]) {
    applyTheme(savedTheme);
  }

  // Create theme panel
  const themePanel = document.createElement('div');
  themePanel.id = 'theme-panel';
  themePanel.innerHTML = `
    <button class="theme-toggle-btn" onclick="document.getElementById('theme-panel').classList.toggle('open')" title="Mavzu o'zgartirish">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
      </svg>
    </button>
    <div class="theme-options">
      <div class="theme-options-title">🎨 Mavzu</div>
      <button class="theme-option ${(!savedTheme || savedTheme === 'green') ? 'active' : ''}" data-theme="green" onclick="window.applyTheme('green')">
        <span class="theme-dot" style="background:#00ff88;"></span>
        Cyber Green
      </button>
      <button class="theme-option ${savedTheme === 'blue' ? 'active' : ''}" data-theme="blue" onclick="window.applyTheme('blue')">
        <span class="theme-dot" style="background:#00b4ff;"></span>
        Hacker Blue
      </button>
      <button class="theme-option ${savedTheme === 'purple' ? 'active' : ''}" data-theme="purple" onclick="window.applyTheme('purple')">
        <span class="theme-dot" style="background:#bf5cff;"></span>
        Neon Purple
      </button>
    </div>
  `;
  document.body.appendChild(themePanel);

  window.applyTheme = applyTheme;

  // ===========================
  // 8. GLITCH TEXT EFFECT
  // ===========================
  document.querySelectorAll('[data-glitch]').forEach(el => {
    const text = el.textContent;
    el.setAttribute('data-text', text);
  });

  // ===========================
  // 9. PARTICLE TRAIL ON CURSOR
  // ===========================
  let particleInterval;
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.85) {
      createParticle(e.clientX, e.clientY);
    }
  });

  function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'cursor-particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.setProperty('--dx', (Math.random() - 0.5) * 40 + 'px');
    particle.style.setProperty('--dy', (Math.random() - 0.5) * 40 + 'px');
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 600);
  }

  // ===========================
  // 10. SCAN LINE EFFECT (subtle)
  // ===========================
  const scanLine = document.createElement('div');
  scanLine.id = 'scan-line';
  document.body.appendChild(scanLine);

})();
