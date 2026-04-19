// ========================================
// HunterEdu.uz — Forum System
// ========================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Sample Forum Data ----
  const defaultTopics = [
    {
      id: 1,
      title: "Python'da oddiy shifrlash dasturi qanday yoziladi?",
      author: "Sardor",
      avatar: "S",
      category: "python",
      date: "2026-04-12",
      replies: 8,
      views: 124,
      lastActivity: "2 soat oldin",
      content: "Assalomu alaykum! Men Python'da Caesar shifrlash algoritmini yozmoqchiman. Kimda tajriba bor?"
    },
    {
      id: 2,
      title: "Kali Linux o'rnatishda xatolik chiqyapti",
      author: "Javohir",
      avatar: "J",
      category: "kiberxavfsizlik",
      date: "2026-04-11",
      replies: 12,
      views: 256,
      lastActivity: "5 soat oldin",
      content: "VirtualBox'ga Kali Linux o'rnatmoqchiman, lekin boot qilganda qora ekran chiqyapti. Yordam bering!"
    },
    {
      id: 3,
      title: "Web saytni SQL Injection'dan himoya qilish",
      author: "Nodira",
      avatar: "N",
      category: "kiberxavfsizlik",
      date: "2026-04-10",
      replies: 15,
      views: 342,
      lastActivity: "1 kun oldin",
      content: "Django loyihamda SQL injection xavfi bormi? Qanday qilib tekshirish va himoyalanish mumkin?"
    },
    {
      id: 4,
      title: "Yangi boshlovchilar uchun networking asoslari",
      author: "Akbar",
      avatar: "A",
      category: "tarmoq",
      date: "2026-04-09",
      replies: 6,
      views: 89,
      lastActivity: "3 kun oldin",
      content: "TCP/IP, DNS, DHCP haqida tushunarli tilda tushuntira olasizlarmi? Yangi boshladim."
    },
    {
      id: 5,
      title: "O'zbek tilidagi eng yaxshi dasturlash resurslari",
      author: "Malika",
      avatar: "M",
      category: "umumiy",
      date: "2026-04-08",
      replies: 22,
      views: 567,
      lastActivity: "1 hafta oldin",
      content: "O'zbek tilida dasturlash o'rganish uchun qaysi resurslarni tavsiya qilasizlar?"
    },
    {
      id: 6,
      title: "Nmap bilan tarmoq skanerlash — boshlang'ich qo'llanma",
      author: "Doston",
      avatar: "D",
      category: "kiberxavfsizlik",
      date: "2026-04-07",
      replies: 9,
      views: 198,
      lastActivity: "1 hafta oldin",
      content: "Nmap'ning asosiy buyruqlarini o'rganmoqchiman. Qayerdan boshlash kerak?"
    }
  ];

  // Load topics from localStorage or use defaults
  let topics = JSON.parse(localStorage.getItem('HunterEdu_forum_topics'));
  if (!topics || topics.length === 0) {
    topics = defaultTopics;
    localStorage.setItem('HunterEdu_forum_topics', JSON.stringify(topics));
  }


  // ---- Render Forum Topics ----
  const topicList = document.getElementById('forum-topics');
  if (topicList) {
    renderTopics(topics);
  }

  function renderTopics(topicsToRender) {
    if (!topicList) return;

    topicList.innerHTML = topicsToRender.map(topic => `
      <div class="forum-topic" data-category="${topic.category}" data-search="${topic.title} ${topic.content}" onclick="viewTopic(${topic.id})">
        <div class="forum-topic-icon">${getCategoryIcon(topic.category)}</div>
        <div class="forum-topic-content">
          <div class="forum-topic-title">${topic.title}</div>
          <div class="forum-topic-info">
            <span>👤 ${topic.author}</span>
            <span>🕐 ${topic.lastActivity}</span>
            <span class="tag">${getCategoryLabel(topic.category)}</span>
          </div>
        </div>
        <div class="forum-topic-stats">
          <div class="forum-stat">
            <div class="forum-stat-num">${topic.replies}</div>
            <div class="forum-stat-label">Javoblar</div>
          </div>
          <div class="forum-stat">
            <div class="forum-stat-num">${topic.views}</div>
            <div class="forum-stat-label">Ko'rishlar</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  function getCategoryIcon(category) {
    const icons = {
      python: '🐍',
      kiberxavfsizlik: '🔐',
      tarmoq: '🌐',
      umumiy: '💬',
      yordam: '❓'
    };
    return icons[category] || '💬';
  }

  function getCategoryLabel(category) {
    const labels = {
      python: 'Python',
      kiberxavfsizlik: 'Kiberxavfsizlik',
      tarmoq: 'Tarmoq',
      umumiy: 'Umumiy',
      yordam: 'Yordam'
    };
    return labels[category] || category;
  }

  // ---- Forum Category Filter ----
  const forumFilters = document.querySelectorAll('.forum-filter');
  forumFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      forumFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        renderTopics(topics);
      } else {
        renderTopics(topics.filter(t => t.category === filter));
      }
    });
  });

  // ---- New Topic Modal ----
  const newTopicForm = document.getElementById('new-topic-form');
  newTopicForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const user = getCurrentUser();
    if (!user) {
      showToast('Avval tizimga kiring!');
      setTimeout(() => window.location.href = 'login.html', 1500);
      return;
    }

    const title = document.getElementById('topic-title')?.value.trim();
    const category = document.getElementById('topic-category')?.value;
    const content = document.getElementById('topic-content')?.value.trim();

    if (!title || !category || !content) {
      showToast('Barcha maydonlarni to\'ldiring!');
      return;
    }

    const newTopic = {
      id: Date.now(),
      title,
      author: user.name,
      avatar: user.avatar,
      category,
      date: new Date().toISOString().split('T')[0],
      replies: 0,
      views: 0,
      lastActivity: 'Hozirgina',
      content
    };

    topics.unshift(newTopic);
    localStorage.setItem('HunterEdu_forum_topics', JSON.stringify(topics));
    renderTopics(topics);

    closeModal('new-topic-modal');
    newTopicForm.reset();
    showToast('Yangi mavzu muvaffaqiyatli yaratildi! ✅');
  });

  // ---- View Topic (placeholder) ----
  window.viewTopic = function(topicId) {
    const topic = topics.find(t => t.id === topicId);
    if (topic) {
      // Increment views
      topic.views++;
      localStorage.setItem('HunterEdu_forum_topics', JSON.stringify(topics));
      showToast(`"${topic.title}" mavzusi ochildi`);
    }
  };

  // ---- Forum Search ----
  const forumSearch = document.getElementById('forum-search');
  forumSearch?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = topics.filter(t =>
      t.title.toLowerCase().includes(query) ||
      t.content.toLowerCase().includes(query) ||
      t.author.toLowerCase().includes(query)
    );
    renderTopics(filtered);
  });
});

// Helper: check if getCurrentUser exists
function getCurrentUser() {
  if (typeof window.getCurrentUser === 'function') return window.getCurrentUser();
  const session = localStorage.getItem('HunterEdu_session');
  return session ? JSON.parse(session) : null;
}
