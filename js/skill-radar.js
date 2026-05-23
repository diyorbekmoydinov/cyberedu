/**
 * HunterEdu.uz - Skill Radar Chart
 * Dashboard uchun foydalanuvchi bilim sohalarini ko'rsatuvchi radar grafik
 */
document.addEventListener('DOMContentLoaded', () => {
    const dashboardMain = document.querySelector('.dash-main');
    if (!dashboardMain) return; // Only run on dashboard
  
    // Identify where to insert: above the streak section is good
    const streakSection = document.querySelector('.dash-streak-section');
    if (!streakSection) return;
  
    // Create section
    const radarSection = document.createElement('div');
    radarSection.className = 'dash-section-title anim-fade-up';
    radarSection.style.marginTop = 'var(--space-2xl)';
    radarSection.innerHTML = '📊 Bilim ko\'nikmalari (Skill Radar)';
  
    const radarCard = document.createElement('div');
    radarCard.className = 'dash-streak-card anim-fade-up';
    radarCard.style.marginBottom = 'var(--space-2xl)';
    radarCard.style.display = 'flex';
    radarCard.style.flexDirection = 'row';
    radarCard.style.alignItems = 'center';
    radarCard.style.gap = 'var(--space-2xl)';
    
    // Fallback for mobile
    if (window.innerWidth <= 768) {
        radarCard.style.flexDirection = 'column';
    }
  
    radarCard.innerHTML = `
      <div style="flex:1;">
        <canvas id="skillRadarCanvas" width="300" height="300" style="max-width:100%; display:block; margin:0 auto;"></canvas>
      </div>
      <div style="flex:1;">
        <h3 style="margin-bottom:15px;">Sizning kuchli tomonlaringiz</h3>
        <p style="color:var(--text-secondary); margin-bottom:20px; font-size:0.9rem;">
          Ushbu grafik sizning qaysi yo'nalishlarda ko'proq o'qiyotganingiz va mashq qilayotganingizni ko'rsatadi. 
          Barcha tomonlarni rivojlantirishga harakat qiling!
        </p>
        <div id="radar-legend" style="display:flex; flex-direction:column; gap:10px;">
          <!-- Populated by JS -->
        </div>
      </div>
    `;
  
    dashboardMain.insertBefore(radarCard, streakSection);
    dashboardMain.insertBefore(radarSection, radarCard);
  
    // Calculate skills based on completed lessons
    // Map course IDs to skill categories
    const categoryMapping = {
        'python': 'Dasturlash (Python/C++)',
        'cpp': 'Dasturlash (Python/C++)',
        'java': 'Dasturlash (Python/C++)',
        'kiberxavfsizlik': 'Xavfsizlik Asoslari',
        'etikxakerlik': 'Xavfsizlik Asoslari',
        'linux': 'Tizim / Linux',
        'linuxserver': 'Tizim / Linux',
        'tarmoq': 'Tarmoq',
        'web': 'Web / Frontend',
        'javascript': 'Web / Frontend',
        'django': 'Web / Frontend',
        'golang': 'Web / Frontend',
        'kriptografiya': 'Kriptografiya'
    };
  
    // Base skills object
    const skills = {
        'Dasturlash (Python/C++)': 10,
        'Xavfsizlik Asoslari': 10,
        'Tizim / Linux': 10,
        'Tarmoq': 10,
        'Web / Frontend': 10,
        'Kriptografiya': 10
    };
  
    // Read progress
    Object.keys(categoryMapping).forEach(courseId => {
        const prog = JSON.parse(localStorage.getItem('hunteredu_progress_' + courseId) || '{}');
        const doneCount = Object.keys(prog).length;
        if (doneCount > 0) {
            const cat = categoryMapping[courseId];
            skills[cat] += (doneCount * 5); // 5 points per lesson
        }
    });
  
    // Also add CTF points
    const ctfSolved = JSON.parse(localStorage.getItem('hunteredu_ctf_solved') || '[]');
    // Distribute CTF points across categories based on CTF type (simplified here, assuming flat addition)
    skills['Xavfsizlik Asoslari'] += ctfSolved.length * 10;
    skills['Kriptografiya'] += ctfSolved.length * 5;
    skills['Web / Frontend'] += ctfSolved.length * 5;
  
    // Cap at 100
    Object.keys(skills).forEach(k => {
        if (skills[k] > 100) skills[k] = 100;
    });
  
    const labels = Object.keys(skills);
    const data = Object.values(skills);
  
    // Populate legend
    const legendEl = document.getElementById('radar-legend');
    labels.forEach((label, i) => {
        const val = data[i];
        let color = '#00ff88';
        if (val < 30) color = '#ff4757';
        else if (val < 60) color = '#f59e0b';
  
        legendEl.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:0.85rem; color:var(--text-primary);">${label}</span>
                <div style="display:flex; align-items:center; gap:10px; width:150px;">
                    <div style="flex:1; height:6px; background:rgba(255,255,255,0.1); border-radius:3px;">
                        <div style="height:100%; width:${val}%; background:${color}; border-radius:3px;"></div>
                    </div>
                    <span style="font-size:0.8rem; color:${color}; font-family:monospace; width:30px; text-align:right;">${val}</span>
                </div>
            </div>
        `;
    });
  
    // Draw Radar Chart using Canvas API (Custom lightweight implementation)
    const canvas = document.getElementById('skillRadarCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    function drawRadarChart(ctx, labels, data) {
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const radius = Math.min(w, h) / 2 - 40; // padding
        const numAxes = labels.length;
        const angleStep = (Math.PI * 2) / numAxes;
  
        ctx.clearRect(0, 0, w, h);
  
        // Draw grid rings
        const numRings = 5;
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 1;
        
        for (let j = 1; j <= numRings; j++) {
            const r = (radius / numRings) * j;
            ctx.beginPath();
            for (let i = 0; i < numAxes; i++) {
                const angle = i * angleStep - Math.PI / 2; // start at top
                const x = cx + Math.cos(angle) * r;
                const y = cy + Math.sin(angle) * r;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();
            
            // Grid numbers
            if (j === numRings) {
                ctx.fillStyle = 'rgba(255,255,255,0.3)';
                ctx.font = '10px monospace';
                ctx.fillText('100', cx + 5, cy - r + 10);
            }
        }
  
        // Draw axes and labels
        for (let i = 0; i < numAxes; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const x = cx + Math.cos(angle) * radius;
            const y = cy + Math.sin(angle) * radius;
            
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x, y);
            ctx.stroke();
  
            // Labels
            const lx = cx + Math.cos(angle) * (radius + 20);
            const ly = cy + Math.sin(angle) * (radius + 20);
            
            ctx.fillStyle = 'rgba(255,255,255,0.7)';
            ctx.font = '11px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            // Adjust label position slightly based on angle
            if (angle > Math.PI / 2 && angle < (3 * Math.PI) / 2) {
                // Bottom half
                ctx.fillText(labels[i].split(' ')[0], lx, ly);
            } else {
                ctx.fillText(labels[i].split(' ')[0], lx, ly);
            }
        }
  
        // Draw Data Polygon
        ctx.beginPath();
        for (let i = 0; i < numAxes; i++) {
            const val = data[i];
            const r = (val / 100) * radius;
            const angle = i * angleStep - Math.PI / 2;
            const x = cx + Math.cos(angle) * r;
            const y = cy + Math.sin(angle) * r;
  
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
  
        // Fill and stroke data
        ctx.fillStyle = 'rgba(0, 255, 136, 0.2)'; // Accent green semi-transparent
        ctx.fill();
        ctx.strokeStyle = '#00ff88'; // Accent green solid
        ctx.lineWidth = 2;
        ctx.stroke();
  
        // Draw data points
        for (let i = 0; i < numAxes; i++) {
            const val = data[i];
            const r = (val / 100) * radius;
            const angle = i * angleStep - Math.PI / 2;
            const x = cx + Math.cos(angle) * r;
            const y = cy + Math.sin(angle) * r;
            
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#00b4ff'; // Accent blue dots
            ctx.fill();
        }
    }
  
    // Trigger animation
    let currentData = data.map(() => 0);
    let progress = 0;
    
    function animate() {
        progress += 0.05;
        if (progress > 1) progress = 1;
        
        currentData = data.map(d => d * progress);
        drawRadarChart(ctx, labels, currentData);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    // Start animation slightly delayed
    setTimeout(animate, 500);
  });
