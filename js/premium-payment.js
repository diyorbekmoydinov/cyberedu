// ============================================
// HunterEdu.uz — Premium Payment System
// To'lov modal, karta validatsiya, OTP, confetti
// ============================================

(function() {
  'use strict';

  // ---- Create Payment Modal HTML ----
  function createPaymentModal() {
    const modal = document.createElement('div');
    modal.className = 'payment-overlay';
    modal.id = 'payment-overlay';
    modal.innerHTML = `
      <div class="payment-modal">
        <!-- Processing overlay -->
        <div class="processing-overlay" id="processing-overlay">
          <div class="processing-spinner"></div>
          <div class="processing-text">
            <strong>Ma'lumotlar shifrlanmoqda...</strong>
            Iltimos, sahifani yopmang
          </div>
          <div class="processing-bar"><div class="processing-bar-fill"></div></div>
        </div>

        <!-- Close button -->
        <button class="payment-close" id="payment-close" title="Yopish">&times;</button>

        <!-- STEP 1: Card Form -->
        <div id="pay-step-card">
          <div class="payment-header">
            <span class="payment-icon">🚀</span>
            <h2>Intensiv PRO</h2>
            <div class="payment-price">499,000 <span>UZS / oy</span></div>
          </div>

          <div class="payment-security">🔒 SSL Shifrlangan xavfsiz to'lov</div>

          <!-- Card type selector -->
          <div class="card-types">
            <button class="card-type-btn active" data-type="uzcard">
              <span class="card-type-logo">💳</span> UzCard
            </button>
            <button class="card-type-btn" data-type="humo">
              <span class="card-type-logo">🏦</span> Humo
            </button>
            <button class="card-type-btn" data-type="visa">
              <span class="card-type-logo">💠</span> Visa
            </button>
            <button class="card-type-btn" data-type="mastercard">
              <span class="card-type-logo">🔶</span> Master
            </button>
          </div>

          <form class="pay-form" id="pay-form" autocomplete="off">
            <div class="pay-group">
              <label class="pay-label">💳 Karta raqami</label>
              <input class="pay-input" id="pay-card" type="text" inputmode="numeric"
                     placeholder="0000 0000 0000 0000" maxlength="19" required>
              <div class="pay-error" id="err-card">Karta raqami noto'g'ri</div>
            </div>

            <div class="pay-row">
              <div class="pay-group">
                <label class="pay-label">📅 Amal qilish</label>
                <input class="pay-input" id="pay-expiry" type="text"
                       placeholder="MM/YY" maxlength="5" required>
                <div class="pay-error" id="err-expiry">Sana noto'g'ri</div>
              </div>
              <div class="pay-group">
                <label class="pay-label">🔒 CVV</label>
                <input class="pay-input" id="pay-cvv" type="password" inputmode="numeric"
                       placeholder="•••" maxlength="3" required>
                <div class="pay-error" id="err-cvv">CVV noto'g'ri</div>
              </div>
            </div>

            <div class="pay-group">
              <label class="pay-label">👤 Karta egasi</label>
              <input class="pay-input" id="pay-name" type="text"
                     placeholder="ABDULLAYEV JASUR" style="letter-spacing:1px; text-transform:uppercase;" required>
            </div>

            <button type="submit" class="pay-submit" id="pay-submit">
              🔐 To'lov qilish — 499,000 UZS
            </button>
          </form>

          <div class="payment-logos">
            <span>PAYME</span>
            <span style="color:#00a1e9;">CLICK</span>
            <span style="color:#ff9900;">UZCARD</span>
            <span style="color:#6772e5;">VISA</span>
          </div>
        </div>

        <!-- STEP 2: OTP Verification -->
        <div class="otp-section" id="pay-step-otp">
          <div class="payment-header">
            <span class="payment-icon">📱</span>
            <h2>SMS Tasdiqlash</h2>
          </div>
          <p class="otp-phone">Kod yuborildi: <strong>+998 ** *** <span id="otp-last-digits">45</span></strong></p>

          <div class="otp-inputs" id="otp-inputs">
            <input class="otp-input" type="text" inputmode="numeric" maxlength="1" data-idx="0">
            <input class="otp-input" type="text" inputmode="numeric" maxlength="1" data-idx="1">
            <input class="otp-input" type="text" inputmode="numeric" maxlength="1" data-idx="2">
            <input class="otp-input" type="text" inputmode="numeric" maxlength="1" data-idx="3">
            <input class="otp-input" type="text" inputmode="numeric" maxlength="1" data-idx="4">
            <input class="otp-input" type="text" inputmode="numeric" maxlength="1" data-idx="5">
          </div>

          <div class="otp-timer">Qayta yuborish: <strong id="otp-countdown">60</strong> soniya</div>
          <button class="otp-resend" id="otp-resend" disabled>Kodni qayta yuborish</button>

          <button class="pay-submit" id="otp-verify" style="margin-top:20px;">
            ✅ Tasdiqlash
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    // Success overlay
    const success = document.createElement('div');
    success.className = 'success-overlay';
    success.id = 'success-overlay';
    success.style.display = 'none'; // Ensure hidden if css is missing
    success.innerHTML = `
      <div class="success-check">
        <svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <div class="success-text">
        <h2>To'lov muvaffaqiyatli amalga oshirildi! 🎉</h2>
        <p>Premium faollashtirildi. Endi yopiq guruhimizga qo'shilishingiz mumkin.</p>
        
        <a href="https://t.me/CyberEduUz_YopiqGuruh" target="_blank" class="pay-submit" style="display:flex; justify-content:center; align-items:center; margin-top:20px; background:#0088cc; color:#fff; text-decoration:none;">
          <span style="font-size:1.2rem; margin-right:8px;">✈️</span> Telegram Gruppaga Qo'shilish
        </a>
        
        <button onclick="window.location.href='intensiv-pro.html'" class="pay-submit" style="margin-top:15px; background:transparent; border:1px solid #00e5ff; color:#00e5ff;">
          Intensiv PRO Panelga o'tish ➡️
        </button>
      </div>
    `;
    document.body.appendChild(success);
  }

  // ---- Luhn Algorithm (Card Validation) ----
  function luhnCheck(num) {
    const digits = num.replace(/\s/g, '');
    if (digits.length < 13 || digits.length > 19) return false;
    let sum = 0;
    let isEven = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits[i], 10);
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      isEven = !isEven;
    }
    return sum % 10 === 0;
  }

  // ---- Format Card Number ----
  function formatCardNumber(value) {
    const v = value.replace(/\D/g, '').substring(0, 16);
    const parts = [];
    for (let i = 0; i < v.length; i += 4) {
      parts.push(v.substring(i, i + 4));
    }
    return parts.join(' ');
  }

  // ---- Format Expiry ----
  function formatExpiry(value) {
    const v = value.replace(/\D/g, '').substring(0, 4);
    if (v.length >= 2) return v.substring(0, 2) + '/' + v.substring(2);
    return v;
  }

  // ---- Validate Expiry ----
  function validateExpiry(val) {
    const parts = val.split('/');
    if (parts.length !== 2) return false;
    const month = parseInt(parts[0], 10);
    const year = parseInt('20' + parts[1], 10);
    if (month < 1 || month > 12) return false;
    const now = new Date();
    const expDate = new Date(year, month);
    return expDate > now;
  }

  // ---- Confetti Effect ----
  function launchConfetti() {
    const colors = ['#ffd700', '#00ff88', '#00b4ff', '#ff4b4b', '#8b5cf6', '#ff9900'];
    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = (Math.random() * 8 + 5) + 'px';
      piece.style.height = (Math.random() * 8 + 5) + 'px';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
      piece.style.animationDelay = (Math.random() * 0.5) + 's';
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 4000);
    }
  }

  // ---- Initialize Modal and Events ----
  function initModal() {
    if (document.getElementById('payment-overlay')) return;
    
    createPaymentModal();

    const overlay = document.getElementById('payment-overlay');
    const closeBtn = document.getElementById('payment-close');
    const form = document.getElementById('pay-form');
    const cardInput = document.getElementById('pay-card');
    const expiryInput = document.getElementById('pay-expiry');
    const cvvInput = document.getElementById('pay-cvv');
    const cardTypeBtns = document.querySelectorAll('.card-type-btn');
    const processingEl = document.getElementById('processing-overlay');
    const stepCard = document.getElementById('pay-step-card');
    const stepOtp = document.getElementById('pay-step-otp');
    const otpVerifyBtn = document.getElementById('otp-verify');
    const otpInputs = document.querySelectorAll('.otp-input');
    const successOverlay = document.getElementById('success-overlay');

    // Card number formatting
    cardInput.addEventListener('input', function() {
      this.value = formatCardNumber(this.value);
      const raw = this.value.replace(/\s/g, '');
      if (raw.length === 16) {
        this.classList.toggle('valid', luhnCheck(raw));
        this.classList.toggle('error', !luhnCheck(raw));
        document.getElementById('err-card').classList.toggle('show', !luhnCheck(raw));
      } else {
        this.classList.remove('valid', 'error');
        document.getElementById('err-card').classList.remove('show');
      }
    });

    // Expiry formatting
    expiryInput.addEventListener('input', function() {
      this.value = formatExpiry(this.value);
      if (this.value.length === 5) {
        const valid = validateExpiry(this.value);
        this.classList.toggle('valid', valid);
        this.classList.toggle('error', !valid);
        document.getElementById('err-expiry').classList.toggle('show', !valid);
      } else {
        this.classList.remove('valid', 'error');
        document.getElementById('err-expiry').classList.remove('show');
      }
    });

    // CVV
    cvvInput.addEventListener('input', function() {
      this.value = this.value.replace(/\D/g, '').substring(0, 3);
      if (this.value.length === 3) {
        this.classList.add('valid');
        this.classList.remove('error');
      } else {
        this.classList.remove('valid');
      }
    });

    // Card type selection
    cardTypeBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        cardTypeBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
      });
    });

    // Close modal
    closeBtn.addEventListener('click', () => closePaymentModal());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closePaymentModal();
    });

    // Form submit -> Processing -> OTP
    form.addEventListener('submit', async function(e) {
      e.preventDefault();

      const token = localStorage.getItem('hunteredu_access_token');
      if (!token) {
        if(typeof showToast === 'function') showToast('Iltimos, avval saytga kiring!');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
      }

      const cardRaw = cardInput.value.replace(/\s/g, '');
      let hasError = false;

      // Validate card
      if (cardRaw.length !== 16 || !luhnCheck(cardRaw)) {
        cardInput.classList.add('error');
        document.getElementById('err-card').classList.add('show');
        hasError = true;
      }
      // Validate expiry
      if (!validateExpiry(expiryInput.value)) {
        expiryInput.classList.add('error');
        document.getElementById('err-expiry').classList.add('show');
        hasError = true;
      }
      // Validate CVV
      if (cvvInput.value.length !== 3) {
        cvvInput.classList.add('error');
        document.getElementById('err-cvv').classList.add('show');
        hasError = true;
      }

      if (hasError) return;

      // Show processing
      processingEl.classList.add('active');

      // Call backend to create mock order
      try {
        const res = await fetch('http://127.0.0.1:8000/api/create-order', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
          },
          body: JSON.stringify({
            course_name: document.querySelector('.payment-price').innerHTML.includes('990') ? 'VIP_Plan' : 'PRO_Plan',
            amount: document.querySelector('.payment-price').innerHTML.includes('990') ? 990000 : 499000
          })
        });

        const data = await res.json();
        
        if (!res.ok) {
           throw new Error(data.detail || 'Xatolik');
        }

        window.currentPaymentOrderId = data.order_id; // Save for OTP step

        // Proceed to OTP
        setTimeout(() => {
          processingEl.classList.remove('active');
          stepCard.style.display = 'none';
          stepOtp.classList.add('active');

          // Random last 2 digits
          const lastDigits = cardRaw.substring(14, 16);
          document.getElementById('otp-last-digits').textContent = lastDigits;

          // Focus first OTP input
          otpInputs[0].focus();

          // Start countdown
          startOtpCountdown();
        }, 1500);

      } catch (err) {
        console.error(err);
        processingEl.classList.remove('active');
        if(typeof showToast === 'function') showToast('Server xatosi: ' + err.message);
      }
    });

    // OTP input handling
    otpInputs.forEach((input, idx) => {
      input.addEventListener('input', function() {
        this.value = this.value.replace(/\D/g, '').substring(0, 1);
        if (this.value && idx < otpInputs.length - 1) {
          otpInputs[idx + 1].focus();
        }
      });
      input.addEventListener('keydown', function(e) {
        if (e.key === 'Backspace' && !this.value && idx > 0) {
          otpInputs[idx - 1].focus();
        }
      });
    });

    // OTP verify
    otpVerifyBtn.addEventListener('click', async function() {
      let code = '';
      otpInputs.forEach(inp => code += inp.value);

      if (code.length !== 6) {
        otpInputs.forEach(inp => inp.classList.add('error'));
        setTimeout(() => otpInputs.forEach(inp => inp.classList.remove('error')), 1000);
        return;
      }

      this.disabled = true;
      this.textContent = 'Tasdiqlanmoqda...';

      // Always accept any 6-digit code for demo
      try {
        const token = localStorage.getItem('hunteredu_access_token');
        const res = await fetch('http://127.0.0.1:8000/api/payment-webhook', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
          },
          body: JSON.stringify({
            order_id: window.currentPaymentOrderId || 'demo-order',
            status: 'success'
          })
        });

        const data = await res.json();
        
        if (!res.ok) {
           throw new Error(data.detail || 'Xatolik');
        }
        
        if(typeof showToast === 'function') showToast(data.message || 'Muvaffaqiyatli!');
        activatePremium();

      } catch (err) {
        console.error(err);
        if(typeof showToast === 'function') showToast('Server xatosi: ' + err.message);
        this.disabled = false;
        this.textContent = '✅ Tasdiqlash';
      }
    });
  }

  // ---- OTP Countdown ----
  function startOtpCountdown() {
    let seconds = 60;
    const countdownEl = document.getElementById('otp-countdown');
    const resendBtn = document.getElementById('otp-resend');

    const interval = setInterval(() => {
      seconds--;
      countdownEl.textContent = seconds;
      if (seconds <= 0) {
        clearInterval(interval);
        resendBtn.disabled = false;
        countdownEl.textContent = '0';
      }
    }, 1000);

    resendBtn.addEventListener('click', function() {
      seconds = 60;
      this.disabled = true;
      if (typeof showToast === 'function') showToast('📱 Yangi kod yuborildi!');
    });
  }

  // ---- Activate Premium ----
  function activatePremium() {
    // Close payment modal
    document.getElementById('payment-overlay').classList.remove('active');

    // Show success
    const successOverlay = document.getElementById('success-overlay');
    successOverlay.style.display = 'flex';
    successOverlay.classList.add('active');
    launchConfetti();

    // Save premium status
    const now = new Date();
    const expires = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 days

    localStorage.setItem('hunteredu_premium', 'true');
    localStorage.setItem('hunteredu_premium_plan', 'intensiv_pro');
    localStorage.setItem('hunteredu_premium_date', now.toISOString());
    localStorage.setItem('hunteredu_premium_expires', expires.toISOString());

    // Update user session if exists
    const session = localStorage.getItem('hunteredu_current_user');
    if (session) {
      const user = JSON.parse(session);
      user.is_premium = true;
      user.premium_plan = 'intensiv_pro';
      localStorage.setItem('hunteredu_current_user', JSON.stringify(user));
    }

    // Play success sound if available
    if (typeof playSuccessSound === 'function') playSuccessSound();

    // Removed auto redirect so user can click Telegram link
    // setTimeout(() => {
    //   window.location.href = 'intensiv-pro.html';
    // }, 3500);
  }

  // ---- Open/Close Modal ----
  window.openPaymentModal = function(plan) {
    initModal();
    
    const overlay = document.getElementById('payment-overlay');
    if (!overlay) return;

    // Reset state
    const stepCard = document.getElementById('pay-step-card');
    const stepOtp = document.getElementById('pay-step-otp');
    const processing = document.getElementById('processing-overlay');

    stepCard.style.display = '';
    stepOtp.classList.remove('active');
    processing.classList.remove('active');

    // Clear inputs
    document.querySelectorAll('.pay-input').forEach(inp => {
      inp.value = '';
      inp.classList.remove('valid', 'error');
    });
    document.querySelectorAll('.otp-input').forEach(inp => inp.value = '');
    document.querySelectorAll('.pay-error').forEach(e => e.classList.remove('show'));

    // Update price for different plans
    if (plan === 'VIP') {
      document.querySelector('.payment-price').innerHTML = '990,000 <span>UZS / oy</span>';
      document.querySelector('.pay-submit').textContent = '🔐 To\'lov qilish — 990,000 UZS';
    } else {
      document.querySelector('.payment-price').innerHTML = '499,000 <span>UZS / oy</span>';
      document.querySelector('.pay-submit').textContent = '🔐 To\'lov qilish — 499,000 UZS';
    }

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function closePaymentModal() {
    const overlay = document.getElementById('payment-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // ---- Check if already premium ----
  window.isPremiumUser = function() {
    const premium = localStorage.getItem('hunteredu_premium');
    const expires = localStorage.getItem('hunteredu_premium_expires');

    if (premium !== 'true') return false;
    if (expires) {
      const expDate = new Date(expires);
      if (expDate < new Date()) {
        localStorage.removeItem('hunteredu_premium');
        return false;
      }
    }
    return true;
  };

  // No longer call init() on load, modal created on demand
  // just check if user is premium
})();
