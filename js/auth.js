// ========================================
// HunterEdu.uz — Authentication System (Backend Integration)
// ========================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Auth Tab Switching ----
  const authTabs = document.querySelectorAll('.auth-tab');
  const authForms = document.querySelectorAll('.auth-form');

  authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      authTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      authForms.forEach(form => {
        form.classList.remove('active');
        if (form.id === target) {
          form.classList.add('active');
        }
      });
    });
  });

  // ---- Registration ----
  const registerForm = document.getElementById('register-form');
  registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('reg-name')?.value.trim();
    const email = document.getElementById('reg-email')?.value.trim();
    const password = document.getElementById('reg-password')?.value;
    const confirmPassword = document.getElementById('reg-confirm-password')?.value;
    const btn = registerForm.querySelector('button[type="submit"]');

    if (!name || !email || !password || !confirmPassword) {
      showToast('Barcha maydonlarni to\'ldiring!');
      return;
    }

    if (password.length < 6) {
      showToast('Parol kamida 6 belgidan iborat bo\'lishi kerak!');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Parollar mos kelmaydi!');
      return;
    }

    btn.disabled = true;
    btn.innerHTML = 'Kuting... ⏳';

    try {
      // Backend request
      const res = await fetch('http://127.0.0.1:8000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: name, email: email, password: password })
      });

      const data = await res.json();

      if (!res.ok) {
        showToast(data.detail || 'Xatolik yuz berdi!');
        btn.disabled = false;
        btn.innerHTML = 'Ro\'yxatdan o\'tish';
        return;
      }

      showToast('Muvaffaqiyatli ro\'yxatdan o\'tdingiz! 🎉 Hozir kirish sahifasiga o\'tamiz.');
      if (typeof playSuccessSound === 'function') playSuccessSound();

      // Automatically switch to login tab
      setTimeout(() => {
        document.querySelector('[data-tab="login-form"]').click();
        document.getElementById('login-email').value = email;
        btn.disabled = false;
        btn.innerHTML = 'Ro\'yxatdan o\'tish';
      }, 2000);

    } catch (err) {
      showToast('Server bilan bog\'lanishda xatolik!');
      btn.disabled = false;
      btn.innerHTML = 'Ro\'yxatdan o\'tish';
    }
  });

  // ---- Login ----
  const loginForm = document.getElementById('login-form');
  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('login-email')?.value.trim();
    const password = document.getElementById('login-password')?.value;
    const btn = loginForm.querySelector('button[type="submit"]');

    if (!email || !password) {
      showToast('Email va parolni kiriting!');
      return;
    }

    btn.disabled = true;
    btn.innerHTML = 'Kuting... ⏳';

    try {
      // Form URL encoded data for OAuth2
      const formData = new URLSearchParams();
      formData.append('username', email); // Username is typically used in OAuth, here we pass email or username. Wait, our backend expects username! Let's pass email as username in form data for now since we login with email... Wait! The backend checks models.User.username == form_data.username. We need to allow login by username or email. Let's fix backend to check email or username. Actually, the user typed email in the form? The form might just say "Login/Email".
      
      const res = await fetch('http://127.0.0.1:8000/api/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ username: email, password: password })
      });

      const data = await res.json();

      if (!res.ok) {
        showToast(data.detail || 'Email yoki parol noto\'g\'ri!');
        btn.disabled = false;
        btn.innerHTML = 'Tizimga kirish';
        return;
      }

      localStorage.setItem('HunterEdu_token', data.access_token);
      
      // Fetch user profile
      const userRes = await fetch('http://127.0.0.1:8000/api/users/me', {
        headers: { 'Authorization': `Bearer ${data.access_token}` }
      });
      const userData = await userRes.json();
      
      const session = {
        name: userData.username,
        email: userData.email,
        xp: userData.xp,
        level: userData.level,
        is_premium: userData.is_premium,
        avatar: userData.username.charAt(0).toUpperCase()
      };
      
      localStorage.setItem('HunterEdu_session', JSON.stringify(session));

      showToast('Xush kelibsiz, ' + session.name + '! 👋');
      if (typeof playSuccessSound === 'function') playSuccessSound();

      setTimeout(() => {
        window.location.href = 'profile.html';
      }, 1500);

    } catch (err) {
      showToast('Server bilan bog\'lanishda xatolik!');
      btn.disabled = false;
      btn.innerHTML = 'Tizimga kirish';
    }
  });

  // ---- Update Nav Auth State ----
  updateAuthUI();

  // ---- Password Toggle ----
  document.querySelectorAll('.password-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const input = toggle.previousElementSibling;
      if (input.type === 'password') {
        input.type = 'text';
        toggle.textContent = '🙈';
      } else {
        input.type = 'password';
        toggle.textContent = '👁️';
      }
    });
  });
});

// ---- Auth Helper Functions ----
function isLoggedIn() {
  return !!localStorage.getItem('HunterEdu_token');
}

function getCurrentUser() {
  const session = localStorage.getItem('HunterEdu_session');
  return session ? JSON.parse(session) : null;
}

function logout() {
  localStorage.removeItem('HunterEdu_session');
  localStorage.removeItem('HunterEdu_token');
  showToast('Tizimdan chiqdingiz');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
}

function updateAuthUI() {
  const user = getCurrentUser();
  const authBtn = document.querySelector('.nav-auth-btn');
  const profileLink = document.querySelector('.nav-profile-link');

  if (user && authBtn) {
    authBtn.textContent = user.name;
    authBtn.href = 'profile.html';
    authBtn.classList.add('logged-in');
  }

  // Update profile page if on profile
  if (user && document.querySelector('.profile-name')) {
    document.querySelector('.profile-name').textContent = user.name;
    document.querySelector('.profile-email').textContent = user.email;
    document.querySelector('.profile-avatar-letter').textContent = user.avatar;
  }
}
