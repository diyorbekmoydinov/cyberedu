// ========================================
// HunterEdu.uz — AI Mentor Chatbot
// Interactive AI assistant for learning
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Create AI chat widget
  const widget = document.createElement('div');
  widget.id = 'ai-mentor-widget';
  widget.innerHTML = `
    <button id="ai-toggle" aria-label="AI Mentor">
      <span class="ai-icon">🤖</span>
      <span class="ai-pulse"></span>
    </button>
    <div id="ai-chat" class="ai-chat-hidden">
      <div class="ai-header">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:1.3rem;">🤖</span>
          <div>
            <div style="font-weight:700;font-size:0.9rem;">AI Mentor</div>
            <div style="font-size:0.7rem;color:var(--accent-green);display:flex;align-items:center;gap:4px;">
              <span class="live-dot" style="width:6px;height:6px;"></span> Online
            </div>
          </div>
        </div>
        <button id="ai-close" style="background:none;border:none;color:var(--text-tertiary);font-size:1.2rem;cursor:pointer;">✕</button>
      </div>
      <div id="ai-messages"></div>
      <div class="ai-input-area">
        <input type="text" id="ai-input" placeholder="Savolingizni yozing..." autocomplete="off">
        <button id="ai-send">➤</button>
      </div>
      <div class="ai-suggestions" id="ai-suggestions">
        <button class="ai-suggest-btn" data-q="Python nima?">Python nima?</button>
        <button class="ai-suggest-btn" data-q="Kiberxavfsizlik asoslari">Kiberxavfsizlik</button>
        <button class="ai-suggest-btn" data-q="CTF qanday ishlaydi?">CTF mashqlar</button>
        <button class="ai-suggest-btn" data-q="Kodimda xato bor">Kodda yordam</button>
      </div>
    </div>
  `;
  document.body.appendChild(widget);

  // Add styles
  const style = document.createElement('style');
  style.textContent = `
    #ai-mentor-widget { position: fixed; bottom: 24px; left: 24px; z-index: 9999; font-family: var(--font-main, 'Inter', sans-serif); }
    #ai-toggle {
      width: 56px; height: 56px; border-radius: 50%; border: none;
      background: linear-gradient(135deg, #00ff88, #00d4ff);
      cursor: pointer; position: relative;
      box-shadow: 0 4px 20px rgba(0,255,136,0.3);
      transition: transform 0.3s, box-shadow 0.3s;
      font-size: 1.5rem; display: flex; align-items: center; justify-content: center;
    }
    #ai-toggle:hover { transform: scale(1.1); box-shadow: 0 6px 30px rgba(0,255,136,0.4); }
    .ai-pulse {
      position: absolute; inset: -4px; border-radius: 50%;
      border: 2px solid rgba(0,255,136,0.4);
      animation: ai-pulse 2s ease infinite;
    }
    @keyframes ai-pulse {
      0% { transform: scale(1); opacity: 1; }
      100% { transform: scale(1.5); opacity: 0; }
    }
    .ai-chat-hidden { display: none !important; }
    #ai-chat {
      position: absolute; bottom: 70px; left: 0;
      width: 370px; max-height: 520px;
      background: rgba(10,14,23,0.97);
      border: 1px solid rgba(0,255,136,0.2);
      border-radius: 16px;
      display: flex; flex-direction: column;
      box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 30px rgba(0,255,136,0.1);
      backdrop-filter: blur(20px);
      overflow: hidden;
      animation: chatOpen 0.3s ease;
    }
    @keyframes chatOpen {
      from { transform: translateY(20px) scale(0.95); opacity: 0; }
      to { transform: translateY(0) scale(1); opacity: 1; }
    }
    .ai-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 14px 16px;
      background: rgba(0,255,136,0.05);
      border-bottom: 1px solid rgba(0,255,136,0.1);
    }
    #ai-messages {
      flex: 1; overflow-y: auto; padding: 16px;
      max-height: 320px; min-height: 200px;
    }
    #ai-messages::-webkit-scrollbar { width: 4px; }
    #ai-messages::-webkit-scrollbar-thumb { background: rgba(0,255,136,0.2); border-radius: 4px; }
    .ai-msg {
      margin-bottom: 12px;
      animation: msgIn 0.3s ease;
    }
    @keyframes msgIn {
      from { transform: translateY(10px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .ai-msg-bot { text-align: left; }
    .ai-msg-user { text-align: right; }
    .ai-bubble {
      display: inline-block; max-width: 85%; padding: 10px 14px;
      border-radius: 14px; font-size: 0.85rem; line-height: 1.5;
      word-wrap: break-word;
    }
    .ai-msg-bot .ai-bubble {
      background: rgba(0,255,136,0.08);
      border: 1px solid rgba(0,255,136,0.15);
      color: #e8ecf1;
      border-bottom-left-radius: 4px;
    }
    .ai-msg-user .ai-bubble {
      background: linear-gradient(135deg, rgba(0,255,136,0.15), rgba(0,212,255,0.15));
      border: 1px solid rgba(0,212,255,0.2);
      color: #fff;
      border-bottom-right-radius: 4px;
    }
    .ai-input-area {
      display: flex; padding: 12px;
      border-top: 1px solid rgba(0,255,136,0.1);
      gap: 8px;
    }
    #ai-input {
      flex: 1; background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px; padding: 10px 14px;
      color: #e8ecf1; font-size: 0.85rem;
      outline: none; font-family: inherit;
    }
    #ai-input:focus { border-color: rgba(0,255,136,0.4); }
    #ai-send {
      width: 40px; height: 40px; border-radius: 10px; border: none;
      background: linear-gradient(135deg, #00ff88, #00d4ff);
      color: #0a0e17; font-size: 1rem; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: transform 0.2s;
    }
    #ai-send:hover { transform: scale(1.05); }
    .ai-suggestions {
      display: flex; gap: 6px; padding: 8px 12px 12px;
      flex-wrap: wrap;
    }
    .ai-suggest-btn {
      padding: 5px 10px; border-radius: 20px;
      background: rgba(0,255,136,0.06);
      border: 1px solid rgba(0,255,136,0.15);
      color: var(--accent-green, #00ff88);
      font-size: 0.72rem; cursor: pointer;
      transition: all 0.2s; font-family: inherit;
    }
    .ai-suggest-btn:hover {
      background: rgba(0,255,136,0.15);
      transform: translateY(-1px);
    }
    .ai-typing .ai-bubble::after {
      content: ''; display: inline-block;
      width: 6px; height: 6px; border-radius: 50%;
      background: var(--accent-green, #00ff88);
      animation: typing-dot 1s ease infinite;
      margin-left: 4px;
    }
    @keyframes typing-dot {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 1; }
    }
    @media (max-width: 480px) {
      #ai-chat { width: calc(100vw - 48px); left: 0; }
    }
  `;
  document.head.appendChild(style);

  // AI Knowledge base
  const knowledge = [
    { keywords: ['salom', 'hey', 'hi', 'assalomu', 'salam'], response: "Assalomu alaykum! 👋 Men HunterEdu AI Mentoringizman. Sizga Python, Kiberxavfsizlik, Linux yoki saytdagi har qanday mavzuda yordam bera olaman. Savolingiz bormi?" },
    { keywords: ['python', 'pyton', 'piton'], response: "🐍 **Python** — dunyodagi eng mashhur dasturlash tillaridan biri!\n\n📌 Nimalar qilish mumkin:\n• Web ilovalar (Django, Flask)\n• Sun'iy intellekt va ML\n• Kiberxavfsizlik vositalari\n• Ma'lumotlar tahlili\n\n💡 Python'ni o'rganishni boshlash uchun [Kurslar](/courses.html) sahifasiga o'ting!\n\nQo'shimcha savol bormi?" },
    { keywords: ['kiberxavfsizlik', 'xavfsizlik', 'security', 'cyber'], response: "🔐 **Kiberxavfsizlik** — raqamli tizimlarni himoya qilish fanidir.\n\n📌 Asosiy yo'nalishlar:\n• Tarmoq xavfsizligi\n• Web xavfsizlik (OWASP)\n• Kriptografiya\n• Penetration Testing\n• Digital Forensics\n\n🚀 Boshlash uchun: Avval Python asoslarini o'rganing, keyin kiberxavfsizlik kursiga o'ting!\n\n💡 CTF mashqlar sahifasida amaliy tajriba olishingiz mumkin." },
    { keywords: ['ctf', 'capture', 'flag', 'bayroq', 'mashq'], response: "🚩 **CTF (Capture The Flag)** — kiberxavfsizlik bo'yicha musobaqa!\n\n📌 Qanday ishlaydi:\n1. Sizga masala beriladi\n2. Masalani yechib bayroq (flag) topasiz\n3. Bayroqni kiritib XP yig'asiz\n\n⭐ HunterEdu'da 9 ta CTF mashq mavjud:\n• Kriptografiya (Base64, Caesar, XOR)\n• Web (SQL Injection, HTML Inspector)\n• Forensics (Steganografiya)\n\n👉 [CTF sahifasiga o'ting](/ctf.html)" },
    { keywords: ['xato', 'error', 'bug', 'ishlamayapti', 'xatolik', 'yordam'], response: "🐛 Kodingizda xato bormi? Keling yordam beraman!\n\n📌 Eng keng tarqalgan Python xatoliklari:\n\n1️⃣ **SyntaxError** — qavslar () yoki tirnoq '' ni yopishni unutmaslik\n2️⃣ **IndentationError** — Python'da bo'sh joylar (indent) juda muhim\n3️⃣ **NameError** — o'zgaruvchi nomini to'g'ri yozganmisiz?\n4️⃣ **TypeError** — ma'lumot turlarini aralashtirmang\n\n💡 Maslahat: Xato xabarini ko'chirib menga yuboring, yanada aniq yordam beraman!" },
    { keywords: ['linux', 'kali', 'terminal', 'buyruq'], response: "🐧 **Linux** — kiberxavfsizlik mutaxassislari uchun eng muhim operatsion tizim!\n\n📌 Asosiy buyruqlar:\n• `ls` — fayllar ro'yxati\n• `cd` — papkaga kirish\n• `cat` — fayl o'qish\n• `nmap` — port skanerlash\n• `ping` — tarmoq tekshirish\n\n💡 Saytdagi Terminal simulyatorida amaliy mashq qiling!\n\n👉 [Terminal sahifasiga o'ting](/terminal.html)" },
    { keywords: ['tarmoq', 'network', 'tcp', 'ip', 'dns'], response: "🌐 **Tarmoq asoslari** — IT mutaxassisi uchun zarur bilim!\n\n📌 Muhim tushunchalar:\n• **TCP/IP** — internet protokollari\n• **DNS** — domen nomlari tizimi\n• **HTTP/HTTPS** — web protokollari\n• **Firewall** — tarmoq himoyasi\n• **VPN** — xavfsiz ulanish\n\n💡 Tarmoq kursini boshlash uchun avval Python va Linux asoslarini o'rganing." },
    { keywords: ['sertifikat', 'certificate'], response: "📜 **Sertifikat** — kursni to'liq tugatganingizni tasdiqlovchi hujjat!\n\n📌 Qanday olish:\n1. Kursni to'liq tugatang (barcha darslar)\n2. Reyting sahifasiga o'ting\n3. Sertifikatlar bo'limini oching\n4. PDF sifatida yuklab oling\n\n👉 [Reyting sahifasiga o'ting](/leaderboard.html)" },
    { keywords: ['xp', 'ball', 'daraja', 'level', 'reyting'], response: "⭐ **XP (Experience Points)** — tajriba ballaringiz!\n\n📌 XP yig'ish yo'llari:\n• Kod yozish: +5 XP\n• CTF yechish: +50-200 XP\n• Maqola o'qish: +10 XP\n• Forumda javob: +20 XP\n\n🏆 10 ta daraja mavjud:\nYangi → Beginner → Learner → Coder → Hacker → Defender → Advanced → Expert → Master → Grand Master" },
    { keywords: ['web', 'html', 'css', 'javascript', 'sayt'], response: "💻 **Web dasturlash** — saytlar yaratish san'ati!\n\n📌 O'rganish tartibi:\n1. **HTML** — sahifa tuzilmasi\n2. **CSS** — dizayn va stillar\n3. **JavaScript** — interaktivlik\n4. **Django/Flask** — backend\n\n💡 Web Dasturlash Asoslari kursini ko'ring!" },
    { keywords: ['parol', 'password', 'hash', 'shifr'], response: "🔑 **Parol xavfsizligi** — kiberxavfsizlikning asosi!\n\n📌 Kuchli parol:\n• Kamida 12 belgi\n• Katta va kichik harflar\n• Raqamlar va maxsus belgilar\n• Har bir sayt uchun boshqa parol\n\n⚠️ Hech qachon: \"123456\", \"password\", \"qwerty\" ishlatmang!\n\n💡 Parol menejerlari: Bitwarden, KeePass" },
  ];

  const defaultResponse = "🤔 Qiziqarli savol! Men bu haqda o'ylashim kerak.\n\nHozircha quyidagini tavsiya qilaman:\n• 📚 [Kurslar](/courses.html) — asosiy darsliklar\n• 🚩 [CTF](/ctf.html) — amaliy mashqlar\n• 💻 [Kod yozish](/compiler.html) — Python muhiti\n• 📖 [Forum](/forum.html) — hamjamiyat yordami\n\nBoshqa savol bormi?";

  // Chat logic
  const messages = document.getElementById('ai-messages');
  const input = document.getElementById('ai-input');
  const sendBtn = document.getElementById('ai-send');
  const toggle = document.getElementById('ai-toggle');
  const chatBox = document.getElementById('ai-chat');
  const closeBtn = document.getElementById('ai-close');

  // Toggle chat
  toggle.addEventListener('click', () => {
    chatBox.classList.toggle('ai-chat-hidden');
    if (!chatBox.classList.contains('ai-chat-hidden')) {
      input.focus();
      if (messages.children.length === 0) {
        addBotMessage("Assalomu alaykum! 👋 Men **AI Mentor**man. Sizga Python, Kiberxavfsizlik va IT bo'yicha yordam beraman.\n\nQuyidagi mavzulardan birini tanlang yoki o'z savolingizni yozing!");
      }
    }
  });

  closeBtn.addEventListener('click', () => {
    chatBox.classList.add('ai-chat-hidden');
  });

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addUserMessage(text);
    input.value = '';

    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'ai-msg ai-msg-bot ai-typing';
    typingDiv.innerHTML = '<div class="ai-bubble">Yozmoqda...</div>';
    messages.appendChild(typingDiv);
    messages.scrollTop = messages.scrollHeight;

    // Simulate AI thinking
    const delay = 800 + Math.random() * 1200;
    setTimeout(() => {
      typingDiv.remove();
      const response = getResponse(text);
      addBotMessage(response);
    }, delay);
  }

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  // Suggestion buttons
  document.querySelectorAll('.ai-suggest-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = btn.getAttribute('data-q');
      sendMessage();
    });
  });

  function addUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'ai-msg ai-msg-user';
    div.innerHTML = `<div class="ai-bubble">${escapeHtml(text)}</div>`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function addBotMessage(text) {
    const div = document.createElement('div');
    div.className = 'ai-msg ai-msg-bot';
    // Convert markdown-style to HTML
    let html = escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`(.+?)`/g, '<code style="background:rgba(0,255,136,0.1);padding:1px 4px;border-radius:3px;font-family:var(--font-mono);">$1</code>')
      .replace(/\n/g, '<br>')
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" style="color:var(--accent-green);">$1</a>')
      .replace(/• /g, '&bull; ');
    div.innerHTML = `<div class="ai-bubble">${html}</div>`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function getResponse(input) {
    const lower = input.toLowerCase();

    for (const item of knowledge) {
      if (item.keywords.some(kw => lower.includes(kw))) {
        return item.response;
      }
    }

    return defaultResponse;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
});
