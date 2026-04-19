// ========================================
// HunterEdu.uz — Cyber Effects v2.0 🔥
// HACKER EDITION — Boot screen, matrix, glitch,
// floating binary, CRT, enhanced particles
// ========================================

(function() {
  'use strict';

  // ===========================
  // 0. HACKER BOOT SEQUENCE
  // ===========================
  const bootLines = [
    '> Initializing HunterEdu.uz kernel...',
    '> Loading cyber modules.............. [OK]',
    '> Establishing secure connection..... [OK]',
    '> Encrypting data channels........... [OK]',
    '> Scanning network interfaces........ [OK]',
    '> Loading exploit database........... [OK]',
    '> Initializing AI mentor............. [OK]', 
    '> System status: OPERATIONAL',
    '',
    '  ██╗  ██╗██╗   ██╗███╗   ██╗████████╗███████╗██████╗',
    '  ██║  ██║██║   ██║████╗  ██║╚══██╔══╝██╔════╝██╔══██╗',
    '  ███████║██║   ██║██╔██╗ ██║   ██║   █████╗  ██████╔╝',
    '  ██╔══██║██║   ██║██║╚██╗██║   ██║   ██╔══╝  ██╔══██╗',
    '  ██║  ██║╚██████╔╝██║ ╚████║   ██║   ███████╗██║  ██║',
    '  ╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚══════╝╚═╝  ╚═╝',
    '',
    '> Welcome, Hacker. Access granted. ✅'
  ];

  // Only show boot on first visit per session
  if (!sessionStorage.getItem('boot_done')) {
    const bootEl = document.createElement('div');
    bootEl.id = 'hacker-boot';
    bootEl.innerHTML = '<div id="boot-text"></div><div id="boot-progress"><div id="boot-progress-bar"></div></div>';
    document.body.prepend(bootEl);

    const bootText = document.getElementById('boot-text');
    const progressBar = document.getElementById('boot-progress-bar');
    let lineIndex = 0;
    let charIndex = 0;
    let currentLine = '';

    function typeBoot() {
      if (lineIndex >= bootLines.length) {
        progressBar.style.width = '100%';
        setTimeout(() => {
          bootEl.classList.add('fade-out');
          setTimeout(() => {
            bootEl.remove();
            sessionStorage.setItem('boot_done', '1');
          }, 500);
        }, 400);
        return;
      }

      const line = bootLines[lineIndex];
      if (charIndex < line.length) {
        currentLine += line[charIndex];
        bootText.innerHTML = currentLine + '<span class="boot-cursor"></span>';
        charIndex++;
        progressBar.style.width = ((lineIndex / bootLines.length) * 100) + '%';
        setTimeout(typeBoot, line.includes('█') ? 2 : Math.random() * 20 + 8);
      } else {
        currentLine += '\n';
        lineIndex++;
        charIndex = 0;
        setTimeout(typeBoot, line.includes('[OK]') ? 80 : 30);
      }
    }
    typeBoot();
  }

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

  document.addEventListener('mousedown', () => {
    cursorOuter.classList.add('clicking');
    cursorInner.classList.add('clicking');
  });
  document.addEventListener('mouseup', () => {
    cursorOuter.classList.remove('clicking');
    cursorInner.classList.remove('clicking');
  });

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

  if ('ontouchstart' in window) {
    cursorOuter.style.display = 'none';
    cursorInner.style.display = 'none';
  }

  // ===========================
  // 2. CLICK RING EFFECT
  // ===========================
  document.addEventListener('click', (e) => {
    const ring = document.createElement('div');
    ring.className = 'click-ring';
    ring.style.left = e.clientX + 'px';
    ring.style.top = e.clientY + 'px';
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 600);
  });

  // ===========================
  // 3. BUTTON RIPPLE EFFECT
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
  // 4. INTERACTIVE PARALLAX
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
  // 5. SOUND EFFECTS
  // ===========================
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      try { audioCtx = new AudioCtx(); } catch (e) {}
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
      const notes = [523, 659, 784];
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

  document.addEventListener('click', (e) => {
    if (e.target.closest('.btn, button, .filter-btn, .tab, a, .card')) playCyberClick();
  });
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.nav-links a, .btn-primary, .btn-secondary')) playCyberHover();
  });

  window.playSuccessSound = playSuccessSound;
  window.playCyberClick = playCyberClick;

  // ===========================
  // 6. FULLSCREEN MODE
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
  // 7. GLOBAL SEARCH OVERLAY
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
    if (e.key === 'ArrowDown') { e.preventDefault(); selectedIndex = Math.min(selectedIndex + 1, items.length - 1); updateSelection(items); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); selectedIndex = Math.max(selectedIndex - 1, 0); updateSelection(items); }
    else if (e.key === 'Enter' && selectedIndex >= 0 && items[selectedIndex]) { e.preventDefault(); items[selectedIndex].click(); }
    else if (e.key === 'Escape') { closeSearch(); }
  });

  function updateSelection(items) {
    items.forEach((item, i) => item.classList.toggle('selected', i === selectedIndex));
    if (items[selectedIndex]) items[selectedIndex].scrollIntoView({ block: 'nearest' });
  }

  function renderSearchResults(query) {
    const filtered = query ? searchData.filter(item => item.title.toLowerCase().includes(query) || item.type.toLowerCase().includes(query)) : searchData;
    if (filtered.length === 0) {
      searchResults.innerHTML = `<div class="search-empty"><div style="font-size:2rem;margin-bottom:8px;">🔍</div><p>"${query}" bo'yicha hech narsa topilmadi</p></div>`;
      return;
    }
    const grouped = {};
    filtered.forEach(item => { if (!grouped[item.type]) grouped[item.type] = []; grouped[item.type].push(item); });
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

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && !e.target.closest('input, textarea, [contenteditable]'))) {
      e.preventDefault();
      searchOverlay.classList.contains('active') ? closeSearch() : openSearch();
    }
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) closeSearch();
  });

  // ===========================
  // 8. THEME SWITCHER
  // ===========================
  const themes = {
    green: { name: 'Cyber Green', accent: '#00ff88', accentDim: 'rgba(0,255,136,0.08)', gradient: 'linear-gradient(135deg,#00ff88,#00b4ff)', glowShadow: '0 0 30px rgba(0,255,136,0.15)', borderHover: 'rgba(0,255,136,0.2)' },
    blue: { name: 'Hacker Blue', accent: '#00b4ff', accentDim: 'rgba(0,180,255,0.08)', gradient: 'linear-gradient(135deg,#00b4ff,#0077ff)', glowShadow: '0 0 30px rgba(0,180,255,0.15)', borderHover: 'rgba(0,180,255,0.2)' },
    purple: { name: 'Neon Purple', accent: '#bf5cff', accentDim: 'rgba(191,92,255,0.08)', gradient: 'linear-gradient(135deg,#bf5cff,#ff5cf6)', glowShadow: '0 0 30px rgba(191,92,255,0.15)', borderHover: 'rgba(191,92,255,0.2)' },
    red: { name: 'Danger Red', accent: '#ff3356', accentDim: 'rgba(255,51,86,0.08)', gradient: 'linear-gradient(135deg,#ff3356,#ff6b2b)', glowShadow: '0 0 30px rgba(255,51,86,0.15)', borderHover: 'rgba(255,51,86,0.2)' }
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
    cursorOuter.style.borderColor = theme.accent;
    cursorInner.style.background = theme.accent;
    document.querySelectorAll('.theme-option').forEach(opt => opt.classList.toggle('active', opt.dataset.theme === themeKey));
    playCyberClick();
  }

  const savedTheme = localStorage.getItem('HunterEdu_theme');
  if (savedTheme && themes[savedTheme]) applyTheme(savedTheme);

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
      <button class="theme-option ${(!savedTheme || savedTheme === 'green') ? 'active' : ''}" data-theme="green" onclick="window.applyTheme('green')"><span class="theme-dot" style="background:#00ff88;"></span>Cyber Green</button>
      <button class="theme-option ${savedTheme === 'blue' ? 'active' : ''}" data-theme="blue" onclick="window.applyTheme('blue')"><span class="theme-dot" style="background:#00b4ff;"></span>Hacker Blue</button>
      <button class="theme-option ${savedTheme === 'purple' ? 'active' : ''}" data-theme="purple" onclick="window.applyTheme('purple')"><span class="theme-dot" style="background:#bf5cff;"></span>Neon Purple</button>
      <button class="theme-option ${savedTheme === 'red' ? 'active' : ''}" data-theme="red" onclick="window.applyTheme('red')"><span class="theme-dot" style="background:#ff3356;"></span>Danger Red</button>
    </div>
  `;
  document.body.appendChild(themePanel);
  window.applyTheme = applyTheme;

  // ===========================
  // 9. GLITCH TEXT
  // ===========================
  document.querySelectorAll('[data-glitch]').forEach(el => {
    el.setAttribute('data-text', el.textContent);
  });

  // ===========================
  // 10. PARTICLE TRAIL
  // ===========================
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.82) createParticle(e.clientX, e.clientY);
  });

  function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'cursor-particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.setProperty('--dx', (Math.random() - 0.5) * 50 + 'px');
    particle.style.setProperty('--dy', (Math.random() - 0.5) * 50 + 'px');
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 600);
  }

  // ===========================
  // 11. SCAN LINE
  // ===========================
  const scanLine = document.createElement('div');
  scanLine.id = 'scan-line';
  document.body.appendChild(scanLine);

  // ===========================
  // 12. FLOATING BINARY CODE
  // ===========================
  function createBinaryFloat() {
    const binary = document.createElement('div');
    binary.className = 'floating-binary';
    binary.textContent = Array.from({length: 12}, () => Math.round(Math.random())).join('');
    binary.style.left = Math.random() * 100 + 'vw';
    binary.style.animationDuration = (10 + Math.random() * 15) + 's';
    binary.style.animationDelay = Math.random() * 5 + 's';
    document.body.appendChild(binary);
    setTimeout(() => binary.remove(), 25000);
  }

  // Spawn binary columns periodically
  setInterval(createBinaryFloat, 2000);
  for (let i = 0; i < 8; i++) setTimeout(createBinaryFloat, i * 300);

  // ===========================
  // 13. MATRIX CANVAS OVERLAY
  // ===========================
  const matrixCanvas = document.createElement('canvas');
  matrixCanvas.id = 'matrix-overlay';
  document.body.prepend(matrixCanvas);
  const mCtx = matrixCanvas.getContext('2d');

  function resizeMatrix() {
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;
  }
  resizeMatrix();
  window.addEventListener('resize', resizeMatrix);

  const matrixChars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF';
  const fontSize = 14;
  let columns = Math.floor(matrixCanvas.width / fontSize);
  let drops = new Array(columns).fill(1);

  function drawMatrix() {
    mCtx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
    mCtx.fillStyle = '#00ff8840';
    mCtx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
      const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
      mCtx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(drawMatrix);
  }
  drawMatrix();

  window.addEventListener('resize', () => {
    columns = Math.floor(matrixCanvas.width / fontSize);
    drops = new Array(columns).fill(1);
  });

  // ===========================
  // 14. REVEAL ON SCROLL (enhanced)
  // ===========================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.filter = 'blur(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.filter = 'blur(4px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease, filter 0.6s ease';
    revealObserver.observe(el);
  });

  // ===========================
  // 15. RANDOM GLITCH FLICKER
  // ===========================
  function randomGlitch() {
    const hero = document.querySelector('.hero-section, .hero, section');
    if (!hero) return;
    hero.style.animation = 'none';
    hero.style.filter = 'hue-rotate(90deg) saturate(2)';
    setTimeout(() => {
      hero.style.filter = 'hue-rotate(-30deg) brightness(1.5)';
      setTimeout(() => {
        hero.style.filter = '';
        hero.style.animation = '';
      }, 50);
    }, 50);
  }

  // Random glitch every 15-30 seconds
  setInterval(randomGlitch, 15000 + Math.random() * 15000);

})();
