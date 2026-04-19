// ========================================
// HunterEdu.uz — Real-time Simulation
// Simulated live activity & notifications
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  const livePanel = document.getElementById('live-activity');

  // Live activity data
  const activities = [
    { user: "Sardor_X", action: "CTF yechdi", detail: "Caesar shifri", icon: "🚩", xp: 75 },
    { user: "Malika_IT", action: "kursni tugatdi", detail: "Python Asoslari", icon: "🎓", xp: 100 },
    { user: "Bekzod_CTF", action: "bayroq topdi", detail: "XOR sirli xabar", icon: "🏆", xp: 100 },
    { user: "Dilnoza_KB", action: "forumda javob yozdi", detail: "SQL injection haqida", icon: "💬", xp: 20 },
    { user: "Javohir_HK", action: "ro'yxatdan o'tdi", detail: "Yangi a'zo!", icon: "🎉", xp: 0 },
    { user: "Ozoda_Dev", action: "kod yozdi", detail: "Parol generator", icon: "💻", xp: 5 },
    { user: "Shahzod_Py", action: "CTF yechdi", detail: "SQL Injection Challenge", icon: "🚩", xp: 150 },
    { user: "Doston_Sec", action: "maqola o'qidi", detail: "Parollarni saqlash", icon: "📖", xp: 10 },
    { user: "Akbar_Dev", action: "yutuq oldi", detail: "CTF Jangchisi 🏅", icon: "⭐", xp: 50 },
    { user: "Nodira_H", action: "sertifikat oldi", detail: "Kiberxavfsizlik Asoslari", icon: "📜", xp: 75 },
    { user: "Ulugbek_X", action: "terminal ishlatdi", detail: "nmap skanerlash", icon: "🖥️", xp: 5 },
    { user: "Madina_IT", action: "kod yozdi", detail: "Fibonachchi sonlari", icon: "💻", xp: 5 },
  ];

  // Online users simulation
  let onlineCount = Math.floor(Math.random() * 30) + 15;

  function updateOnlineCount() {
    onlineCount += Math.floor(Math.random() * 5) - 2;
    onlineCount = Math.max(8, Math.min(60, onlineCount));
    document.querySelectorAll('.online-count').forEach(el => {
      el.textContent = onlineCount;
    });
  }

  // Live notification toast
  function showLiveActivity() {
    const activity = activities[Math.floor(Math.random() * activities.length)];

    const toast = document.createElement('div');
    toast.className = 'live-toast';
    toast.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <span style="font-size:1.3rem;">${activity.icon}</span>
        <div>
          <div style="font-weight:600;font-size:0.85rem;color:var(--accent-green);">${activity.user}</div>
          <div style="font-size:0.8rem;color:var(--text-secondary);">${activity.action}: ${activity.detail}</div>
        </div>
        ${activity.xp ? `<span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--accent-green);margin-left:auto;">+${activity.xp} XP</span>` : ''}
      </div>
    `;

    // Add styles if not yet added
    if (!document.getElementById('live-toast-styles')) {
      const style = document.createElement('style');
      style.id = 'live-toast-styles';
      style.textContent = `
        .live-toast {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: rgba(10,14,23,0.95);
          border: 1px solid rgba(0,255,136,0.2);
          border-radius: 12px;
          padding: 12px 16px;
          min-width: 280px;
          max-width: 380px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.5), 0 0 20px rgba(0,255,136,0.1);
          z-index: 10000;
          animation: slideInRight 0.4s ease, fadeOutRight 0.4s ease 4.6s forwards;
          backdrop-filter: blur(10px);
        }
        @keyframes slideInRight {
          from { transform: translateX(120%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOutRight {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(120%); opacity: 0; }
        }
        .live-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #00ff88; display: inline-block;
          animation: pulse-dot 2s ease infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .typing-indicator span {
          display: inline-block;
          width: 6px; height: 6px;
          border-radius: 50%; background: var(--accent-green);
          animation: typing-bounce 1.4s infinite;
          margin: 0 1px;
        }
        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes typing-bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
  }

  // Live activity panel rendering
  function renderLivePanel() {
    if (!livePanel) return;

    const recentActivities = [];
    for (let i = 0; i < 5; i++) {
      const a = activities[Math.floor(Math.random() * activities.length)];
      const mins = Math.floor(Math.random() * 30) + 1;
      recentActivities.push({ ...a, time: `${mins} min oldin` });
    }

    livePanel.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-md);">
        <div style="display:flex;align-items:center;gap:var(--space-sm);">
          <span class="live-dot"></span>
          <span style="font-size:0.85rem;font-weight:600;">Jonli faoliyat</span>
        </div>
        <span style="font-size:0.8rem;color:var(--text-tertiary);"><span class="online-count">${onlineCount}</span> online</span>
      </div>
      ${recentActivities.map(a => `
        <div style="display:flex;align-items:center;gap:var(--space-sm);padding:8px 0;border-bottom:1px solid var(--border-color);">
          <span style="font-size:1.1rem;">${a.icon}</span>
          <div style="flex:1;min-width:0;">
            <div style="font-size:0.8rem;"><span style="font-weight:600;color:var(--accent-green);">${a.user}</span> ${a.action}</div>
            <div style="font-size:0.7rem;color:var(--text-tertiary);">${a.time}</div>
          </div>
        </div>
      `).join('')}
    `;
  }

  // Initialize live simulation
  renderLivePanel();

  // Show live toasts every 15-30 seconds
  setInterval(showLiveActivity, Math.random() * 15000 + 15000);

  // Update online count every 10 seconds
  setInterval(updateOnlineCount, 10000);

  // Refresh panel every 20 seconds
  setInterval(renderLivePanel, 20000);

  // Show first toast after 5 seconds
  setTimeout(showLiveActivity, 5000);
});
