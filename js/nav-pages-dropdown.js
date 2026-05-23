/**
 * HunterEdu.uz — Navbar "Sahifalar" Mega Dropdown
 * Adds a "Sahifalar" dropdown next to Premium in the navbar
 */
(function() {
  'use strict';

  function init() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;

    // Check if already added
    if (navLinks.querySelector('.nav-pages-dropdown')) return;

    // Find the Premium link to insert before it
    const premiumLink = navLinks.querySelector('a[href="premium.html"]');
    
    // Create dropdown wrapper
    const dropdown = document.createElement('div');
    dropdown.className = 'nav-pages-dropdown';
    dropdown.style.cssText = 'position:relative;display:inline-flex;';

    // Create trigger button
    const trigger = document.createElement('a');
    trigger.href = '#';
    trigger.className = 'nav-pages-trigger';
    trigger.innerHTML = '📂 Sahifalar <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:4px;vertical-align:middle;transition:transform 0.3s;"><path d="M6 9l6 6 6-6"/></svg>';
    trigger.style.cssText = 'cursor:pointer;display:inline-flex;align-items:center;gap:4px;';
    

    // Create dropdown panel
    const panel = document.createElement('div');
    panel.className = 'nav-pages-panel';
    panel.innerHTML = `
      <div class="pages-panel-inner">
        <div class="pages-col">
          <h5>📚 O'quv & Ta'lim</h5>
          <a href="courses.html" class="page-link-card">
            <span class="icon">📖</span>
            <div>
              <span class="title">Kurslar</span>
              <span class="desc">Barcha bepul kiberxavfsizlik va IT kurslar</span>
            </div>
          </a>
          <a href="videos.html" class="page-link-card">
            <span class="icon">🎥</span>
            <div>
              <span class="title">Video Darsliklar</span>
              <span class="desc">O'zbek tilidagi amaliy video darslar bazasi</span>
            </div>
          </a>
          <a href="blog.html" class="page-link-card">
            <span class="icon">✍️</span>
            <div>
              <span class="title">Blog & Maqolalar</span>
              <span class="desc">Sohadagi so'nggi yangiliklar va qo'llanmalar</span>
            </div>
          </a>
          <a href="roadmap.html" class="page-link-card">
            <span class="icon">🗺️</span>
            <div>
              <span class="title">Yo'l Xaritasi (Roadmap)</span>
              <span class="desc">Noldan mutaxassisgacha qadam-baqadam yo'l</span>
            </div>
          </a>
        </div>
        
        <div class="pages-col">
          <h5>🛠️ Amaliyot & Mashqlar</h5>
          <a href="ctf.html" class="page-link-card">
            <span class="icon">🏴</span>
            <div>
              <span class="title">CTF Mashqlar</span>
              <span class="desc">Haqiqiy xakerlik musobaqalari va masalalari</span>
            </div>
          </a>
          <a href="quiz.html" class="page-link-card">
            <span class="icon">🧠</span>
            <div>
              <span class="title">Viktorina</span>
              <span class="desc">Bilimlaringizni test qiling va XP yig'ing</span>
            </div>
          </a>
          <a href="tools.html" class="page-link-card">
            <span class="icon">🔧</span>
            <div>
              <span class="title">Asboblar</span>
              <span class="desc">Xakerlar va dasturchilar uchun online utilitalar</span>
            </div>
          </a>
          <a href="games.html" class="page-link-card">
            <span class="icon">🎮</span>
            <div>
              <span class="title">O'yinlar</span>
              <span class="desc">Logikani rivojlantiruvchi qiziqarli IT o'yinlar</span>
            </div>
          </a>
          <a href="compiler.html" class="page-link-card">
            <span class="icon">💻</span>
            <div>
              <span class="title">Online Kod Yozish</span>
              <span class="desc">Brauzerda Python, JS va boshqa tillarda kod yozing</span>
            </div>
          </a>
        </div>
        
        <div class="pages-col">
          <h5>👥 Hamjamiyat & Premium</h5>
          <a href="mentorship.html" class="page-link-card">
            <span class="icon">🤝</span>
            <div>
              <span class="title">Mentorlik</span>
              <span class="desc">Mutaxassis bilan yakkama-yakka mentorlik yordami</span>
            </div>
          </a>
          <a href="forum.html" class="page-link-card">
            <span class="icon">💬</span>
            <div>
              <span class="title">Forum</span>
              <span class="desc">Savol-javoblar va mutaxassislar bilan suhbat</span>
            </div>
          </a>
          <a href="leaderboard.html" class="page-link-card">
            <span class="icon">🏆</span>
            <div>
              <span class="title">Reyting (TOP)</span>
              <span class="desc">Platformadagi eng faol foydalanuvchilar ro'yxati</span>
            </div>
          </a>
          <a href="career.html" class="page-link-card">
            <span class="icon">💼</span>
            <div>
              <span class="title">Kasb Xaritasi</span>
              <span class="desc">IT kasblar va ular uchun kerakli ko'nikmalar</span>
            </div>
          </a>
          <a href="premium.html" class="page-link-card">
            <span class="icon">💎</span>
            <div>
              <span class="title">Premium Paketlar</span>
              <span class="desc">Intensiv PRO va Mentorlik + Ish paketlari</span>
            </div>
          </a>
        </div>
      </div>
    `;

    dropdown.appendChild(trigger);
    dropdown.appendChild(panel);

    // Insert before Premium link
    if (premiumLink) {
      navLinks.insertBefore(dropdown, premiumLink);
    } else {
      navLinks.appendChild(dropdown);
    }
    
    // Toggle on click
    trigger.addEventListener('click', (e) => { 
      e.preventDefault(); 
      e.stopPropagation();
      dropdown.classList.toggle('is-open');
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('is-open');
      }
    });
    // Prevent closing when clicking inside the panel
    panel.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Inject CSS
    if (!document.getElementById('nav-pages-css')) {
      const style = document.createElement('style');
      style.id = 'nav-pages-css';
      style.textContent = `
        .nav-pages-dropdown { position: relative; }
        .nav-pages-trigger {
          font-size: 0.85rem; font-weight: 500; padding: 8px 14px;
          border-radius: var(--radius-md); transition: all 0.3s ease;
          color: var(--text-secondary); text-decoration: none;
        }
        .nav-pages-trigger:hover { color: var(--accent-green); background: var(--accent-green-dim); }
        .nav-pages-dropdown.is-open .nav-pages-trigger { color: var(--accent-green); background: var(--accent-green-dim); }
        .nav-pages-dropdown.is-open .nav-pages-trigger svg { transform: rotate(180deg); }

        .nav-pages-panel {
          position: absolute; top: calc(100% + 15px); left: 50%; transform: translateX(-50%);
          width: 850px; background: var(--bg-secondary); backdrop-filter: blur(20px);
          border: 1px solid var(--border-glass); border-radius: 16px;
          box-shadow: 0 30px 80px rgba(0,0,0,0.6); padding: 25px;
          opacity: 0; visibility: hidden; pointer-events: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateX(-50%) translateY(15px); z-index: 9999;
        }
        .nav-pages-dropdown.is-open .nav-pages-panel {
          opacity: 1; visibility: visible; pointer-events: auto;
          transform: translateX(-50%) translateY(0);
        }
        .nav-pages-panel::before {
          content: ''; position: absolute; top: -8px; left: 50%; transform: translateX(-50%);
          width: 14px; height: 14px; background: var(--bg-secondary);
          border: 1px solid var(--border-glass); border-right: 0; border-bottom: 0;
          transform: translateX(-50%) rotate(45deg);
        }

        .pages-panel-inner { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .pages-col h5 {
          font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1.5px;
          color: var(--accent-green); margin-bottom: 15px; font-weight: 700;
          padding-bottom: 8px; border-bottom: 1px solid var(--border-glass);
        }
        
        .page-link-card {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 12px; border-radius: 12px; text-decoration: none;
          transition: all 0.2s ease; border: 1px solid transparent;
          margin-bottom: 8px;
        }
        .page-link-card:hover {
          background: var(--bg-tertiary);
          border-color: var(--border-glass);
          transform: translateX(4px);
        }
        .page-link-card .icon {
          font-size: 1.5rem; line-height: 1;
          background: rgba(255,255,255,0.03); padding: 8px;
          border-radius: 10px;
        }
        .page-link-card .title {
          display: block; color: var(--text-primary);
          font-weight: 600; font-size: 0.9rem; margin-bottom: 4px;
        }
        .page-link-card .desc {
          display: block; color: var(--text-tertiary);
          font-size: 0.75rem; line-height: 1.4;
        }

        /* Light mode */
        [data-theme="light"] .nav-pages-panel {
          background: rgba(255,255,255,0.98); border-color: #e2e8f0;
          box-shadow: 0 30px 80px rgba(0,0,0,0.15);
        }
        [data-theme="light"] .nav-pages-panel::before {
          background: #ffffff; border-color: #e2e8f0;
        }
        [data-theme="light"] .pages-col h5 { color: #059669; border-bottom-color: #e2e8f0; }
        [data-theme="light"] .page-link-card:hover {
          background: rgba(5,150,105,0.04); border-color: rgba(5,150,105,0.2);
        }
        [data-theme="light"] .page-link-card .icon { background: rgba(5,150,105,0.08); }
        [data-theme="light"] .page-link-card .title { color: #0f172a; }
        [data-theme="light"] .page-link-card .desc { color: #64748b; }

        /* Mobile */
        @media (max-width: 992px) {
          .nav-pages-panel { width: calc(100vw - 40px); left: 0; transform: translateX(0) translateY(15px); }
          .nav-pages-dropdown.is-open .nav-pages-panel { transform: translateX(0) translateY(0); }
          .nav-pages-panel::before { left: 40px; transform: rotate(45deg); }
        }
        @media (max-width: 768px) {
          .pages-panel-inner { grid-template-columns: 1fr; gap: 15px; }
          .pages-col h5 { margin-bottom: 10px; }
          .nav-pages-panel { height: 70vh; overflow-y: auto; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
