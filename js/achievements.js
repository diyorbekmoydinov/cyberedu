// ========================================
// HunterEdu.uz — Achievements, XP & Certificates
// ========================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- XP System ----
  window.addXP = function(amount) {
    let xp = parseInt(localStorage.getItem('HunterEdu_xp') || '0');
    xp += amount;
    localStorage.setItem('HunterEdu_xp', xp);
    updateXPDisplay();
    checkLevelUp(xp);
  };

  function getXP() {
    return parseInt(localStorage.getItem('HunterEdu_xp') || '0');
  }

  function getLevel(xp) {
    if (xp >= 5000) return { level: 10, name: "🏆 Grand Master", color: "#ffd700", min: 5000, max: 9999 };
    if (xp >= 3500) return { level: 9, name: "💎 Master", color: "#a855f7", min: 3500, max: 5000 };
    if (xp >= 2500) return { level: 8, name: "🔥 Expert", color: "#ff4444", min: 2500, max: 3500 };
    if (xp >= 1800) return { level: 7, name: "⚡ Advanced", color: "#ff8c00", min: 1800, max: 2500 };
    if (xp >= 1200) return { level: 6, name: "🛡️ Defender", color: "#00d4ff", min: 1200, max: 1800 };
    if (xp >= 800) return { level: 5, name: "🔐 Hacker", color: "#00ff88", min: 800, max: 1200 };
    if (xp >= 500) return { level: 4, name: "💻 Coder", color: "#00cc6a", min: 500, max: 800 };
    if (xp >= 250) return { level: 3, name: "📖 Learner", color: "#00a8cc", min: 250, max: 500 };
    if (xp >= 100) return { level: 2, name: "🌱 Beginner", color: "#4ade80", min: 100, max: 250 };
    return { level: 1, name: "🐣 Yangi", color: "#94a3b8", min: 0, max: 100 };
  }

  function checkLevelUp(xp) {
    const level = getLevel(xp);
    const prevLevel = parseInt(localStorage.getItem('HunterEdu_level') || '0');
    if (level.level > prevLevel) {
      localStorage.setItem('HunterEdu_level', level.level);
      if (prevLevel > 0) {
        showToast(`🎉 Tabriklaymiz! "${level.name}" darajasiga ko'tarildingiz!`);
      }
    }
  }

  function updateXPDisplay() {
    const xp = getXP();
    const level = getLevel(xp);

    document.querySelectorAll('.xp-display').forEach(el => {
      el.textContent = xp + ' XP';
    });

    document.querySelectorAll('.level-display').forEach(el => {
      el.textContent = level.name;
      el.style.color = level.color;
    });

    document.querySelectorAll('.xp-progress-bar').forEach(bar => {
      const percentage = ((xp - level.min) / (level.max - level.min)) * 100;
      bar.style.width = Math.min(percentage, 100) + '%';
      bar.style.background = `linear-gradient(90deg, ${level.color}, ${level.color}88)`;
    });

    document.querySelectorAll('.xp-level-num').forEach(el => {
      el.textContent = `Daraja ${level.level}`;
    });

    document.querySelectorAll('.xp-next-level').forEach(el => {
      el.textContent = `Keyingi daraja: ${level.max} XP`;
    });
  }

  // ---- Badges/Achievements System ----
  const allBadges = [
    { id: 'first_login', name: 'Birinchi qadam', icon: '🎓', desc: "Birinchi marta tizimga kirdingiz", xp: 10 },
    { id: 'first_article', name: 'Kitobxon', icon: '📖', desc: "Birinchi maqolani o'qidingiz", xp: 15 },
    { id: 'first_forum', name: 'Faol ishtirokchi', icon: '💬', desc: "Forumda birinchi mavzu ochdingiz", xp: 20 },
    { id: 'first_flag', name: 'Birinchi Bayroq', icon: '🚩', desc: "Birinchi CTF mashqini yechdingiz", xp: 25 },
    { id: 'coder', name: 'Kod yozuvchi', icon: '💻', desc: "Online kompil yatorda 5 ta dastur yozdingiz", xp: 30 },
    { id: 'ctf_warrior', name: 'CTF Jangchisi', icon: '⚔️', desc: "5 ta CTF mashqini yechdingiz", xp: 50 },
    { id: 'ctf_master', name: 'CTF Ustasi', icon: '🏆', desc: "Barcha CTF mashqlarni yechdingiz", xp: 100 },
    { id: 'course_complete', name: 'Kurs bitiruvchi', icon: '🎯', desc: "Bitta kursni to'liq tugatdingiz", xp: 75 },
    { id: 'helper', name: 'Yordamchi', icon: '🤝', desc: "Forumda 10 ta javob yozdingiz", xp: 40 },
    { id: 'streak_7', name: '7 kunlik streak', icon: '🔥', desc: "7 kun ketma-ket kirib chiqdingiz", xp: 50 },
    { id: 'crypto_pro', name: 'Kriptograf', icon: '🔑', desc: "Barcha kriptografiya mashqlarini yechdingiz", xp: 60 },
    { id: 'web_warrior', name: 'Web Jangchi', icon: '🌐', desc: "Barcha web mashqlarni yechdingiz", xp: 60 },
  ];

  function getBadges() {
    return JSON.parse(localStorage.getItem('HunterEdu_badges') || '[]');
  }

  function renderBadges() {
    const earned = getBadges();
    const container = document.getElementById('badges-grid');
    if (!container) return;

    container.innerHTML = allBadges.map(badge => {
      const isEarned = earned.includes(badge.id);
      return `
        <div class="card badge-card ${isEarned ? 'earned' : 'locked'}" style="text-align:center;padding:var(--space-lg);${!isEarned ? 'opacity:0.4;filter:grayscale(100%);' : ''}">
          <div style="font-size:2.5rem;margin-bottom:var(--space-sm);">${badge.icon}</div>
          <h4 style="font-size:0.9rem;margin-bottom:4px;">${badge.name}</h4>
          <p style="font-size:0.75rem;color:var(--text-tertiary);margin-bottom:var(--space-sm);">${badge.desc}</p>
          <span style="font-family:var(--font-mono);font-size:0.75rem;color:${isEarned ? 'var(--accent-green)' : 'var(--text-tertiary)'};">${isEarned ? '✅ Olingan' : `🔒 ${badge.xp} XP`}</span>
        </div>
      `;
    }).join('');
  }

  // ---- Leaderboard ----
  const defaultLeaderboard = [
    { name: "Sardor_X", xp: 4250, level: 9, avatar: "S", badges: 9 },
    { name: "CyberNodira", xp: 3800, level: 9, avatar: "N", badges: 8 },
    { name: "Akbar_Dev", xp: 3200, level: 8, avatar: "A", badges: 7 },
    { name: "Javohir_HK", xp: 2950, level: 8, avatar: "J", badges: 7 },
    { name: "Malika_IT", xp: 2500, level: 7, avatar: "M", badges: 6 },
    { name: "Doston_Sec", xp: 2100, level: 7, avatar: "D", badges: 5 },
    { name: "Shahzod_Py", xp: 1850, level: 6, avatar: "S", badges: 5 },
    { name: "Dilnoza_KB", xp: 1600, level: 6, avatar: "D", badges: 4 },
    { name: "Bekzod_CTF", xp: 1200, level: 5, avatar: "B", badges: 4 },
    { name: "Ozoda_Dev", xp: 950, level: 5, avatar: "O", badges: 3 },
  ];

  function renderLeaderboard() {
    const container = document.getElementById('leaderboard-table');
    if (!container) return;

    // Add current user if logged in
    const leaderboard = [...defaultLeaderboard];
    const user = JSON.parse(localStorage.getItem('HunterEdu_session') || 'null');
    if (user) {
      const xp = getXP();
      const level = getLevel(xp);
      const badges = getBadges().length;
      leaderboard.push({
        name: user.name,
        xp: xp,
        level: level.level,
        avatar: user.avatar || user.name?.[0] || '?',
        badges: badges,
        isCurrentUser: true
      });
    }

    // Sort by XP
    leaderboard.sort((a, b) => b.xp - a.xp);

    container.innerHTML = leaderboard.map((entry, index) => {
      const level = getLevel(entry.xp);
      const rankIcons = ['👑', '🥈', '🥉'];
      const rankDisplay = index < 3 ? rankIcons[index] : `#${index + 1}`;
      const isUser = entry.isCurrentUser;

      return `
        <div class="leaderboard-row ${isUser ? 'current-user' : ''}" style="display:grid;grid-template-columns:60px 48px 1fr 100px 100px 80px;align-items:center;padding:var(--space-md) var(--space-lg);${index < 3 ? 'background:rgba(0,255,136,0.03);' : ''}${isUser ? 'background:rgba(0,255,136,0.08);border:1px solid rgba(0,255,136,0.2);border-radius:var(--radius-md);' : 'border-bottom:1px solid var(--border-color);'}">
          <div style="font-weight:800;font-size:${index < 3 ? '1.3rem' : '1rem'};text-align:center;">${rankDisplay}</div>
          <div class="avatar" style="width:36px;height:36px;font-size:0.8rem;${isUser ? 'box-shadow:0 0 10px var(--accent-green-glow);' : ''}">${entry.avatar}</div>
          <div>
            <span style="font-weight:600;${isUser ? 'color:var(--accent-green);' : ''}">${entry.name}${isUser ? ' (Siz)' : ''}</span>
          </div>
          <div style="font-family:var(--font-mono);font-weight:700;color:${level.color};">${entry.xp.toLocaleString()} XP</div>
          <div style="font-size:0.85rem;">${level.name}</div>
          <div style="text-align:center;">🏅 ${entry.badges}</div>
        </div>
      `;
    }).join('');
  }

  // ---- Certificate Generator ----
  window.generateCertificate = function(courseName) {
    const user = JSON.parse(localStorage.getItem('HunterEdu_session') || 'null');
    const name = user?.name || 'Foydalanuvchi';
    const date = new Date().toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' });
    const certId = 'CE-' + Date.now().toString(36).toUpperCase();

    const certHTML = `
      <div id="certificate-content" style="
        width: 800px;
        min-height: 560px;
        background: linear-gradient(135deg, #0a0e17 0%, #111827 50%, #0a0e17 100%);
        border: 3px solid;
        border-image: linear-gradient(135deg, #00ff88, #00d4ff, #a855f7) 1;
        padding: 60px;
        text-align: center;
        font-family: 'Inter', sans-serif;
        color: #e8ecf1;
        position: relative;
        overflow: hidden;
      ">
        <div style="position:absolute;top:20px;left:20px;right:20px;bottom:20px;border:1px solid rgba(0,255,136,0.15);border-radius:4px;pointer-events:none;"></div>
        
        <div style="font-size:3rem;margin-bottom:10px;">🛡️</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:1.2rem;letter-spacing:4px;color:#00ff88;margin-bottom:20px;">HunterEdu.UZ</div>
        
        <h1 style="font-size:2.2rem;margin-bottom:8px;background:linear-gradient(135deg,#00ff88,#00d4ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">SERTIFIKAT</h1>
        <p style="color:#64748b;font-size:0.9rem;margin-bottom:30px;">CERTIFICATE OF COMPLETION</p>
        
        <p style="color:#94a3b8;font-size:1rem;margin-bottom:8px;">Ushbu sertifikat</p>
        <h2 style="font-size:2rem;color:#00ff88;margin-bottom:8px;text-shadow:0 0 20px rgba(0,255,136,0.3);">${name}</h2>
        <p style="color:#94a3b8;font-size:1rem;margin-bottom:30px;">quyidagi kursni muvaffaqiyatli tugatganini tasdiqlyadi:</p>
        
        <div style="padding:16px 32px;background:rgba(0,255,136,0.06);border:1px solid rgba(0,255,136,0.2);border-radius:8px;display:inline-block;margin-bottom:30px;">
          <h3 style="font-size:1.3rem;color:#e8ecf1;">${courseName}</h3>
        </div>
        
        <div style="display:flex;justify-content:space-between;align-items:end;margin-top:auto;padding-top:20px;">
          <div style="text-align:left;">
            <p style="color:#64748b;font-size:0.8rem;margin-bottom:4px;">Sana / Date</p>
            <p style="color:#e8ecf1;font-size:0.95rem;">${date}</p>
          </div>
          <div style="text-align:center;">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.75rem;color:#64748b;margin-bottom:4px;">ID: ${certId}</div>
            <div style="width:60px;height:60px;background:linear-gradient(135deg,#00ff88,#00d4ff);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;margin:0 auto;">✓</div>
          </div>
          <div style="text-align:right;">
            <p style="color:#64748b;font-size:0.8rem;margin-bottom:4px;">Imzo / Signed by</p>
            <p style="color:#e8ecf1;font-size:0.95rem;font-style:italic;">HunterEdu Team</p>
          </div>
        </div>
      </div>
    `;

    // Open certificate in a modal or new window
    const modal = document.getElementById('certificate-modal');
    if (modal) {
      document.getElementById('certificate-display').innerHTML = certHTML;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      const win = window.open('', '_blank');
      win.document.write(`<html><head><title>HunterEdu Sertifikat</title><link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet"><style>body{display:flex;justify-content:center;align-items:center;min-height:100vh;background:#0a0e17;margin:0;}</style></head><body>${certHTML}<br><button onclick="window.print()" style="margin-top:20px;padding:12px 24px;background:#00ff88;color:#0a0e17;border:none;border-radius:8px;font-size:1rem;font-weight:600;cursor:pointer;">🖨️ Chop etish</button></body></html>`);
    }

    showToast('🎓 Sertifikat generatsiya qilindi!');
  };

  // ---- Initialize ----
  updateXPDisplay();
  renderBadges();
  renderLeaderboard();

  // Give first login badge
  const badges = getBadges();
  const session = localStorage.getItem('HunterEdu_session');
  if (session && !badges.includes('first_login')) {
    badges.push('first_login');
    localStorage.setItem('HunterEdu_badges', JSON.stringify(badges));
    addXP(10);
  }
});
