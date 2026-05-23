// ============================================
// HunterEdu.uz — Certificate Generator
// Canvas API bilan PDF sertifikat yaratish
// ============================================

(function() {
  'use strict';

  window.generateCertificate = function(options) {
    const {
      userName = 'Hunter User',
      courseName = 'Kiberxavfsizlik Asoslari',
      courseIcon = '🔐',
      completionDate = new Date().toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' }),
      xpEarned = 500
    } = options || {};

    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 850;
    const ctx = canvas.getContext('2d');

    // Background
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 850);
    bgGrad.addColorStop(0, '#060a14');
    bgGrad.addColorStop(0.5, '#0a1020');
    bgGrad.addColorStop(1, '#050810');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 850);

    // Grid pattern
    ctx.strokeStyle = 'rgba(0,255,136,0.03)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 1200; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 850); ctx.stroke();
    }
    for (let y = 0; y < 850; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1200, y); ctx.stroke();
    }

    // Gold border
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 30, 1140, 790);

    // Inner border
    ctx.strokeStyle = 'rgba(255,215,0,0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, 1120, 770);

    // Corner decorations
    const corners = [[50, 50], [1140, 50], [50, 790], [1140, 790]];
    corners.forEach(([x, y]) => {
      ctx.fillStyle = '#ffd700';
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    // Top glow
    const topGlow = ctx.createRadialGradient(600, 0, 0, 600, 0, 400);
    topGlow.addColorStop(0, 'rgba(255,215,0,0.06)');
    topGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, 1200, 400);

    // Logo text
    ctx.font = 'bold 28px Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText('Hunter', 565, 100);
    ctx.fillStyle = '#00ff88';
    ctx.fillText('Edu', 635, 100);

    // Shield icon
    ctx.font = '36px Arial';
    ctx.fillText('🛡️', 520, 102);

    // Certificate title
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,215,0,0.8)';
    ctx.letterSpacing = '8px';
    ctx.fillText('S E R T I F I K A T', 600, 160);

    // Horizontal line
    const lineGrad = ctx.createLinearGradient(200, 0, 1000, 0);
    lineGrad.addColorStop(0, 'transparent');
    lineGrad.addColorStop(0.3, 'rgba(255,215,0,0.5)');
    lineGrad.addColorStop(0.7, 'rgba(255,215,0,0.5)');
    lineGrad.addColorStop(1, 'transparent');
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(200, 180); ctx.lineTo(1000, 180); ctx.stroke();

    // "Tasdiqlaydi" text
    ctx.font = '18px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillText('Ushbu sertifikat tasdiqlaydi:', 600, 230);

    // User name (big)
    ctx.font = 'bold 48px Arial, sans-serif';
    const nameGrad = ctx.createLinearGradient(300, 250, 900, 310);
    nameGrad.addColorStop(0, '#ffd700');
    nameGrad.addColorStop(1, '#ffaa00');
    ctx.fillStyle = nameGrad;
    ctx.fillText(userName.toUpperCase(), 600, 300);

    // Underline for name
    ctx.strokeStyle = 'rgba(255,215,0,0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(250, 315); ctx.lineTo(950, 315); ctx.stroke();

    // Description
    ctx.font = '18px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillText('HunterEdu.uz platformasida quyidagi kursni', 600, 370);
    ctx.fillText('muvaffaqiyatli yakunlagan:', 600, 395);

    // Course name
    ctx.font = 'bold 32px Arial, sans-serif';
    ctx.fillStyle = '#00ff88';
    ctx.fillText(`${courseIcon} ${courseName}`, 600, 460);

    // Stats row
    ctx.font = '15px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillText(`📅 ${completionDate}    •    🏆 ${xpEarned} XP ishlab topildi`, 600, 510);

    // Bottom line
    ctx.strokeStyle = lineGrad;
    ctx.beginPath(); ctx.moveTo(200, 560); ctx.lineTo(1000, 560); ctx.stroke();

    // Unique code
    const certId = 'HE-' + Date.now().toString(36).toUpperCase() + '-PRO';
    ctx.font = 'bold 13px monospace';
    ctx.fillStyle = 'rgba(0,255,136,0.5)';
    ctx.fillText(`Sertifikat ID: ${certId}`, 600, 600);

    // Verification text
    ctx.font = '12px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillText('Tekshirish: hunteredu.uz/verify/' + certId, 600, 625);

    // Signatures
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1;
    // Left signature
    ctx.beginPath(); ctx.moveTo(250, 730); ctx.lineTo(450, 730); ctx.stroke();
    ctx.font = '14px Arial'; ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillText('Platforma Asoschi', 350, 755);
    ctx.font = 'bold 16px Arial'; ctx.fillStyle = '#fff';
    ctx.fillText('HunterEdu Team', 350, 720);

    // Right signature
    ctx.beginPath(); ctx.moveTo(750, 730); ctx.lineTo(950, 730); ctx.stroke();
    ctx.font = '14px Arial'; ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillText('Kurs Mentori', 850, 755);
    ctx.font = 'bold 16px Arial'; ctx.fillStyle = '#fff';
    ctx.fillText('Senior Instructor', 850, 720);

    // Footer
    ctx.font = '11px Arial';
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillText('© 2026 HunterEdu.uz — Barcha huquqlar himoyalangan', 600, 800);

    // Download as image
    const link = document.createElement('a');
    link.download = `HunterEdu_Certificate_${userName.replace(/\s/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    // Save to localStorage
    const certs = JSON.parse(localStorage.getItem('hunteredu_certificates') || '[]');
    certs.push({ id: certId, user: userName, course: courseName, date: completionDate, xp: xpEarned });
    localStorage.setItem('hunteredu_certificates', JSON.stringify(certs));

    if (typeof showToast === 'function') {
      showToast('🏅 Sertifikat yuklab olindi!');
    }

    return certId;
  };
})();
