/**
 * HunterEdu.uz - Theme Toggle (Dark/Light mode)
 */
(function initThemeToggle() {
    const savedTheme = localStorage.getItem('hunteredu_theme') || 'dark';
    
    // Set initial theme
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    }
  
    // Find nav actions container
    const navActions = document.querySelector('.nav-actions');
    if (!navActions) {
        // If DOM not ready, try again when it is
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initThemeToggle);
        }
        return;
    }
  
    // Create toggle button
    const themeBtn = document.createElement('button');
    themeBtn.className = 'btn btn-ghost btn-sm theme-toggle-btn';
    themeBtn.setAttribute('aria-label', 'Toggle theme');
    themeBtn.style.cssText = 'padding:6px; font-size:1.1rem; border-radius:50%; margin-right:8px;';
    
    // Set icon based on current theme
    themeBtn.innerHTML = savedTheme === 'light' ? '🌙' : '☀️';
    
    // Insert before auth button or toggle
    const authBtn = navActions.querySelector('.nav-auth-btn') || navActions.querySelector('.nav-toggle');
    if (authBtn) {
        navActions.insertBefore(themeBtn, authBtn);
    } else {
        navActions.appendChild(themeBtn);
    }
  
    // Toggle logic
    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('hunteredu_theme', newTheme);
        
        // Update icon
        themeBtn.innerHTML = newTheme === 'light' ? '🌙' : '☀️';
        
        // Slight animation
        themeBtn.style.transform = 'rotate(360deg) scale(0.8)';
        setTimeout(() => {
            themeBtn.style.transform = 'rotate(0deg) scale(1)';
        }, 200);
    });
})();
