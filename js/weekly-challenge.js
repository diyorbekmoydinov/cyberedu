/**
 * HunterEdu.uz - Weekly Challenge
 * Dashboard uchun haftalik challenge banneri va logikasi
 */
document.addEventListener('DOMContentLoaded', () => {
    const dashboardMain = document.querySelector('.dash-main');
    if (!dashboardMain) return; // Only run on dashboard
  
    const statsSection = document.querySelector('.dash-stats');
    if (!statsSection) return;
  
    // Create Banner
    const banner = document.createElement('div');
    banner.className = 'weekly-challenge-banner anim-fade-up';
    
    // Add styles just for this banner
    const style = document.createElement('style');
    style.textContent = `
      .weekly-challenge-banner {
        background: linear-gradient(135deg, rgba(139,92,246,0.15), rgba(0,255,136,0.15));
        border: 1px solid var(--accent-purple, #8b5cf6);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
        margin-bottom: var(--space-2xl);
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: relative;
        overflow: hidden;
      }
      .weekly-challenge-banner::before {
        content: '🎯';
        position: absolute;
        right: -20px;
        top: -20px;
        font-size: 8rem;
        opacity: 0.1;
        pointer-events: none;
      }
      .wc-info h3 { margin-bottom: 8px; color: #fff; display: flex; align-items: center; gap: 8px; }
      .wc-info p { color: var(--text-secondary); margin-bottom: 15px; max-width: 500px; font-size: 0.9rem; }
      .wc-timer {
        display: flex;
        gap: 10px;
      }
      .wc-time-box {
        background: rgba(0,0,0,0.3);
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 8px;
        padding: 8px 12px;
        text-align: center;
        min-width: 60px;
      }
      .wc-time-val { font-size: 1.2rem; font-weight: 800; color: var(--accent-green); font-family: var(--font-mono); line-height: 1; margin-bottom: 2px; }
      .wc-time-label { font-size: 0.65rem; color: var(--text-tertiary); text-transform: uppercase; }
      .wc-action { text-align: right; z-index: 1; }
      .wc-reward { font-size: 0.85rem; color: var(--accent-yellow, #fbbf24); margin-bottom: 10px; font-weight: 600; }
      
      @media(max-width: 768px) {
        .weekly-challenge-banner { flex-direction: column; align-items: flex-start; gap: 20px; }
        .wc-action { text-align: left; width: 100%; }
      }
    `;
    document.head.appendChild(style);
  
    banner.innerHTML = `
      <div class="wc-info">
        <h3>Haftalik Challenge: "Stego-Master"</h3>
        <p>Rasm ichiga yashiringan maxfiy xabarni toping. Bu hafta steganografiya bo'yicha bilimlaringizni sinab ko'ramiz.</p>
        <div class="wc-timer" id="wc-timer">
          <div class="wc-time-box"><div class="wc-time-val" id="wc-d">00</div><div class="wc-time-label">Kun</div></div>
          <div class="wc-time-box"><div class="wc-time-val" id="wc-h">00</div><div class="wc-time-label">Soat</div></div>
          <div class="wc-time-box"><div class="wc-time-val" id="wc-m">00</div><div class="wc-time-label">Daqiqa</div></div>
          <div class="wc-time-box"><div class="wc-time-val" id="wc-s">00</div><div class="wc-time-label">Soniya</div></div>
        </div>
      </div>
      <div class="wc-action">
        <div class="wc-reward">🏆 Yutuq: +200 XP & "Stego-Master" Badge</div>
        <a href="ctf.html?challenge=weekly" class="btn btn-primary" style="background:var(--accent-purple);border-color:var(--accent-purple);box-shadow:0 0 15px rgba(139,92,246,0.4);">Qatnashish</a>
      </div>
    `;
  
    // Insert after stats
    statsSection.parentNode.insertBefore(banner, statsSection.nextSibling);
  
    // Setup Countdown Timer to next Sunday 23:59:59
    function updateTimer() {
        const now = new Date();
        const nextSunday = new Date();
        nextSunday.setDate(now.getDate() + (7 - now.getDay()) % 7);
        if (now.getDay() === 0 && now.getHours() > 0) { // If today is Sunday, target next Sunday
            nextSunday.setDate(now.getDate() + 7);
        }
        nextSunday.setHours(23, 59, 59, 999);
        
        const diff = nextSunday - now;
        
        if (diff <= 0) {
            // Reset logic if needed
            return;
        }
        
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);
        
        document.getElementById('wc-d').textContent = d.toString().padStart(2, '0');
        document.getElementById('wc-h').textContent = h.toString().padStart(2, '0');
        document.getElementById('wc-m').textContent = m.toString().padStart(2, '0');
        document.getElementById('wc-s').textContent = s.toString().padStart(2, '0');
    }
  
    updateTimer();
    setInterval(updateTimer, 1000);
  });
