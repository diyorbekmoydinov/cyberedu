// ========================================
// HunterEdu.uz — Main Application Logic
// ========================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar scroll effect ----
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);

  // ---- Mobile menu toggle ----
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  navToggle?.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle?.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ---- Set active nav link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Typing Effect ----
  const typeElements = document.querySelectorAll('[data-type]');
  typeElements.forEach(el => {
    const text = el.getAttribute('data-type');
    el.textContent = '';
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
      } else {
        clearInterval(typeInterval);
      }
    }, 50);
  });

  // ---- Terminal typing animation ----
  const terminalLines = document.querySelectorAll('.terminal-line[data-delay]');
  terminalLines.forEach(line => {
    const delay = parseInt(line.getAttribute('data-delay'));
    line.style.opacity = '0';
    setTimeout(() => {
      line.style.opacity = '1';
      line.style.animation = 'fadeInUp 0.4s ease forwards';
    }, delay);
  });

  // ---- Counter Animation ----
  const counters = document.querySelectorAll('[data-count]');
  const observerOptions = { threshold: 0.5 };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000;
        const start = Date.now();

        const animate = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current.toLocaleString() + suffix;

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };
        animate();
        counterObserver.unobserve(el);
      }
    });
  }, observerOptions);

  counters.forEach(c => counterObserver.observe(c));

  // ---- Scroll reveal animation ----
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Filter and Search logic (Delegated for robustness) ----
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (btn) {
      console.log('Filter button clicked:', btn.getAttribute('data-filter'));
      const allBtns = document.querySelectorAll('.filter-btn');
      allBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      const filterItems = document.querySelectorAll('[data-category]');

      filterItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = '';
          item.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
    }
  });

  // ---- Search functionality (Delegated to document) ----
  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'search-input') {
      const query = e.target.value.toLowerCase();
      console.log('Search input changed:', query);
      const searchableItems = document.querySelectorAll('[data-search]');

      searchableItems.forEach(item => {
        const text = item.getAttribute('data-search').toLowerCase();
        if (text.includes(query)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    }
  });

  // ---- Toast notification ----
  window.showToast = function(message, duration = 3000) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
  };

  // ---- Modal ----
  window.openModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // ---- Global Search UI & Engine ----
  window.openSearch = function() {
    let overlay = document.getElementById('global-search-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'global-search-overlay';
      overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(5,8,16,0.9);backdrop-filter:blur(10px);z-index:99999;display:flex;flex-direction:column;align-items:center;padding-top:10vh;opacity:0;transition:opacity 0.3s;';
      
      overlay.innerHTML = `
        <div style="width:90%;max-width:700px;position:relative;">
          <input type="text" id="global-search-input" placeholder="Nimani qidiramiz? (Masalan: Python)" style="width:100%;padding:20px 25px;font-size:1.5rem;background:var(--bg-secondary);border:2px solid var(--border-color);border-radius:var(--radius-xl);color:var(--text-primary);outline:none;box-shadow:var(--shadow-glow-green); transition:all 0.3s;">
          <button onclick="closeSearch()" style="position:absolute;right:25px;top:25px;background:none;border:none;color:var(--text-tertiary);font-size:1.5rem;cursor:pointer;">✕</button>
        </div>
        <div id="global-search-results" style="width:90%;max-width:700px;margin-top:30px;display:flex;flex-direction:column;gap:15px;max-height:60vh;overflow-y:auto;">
          <p style="color:var(--text-tertiary);text-align:center;margin-top:20px;">Qidiruvni boshlash uchun yozing...</p>
        </div>
      `;
      document.body.appendChild(overlay);

      const input = document.getElementById('global-search-input');
      const resultsDiv = document.getElementById('global-search-results');

      // Catalog (Static representation of site map)
      const siteCatalog = [
        { title: "Python dasturlash asoslari", desc: "Noldan Python va ma'lumotlar tuzilmalari", url: "lesson.html?course=python", tag: "kurs, dasturlash" },
        { title: "Kali Linux Qo'llanmasi", desc: "Pentesting uchun Kali tizimi", url: "lesson.html?course=kalilinux", tag: "kurs, xavfsizlik" },
        { title: "CTF Musobaqalari", desc: "Interaktiv kiber-mashqlar o'ynang", url: "ctf.html", tag: "ctf, mashq, hacking" },
        { title: "Xakerlik o'yinlari", desc: "Terminal va mantiqiy o'yinlar", url: "games.html", tag: "oyun, gamification" },
        { title: "Tarmoq xavfsizligi blogi", desc: "Zamonaviy tahdidlar haqida", url: "blog.html", tag: "maqola, xabar" },
        { title: "Shaxsiy Kabinet", desc: "XP va qilingan progresslar", url: "dashboard.html", tag: "profil, natija, xp" }
      ];

      input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if(query.length < 2) {
          resultsDiv.innerHTML = '<p style="color:var(--text-tertiary);text-align:center;margin-top:20px;">Qidiruvni boshlash uchun yozing...</p>';
          return;
        }

        const hits = siteCatalog.filter(item => 
          item.title.toLowerCase().includes(query) || 
          item.desc.toLowerCase().includes(query) || 
          item.tag.toLowerCase().includes(query)
        );

        if(hits.length === 0) {
          resultsDiv.innerHTML = '<p style="color:var(--accent-red);text-align:center;margin-top:20px;">Hech narsa topilmadi!</p>';
        } else {
          resultsDiv.innerHTML = hits.map(hit => `
            <a href="${hit.url}" style="display:block;padding:15px 20px;background:var(--bg-card);border:1px solid var(--border-glass);border-radius:var(--radius-lg);transition:all 0.2s;">
              <h4 style="color:var(--text-primary);margin-bottom:5px;font-size:1.1rem;">${hit.title}</h4>
              <p style="color:var(--text-secondary);font-size:0.85rem;">${hit.desc}</p>
            </a>
          `).join('');
        }
      });
    }

    overlay.style.display = 'flex';
    setTimeout(() => {
      overlay.style.opacity = '1';
      document.getElementById('global-search-input').focus();
    }, 10);
    document.body.style.overflow = 'hidden';
  };

  window.closeSearch = function() {
    const overlay = document.getElementById('global-search-overlay');
    if(overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
      }, 300);
    }
  };

  // ---- Dynamic Theme Switcher System ----
  const currentTheme = localStorage.getItem('hunteredu_theme') || 'default';
  applyTheme(currentTheme);

  window.setTheme = function(themeName) {
    localStorage.setItem('hunteredu_theme', themeName);
    applyTheme(themeName);
    if(window.showToast) window.showToast(`Mavzu '${themeName}' ga o'zgardi`);
  };

  function applyTheme(themeName) {
    // Remove old theme classes
    document.body.classList.remove('theme-purple', 'theme-red');
    
    // Inject dynamic CSS rules if they don't exist
    if(!document.getElementById('theme-styles')) {
       const s = document.createElement('style');
       s.id = 'theme-styles';
       s.innerHTML = `
         body.theme-purple {
           --accent-green: #a855f7;
           --accent-green-dim: rgba(168,85,247,0.1);
           --gradient-primary: linear-gradient(135deg, #a855f7, #ec4899);
           --shadow-glow-green: 0 0 30px rgba(168,85,247,0.2);
           --border-hover: rgba(168,85,247,0.3);
           --bg-primary: #090514;
           --bg-secondary: #120b22;
         }
         body.theme-red {
           --accent-green: #ff4757;
           --accent-green-dim: rgba(255,71,87,0.1);
           --gradient-primary: linear-gradient(135deg, #ff4757, #ffa502);
           --shadow-glow-green: 0 0 30px rgba(255,71,87,0.2);
           --border-hover: rgba(255,71,87,0.3);
           --bg-primary: #120303;
           --bg-secondary: #220808;
         }
       `;
       document.head.appendChild(s);
    }

    if(themeName === 'purple') {
      document.body.classList.add('theme-purple');
    } else if (themeName === 'red') {
      document.body.classList.add('theme-red');
    }
  }

  // Inject Theme Switcher UI into Navbar dynamically
  const navActions = document.querySelector('.nav-actions');
  if(navActions && !document.getElementById('theme-trigger-btn')) {
     const themeHtml = \`
       <div style="position:relative; display:inline-block;" id="theme-dropdown-wrap">
         <button id="theme-trigger-btn" style="background:none; border:none; color:var(--text-primary); font-size:1.2rem; cursor:pointer; padding:5px;" title="Mavzuni o'zgartirish">🎨</button>
         <div id="theme-dropdown" style="display:none; position:absolute; top:40px; right:0; background:var(--bg-secondary); border:1px solid var(--border-color); border-radius:10px; padding:10px; flex-direction:column; gap:8px; box-shadow:var(--shadow-md); z-index:9999;">
           <button onclick="setTheme('default')" style="background:#00ff88; border:none; width:20px; height:20px; border-radius:50%; cursor:pointer;" title="Hacker Green"></button>
           <button onclick="setTheme('purple')" style="background:#a855f7; border:none; width:20px; height:20px; border-radius:50%; cursor:pointer;" title="Cyberpunk Purple"></button>
           <button onclick="setTheme('red')" style="background:#ff4757; border:none; width:20px; height:20px; border-radius:50%; cursor:pointer;" title="Blood Red"></button>
         </div>
       </div>
     \`;
     navActions.insertAdjacentHTML('afterbegin', themeHtml);
     
     document.getElementById('theme-trigger-btn').addEventListener('click', (e) => {
        const drop = document.getElementById('theme-dropdown');
        drop.style.display = drop.style.display === 'none' ? 'flex' : 'none';
        e.stopPropagation();
     });
     document.addEventListener('click', () => {
        const drop = document.getElementById('theme-dropdown');
        if(drop) drop.style.display = 'none';
     });
  }

  // Bind keyboard shortcut Ctrl+K to open Search
  document.addEventListener('keydown', (e) => {
    if((e.ctrlKey || e.metaKey) && e.key === 'k') {
       e.preventDefault();
       window.openSearch();
    }
    if(e.key === 'Escape') {
       window.closeSearch();
    }
  });

  // ---- Reveal CSS ----
  const style = document.createElement('style');
  style.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(30px);
      transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .reveal.revealed {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

});
// pwa-install.js
let deferredPrompt;

// Custom UI for Install Prompt
const installUI = `
<div id="pwa-install-prompt" style="display: none; position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: var(--bg-secondary); border: 1px solid var(--accent-green); border-radius: var(--radius-lg); padding: var(--space-md); z-index: 10000; box-shadow: 0 10px 30px rgba(0,255,136,0.2); width: 90%; max-width: 400px; display: flex; align-items: center; justify-content: space-between; gap: 15px;">
  <div style="display: flex; align-items: center; gap: 15px;">
    <div style="width: 48px; height: 48px; border-radius: 12px; background: url('assets/icons/icon-192.png') center/cover; flex-shrink: 0;"></div>
    <div>
      <h4 style="margin: 0; font-size: 1rem; color: var(--text-primary);">HunterEdu Ilovasi</h4>
      <p style="margin: 4px 0 0; font-size: 0.8rem; color: var(--text-secondary);">Oflayn ishlash uchun o'rnating</p>
    </div>
  </div>
  <button id="pwa-install-btn" class="btn btn-primary btn-sm" style="padding: 8px 16px;">O'rnatish</button>
  <button id="pwa-close-btn" style="position: absolute; top: 5px; right: 5px; background: none; border: none; color: var(--text-tertiary); cursor: pointer; font-size: 1.2rem;">&times;</button>
</div>
`;

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent the mini-infobar from appearing on mobile
  e.preventDefault();
  // Stash the event so it can be triggered later.
  deferredPrompt = e;
  
  // Show the custom install UI if we haven't dismissed it
  if (!localStorage.getItem('pwa-prompt-dismissed')) {
    document.body.insertAdjacentHTML('beforeend', installUI);
    
    // It's initially display:none in template, set to flex
    const promptEl = document.getElementById('pwa-install-prompt');
    promptEl.style.display = 'flex';

    // Handle Install Button Click
    document.getElementById('pwa-install-btn').addEventListener('click', async () => {
      // Hide the app provided install promotion
      promptEl.style.display = 'none';
      // Show the install prompt
      deferredPrompt.prompt();
      // Wait for the user to respond to the prompt
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to the install prompt: ${outcome}`);
      // We've used the prompt, and can't use it again, throw it away
      deferredPrompt = null;
    });

    // Handle Close Button Click
    document.getElementById('pwa-close-btn').addEventListener('click', () => {
      promptEl.style.display = 'none';
      localStorage.setItem('pwa-prompt-dismissed', 'true');
    });
  }
});

window.addEventListener('appinstalled', (evt) => {
  // Log install
  console.log('[PWA] HunterEdu App Installed Successfully', evt);
  // Hide UI if still visible
  const promptEl = document.getElementById('pwa-install-prompt');
  if (promptEl) promptEl.style.display = 'none';
});

