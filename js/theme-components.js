/**
 * HunterEdu.uz — Theme Toggle (Dark/Light) + Shared Components
 */
(function() {
  'use strict';

  // ========== THEME TOGGLE ==========
  const THEME_KEY = 'hunteredu_theme';

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  function addThemeToggle() {
    const navActions = document.querySelector('.nav-actions') || document.querySelector('.navbar .container') || document.querySelector('.navbar');
    if (!navActions) return;
    
    const btn = document.createElement('button');
    btn.className = 'theme-toggle';
    btn.setAttribute('aria-label', 'Tema almashtirish');
    btn.innerHTML = '<div class="theme-toggle-dot"></div>';
    btn.addEventListener('click', toggleTheme);
    
    // Insert before auth button
    const authBtn = navActions.querySelector('.nav-auth-btn');
    if (authBtn) {
      navActions.insertBefore(btn, authBtn);
    } else {
      navActions.insertBefore(btn, navActions.firstChild);
    }
  }

  // ========== STREAK SYSTEM ==========
  function updateStreak() {
    const today = new Date().toISOString().split('T')[0];
    const lastVisit = localStorage.getItem('hunteredu_last_visit');
    let streak = parseInt(localStorage.getItem('hunteredu_streak') || '0');
    
    if (lastVisit === today) return streak;
    
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (lastVisit === yesterday) {
      streak++;
    } else if (lastVisit !== today) {
      streak = 1;
    }
    
    localStorage.setItem('hunteredu_streak', streak);
    localStorage.setItem('hunteredu_last_visit', today);
    
    // Track activity for heatmap
    const activityMap = JSON.parse(localStorage.getItem('hunteredu_activity_map') || '{}');
    activityMap[today] = (activityMap[today] || 0) + 1;
    localStorage.setItem('hunteredu_activity_map', JSON.stringify(activityMap));
    
    return streak;
  }

  // ========== NOTIFICATION SYSTEM ==========
  const notifications = [];
  
  window.HunterNotify = {
    show(message, type = 'info', duration = 3000) {
      const container = document.getElementById('notification-container') || createNotifContainer();
      const notif = document.createElement('div');
      notif.className = `hunter-notif hunter-notif-${type}`;
      
      const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️', achievement: '🏆', xp: '⚡' };
      notif.innerHTML = `
        <span class="notif-icon">${icons[type] || 'ℹ️'}</span>
        <span class="notif-text">${message}</span>
        <button class="notif-close" onclick="this.parentElement.remove()">×</button>
      `;
      
      container.appendChild(notif);
      requestAnimationFrame(() => notif.classList.add('show'));
      
      if (duration > 0) {
        setTimeout(() => {
          notif.classList.remove('show');
          setTimeout(() => notif.remove(), 300);
        }, duration);
      }
    },
    
    success(msg, dur) { this.show(msg, 'success', dur); },
    error(msg, dur) { this.show(msg, 'error', dur); },
    achievement(msg) { this.show(msg, 'achievement', 5000); },
    xp(amount) { this.show(`+${amount} XP qo'shildi!`, 'xp', 2500); }
  };

  function createNotifContainer() {
    const c = document.createElement('div');
    c.id = 'notification-container';
    document.body.appendChild(c);
    return c;
  }

  // ========== NOTIFICATION CSS (inline) ==========
  function injectNotifStyles() {
    if (document.getElementById('notif-styles')) return;
    const style = document.createElement('style');
    style.id = 'notif-styles';
    style.textContent = `
      #notification-container {
        position: fixed; top: 80px; right: 20px; z-index: 99998;
        display: flex; flex-direction: column; gap: 8px; max-width: 380px;
      }
      .hunter-notif {
        display: flex; align-items: center; gap: 10px;
        padding: 12px 16px; border-radius: 12px;
        background: rgba(15,23,42,0.95); border: 1px solid rgba(255,255,255,0.08);
        backdrop-filter: blur(12px); color: #f0f4f8; font-size: 0.85rem;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        transform: translateX(120%); transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
      }
      .hunter-notif.show { transform: translateX(0); }
      .hunter-notif-success { border-left: 3px solid #10b981; }
      .hunter-notif-error { border-left: 3px solid #ef4444; }
      .hunter-notif-warning { border-left: 3px solid #f59e0b; }
      .hunter-notif-achievement { border-left: 3px solid #8b5cf6; background: rgba(139,92,246,0.15); }
      .hunter-notif-xp { border-left: 3px solid #00ff88; background: rgba(0,255,136,0.08); }
      .notif-icon { font-size: 1.1rem; flex-shrink: 0; }
      .notif-text { flex: 1; }
      .notif-close { background: none; border: none; color: #64748b; font-size: 1.2rem; cursor: pointer; padding: 0 4px; }
      [data-theme="light"] .hunter-notif { background: rgba(255,255,255,0.95); color: #0f172a; border-color: rgba(0,0,0,0.08); }
    `;
    document.head.appendChild(style);
  }

  // ========== INIT ==========
  function init() {
    // Apply saved theme
    applyTheme(getPreferredTheme());
    
    // Add theme toggle to nav
    addThemeToggle();
    
    // Update streak
    const streak = updateStreak();
    
    // Show streak notification on first visit of the day
    const today = new Date().toISOString().split('T')[0];
    const shownToday = sessionStorage.getItem('hunteredu_streak_shown');
    if (!shownToday && streak > 1) {
      setTimeout(() => {
        window.HunterNotify?.show(`🔥 ${streak} kunlik streak! Zo'rsiz!`, 'achievement', 4000);
      }, 2000);
      sessionStorage.setItem('hunteredu_streak_shown', today);
    }
    
    // Inject notification styles
    injectNotifStyles();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
