// ========================================
// HunterEdu.uz — Authentication System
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
  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('reg-name')?.value.trim();
    const email = document.getElementById('reg-email')?.value.trim();
    const password = document.getElementById('reg-password')?.value;
    const confirmPassword = document.getElementById('reg-confirm-password')?.value;

    // Validation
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

    // Save user
    const users = JSON.parse(localStorage.getItem('HunterEdu_users') || '[]');
    const exists = users.find(u => u.email === email);

    if (exists) {
      showToast('Bu email allaqachon ro\'yxatdan o\'tgan!');
      return;
    }

    const user = {
      id: Date.now(),
      name,
      email,
      password: btoa(password), // Simple encoding (not for production!)
      avatar: name.charAt(0).toUpperCase(),
      joinDate: new Date().toISOString(),
      coursesCompleted: 0,
      forumPosts: 0,
      rating: 0
    };

    users.push(user);
    localStorage.setItem('HunterEdu_users', JSON.stringify(users));

    // Auto-login
    const session = { ...user };
    delete session.password;
    localStorage.setItem('HunterEdu_session', JSON.stringify(session));

    showToast('Muvaffaqiyatli ro\'yxatdan o\'tdingiz! 🎉');
    if (typeof playSuccessSound === 'function') playSuccessSound();

    setTimeout(() => {
      // Try fullscreen on first entry
      try { document.documentElement.requestFullscreen().catch(() => {}); } catch(e) {}
      window.location.href = 'profile.html';
    }, 1500);
  });

  // ---- Login ----
  const loginForm = document.getElementById('login-form');
  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('login-email')?.value.trim();
    const password = document.getElementById('login-password')?.value;

    if (!email || !password) {
      showToast('Email va parolni kiriting!');
      return;
    }

    const users = JSON.parse(localStorage.getItem('HunterEdu_users') || '[]');
    const user = users.find(u => u.email === email && atob(u.password) === password);

    if (!user) {
      showToast('Email yoki parol noto\'g\'ri!');
      return;
    }

    const session = { ...user };
    delete session.password;
    localStorage.setItem('HunterEdu_session', JSON.stringify(session));

    showToast('Xush kelibsiz, ' + user.name + '! 👋');
    if (typeof playSuccessSound === 'function') playSuccessSound();

    setTimeout(() => {
      // Try fullscreen on login entry
      try { document.documentElement.requestFullscreen().catch(() => {}); } catch(e) {}
      window.location.href = 'profile.html';
    }, 1500);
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
  return !!localStorage.getItem('HunterEdu_session');
}

function getCurrentUser() {
  const session = localStorage.getItem('HunterEdu_session');
  return session ? JSON.parse(session) : null;
}

function logout() {
  localStorage.removeItem('HunterEdu_session');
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
    document.querySelector('.profile-join-date').textContent = new Date(user.joinDate).toLocaleDateString('uz-UZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
