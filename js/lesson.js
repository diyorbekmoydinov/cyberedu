/**
 * Lesson Platform Core Logic
 * Handles dynamic rendering of course content, sidebar navigation, and gamification points
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Determine Course and Chapter from URL
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get('course') || 'python';
  const courseData = lessonData[courseId];
  let currentChapterId = urlParams.get('chapter') || (courseData && courseData.chapters[0] ? courseData.chapters[0].id : 'ch1');
  
  // Track course visits (once per session per course)
  const visitSessionKey = 'hunteredu_visited_' + courseId;
  if (!sessionStorage.getItem(visitSessionKey)) {
    sessionStorage.setItem(visitSessionKey, '1');
    const visitCountKey = 'hunteredu_views_' + courseId;
    let views = parseInt(localStorage.getItem(visitCountKey) || '0');
    views++;
    localStorage.setItem(visitCountKey, views);
  }
  if (!courseData) {
    document.getElementById('lesson-body').innerHTML = '<p>Kechirasiz, bunday darslik topilmadi.</p>';
    document.getElementById('course-name-display').innerText = 'Xatolik';
    return;
  }
  
  // Set Course Title
  document.getElementById('course-name-display').innerText = courseData.title;
  
  // Dynamically set editor aesthetics based on course
  const editorTitle = document.getElementById('editor-title');
  const codeEditor = document.getElementById('code-editor');
  
  if (editorTitle && codeEditor) {
      if (courseId === 'python') {
          editorTitle.innerText = "📝 script.py";
          codeEditor.placeholder = "# Bu yerda Python kodi...\n\nprint('Salom!')\n";
      } else if (courseId === 'javascript') {
          editorTitle.innerText = "⚡ app.js";
          codeEditor.placeholder = "// JS yozib natijani ko'ring...\n\nconsole.log('Salom JS!');\n";
      } else if (courseId === 'cpp') {
          editorTitle.innerText = "⚙️ main.cpp";
          codeEditor.placeholder = "// C++ muhiti\n\n#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << \"Salom!\" << endl;\n  return 0;\n}";
      } else if (courseId === 'web') {
          editorTitle.innerText = "🌐 index.html";
          codeEditor.placeholder = "<!-- Web muhiti (Live Preview) -->\n\n<h1>Salom!</h1>";
      } else if (courseId === 'kriptografiya') {
          editorTitle.innerText = "📝 crypto.py";
          codeEditor.placeholder = "# Kriptografiya kodi...\n\nimport hashlib\nprint(hashlib.md5(b'xaker').hexdigest())";
      } else if (courseId === 'django') {
          editorTitle.innerText = "🐍 manage.py";
          codeEditor.placeholder = "# Django boshqaruv muhiti\n\nimport django\nprint('Django Version:', django.get_version())";
      } else if (courseId === 'linuxserver') {
          editorTitle.innerText = "🖥️ admin@ubuntu: ~";
          codeEditor.placeholder = "# Ubuntu Server buyrug'i (masalan: systemctl status nginx)\n\nwhoami";
      } else if (courseId === 'java') {
          editorTitle.innerText = "☕ Main.java";
          codeEditor.placeholder = "// Java OOP muhiti\n\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Salom!\");\n  }\n}";
      } else if (courseId === 'golang') {
          editorTitle.innerText = "🐹 main.go";
          codeEditor.placeholder = "// Go Backend muhiti\n\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n  fmt.Println(\"Salom Go!\")\n}";
      } else {
          editorTitle.innerText = "🖥️ root@kali: ~";
          codeEditor.placeholder = "# Terminal buyrug'i (masalan: ls)\n\npwd";
      }
  }
  
  // Setup User Progress in LocalStorage
  const progressKey = `hunteredu_progress_${courseId}`;
  let userProgress = JSON.parse(localStorage.getItem(progressKey)) || {};
  
  // Elements
  const chapterListUI = document.getElementById('chapter-list-ui');
  const lessonTitle = document.getElementById('lesson-title');
  const lessonDuration = document.getElementById('lesson-duration');
  const lessonXp = document.getElementById('lesson-xp');
  const lessonBody = document.getElementById('lesson-body');
  const finishBtn = document.getElementById('finish-btn');
  const finishXpSpan = document.getElementById('finish-xp');
  
  // Sidebar Toggling for Mobile
  const sidebar = document.getElementById('lesson-sidebar');
  const toggleBtn = document.getElementById('toggle-sidebar');
  
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // 2. Render Sidebar Navigation
  function renderSidebar() {
    chapterListUI.innerHTML = '';
    
    courseData.chapters.forEach((chapter, index) => {
      const isCompleted = userProgress[chapter.id];
      const li = document.createElement('li');
      li.className = `chapter-item ${chapter.id === currentChapterId ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
      
      li.innerHTML = `
        <span class="chapter-check">✅</span>
        <span class="chapter-name">${chapter.title}</span>
      `;
      
      li.addEventListener('click', () => {
        // Change Chapter
        currentChapterId = chapter.id;
        // Update URL without reload
        const newUrl = new URL(window.location);
        newUrl.searchParams.set('chapter', chapter.id);
        window.history.pushState({}, '', newUrl);
        
        // Hide sidebar on mobile after click
        if(window.innerWidth <= 1024) {
          sidebar.classList.remove('open');
        }
        
        loadChapter();
        renderSidebar();
        
        // Scroll to top safely
        window.scrollTo({top: 0, behavior: 'smooth'});
      });
      
      chapterListUI.appendChild(li);
    });
  }

  // 3. Load Chapter Content
  function loadChapter() {
    const chapter = courseData.chapters.find(c => c.id === currentChapterId);
    if (!chapter) return;
    
    // Animate content change
    const wrapper = document.getElementById('lesson-content-wrapper');
    wrapper.style.opacity = '0';
    wrapper.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
      lessonTitle.innerText = chapter.title;
      lessonDuration.innerText = `⏱️ ${chapter.duration}`;
      lessonXp.innerText = `🏆 ${chapter.xp} XP`;
      lessonBody.innerHTML = chapter.content;
      finishXpSpan.innerText = chapter.xp;
      
      // Check if already completed
      if (userProgress[chapter.id]) {
        finishBtn.innerHTML = `Avval tugatgansiz ✅`;
        finishBtn.classList.replace('btn-primary', 'btn-secondary');
        finishBtn.style.cursor = 'default';
        finishBtn.disabled = true;
      } else {
        finishBtn.innerHTML = `Tugatdim (+<span id="finish-xp">${chapter.xp}</span> XP) ✅`;
        finishBtn.classList.replace('btn-secondary', 'btn-primary');
        finishBtn.style.cursor = 'pointer';
        finishBtn.disabled = false;
      }
      
      // Reveal
      wrapper.style.transition = 'all 0.4s ease';
      wrapper.style.opacity = '1';
      wrapper.style.transform = 'translateY(0)';
      
    }, 200);
  }

  // 4. Handle "Tugatdim" (Finish) gamification
  finishBtn.addEventListener('click', () => {
    if (userProgress[currentChapterId]) return; // Already finished
    
    const chapter = courseData.chapters.find(c => c.id === currentChapterId);
    
    // Step 1: Mark as completed in current course progress
    userProgress[currentChapterId] = true;
    localStorage.setItem(progressKey, JSON.stringify(userProgress));
    
    // Step 2: Add global XP and Trigger Toast
    let currentTotalXp = parseInt(localStorage.getItem('hunteredu_xp') || '0');
    currentTotalXp += chapter.xp;
    localStorage.setItem('hunteredu_xp', currentTotalXp);
    
    if (window.showToast) {
      window.showToast(`${chapter.xp} XP qo'shildi! Zo'r ketyapsiz 🚀`);
    } else {
      alert(`${chapter.xp} XP qo'shildi!`);
    }
    
    // Optional: Celebrate effect (Confetti simulation)
    createConfetti(finishBtn);
    
    // Step 3: Refresh UI
    loadChapter();
    renderSidebar();
    
    // Auto advance to next chapter if exists
    const currentIndex = courseData.chapters.findIndex(c => c.id === currentChapterId);
    if (currentIndex < courseData.chapters.length - 1) {
      setTimeout(() => {
        const nextChapter = courseData.chapters[currentIndex + 1];
        if(confirm("Dars tugatildi! Keyingi darsga o'tamizmi?")) {
           currentChapterId = nextChapter.id;
           loadChapter();
           renderSidebar();
           window.scrollTo(0, 0);
        }
      }, 1500);
    }
  });
  
  // Simple mini-confetti effect for the button
  function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 20; i++) {
      const drop = document.createElement('div');
      drop.style.position = 'absolute';
      drop.style.width = '8px';
      drop.style.height = '8px';
      drop.style.backgroundColor = ['#00ff88', '#00b4ff', '#ff9f43', '#8b5cf6'][Math.floor(Math.random() * 4)];
      drop.style.left = (rect.left + rect.width / 2) + 'px';
      drop.style.top = (rect.top + rect.height / 2) + 'px';
      drop.style.borderRadius = '50%';
      drop.style.zIndex = '10000';
      drop.style.pointerEvents = 'none';
      document.body.appendChild(drop);
      
      const angle = Math.random() * Math.PI * 2;
      const velocity = 5 + Math.random() * 10;
      const dx = Math.cos(angle) * velocity;
      const dy = Math.sin(angle) * velocity;
      
      let x = 0; let y = 0; let opacity = 1;
      
      function animate() {
        x += dx;
        y += dy + 2; // gravity
        opacity -= 0.03;
        drop.style.transform = `translate(${x}px, ${y}px)`;
        drop.style.opacity = opacity;
        
        if (opacity > 0) requestAnimationFrame(animate);
        else drop.remove();
      }
      requestAnimationFrame(animate);
    }
  }

  // Init
  renderSidebar();
  loadChapter();
});
