// ========================================
// HunterEdu.uz — Dynamic CTF System
// ========================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Load External CTF Challenges Data ----
  const challenges = window.ctfData || [];

  // Track simple analytics
  const visitCountKey = 'hunteredu_views_ctf';
  let views = parseInt(localStorage.getItem(visitCountKey) || '0');
  if(!sessionStorage.getItem('session_view_ctf')){
      localStorage.setItem(visitCountKey, views + 1);
      sessionStorage.setItem('session_view_ctf', '1');
  }

  // Load solved challenges from localStorage (Match lowercase key for global consistency)
  let solvedChallenges = JSON.parse(localStorage.getItem('hunteredu_ctf_solved') || '[]');

  // ---- Render Challenges ----
  const challengeGrid = document.getElementById('ctf-challenges');
  if (challengeGrid) {
    if(challenges.length === 0){
        challengeGrid.innerHTML = "<p style='color:var(--text-tertiary); grid-column:1/-1;text-align:center;'>Mashqlar topilmadi.</p>";
    } else {
        renderChallenges(challenges);
    }
  }

  function renderChallenges(challengesToRender) {
    if (!challengeGrid) return;
    
    // Sort logic: Unsolved ones first, solved ones at bottom.
    // Or just regular ordering. Let's keep data order.
    challengeGrid.innerHTML = challengesToRender.map(ch => {
      const isSolved = solvedChallenges.includes(ch.id);
      
      const categoryColors = {
        boshlangich: 'var(--accent-green)',
        kriptografiya: 'var(--accent-blue)',
        web: 'var(--accent-purple)',
        'brute-force': 'var(--accent-orange)',
        forensics: 'var(--accent-red)',
      };
      const color = categoryColors[ch.category] || 'var(--accent-green)';

      return `
        <div class="card ctf-card ${isSolved ? 'solved' : ''}" data-category="${ch.category}" data-search="${ch.title} ${ch.category}" id="${ch.id}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:var(--space-md);">
            <div>
              <span class="tag" style="background:${color}15;color:${color};border-color:${color}30;margin-bottom:var(--space-sm);">${ch.category.toUpperCase()}</span>
              <span style="font-size:0.8rem;color:var(--text-tertiary);margin-left:var(--space-sm);">${ch.difficulty}</span>
            </div>
            <div style="font-family:var(--font-mono);font-weight:700;color:${isSolved ? 'var(--accent-green)' : color};font-size:1.1rem; display:flex; align-items:center; gap:5px;">
              <span>${ch.icon || '🎯'}</span> ${ch.xp} XP
            </div>
          </div>
          
          <h3 class="card-title" style="margin-bottom:var(--space-sm);">${isSolved ? '✅ ' : '🚩 '}${ch.title}</h3>
          
          <div style="background:var(--bg-primary);border:1px solid var(--border-color);border-radius:var(--radius-md);padding:var(--space-md);margin-bottom:var(--space-md);font-family:var(--font-mono);font-size:0.85rem;white-space:pre-wrap;color:var(--text-secondary);max-height:150px;overflow-y:auto;">${escapeHtml(ch.description)}</div>
          
          ${isSolved ? `
            <div style="padding:var(--space-md);background:rgba(0,255,136,0.06);border:1px solid rgba(0,255,136,0.2);border-radius:var(--radius-md);text-align:center;">
              <span style="color:var(--accent-green);font-weight:600;">✅ Muvaffaqiyatli yechildi!</span>
            </div>
          ` : `
            <div style="display:flex;gap:var(--space-sm);margin-bottom:var(--space-sm);">
              <input type="text" class="form-input" id="flag-input-${ch.id}" placeholder="CTF{...}" style="flex:1;padding:10px 14px;font-family:var(--font-mono);font-size:0.85rem; color:var(--text-primary); background:var(--bg-tertiary);">
              <button class="btn btn-primary btn-sm" onclick="submitFlag('${ch.id}')">🚩 Topshirish</button>
            </div>
            <button class="btn btn-ghost btn-sm" onclick="showHint('${ch.id}')" style="width:100%;font-size:0.8rem;">💡 Maslahat olish (-10 XP)</button>
          `}
        </div>
      `;
    }).join('');

  }

  // ---- Submit Flag ----
  window.submitFlag = function(challengeId) {
    const input = document.getElementById(`flag-input-${challengeId}`);
    if (!input) return;

    const submittedFlag = input.value.trim().toLowerCase();
    const challenge = challenges.find(c => c.id === challengeId);

    if (!challenge) return;

    if (submittedFlag === challenge.flag.toLowerCase()) {
      solvedChallenges.push(challengeId);
      localStorage.setItem('hunteredu_ctf_solved', JSON.stringify(solvedChallenges));

      // Add Global XP
      let xp = parseInt(localStorage.getItem('hunteredu_xp') || '0');
      xp += challenge.xp;
      localStorage.setItem('hunteredu_xp', xp);

      checkCTFBadges();

      if (window.showToast) {
         window.showToast(`🎉 To'g'ri! +${challenge.xp} XP oldingiz!`);
      } else {
         alert(`🎉 To'g'ri! +${challenge.xp} XP oldingiz!`);
      }

      createConfetti();
      renderChallenges(challenges);
      updateCTFStats();
    } else {
      if(window.showToast) {
          window.showToast('❌ Bayroq noto\'g\'ri. Qayta urinib ko\'ring!');
      }
      input.style.borderColor = 'var(--accent-red)';
      setTimeout(() => input.style.borderColor = 'var(--border-color)', 1500);
    }
  };

  // ---- Show Hint ----
  window.showHint = function(challengeId) {
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge) return;

    let xp = parseInt(localStorage.getItem('hunteredu_xp') || '0');
    if (xp < 10) {
      if(window.showToast) window.showToast('Lekin sizda yetarlicha XP yo\'q (-10 kerak).');
      return;
    }

    if(confirm(`Yordam olish 10 XP ga tushadi. Rozimisiz?`)) {
        xp -= 10;
        localStorage.setItem('hunteredu_xp', xp);
        
        const modal = document.getElementById('hint-modal');
        if (modal) {
          document.getElementById('hint-title').textContent = challenge.title;
          document.getElementById('hint-text').innerHTML = escapeHtml(challenge.hint);
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
        } else {
          alert(`💡 Maslahat: ${challenge.hint}`);
        }
        if(window.showToast) window.showToast('💡 Maslahat uchun -10 XP ayrildi.');
        updateCTFStats();
    }
  };

  // ---- Custom Modal Closing ----
  window.closeModal = function(id) {
     const modal = document.getElementById(id);
     if(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
     }
  }

  // ---- Update CTF Stats ----
  function updateCTFStats() {
    const totalXPFound = challenges.reduce((sum, c) => sum + (solvedChallenges.includes(c.id) ? c.xp : 0), 0);
    const solvedCount = solvedChallenges.length;

    const statsSolved = document.getElementById('ctf-stats-solved');
    const statsPoints = document.getElementById('ctf-stats-points');
    const statsProgress = document.getElementById('ctf-stats-progress');

    if (statsSolved) statsSolved.textContent = solvedCount;
    if (statsPoints) statsPoints.textContent = parseInt(localStorage.getItem('hunteredu_xp') || 0); // show global or local? Let's show Global XP
    if (statsProgress) {
      const percentage = Math.round((solvedCount / challenges.length) * 100);
      statsProgress.style.width = percentage + '%';
    }
    
    // Update total challenges count in the dom (the 3rd stat box)
    const statBoxes = document.querySelectorAll('.ctf-stat-item .big-num');
    if(statBoxes.length >= 3) {
      statBoxes[2].textContent = challenges.length;
    }
  }
  
  if(challenges.length > 0) {
    updateCTFStats();
  }

  // ---- CTF Filter UI ----
  const ctfFilters = document.querySelectorAll('.ctf-filter');
  ctfFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      ctfFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        renderChallenges(challenges);
      } else if (filter === 'solved') {
        renderChallenges(challenges.filter(c => solvedChallenges.includes(c.id)));
      } else if (filter === 'unsolved') {
        renderChallenges(challenges.filter(c => !solvedChallenges.includes(c.id)));
      } else {
        renderChallenges(challenges.filter(c => c.category === filter));
      }
    });
  });

  // ---- CTF Badges Helper ----
  function checkCTFBadges() {
    const badges = JSON.parse(localStorage.getItem('hunteredu_badges') || '[]');

    if (solvedChallenges.length >= 1 && !badges.includes('first_flag')) {
      badges.push('first_flag');
      if(window.showToast) window.showToast('🏅 Yangi yutuq: "Birinchi Bayroq"!');
    }
    if (solvedChallenges.length >= 5 && !badges.includes('ctf_warrior')) {
      badges.push('ctf_warrior');
      if(window.showToast) window.showToast('🏅 Yangi yutuq: "CTF Jangchisi"!');
    }
    
    localStorage.setItem('hunteredu_badges', JSON.stringify(badges));
  }

  // Confetti helper
  function createConfetti() {
    const rect = { left: window.innerWidth/2, top: window.innerHeight/2, width: 0, height: 0 };
    for (let i = 0; i < 40; i++) {
        const drop = document.createElement('div');
        drop.style.position = 'fixed';
        drop.style.width = '12px';
        drop.style.height = '12px';
        drop.style.backgroundColor = ['#00ff88', '#00b4ff', '#ff9f43', '#8b5cf6', '#ff5f57'][Math.floor(Math.random() * 5)];
        drop.style.left = rect.left + 'px';
        drop.style.top = rect.top + 'px';
        drop.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        drop.style.zIndex = '100000';
        drop.style.pointerEvents = 'none';
        document.body.appendChild(drop);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = 10 + Math.random() * 15;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity - 8;
        
        let x = 0; let y = 0; let opacity = 1; let rot = 0;
        
        function animate() {
          x += dx; y += dy + 4; rot += 15; opacity -= 0.02;
          drop.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;
          drop.style.opacity = opacity;
          if (opacity > 0) requestAnimationFrame(animate);
          else drop.remove();
        }
        requestAnimationFrame(animate);
      }
  }

  function escapeHtml(text) {
    if(!text) return "";
    let str = text;
    str = str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    // Format monospaced text with backticks
    str = str.replace(/\`(.*?)\`/g, "<span style='background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-family:var(--font-mono); color:var(--accent-blue);'>$1</span>");
    return str;
  }
});
