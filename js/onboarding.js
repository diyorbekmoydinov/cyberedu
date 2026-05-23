/**
 * HunterEdu.uz - Onboarding Tour
 * Yangi foydalanuvchilarga platformani tanishtirish uchun
 */
document.addEventListener('DOMContentLoaded', () => {
    // Check if tour has been completed or skipped
    if (localStorage.getItem('hunteredu_tour_done')) return;
  
    // Small delay to let page fully load
    setTimeout(() => {
      initTour();
    }, 2000);
  
    function initTour() {
      // Create overlay
      const overlay = document.createElement('div');
      overlay.id = 'tour-overlay';
      overlay.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,0.7);
        z-index: 10000; display: none; backdrop-filter: blur(4px);
        transition: opacity 0.3s;
      `;
      document.body.appendChild(overlay);
  
      // Create dialog box
      const dialog = document.createElement('div');
      dialog.id = 'tour-dialog';
      dialog.style.cssText = `
        position: absolute; z-index: 10001; background: var(--bg-secondary, #0f172a);
        border: 1px solid var(--accent-green, #00ff88); border-radius: 12px;
        padding: 20px; width: 320px; box-shadow: 0 10px 40px rgba(0,0,0,0.5), 0 0 20px rgba(0,255,136,0.2);
        display: none; transition: all 0.3s ease;
      `;
      document.body.appendChild(dialog);
  
      // Tour steps based on elements that might exist on index/dashboard
      const possibleSteps = [
        {
          selector: '.nav-links a[href="courses.html"]',
          title: '📚 Kurslar',
          text: 'Bu yerdan barcha bepul kurslarimizni topishingiz mumkin. Python, Linux va boshqalar.',
          pos: 'bottom'
        },
        {
          selector: '.nav-links a[href="learning-paths.html"]',
          title: '🎓 O\'quv yo\'llari',
          text: 'Qayerdan boshlashni bilmasangiz, tayyor o\'quv yo\'llarini tanlang!',
          pos: 'bottom'
        },
        {
          selector: '#ai-toggle',
          title: '🤖 AI Mentor',
          text: 'Savollaringiz bormi? AI Mentordan istalgan vaqtda yordam so\'rashingiz mumkin.',
          pos: 'top'
        },
        {
          selector: '.nav-auth-btn',
          title: '👤 Shaxsiy Profil',
          text: 'Ro\'yxatdan o\'ting, XP yig\'ing va boshqa o\'quvchilar bilan raqobatlashing.',
          pos: 'bottom'
        }
      ];
  
      // Filter steps to only those where the element actually exists on the current page
      const steps = possibleSteps.filter(step => document.querySelector(step.selector));
  
      if (steps.length === 0) return; // Nowhere to tour
  
      let currentStep = 0;
  
      function showStep(index) {
        if (index >= steps.length) {
          endTour();
          return;
        }
  
        const step = steps[index];
        const el = document.querySelector(step.selector);
        
        if (!el) {
          showStep(index + 1); // Skip if element not found dynamically
          return;
        }
  
        // Scroll to element
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  
        setTimeout(() => {
          const rect = el.getBoundingClientRect();
          
          // Clear previous highlights
          document.querySelectorAll('.tour-highlight').forEach(e => e.classList.remove('tour-highlight'));
          
          // Highlight current element
          el.classList.add('tour-highlight');
          el.style.position = 'relative';
          el.style.zIndex = '10002'; // Above overlay
          
          // Position dialog
          dialog.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <h3 style="margin:0;font-size:1.1rem;color:var(--text-primary);">${step.title}</h3>
              <span style="font-size:0.8rem;color:var(--text-tertiary);">${index + 1} / ${steps.length}</span>
            </div>
            <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:15px;line-height:1.5;">${step.text}</p>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <button id="tour-skip" style="background:none;border:none;color:var(--text-tertiary);cursor:pointer;font-size:0.85rem;">Tugatish</button>
              <button id="tour-next" class="btn btn-primary btn-sm">${index === steps.length - 1 ? 'Tugatish' : 'Keyingi ➔'}</button>
            </div>
          `;
  
          dialog.style.display = 'block';
          overlay.style.display = 'block';
  
          // Calculate position
          let top = rect.bottom + 15 + window.scrollY;
          let left = rect.left;
          
          if (step.pos === 'top') {
            top = rect.top - dialog.offsetHeight - 15 + window.scrollY;
          }
          
          // Keep within screen
          if (left + 320 > window.innerWidth) {
            left = window.innerWidth - 340;
          }
          if (left < 10) left = 10;
          
          dialog.style.top = top + 'px';
          dialog.style.left = left + 'px';
  
          // Bind buttons
          document.getElementById('tour-next').onclick = () => showStep(index + 1);
          document.getElementById('tour-skip').onclick = endTour;
        }, 500); // Wait for scroll
      }
  
      function endTour() {
        dialog.style.display = 'none';
        overlay.style.display = 'none';
        document.querySelectorAll('.tour-highlight').forEach(e => {
          e.classList.remove('tour-highlight');
          e.style.zIndex = '';
        });
        localStorage.setItem('hunteredu_tour_done', 'true');
      }
  
      // Show start prompt instead of forcing it immediately
      const startPrompt = document.createElement('div');
      startPrompt.style.cssText = `
        position: fixed; bottom: 20px; left: 20px; background: var(--bg-secondary, #0f172a);
        border: 1px solid var(--accent-blue, #00b4ff); padding: 15px; border-radius: 12px;
        z-index: 9999; box-shadow: 0 5px 20px rgba(0,0,0,0.3); max-width: 300px;
        animation: fadeInUp 0.5s ease;
      `;
      startPrompt.innerHTML = `
        <h4 style="margin:0 0 5px 0;font-size:1rem;display:flex;align-items:center;gap:8px;">👋 Xush kelibsiz!</h4>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin:0 0 10px 0;">Platforma bilan qisqacha tanishib chiqishni xohlaysizmi?</p>
        <div style="display:flex;gap:10px;">
          <button id="tour-start-yes" class="btn btn-primary btn-sm" style="flex:1;">Albatta</button>
          <button id="tour-start-no" style="background:none;border:none;color:var(--text-tertiary);cursor:pointer;font-size:0.85rem;">Yo'q, rahmat</button>
        </div>
      `;
      document.body.appendChild(startPrompt);
  
      document.getElementById('tour-start-yes').onclick = () => {
        startPrompt.remove();
        showStep(0);
      };
      document.getElementById('tour-start-no').onclick = () => {
        startPrompt.remove();
        localStorage.setItem('hunteredu_tour_done', 'true');
      };
    }
  });
