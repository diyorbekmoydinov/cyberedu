/**
 * Lesson Platform Core Logic
 * Handles Curriculum loading, Modals, Quiz/Flags, and Gamification
 */

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get('course') || 'python';
  
  // Try lessonData first (full 30+ lesson chapters), then courseData (module/quiz format)
  let data = null;
  
  // Check lessonData first — it has complete 30+ lessons for all courses
  if (typeof lessonData !== 'undefined' && lessonData[courseId]) {
    const old = lessonData[courseId];
    data = {
      title: old.title,
      modules: [{
        id: 'm1',
        title: old.title,
        lessons: old.chapters.map(ch => ({
          id: ch.id,
          title: ch.title,
          content: ch.content,
          type: ch.content && ch.content.includes('<pre>') ? 'code' : 'read'
        }))
      }]
    };
  }
  
  // Fallback: use courseData if lessonData doesn't have this course
  if (!data && typeof courseData !== 'undefined' && courseData[courseId]) {
    data = courseData[courseId];
  }

  // Track simple analytics
  const visitCountKey = 'hunteredu_views_' + courseId;
  let views = parseInt(localStorage.getItem(visitCountKey) || '0');
  if(!sessionStorage.getItem('session_view_' + courseId)){
      localStorage.setItem(visitCountKey, views + 1);
      sessionStorage.setItem('session_view_' + courseId, '1');
  }

  if (!data) {
    document.getElementById('lesson-body').innerHTML = '<p>Kechirasiz, bunday kurs topilmadi.</p>';
    document.getElementById('course-name-display').innerText = 'Xatolik';
    return;
  }

  document.getElementById('course-name-display').innerText = data.title;
  const breadcrumbCourse = document.getElementById('breadcrumb-course');
  if (breadcrumbCourse) breadcrumbCourse.innerText = data.title;
  
  // Premium Guard Check
  if (data.is_premium) {
    if (typeof window.isPremiumUser !== 'function' || !window.isPremiumUser()) {
      if (typeof window.showPaywall === 'function') {
        window.showPaywall(data.title);
      } else {
        alert("Bu kurs faqat Intensiv PRO foydalanuvchilari uchun!");
        window.location.href = "courses.html";
      }
      return; // Stop loading the lesson for non-premium users
    }
  }
  
  // Progress tracking
  const progressKey = `hunteredu_progress_${courseId}`;
  let userProgress = JSON.parse(localStorage.getItem(progressKey)) || {};
  
  // Flatten all lessons across modules for easy navigation
  let allLessons = [];
  data.modules.forEach(mod => {
    mod.lessons.forEach(lesson => {
      lesson.moduleId = mod.id;
      lesson.moduleTitle = mod.title;
      allLessons.push(lesson);
    });
  });

  let currentLessonId = urlParams.get('lesson') || allLessons[0].id;
  let currentLessonIndex = allLessons.findIndex(l => l.id === currentLessonId);
  if(currentLessonIndex === -1) {
    currentLessonIndex = 0;
    currentLessonId = allLessons[0].id;
  }

  const chapterListUI = document.getElementById('chapter-list-ui');
  const lessonTitle = document.getElementById('lesson-title');
  const lessonBody = document.getElementById('lesson-body');
  const lessonXp = document.getElementById('lesson-xp');
  const lessonNumber = document.getElementById('lesson-number');
  const editorPanel = document.querySelector('.lesson-editor-panel');
  const finishSection = document.getElementById('finish-section');
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  const prevBtn = document.getElementById('prev-lesson-btn');
  const nextBtn = document.getElementById('next-lesson-btn');
  const prevTitle = document.getElementById('prev-lesson-title');
  const nextTitle = document.getElementById('next-lesson-title');
  
  const sidebar = document.getElementById('lesson-sidebar');
  const toggleBtn = document.getElementById('toggle-sidebar');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
  }

  // 1. Render Sidebar Modules & Lessons
  function renderSidebar() {
    chapterListUI.innerHTML = '';
    data.modules.forEach(mod => {
      const modLi = document.createElement('li');
      modLi.style.listStyle = "none";
      modLi.innerHTML = `<div style="font-size:0.8rem; font-weight:700; color:var(--text-tertiary); margin:15px 0 5px 0; text-transform:uppercase;">${mod.title}</div>`;
      
      mod.lessons.forEach(lesson => {
        const isCompleted = userProgress[lesson.id];
        const isActive = lesson.id === currentLessonId;
        
        const item = document.createElement('div');
        item.className = `chapter-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
        
        let icon = "📄";
        if (lesson.type === 'code') icon = "💻";
        if (lesson.type === 'video') icon = "🎬";

        item.innerHTML = `
          <span class="chapter-check">✅</span>
          <span style="margin-right:5px; font-size:1.1rem;">${icon}</span>
          <span class="chapter-name">${lesson.title}</span>
        `;
        
        item.addEventListener('click', () => {
          currentLessonId = lesson.id;
          currentLessonIndex = allLessons.findIndex(l => l.id === currentLessonId);
          updateUrl();
          if(window.innerWidth <= 1024) sidebar.classList.remove('open');
          loadLesson();
          renderSidebar();
          window.scrollTo({top: 0, behavior: 'smooth'});
        });
        
        modLi.appendChild(item);
      });
      chapterListUI.appendChild(modLi);
    });
    
    // Update progress bar
    updateProgress();
  }

  function updateProgress() {
    const completed = allLessons.filter(l => userProgress[l.id]).length;
    const total = allLessons.length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressText) progressText.innerText = `${completed} / ${total} dars (${pct}%)`;
  }

  function updateUrl() {
    const newUrl = new URL(window.location);
    newUrl.searchParams.set('lesson', currentLessonId);
    window.history.pushState({}, '', newUrl);
  }

  // 2. Load Active Lesson Content
  function loadLesson() {
    const lesson = allLessons[currentLessonIndex];
    
    // Aesthetic Editor Adjustments
    if(editorPanel) {
      if(lesson.type === 'code') {
        editorPanel.style.display = 'flex';
        setupEditor(courseId, lesson);
      } else {
        editorPanel.style.display = 'none';
      }
    }

    // Set textual content
    lessonTitle.innerText = lesson.title;
    lessonXp.innerText = `🏆 50 XP`;
    if (lessonNumber) lessonNumber.innerText = `📖 Dars ${currentLessonIndex + 1}/${allLessons.length}`;
    lessonBody.innerHTML = lesson.content;

    // Update prev/next navigation
    updateLessonNav();
    
    // Quiz/Interactive Section Rendering
    renderInteractiveSection(lesson);

    // Apply code highlighing to pre blocks
    document.querySelectorAll('#lesson-body pre code').forEach((block) => {
      // Very basic highlight simulation
      let html = block.innerHTML;
      html = html.replace(/if|elif|else|print|def|return|import/g, '<span style="color:var(--accent-blue)">$&</span>');
      html = html.replace(/True|False|int|str|float/g, '<span style="color:var(--accent-purple)">$&</span>');
      block.innerHTML = html;
    });
  }

  function setupEditor(courseId, lesson) {
    const editorTitle = document.getElementById('editor-title');
    const codeEditor = document.getElementById('code-editor');
    if(!editorTitle || !codeEditor) return;
    
    if (courseId === 'python' || courseId === 'kriptografiya' || courseId === 'django') {
        editorTitle.innerText = "📝 python_sandbox.py";
        codeEditor.value = "# "+lesson.title+" mashq muhiti\\n\\n";
    } else if (courseId === 'kalilinux' || courseId === 'linux' || courseId === 'tarmoq' || courseId === 'etikxakerlik' || courseId === 'linuxserver' || courseId === 'kiberxavfsizlik') {
        editorTitle.innerText = "🖥️ root@kali: ~";
        codeEditor.value = "# Terminal muhiti simulatsiyasi\\n";
    } else if (courseId === 'javascript' || courseId === 'web') {
        editorTitle.innerText = "🌐 script.js";
        codeEditor.value = "// "+lesson.title+" mashq muhiti\\n\\n";
    } else if (courseId === 'cpp') {
        editorTitle.innerText = "⚙️ main.cpp";
        codeEditor.value = "// "+lesson.title+" mashq muhiti\\n#include <iostream>\\nusing namespace std;\\n\\nint main() {\\n\\n    return 0;\\n}";
    } else if (courseId === 'java') {
        editorTitle.innerText = "☕ Main.java";
        codeEditor.value = "// "+lesson.title+" mashq muhiti\\npublic class Main {\\n    public static void main(String[] args) {\\n        \\n    }\\n}";
    } else if (courseId === 'golang') {
        editorTitle.innerText = "🐹 main.go";
        codeEditor.value = '// '+lesson.title+' mashq muhiti\\npackage main\\n\\nimport "fmt"\\n\\nfunc main() {\\n\\n}';
    } else {
        editorTitle.innerText = "📝 code_sandbox";
        codeEditor.value = "// "+lesson.title+" mashq muhiti\\n\\n";
    }
  }

  // 3. Render Quiz or Verification
  function renderInteractiveSection(lesson) {
    if (!lesson.quiz) {
       // Simple read-only completion
       if(userProgress[lesson.id]) {
         finishSection.innerHTML = `<button class="btn btn-secondary btn-finish" disabled>Avval tugatgansiz ✅</button>`;
       } else {
         finishSection.innerHTML = `<button class="btn btn-primary btn-finish" id="simple-finish-btn">Tugatdim (+50 XP) ✅</button>`;
         document.getElementById('simple-finish-btn').addEventListener('click', () => completeLesson(lesson));
       }
       return;
    }

    // Interactive Quiz Rendering
    let quizHtml = `<div style="margin-top:40px; padding:30px; background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.1); border-radius:15px;">
      <h3 style="margin-bottom:15px; color:var(--text-primary);">🧠 Bilimni tekshiramiz</h3>
      <p style="margin-bottom:20px; font-size:0.95rem; color:var(--text-secondary);">${lesson.quiz.question}</p>
    `;

    if (lesson.quiz.type === 'multiple_choice') {
      quizHtml += `<div style="display:flex; flex-direction:column; gap:10px;" id="quiz-options">`;
      lesson.quiz.options.forEach((opt, idx) => {
         quizHtml += `<label style="padding:15px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); border-radius:10px; cursor:pointer; display:flex; align-items:center; gap:10px; transition:all 0.2s;">
           <input type="radio" name="quiz_opt" value="${idx}">
           <span style="font-size:0.95rem;">${opt}</span>
         </label>`;
      });
      quizHtml += `</div>
      <button class="btn btn-primary" id="check-quiz-btn" style="margin-top:20px; width:100%;">Javobni Tekshirish</button>`;
    } 
    else if (lesson.quiz.type === 'flag') {
      quizHtml += `<div style="display:flex; gap:10px;">
        <input type="text" id="flag-input" placeholder="Javobni kiriting..." style="flex:1; padding:12px 15px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:8px; color:white; outline:none; font-family:var(--font-mono);">
        <button class="btn btn-primary" id="check-flag-btn">Tekshirish</button>
      </div>`;
    }

    quizHtml += `<div id="quiz-feedback" style="margin-top:15px; font-weight:600; font-size:0.9rem;"></div></div>`;
    
    // Next lesson control wrapper
    let nextBtnHtml = '';
    if(userProgress[lesson.id]) {
      quizHtml = `<div style="margin-top:40px; text-align:center;"><p style="color:var(--accent-green);">Bu darsni a'lo darajada o'zlashtirgansiz! ✅</p></div>`;
      if(currentLessonIndex < allLessons.length - 1) {
        nextBtnHtml = `<button class="btn btn-secondary btn-finish" id="go-next-btn" style="margin-top:20px;">Keyingi darsga o'tish ➡️</button>`;
      }
    }

    finishSection.innerHTML = quizHtml + nextBtnHtml;

    // Attach functionality
    if(userProgress[lesson.id] && document.getElementById('go-next-btn')) {
      document.getElementById('go-next-btn').addEventListener('click', goNext);
      return;
    }

    if(lesson.quiz && !userProgress[lesson.id]) {
      const feedback = document.getElementById('quiz-feedback');
      
      if(lesson.quiz.type === 'multiple_choice') {
        const checkBtn = document.getElementById('check-quiz-btn');
        checkBtn.addEventListener('click', () => {
          const selected = document.querySelector('input[name="quiz_opt"]:checked');
          if(!selected) {
            feedback.style.color = '#ffbd2e';
            feedback.innerText = "Iltimos, variantlardan birini tanlang!";
            return;
          }
          if(parseInt(selected.value) === lesson.quiz.correctAnswer) {
             feedback.style.color = '#28c840';
             feedback.innerText = "To'g'ri javob yeb topdingiz! +50 XP 🚀";
             completeLesson(lesson);
          } else {
             feedback.style.color = '#ff5f57';
             feedback.innerText = "Xato! Matnni qayta o'qib ko'ring.";
             selected.parentElement.style.borderColor = "#ff5f57";
             selected.parentElement.style.background = "rgba(255, 95, 87, 0.1)";
          }
        });
      } else if(lesson.quiz.type === 'flag') {
        const checkBtn = document.getElementById('check-flag-btn');
        const input = document.getElementById('flag-input');
        checkBtn.addEventListener('click', () => {
          if(input.value.trim().toLowerCase() === lesson.quiz.correctAnswer.toLowerCase()) {
             feedback.style.color = '#28c840';
             feedback.innerText = "To'g'ri! Flag qabul qilindi. +50 XP 🚀";
             input.style.borderColor = "#28c840";
             completeLesson(lesson);
          } else {
             feedback.style.color = '#ff5f57';
             feedback.innerText = "Noto'g'ri javob.";
             input.style.borderColor = "#ff5f57";
          }
        });
      }
    }
  }

  async function completeLesson(lesson) {
    if(userProgress[lesson.id]) return;
    
    // Mark progress locally for instant feedback
    userProgress[lesson.id] = true;
    localStorage.setItem(progressKey, JSON.stringify(userProgress));

    // Try to sync with backend
    if (typeof apiFetch === 'function') {
      try {
        const res = await apiFetch('/progress', {
          method: 'POST',
          body: JSON.stringify({
            course_id: courseId,
            lesson_id: lesson.id,
            completed: true
          })
        });
        if (res.ok) {
          const data = await res.json();
          // Update local session with new XP and Level
          let session = JSON.parse(localStorage.getItem('HunterEdu_session'));
          if(session) {
            session.xp = data.xp;
            session.level = data.level;
            localStorage.setItem('HunterEdu_session', JSON.stringify(session));
          }
        }
      } catch (err) {
        console.error('Failed to sync progress to backend', err);
      }
    } else {
      // Fallback if backend not ready
      let currentXp = parseInt(localStorage.getItem('hunteredu_xp') || '0');
      localStorage.setItem('hunteredu_xp', currentXp + 50);
    }
    
    // Confetti effect
    createConfetti();

    if(window.showToast) window.showToast("Dars tugatildi! +50 XP 🎉");

    // Re-render
    renderSidebar();
    
    setTimeout(() => {
      loadLesson();
    }, 1500);
  }

  function goNext() {
    if(currentLessonIndex < allLessons.length - 1) {
      currentLessonIndex++;
      currentLessonId = allLessons[currentLessonIndex].id;
      updateUrl();
      loadLesson();
      renderSidebar();
      window.scrollTo(0,0);
    }
  }

  function goPrev() {
    if(currentLessonIndex > 0) {
      currentLessonIndex--;
      currentLessonId = allLessons[currentLessonIndex].id;
      updateUrl();
      loadLesson();
      renderSidebar();
      window.scrollTo(0,0);
    }
  }

  function updateLessonNav() {
    // Previous
    if (prevBtn) {
      if (currentLessonIndex > 0) {
        prevBtn.classList.remove('disabled');
        if (prevTitle) prevTitle.innerText = allLessons[currentLessonIndex - 1].title;
        prevBtn.onclick = goPrev;
      } else {
        prevBtn.classList.add('disabled');
        if (prevTitle) prevTitle.innerText = '—';
        prevBtn.onclick = null;
      }
    }
    // Next
    if (nextBtn) {
      if (currentLessonIndex < allLessons.length - 1) {
        nextBtn.classList.remove('disabled');
        if (nextTitle) nextTitle.innerText = allLessons[currentLessonIndex + 1].title;
        nextBtn.onclick = goNext;
      } else {
        nextBtn.classList.add('disabled');
        if (nextTitle) nextTitle.innerText = '—';
        nextBtn.onclick = null;
      }
    }
  }

  function createConfetti() {
    const btn = document.querySelector('.finish-section');
    if(!btn) return;
    const rect = btn.getBoundingClientRect();
    for (let i = 0; i < 30; i++) {
        const drop = document.createElement('div');
        drop.style.position = 'fixed';
        drop.style.width = '10px';
        drop.style.height = '10px';
        drop.style.backgroundColor = ['#00ff88', '#00b4ff', '#ff9f43', '#8b5cf6', '#ff5f57'][Math.floor(Math.random() * 5)];
        drop.style.left = (rect.left + rect.width / 2) + 'px';
        drop.style.top = (rect.top + rect.height / 2) + 'px';
        drop.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        drop.style.zIndex = '10000';
        drop.style.pointerEvents = 'none';
        document.body.appendChild(drop);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = 8 + Math.random() * 12;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity - 5;
        
        let x = 0; let y = 0; let opacity = 1;
        let rot = 0;
        
        function animate() {
          x += dx;
          y += dy + 3; // gravity
          rot += 10;
          opacity -= 0.02;
          drop.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;
          drop.style.opacity = opacity;
          
          if (opacity > 0) requestAnimationFrame(animate);
          else drop.remove();
        }
        requestAnimationFrame(animate);
      }
  }

  // Init
  renderSidebar();
  loadLesson();
});
