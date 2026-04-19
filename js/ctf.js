// ========================================
// HunterEdu.uz — CTF Challenges System
// ========================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- CTF Challenges Data ----
  const challenges = [
    {
      id: 1,
      title: "Salom, xaker!",
      category: "boshlangich",
      difficulty: 1,
      points: 50,
      description: "Quyidagi Base64 kodlangan matnni dekod qiling va bayroqni toping.",
      hint: "Base64 dekoder ishlatib ko'ring. Online yoki Python'da: import base64; base64.b64decode('...')",
      challenge: "Q1RGe2Jhc2U2NF9vc29ufQ==",
      flag: "CTF{base64_oson}",
      type: "decode"
    },
    {
      id: 2,
      title: "Caesar shifri",
      category: "kriptografiya",
      difficulty: 1,
      points: 75,
      description: "Quyidagi matn Caesar shifri bilan shifrlangan (siljish = 3). Asl matnni toping va bayroqni yozing.",
      hint: "Har bir harfni 3 ta orqaga surish kerak. A->X, B->Y, C->Z, D->A...",
      challenge: "FWI{fdhvdu_vkliu}",
      flag: "CTF{caesar_shifr}",
      type: "crypto"
    },
    {
      id: 3,
      title: "HTML inspektori",
      category: "web",
      difficulty: 1,
      points: 50,
      description: "Bayroq shu sahifaning biror yerida yashiringan. Brauzerning Developer Tools (F12) ni ochib toping!",
      hint: "HTML elementlarning atributlariga qarang. 'data-flag' yoki yashirin izoh (comment) bo'lishi mumkin.",
      challenge: "<!-- Sahifani tekshiring! -->",
      flag: "CTF{html_inspector_pro}",
      type: "web"
    },
    {
      id: 4,
      title: "XOR sirli xabar",
      category: "kriptografiya",
      difficulty: 2,
      points: 100,
      description: "Quyidagi hexadecimal qiymatlar kalit=42 bilan XOR qilingan. Asl matnni tiklang.",
      hint: "Har bir byte'ni 42 bilan XOR qiling. Python: chr(0x69 ^ 42)",
      challenge: "Hex: 69 7e 6c 38 72 47 5c 53",
      flag: "CTF{xor_mast}",
      type: "crypto"
    },
    {
      id: 5,
      title: "Parolni top",
      category: "brute-force",
      difficulty: 2,
      points: 100,
      description: "Quyidagi MD5 hash berilgan. Parolni toping (maslahat: 4 xonali raqam).",
      hint: "Parol 1000 dan 9999 gacha bo'lgan raqam. hashlib.md5('xxxx'.encode()).hexdigest() ishlatib brute-force qiling.",
      challenge: "Hash: 81dc9bdb52d04dc20036dbd8313ed055",
      flag: "CTF{1234}",
      type: "hash"
    },
    {
      id: 6,
      title: "Yashirin sahifa",
      category: "web",
      difficulty: 2,
      points: 125,
      description: "Web saytda /robots.txt faylini tekshirish odatiy holat. Quyidagi robots.txt tarkibida yashirilgan sahifani toping.",
      hint: "Disallow qilingan path'larga e'tibor bering.",
      challenge: "User-agent: *\nDisallow: /admin/\nDisallow: /secret-flag-page/\nAllow: /\n\n# Bayroq: /secret-flag-page/ sahifasida",
      flag: "CTF{robots_txt_sir}",
      type: "web"
    },
    {
      id: 7,
      title: "Binary sanoq",
      category: "boshlangich",
      difficulty: 1,
      points: 50,
      description: "Quyidagi binary (ikkilik) sonlarni dekod qiling va ASCII belgilariga aylantiring.",
      hint: "Har bir 8-bitli qiymatni o'nlik songa, keyin ASCII belgiga aylantiring.",
      challenge: "01000011 01010100 01000110 01111011 01100010 01101001 01101110 01100001 01110010 01111001 01111101",
      flag: "CTF{binary}",
      type: "decode"
    },
    {
      id: 8,
      title: "SQL Injection Challenge",
      category: "web",
      difficulty: 3,
      points: 150,
      description: "Quyidagi login form SQL injection'ga zaif. To'g'ri payload'ni toping va tizimga kiring.",
      hint: "Klassik SQL injection: ' OR 1=1 -- usulini sinab ko'ring",
      challenge: "Login formasi:\nUsername: [_______]\nPassword: [_______]\n\nSQL: SELECT * FROM users WHERE username='INPUT' AND password='INPUT'\n\nBayroq: admin sifatida kirganingizda ko'rsatiladi.",
      flag: "CTF{sql_injection_101}",
      type: "sqli"
    },
    {
      id: 9,
      title: "Steganografiya",
      category: "forensics",
      difficulty: 3,
      points: 200,
      description: "Rasmning ichida yashiringan matnni toping. Maslahat: faylning oxiriga qarang.",
      hint: "Hex editorida faylning oxirgi baytlariga qarang. Yoki strings buyrug'ini ishlatib ko'ring.",
      challenge: "Rasm fayli tahlili:\n---\nFile: secret.png\nSize: 24,567 bytes\n...\nOffset 0x5FF0: 43 54 46 7B 73 74 65 67 61 6E 6F 7D\n---",
      flag: "CTF{stegano}",
      type: "forensics"
    }
  ];

  // Load solved challenges from localStorage
  let solvedChallenges = JSON.parse(localStorage.getItem('HunterEdu_ctf_solved') || '[]');

  // ---- Render Challenges ----
  const challengeGrid = document.getElementById('ctf-challenges');
  if (challengeGrid) {
    renderChallenges(challenges);
  }

  function renderChallenges(challengesToRender) {
    if (!challengeGrid) return;

    challengeGrid.innerHTML = challengesToRender.map(ch => {
      const isSolved = solvedChallenges.includes(ch.id);
      const difficultyStars = '⭐'.repeat(ch.difficulty);
      const categoryColors = {
        boshlangich: 'var(--accent-green)',
        kriptografiya: 'var(--accent-blue)',
        web: 'var(--accent-purple)',
        'brute-force': 'var(--accent-orange)',
        forensics: 'var(--accent-red)',
      };
      const color = categoryColors[ch.category] || 'var(--accent-green)';

      return `
        <div class="card ctf-card ${isSolved ? 'solved' : ''}" data-category="${ch.category}" data-search="${ch.title} ${ch.category}" id="ctf-${ch.id}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:var(--space-md);">
            <div>
              <span class="tag" style="background:${color}15;color:${color};border-color:${color}30;margin-bottom:var(--space-sm);">${ch.category.toUpperCase()}</span>
              <span style="font-size:0.8rem;color:var(--text-tertiary);margin-left:var(--space-sm);">${difficultyStars}</span>
            </div>
            <div style="font-family:var(--font-mono);font-weight:700;color:${isSolved ? 'var(--accent-green)' : color};font-size:1.1rem;">${ch.points} XP</div>
          </div>
          
          <h3 class="card-title" style="margin-bottom:var(--space-sm);">${isSolved ? '✅ ' : '🚩 '}${ch.title}</h3>
          <p class="card-desc">${ch.description}</p>
          
          <div style="background:var(--bg-primary);border:1px solid var(--border-color);border-radius:var(--radius-md);padding:var(--space-md);margin-bottom:var(--space-md);font-family:var(--font-mono);font-size:0.85rem;white-space:pre-wrap;color:var(--accent-green);max-height:150px;overflow-y:auto;">${escapeHtml(ch.challenge)}</div>
          
          ${isSolved ? `
            <div style="padding:var(--space-md);background:rgba(0,255,136,0.06);border:1px solid rgba(0,255,136,0.2);border-radius:var(--radius-md);text-align:center;">
              <span style="color:var(--accent-green);font-weight:600;">✅ Muvaffaqiyatli yechildi! +${ch.points} XP</span>
            </div>
          ` : `
            <div style="display:flex;gap:var(--space-sm);margin-bottom:var(--space-sm);">
              <input type="text" class="form-input" id="flag-input-${ch.id}" placeholder="CTF{...}" style="flex:1;padding:10px 14px;font-family:var(--font-mono);font-size:0.85rem;">
              <button class="btn btn-primary btn-sm" onclick="submitFlag(${ch.id})">🚩 Yuborish</button>
            </div>
            <button class="btn btn-ghost btn-sm" onclick="showHint(${ch.id})" style="width:100%;font-size:0.8rem;">💡 Maslahat olish (-10 XP)</button>
          `}
        </div>
      `;
    }).join('');

    // Hidden flag for challenge 3 (HTML inspector)
    const hiddenFlag = document.createElement('div');
    hiddenFlag.style.display = 'none';
    hiddenFlag.setAttribute('data-flag', 'CTF{html_inspector_pro}');
    hiddenFlag.innerHTML = '<!-- 🚩 Bayroq: CTF{html_inspector_pro} -->';
    document.body.appendChild(hiddenFlag);
  }

  // ---- Submit Flag ----
  window.submitFlag = function(challengeId) {
    const input = document.getElementById(`flag-input-${challengeId}`);
    if (!input) return;

    const submittedFlag = input.value.trim();
    const challenge = challenges.find(c => c.id === challengeId);

    if (!challenge) return;

    if (submittedFlag === challenge.flag) {
      solvedChallenges.push(challengeId);
      localStorage.setItem('HunterEdu_ctf_solved', JSON.stringify(solvedChallenges));

      // Add XP
      let xp = parseInt(localStorage.getItem('HunterEdu_xp') || '0');
      xp += challenge.points;
      localStorage.setItem('HunterEdu_xp', xp);

      // Check badge
      checkCTFBadges();

      showToast(`🎉 To'g'ri! +${challenge.points} XP oldingiz!`);
      renderChallenges(challenges);
      updateCTFStats();
    } else {
      showToast('❌ Bayroq noto\'g\'ri. Qayta urinib ko\'ring!');
      input.style.borderColor = 'var(--accent-red)';
      setTimeout(() => input.style.borderColor = '', 2000);
    }
  };

  // ---- Show Hint ----
  window.showHint = function(challengeId) {
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge) return;

    // Deduct XP for hint
    let xp = parseInt(localStorage.getItem('HunterEdu_xp') || '0');
    if (xp >= 10) {
      xp -= 10;
      localStorage.setItem('HunterEdu_xp', xp);
    }

    // Show hint modal
    const modal = document.getElementById('hint-modal');
    if (modal) {
      document.getElementById('hint-title').textContent = challenge.title;
      document.getElementById('hint-text').textContent = challenge.hint;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      alert(`💡 Maslahat: ${challenge.hint}`);
    }

    showToast('💡 Maslahat olindi (-10 XP)');
  };

  // ---- Update CTF Stats ----
  function updateCTFStats() {
    const totalPoints = challenges.reduce((sum, c) => sum + (solvedChallenges.includes(c.id) ? c.points : 0), 0);
    const solvedCount = solvedChallenges.length;

    const statsSolved = document.getElementById('ctf-stats-solved');
    const statsPoints = document.getElementById('ctf-stats-points');
    const statsProgress = document.getElementById('ctf-stats-progress');

    if (statsSolved) statsSolved.textContent = solvedCount;
    if (statsPoints) statsPoints.textContent = totalPoints;
    if (statsProgress) {
      const percentage = Math.round((solvedCount / challenges.length) * 100);
      statsProgress.style.width = percentage + '%';
    }
  }
  updateCTFStats();

  // ---- CTF Filter ----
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

  // ---- CTF Badges ----
  function checkCTFBadges() {
    const badges = JSON.parse(localStorage.getItem('HunterEdu_badges') || '[]');

    if (solvedChallenges.length >= 1 && !badges.includes('first_flag')) {
      badges.push('first_flag');
      showToast('🏅 Yangi yutuq: "Birinchi Bayroq"!');
    }
    if (solvedChallenges.length >= 5 && !badges.includes('ctf_warrior')) {
      badges.push('ctf_warrior');
      showToast('🏅 Yangi yutuq: "CTF Jangchisi"!');
    }
    if (solvedChallenges.length >= challenges.length && !badges.includes('ctf_master')) {
      badges.push('ctf_master');
      showToast('🏆 Yangi yutuq: "CTF Ustasi"! Barcha mashqlarni yechdingiz!');
    }

    localStorage.setItem('HunterEdu_badges', JSON.stringify(badges));
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
});
