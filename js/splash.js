/**
 * HunterEdu.uz — Splash Screen
 * Beautiful loading animation on first visit
 */
(function() {
  // Show splash only once per session
  if (sessionStorage.getItem('he_splash_shown')) return;
  sessionStorage.setItem('he_splash_shown', '1');

  const splash = document.createElement('div');
  splash.id = 'he-splash';
  splash.innerHTML = `
    <style>
      #he-splash {
        position: fixed; inset: 0; z-index: 99999;
        background: #050810;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center;
        transition: opacity 0.6s ease, visibility 0.6s ease;
      }
      #he-splash.hide { opacity: 0; visibility: hidden; pointer-events: none; }

      .splash-logo {
        font-size: 2.5rem; font-weight: 900; letter-spacing: -1px;
        color: #fff; margin-bottom: 8px;
        animation: splashPulse 1.5s ease infinite;
      }
      .splash-logo span { color: #00ff88; }

      .splash-shield {
        width: 60px; height: 60px; margin-bottom: 20px;
        animation: splashFloat 2s ease-in-out infinite;
      }
      .splash-shield svg { width: 100%; height: 100%; }

      .splash-tagline {
        font-size: 0.8rem; color: rgba(255,255,255,0.3);
        text-transform: uppercase; letter-spacing: 3px; margin-bottom: 30px;
      }

      .splash-bar {
        width: 200px; height: 3px; background: rgba(255,255,255,0.05);
        border-radius: 10px; overflow: hidden;
      }
      .splash-bar-fill {
        height: 100%; width: 0%;
        background: linear-gradient(90deg, #00ff88, #00b4ff);
        border-radius: 10px;
        animation: splashLoad 1.8s ease forwards;
      }

      @keyframes splashLoad { to { width: 100%; } }
      @keyframes splashPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.7; } }
      @keyframes splashFloat {
        0%,100% { transform: translateY(0); }
        50% { transform: translateY(-8px); }
      }
    </style>
    <div class="splash-shield">
      <svg viewBox="0 0 24 24" fill="none" stroke="#00ff88" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    </div>
    <div class="splash-logo">Hunter<span>Edu</span></div>
    <div class="splash-tagline">IT Ta'lim Platformasi</div>
    <div class="splash-bar"><div class="splash-bar-fill"></div></div>
  `;

  document.body.prepend(splash);

  setTimeout(() => {
    splash.classList.add('hide');
    setTimeout(() => splash.remove(), 600);
  }, 2000);
})();
