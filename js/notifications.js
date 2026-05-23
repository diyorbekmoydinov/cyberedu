/**
 * HunterEdu.uz — Smart Notifications
 * Shows contextual notifications to engage users
 */
(function() {
  'use strict';

  // Don't show too often
  const COOLDOWN_KEY = 'he_notif_last';
  const COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes
  const last = parseInt(localStorage.getItem(COOLDOWN_KEY) || '0');
  if (Date.now() - last < COOLDOWN_MS) return;

  const notifications = [
    { icon: '🔥', text: 'Yangi kurs qo\'shildi: <b>AI & Machine Learning</b>', link: 'courses.html', delay: 8000 },
    { icon: '🏆', text: '<b>Sardor_X</b> 250 XP yig\'ib, darajasini oshirdi!', link: 'leaderboard.html', delay: 15000 },
    { icon: '📹', text: 'Yangi video dars: <b>Python Sikllar</b>', link: 'videos.html', delay: 25000 },
    { icon: '🎓', text: '<b>12 ta</b> o\'quvchi bugun sertifikat oldi!', link: 'certificate.html', delay: 35000 },
    { icon: '🛡️', text: 'Yangi CTF mashq: <b>SQL Injection</b>', link: 'ctf.html', delay: 45000 },
  ];

  // Inject styles
  const style = document.createElement('style');
  style.textContent = `
    .he-notif {
      position: fixed; top: 80px; right: 20px; z-index: 9980;
      background: linear-gradient(135deg, rgba(12,18,32,0.95), rgba(15,25,40,0.95));
      border: 1px solid rgba(0,255,136,0.15);
      border-radius: 12px; padding: 14px 18px;
      display: flex; align-items: center; gap: 12px;
      max-width: 350px; cursor: pointer;
      box-shadow: 0 8px 30px rgba(0,0,0,0.4);
      transform: translateX(120%); transition: transform 0.5s cubic-bezier(0.34,1.56,0.64,1);
      backdrop-filter: blur(10px);
    }
    .he-notif.show { transform: translateX(0); }
    .he-notif:hover { border-color: rgba(0,255,136,0.3); }
    .he-notif-icon { font-size: 1.5rem; flex-shrink: 0; }
    .he-notif-text { font-size: 0.8rem; color: #ccc; line-height: 1.4; }
    .he-notif-text b { color: #fff; }
    .he-notif-close {
      position: absolute; top: 6px; right: 8px;
      background: none; border: none; color: #555; cursor: pointer; font-size: 0.9rem;
    }
    .he-notif-progress {
      position: absolute; bottom: 0; left: 0; height: 2px;
      background: linear-gradient(90deg, #00ff88, #00b4ff);
      border-radius: 0 0 12px 12px;
      animation: heNotifProgress 5s linear forwards;
    }
    @keyframes heNotifProgress { from { width: 100%; } to { width: 0%; } }
    @media (max-width: 480px) { .he-notif { right: 8px; left: 8px; max-width: none; } }
  `;
  document.head.appendChild(style);

  function showNotification(n) {
    const el = document.createElement('div');
    el.className = 'he-notif';
    el.innerHTML = `
      <div class="he-notif-icon">${n.icon}</div>
      <div class="he-notif-text">${n.text}</div>
      <button class="he-notif-close" onclick="this.parentElement.classList.remove('show');setTimeout(()=>this.parentElement.remove(),500)">&times;</button>
      <div class="he-notif-progress"></div>
    `;
    el.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') return;
      window.location.href = n.link;
    });
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 500);
    }, 5000);
  }

  // Show only 2 random notifications per visit
  const shuffled = notifications.sort(() => Math.random() - 0.5).slice(0, 2);
  shuffled.forEach((n, i) => {
    setTimeout(() => showNotification(n), 6000 + i * 20000);
  });

  localStorage.setItem(COOLDOWN_KEY, Date.now().toString());
})();
