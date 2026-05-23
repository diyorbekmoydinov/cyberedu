// ============================================
// HunterEdu.uz — Premium Content Guard
// Kontent qulflash/ochish tizimi
// ============================================

(function() {
  'use strict';

  // ---- Check Premium Status ----
  function isPremium() {
    const premium = localStorage.getItem('hunteredu_premium');
    const expires = localStorage.getItem('hunteredu_premium_expires');
    if (premium !== 'true') return false;
    if (expires && new Date(expires) < new Date()) {
      localStorage.removeItem('hunteredu_premium');
      localStorage.removeItem('hunteredu_premium_plan');
      return false;
    }
    return true;
  }

  // ---- Lock Premium Elements ----
  function lockPremiumContent() {
    if (isPremium()) return; // Don't lock for premium users

    document.querySelectorAll('[data-premium="true"]').forEach(el => {
      el.classList.add('premium-lock-overlay');

      // Create lock badge if not exists
      if (!el.querySelector('.premium-lock-badge')) {
        const badge = document.createElement('div');
        badge.className = 'premium-lock-badge';
        badge.innerHTML = `
          <div class="premium-lock-badge-inner">
            <span class="lock-icon">🔒</span>
            <h4>Premium Kontent</h4>
            <p>Bu dars faqat Intensiv PRO foydalanuvchilari uchun</p>
            <button class="btn-unlock" onclick="openPaymentModal('PRO')">
              🚀 Xarid qilish
            </button>
          </div>
        `;
        el.style.position = 'relative';
        el.appendChild(badge);
      }
    });
  }

  // ---- Unlock All Content ----
  function unlockAllContent() {
    document.querySelectorAll('.premium-lock-overlay').forEach(el => {
      el.classList.remove('premium-lock-overlay');
      const badge = el.querySelector('.premium-lock-badge');
      if (badge) badge.remove();
    });
  }

  // ---- Update Navbar for Premium ----
  function updateNavbarPremium() {
    const authBtn = document.querySelector('.nav-auth-btn');

    if (isPremium() && authBtn) {
      // Add crown badge
      if (!document.querySelector('.nav-premium-badge')) {
        const badge = document.createElement('span');
        badge.className = 'nav-premium-badge';
        badge.innerHTML = '👑 PRO';
        authBtn.parentElement.insertBefore(badge, authBtn);
      }

      // Change auth button
      const user = JSON.parse(localStorage.getItem('hunteredu_current_user') || 'null');
      if (user) {
        authBtn.textContent = '👑 PRO Panel';
        authBtn.href = 'intensiv-pro.html';
      }
    }
  }

  // ---- Show Paywall ----
  window.showPaywall = function(featureName) {
    if (isPremium()) return false; // Already premium

    // Create paywall overlay
    const paywall = document.createElement('div');
    paywall.className = 'payment-overlay active';
    paywall.id = 'paywall-temp';
    paywall.style.zIndex = '9999';
    paywall.innerHTML = `
      <div class="payment-modal" style="max-width:420px; text-align:center; transform:translateY(0) scale(1);">
        <button class="payment-close" onclick="document.getElementById('paywall-temp').remove()">&times;</button>
        <div style="font-size:4rem; margin-bottom:16px;">🔒</div>
        <h2 style="margin-bottom:12px;">Premium Talab Qilinadi</h2>
        <p style="color:var(--text-secondary); margin-bottom:8px; font-size:0.9rem;">
          <strong>"${featureName || 'Bu xususiyat'}"</strong> faqat Intensiv PRO foydalanuvchilari uchun mavjud.
        </p>
        <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.06); border-radius:14px; padding:16px; margin:20px 0; text-align:left;">
          <div style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:8px;">PRO'ga o'tish bilan olasiz:</div>
          <div style="font-size:0.82rem; color:var(--text-tertiary); line-height:2;">
            ✅ 15 ta premium kurs<br>
            ✅ Virtual Hacking Lab<br>
            ✅ Portfolio Builder va CV<br>
            ✅ Mentor bilan 1:1 suhbat<br>
            ✅ Professional sertifikatlar<br>
            ✅ Code Review tizimi
          </div>
        </div>
        <button class="pay-submit" onclick="document.getElementById('paywall-temp').remove(); openPaymentModal('PRO');">
          🚀 Intensiv PRO — 499,000 UZS/oy
        </button>
        <p style="font-size:0.72rem; color:var(--text-tertiary); margin-top:12px;">30 kunlik pul qaytarish kafolati</p>
      </div>
    `;
    document.body.appendChild(paywall);
    return true; // Blocked
  };

  // ---- Get Premium Info ----
  window.getPremiumInfo = function() {
    return {
      isPremium: isPremium(),
      plan: localStorage.getItem('hunteredu_premium_plan') || null,
      purchaseDate: localStorage.getItem('hunteredu_premium_date') || null,
      expiresDate: localStorage.getItem('hunteredu_premium_expires') || null,
      daysLeft: function() {
        const exp = localStorage.getItem('hunteredu_premium_expires');
        if (!exp) return 0;
        const diff = new Date(exp) - new Date();
        return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
      }()
    };
  };

  // ---- Init ----
  function init() {
    lockPremiumContent();
    updateNavbarPremium();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
