document.addEventListener('DOMContentLoaded', () => {
  // Agar o'quvchi allaqachon paket tanlagan bo'lsa, oynani chiqarmaymiz
  if (localStorage.getItem('packageSelected')) return;

  // Asosiy modal fonini yaratamiz
  const overlay = document.createElement('div');
  overlay.id = 'paywall-overlay';
  overlay.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
    background: #020617; /* To'q qora fon */
    z-index: 999999;
    display: flex; justify-content: center; align-items: center;
    overflow-y: auto; padding: 20px;
  `;

  // Modal CSS dizaynlari (aynan premium.html dagi kabi dizayn)
  const style = document.createElement('style');
  style.innerHTML = `
    .pw-pricing-grid { display: flex; gap: 20px; max-width: 1200px; width: 100%; flex-wrap: wrap; justify-content: center; margin: 0 auto; }
    .pw-pricing-card {
      background: linear-gradient(145deg, #0f172a, #0b1120); 
      border: 1px solid rgba(0,255,136,0.1);
      border-radius: 20px; padding: 30px;
      flex: 1; min-width: 300px; max-width: 350px;
      display: flex; flex-direction: column;
      position: relative; overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    .pw-pricing-card.popular { border: 2px solid #00b4ff; box-shadow: 0 0 30px rgba(0,180,255,0.1); }
    .pw-popular-badge {
      position: absolute; top: 20px; right: -35px; background: #00b4ff;
      color: #fff; font-size: 0.75rem; font-weight: 800; text-transform: uppercase;
      padding: 6px 40px; transform: rotate(45deg); letter-spacing: 1px;
    }
    .pw-title { font-size: 1.5rem; font-weight: 800; margin-bottom: 8px; color: #fff; font-family: sans-serif; }
    .pw-price { font-size: 2.5rem; font-weight: 900; margin-bottom: 20px; color: #00ff41; display: flex; align-items: baseline; font-family: sans-serif; }
    .pw-features { flex: 1; margin-bottom: 30px; }
    .pw-feature { display: flex; align-items: flex-start; margin-bottom: 12px; font-size: 0.9rem; color: #94a3b8; font-family: sans-serif; }
    .pw-feature span { margin-right: 12px; color: #00ff41; font-weight: 800; }
    .pw-feature span.cross { color: #ef4444; }
    .pw-btn { 
      padding: 15px; border-radius: 8px; text-align: center; font-weight: bold; cursor: pointer; border: none; text-transform: uppercase;
      transition: all 0.3s ease; text-decoration: none; font-size: 1rem; width: 100%; box-sizing: border-box;
      font-family: sans-serif;
    }
    .pw-btn-primary { background: #00ff41; color: #000; }
    .pw-btn-primary:hover { box-shadow: 0 0 20px rgba(0,255,65,0.4); transform: translateY(-2px); }
    .pw-btn-secondary { background: transparent; border: 1px solid #00ff41; color: #00ff41; }
    .pw-btn-secondary:hover { background: rgba(0,255,65,0.1); transform: translateY(-2px); }
    .pw-btn-vip { background: transparent; border: 1px solid #ffd700; color: #ffd700; }
    .pw-btn-vip:hover { background: rgba(255,215,0,0.1); transform: translateY(-2px); }
    .pw-header { text-align: center; color: #fff; margin-bottom: 40px; width: 100%; font-family: sans-serif; }
    .pw-header h2 { font-size: 2rem; font-weight: 800; margin-bottom: 10px; }
    .pw-header p { color: #94a3b8; font-size: 1rem; }
    .pw-container { width: 100%; max-width: 1200px; margin: auto; padding: 20px; }
  `;
  document.head.appendChild(style);

  // Oyna ichidagi kartalar kodi
  overlay.innerHTML = `
    <div class="pw-container">
      <div class="pw-header">
        <h2>Kiberxavfsizlik karyerangizni boshlang</h2>
        <p>Platformaga kirish uchun o'zingizga mos paketni tanlang</p>
      </div>
      <div class="pw-pricing-grid">
        <!-- Free Plan -->
        <div class="pw-pricing-card">
          <div style="font-size: 3rem; margin-bottom: 10px;">🌱</div>
          <div class="pw-title">Boshlang'ich</div>
          <div class="pw-price">0 <span style="font-size: 1rem; color: #64748b; margin-left: 8px;">UZS / oy</span></div>
          <div class="pw-features">
            <div class="pw-feature"><span>✓</span> Barcha bepul video darsliklar</div>
            <div class="pw-feature"><span>✓</span> O'quv Yo'l Xaritasi (Roadmap)</div>
            <div class="pw-feature"><span>✓</span> IT Viktorinalarda qatnashish</div>
            <div class="pw-feature"><span>✓</span> Cheksiz CTF va mashqlar</div>
            <div class="pw-feature"><span>✓</span> Forum va hamjamiyat</div>
            <div class="pw-feature"><span class="cross">✗</span> Premium kurslar (15 ta)</div>
            <div class="pw-feature"><span class="cross">✗</span> Virtual Hacking Lab</div>
          </div>
          <button class="pw-btn pw-btn-secondary" id="pw-btn-free">Hoziroq boshlash</button>
        </div>

        <!-- PRO Plan -->
        <div class="pw-pricing-card popular">
          <div class="pw-popular-badge">Eng xaridorgir</div>
          <div style="font-size: 3rem; margin-bottom: 10px;">🚀</div>
          <div class="pw-title">Intensiv PRO</div>
          <div class="pw-price">499,000 <span style="font-size: 1rem; color: #64748b; margin-left: 8px;">UZS / oy</span></div>
          <div class="pw-features">
            <div class="pw-feature"><span>✓</span> Bepul paketdagi barchasi</div>
            <div class="pw-feature"><span>✓</span> 15 ta premium kurs (550+ soat)</div>
            <div class="pw-feature"><span>✓</span> Virtual Hacking Lab (20+ mashina)</div>
            <div class="pw-feature"><span>✓</span> Professional sertifikatlar</div>
            <div class="pw-feature"><span>✓</span> Code Review (AI tekshirish)</div>
            <div class="pw-feature"><span>✓</span> Portfolio Builder va CV generator</div>
            <div class="pw-feature"><span class="cross">✗</span> 1:1 Mentor (Zoom suhbat)</div>
          </div>
          <button class="pw-btn pw-btn-primary" onclick="window.location.href='premium.html'">🔐 Xarid qilish</button>
        </div>

        <!-- VIP Plan -->
        <div class="pw-pricing-card">
          <div style="font-size: 3rem; margin-bottom: 10px;">👑</div>
          <div class="pw-title">Mentorlik + Ish</div>
          <div class="pw-price">990,000 <span style="font-size: 1rem; color: #64748b; margin-left: 8px;">UZS / oy</span></div>
          <div class="pw-features">
            <div class="pw-feature"><span>✓</span> PRO paketdagi barcha imkoniyatlar</div>
            <div class="pw-feature"><span>✓</span> Haftada 2 marta 1:1 Zoom suhbat</div>
            <div class="pw-feature"><span>✓</span> HR dan Resume/CV yasash yordami</div>
            <div class="pw-feature"><span>✓</span> Mock Interview tayyorlash</div>
            <div class="pw-feature"><span>✓</span> Ishga joylashish kafolati*</div>
            <div class="pw-feature"><span>✓</span> IT kompaniyalarga tavsiyanoma xati</div>
          </div>
          <button class="pw-btn pw-btn-vip" onclick="window.location.href='premium.html'">👑 Joy band qilish</button>
        </div>
      </div>
    </div>
  `;

  // Oynani saytga qo'shish va skrollni yopish
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden'; 

  // Agar Boshlang'ich (bepul) paketni tanlasa:
  document.getElementById('pw-btn-free').addEventListener('click', () => {
    // 1. Ruxsatni xotiraga saqlaymiz (keyingi safar bu oyna chiqmasligi uchun)
    localStorage.setItem('packageSelected', 'true');
    // 2. Qora oynani ekrandan olib tashlaymiz
    document.body.removeChild(overlay);
    // 3. Orqa fondagi saytni aylantirishga (scroll) ruxsat beramiz
    document.body.style.overflow = '';
  });
});
