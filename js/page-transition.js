/* ===============================================
   HunterEdu.uz — Premium Page Transition System
   =============================================== */

// ─── Inject CSS immediately ───
var ptStyle = document.createElement('style');
ptStyle.textContent = '\
#pt-overlay {\
  position:fixed;inset:0;z-index:999999;\
  display:flex;align-items:center;justify-content:center;\
  background:#050810;\
  opacity:0;pointer-events:none;\
  transition:opacity 0.35s ease;\
}\
#pt-overlay.show {\
  opacity:1;pointer-events:all;\
}\
#pt-overlay .pt-inner {\
  text-align:center;\
  transform:scale(0.85);opacity:0;\
  transition:transform 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.1s, opacity 0.4s ease 0.1s;\
}\
#pt-overlay.show .pt-inner {\
  transform:scale(1);opacity:1;\
}\
.pt-shield {\
  width:90px;height:90px;margin:0 auto 20px;\
  border-radius:22px;\
  background:linear-gradient(135deg,rgba(0,255,136,0.12),rgba(0,180,255,0.12));\
  border:2px solid rgba(0,255,136,0.3);\
  display:flex;align-items:center;justify-content:center;\
  color:#00ff88;position:relative;overflow:hidden;\
  box-shadow:0 0 30px rgba(0,255,136,0.2),0 0 80px rgba(0,255,136,0.08);\
  animation:ptPulse 1.5s ease-in-out infinite;\
}\
.pt-shield .pt-emoji {\
  font-size:2.5rem;z-index:2;position:relative;\
  animation:ptBounce 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards;\
}\
.pt-shield svg {\
  z-index:2;position:relative;\
  filter:drop-shadow(0 0 10px rgba(0,255,136,0.5));\
}\
.pt-shield::before {\
  content:\"\";position:absolute;inset:-3px;border-radius:inherit;\
  background:conic-gradient(from 0deg,#00ff88,#00b4ff,#8b5cf6,#ff6b9d,#00ff88);\
  animation:ptSpin 2.5s linear infinite;opacity:0.4;\
}\
.pt-shield::after {\
  content:\"\";position:absolute;inset:2px;border-radius:18px;\
  background:#050810;\
}\
@keyframes ptPulse {\
  0%,100%{transform:scale(1);box-shadow:0 0 30px rgba(0,255,136,0.2),0 0 80px rgba(0,255,136,0.08)}\
  50%{transform:scale(1.05);box-shadow:0 0 40px rgba(0,255,136,0.4),0 0 100px rgba(0,255,136,0.15)}\
}\
@keyframes ptSpin { to{transform:rotate(360deg)} }\
@keyframes ptBounce {\
  from{transform:scale(0) rotate(-15deg);opacity:0}\
  to{transform:scale(1) rotate(0);opacity:1}\
}\
.pt-brand {\
  font-family:Inter,sans-serif;font-size:1.6rem;font-weight:800;\
  color:#f0f4f8;letter-spacing:-0.02em;margin-bottom:24px;\
}\
.pt-brand span {\
  background:linear-gradient(135deg,#00ff88,#00b4ff);\
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;\
}\
.pt-bar-wrap {\
  width:180px;margin:0 auto;\
}\
.pt-bar {\
  width:100%;height:3px;background:rgba(255,255,255,0.06);\
  border-radius:10px;overflow:hidden;margin-bottom:10px;\
}\
.pt-bar-fill {\
  height:100%;width:0%;border-radius:10px;\
  background:linear-gradient(90deg,#00ff88,#00b4ff,#8b5cf6);\
  box-shadow:0 0 12px rgba(0,255,136,0.6);\
}\
#pt-overlay.show .pt-bar-fill {\
  animation:ptLoad 0.9s ease forwards;\
}\
@keyframes ptLoad {\
  0%{width:0%} 30%{width:40%} 60%{width:70%} 100%{width:100%}\
}\
.pt-text {\
  font-family:\"JetBrains Mono\",monospace;font-size:0.72rem;\
  color:rgba(148,163,184,0.6);letter-spacing:0.5px;\
}\
.pt-scan {\
  position:absolute;left:0;right:0;height:2px;\
  background:linear-gradient(90deg,transparent,#00ff88 30%,#00b4ff 50%,#8b5cf6 70%,transparent);\
  box-shadow:0 0 20px rgba(0,255,136,0.6),0 0 60px rgba(0,255,136,0.2);\
  opacity:0;top:0;\
}\
#pt-overlay.show .pt-scan {\
  animation:ptScanDown 0.8s ease-in-out 0.1s forwards;\
}\
@keyframes ptScanDown {\
  0%{top:0;opacity:0} 10%{opacity:1} 90%{opacity:0.8} 100%{top:100%;opacity:0}\
}\
.pt-dots {\
  position:absolute;inset:0;overflow:hidden;pointer-events:none;\
}\
.pt-dot {\
  position:absolute;width:3px;height:3px;background:#00ff88;border-radius:50%;opacity:0;\
}\
#pt-overlay.show .pt-dot {\
  animation:ptDotUp 1.8s ease-in-out infinite;\
}\
@keyframes ptDotUp {\
  0%{opacity:0;transform:translateY(30px) scale(0)} 30%{opacity:0.5} 100%{opacity:0;transform:translateY(-120px) scale(1.2)}\
}\
.pt-grid {\
  position:absolute;inset:0;\
  background-image:linear-gradient(rgba(0,255,136,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.025) 1px,transparent 1px);\
  background-size:50px 50px;opacity:0;\
  transition:opacity 0.5s ease 0.15s;\
}\
#pt-overlay.show .pt-grid { opacity:1; }\
\
body.pt-page-enter { animation:ptPageIn 0.7s cubic-bezier(0.16,1,0.3,1) both; }\
body.pt-page-enter .navbar { animation:ptNavIn 0.5s ease both; }\
body.pt-page-enter .card { opacity:0; animation:ptCardIn 0.5s ease both; }\
body.pt-page-enter .page-header { opacity:0; animation:ptCardIn 0.4s ease both; animation-delay:0.05s; }\
body.pt-page-enter .card:nth-child(1){animation-delay:0.08s}\
body.pt-page-enter .card:nth-child(2){animation-delay:0.13s}\
body.pt-page-enter .card:nth-child(3){animation-delay:0.18s}\
body.pt-page-enter .card:nth-child(4){animation-delay:0.23s}\
body.pt-page-enter .card:nth-child(5){animation-delay:0.28s}\
body.pt-page-enter .card:nth-child(6){animation-delay:0.33s}\
body.pt-page-enter .card:nth-child(7){animation-delay:0.38s}\
body.pt-page-enter .card:nth-child(8){animation-delay:0.43s}\
body.pt-page-enter .card:nth-child(9){animation-delay:0.48s}\
body.pt-page-enter .card:nth-child(10){animation-delay:0.53s}\
body.pt-page-enter .card:nth-child(11){animation-delay:0.58s}\
body.pt-page-enter .card:nth-child(12){animation-delay:0.63s}\
body.pt-page-enter .card:nth-child(13){animation-delay:0.68s}\
@keyframes ptPageIn { from{opacity:0;transform:translateY(15px)} to{opacity:1;transform:translateY(0)} }\
@keyframes ptNavIn { from{opacity:0;transform:translateY(-100%)} to{opacity:1;transform:translateY(0)} }\
@keyframes ptCardIn { from{opacity:0;transform:translateY(20px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }\
';
document.head.appendChild(ptStyle);

// ─── Course data ───
var ptCourseEmoji = {
  python:'🐍', kiberxavfsizlik:'🔐', linux:'🐧', tarmoq:'🌐',
  etikxakerlik:'🛡️', web:'💻', kriptografiya:'🔑', linuxserver:'⚙️',
  django:'🎯', javascript:'⚡', cpp:'🧠', java:'☕', golang:'🐹'
};
var ptCourseName = {
  python:'Python Dasturlash', kiberxavfsizlik:'Kiberxavfsizlik', linux:'Kali Linux',
  tarmoq:'Tarmoq Xavfsizligi', etikxakerlik:'Etik Xakerlik', web:'Web Dasturlash',
  kriptografiya:'Kriptografiya', linuxserver:'Linux Server', django:'Django Web',
  javascript:'JavaScript', cpp:'C++ Algoritmlar', java:'Java OOP', golang:'Go Backend'
};

// ─── Build overlay HTML ───
var ptOverlay = document.createElement('div');
ptOverlay.id = 'pt-overlay';

// Build dots
var dotsHTML = '';
for (var i = 0; i < 20; i++) {
  dotsHTML += '<div class="pt-dot" style="left:'+Math.round(Math.random()*100)+'%;top:'+Math.round(Math.random()*100)+'%;animation-delay:'+Math.round(Math.random()*2000)+'ms;animation-duration:'+(1500+Math.round(Math.random()*1500))+'ms"></div>';
}

ptOverlay.innerHTML = '<div class="pt-grid"></div><div class="pt-dots">' + dotsHTML + '</div><div class="pt-scan"></div><div class="pt-inner"><div class="pt-shield"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div><div class="pt-brand">Hunter<span>Edu</span></div><div class="pt-bar-wrap"><div class="pt-bar"><div class="pt-bar-fill"></div></div><div class="pt-text">Yuklanmoqda...</div></div></div>';
document.body.appendChild(ptOverlay);

// ─── Navigate function ───
function ptNavigate(url) {
  // Update text & emoji for courses
  try {
    var u = new URL(url, window.location.origin);
    var course = u.searchParams.get('course');
    if (course && ptCourseName[course]) {
      ptOverlay.querySelector('.pt-text').textContent = ptCourseName[course] + ' yuklanmoqda...';
      var shield = ptOverlay.querySelector('.pt-shield');
      // Replace SVG with emoji
      var oldEmoji = shield.querySelector('.pt-emoji');
      if (oldEmoji) oldEmoji.remove();
      shield.querySelector('svg').style.display = 'none';
      var em = document.createElement('span');
      em.className = 'pt-emoji';
      em.textContent = ptCourseEmoji[course] || '📚';
      shield.appendChild(em);
    } else {
      ptOverlay.querySelector('.pt-text').textContent = 'Yuklanmoqda...';
      ptOverlay.querySelector('.pt-shield svg').style.display = '';
      var oldE = ptOverlay.querySelector('.pt-emoji');
      if (oldE) oldE.remove();
    }
  } catch(e) {}

  // Show overlay
  ptOverlay.classList.add('show');

  // Navigate after animation
  setTimeout(function() {
    sessionStorage.setItem('pt_nav', '1');
    window.location.href = url;
  }, 900);
}

// ─── Intercept ALL link clicks (event delegation) ───
document.addEventListener('click', function(e) {
  // Check for onclick cards first
  var card = e.target.closest('[onclick]');
  if (card) {
    var oc = card.getAttribute('onclick');
    var m = oc.match(/window\.location\.href\s*=\s*['"](.*?)['"]/);
    if (m) {
      e.preventDefault();
      e.stopPropagation();
      card.setAttribute('onclick', ''); // prevent double fire
      ptNavigate(m[1]);
      return;
    }
  }

  // Check for normal links
  var link = e.target.closest('a[href]');
  if (!link) return;
  var href = link.getAttribute('href');
  if (!href || href === '#' || href.charAt(0) === '#' || href.indexOf('http') === 0 || href.indexOf('javascript:') === 0 || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;

  e.preventDefault();
  ptNavigate(href);
}, true); // use capture phase!

// ─── Page entrance animation ───
if (sessionStorage.getItem('pt_nav') === '1') {
  sessionStorage.removeItem('pt_nav');
  document.body.classList.add('pt-page-enter');
  setTimeout(function() {
    document.body.classList.remove('pt-page-enter');
  }, 1500);
}

// ─── Fix BFCache Back Navigation ───
window.addEventListener('pageshow', function(event) {
  if (event.persisted) {
    if (ptOverlay) ptOverlay.classList.remove('show');
  }
});
