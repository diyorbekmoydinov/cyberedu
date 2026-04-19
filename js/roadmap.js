// ========================================
// HunterEdu.uz — Interactive Learning Roadmap
// Game-map style learning path with camera tracking
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  const roadmapCanvas = document.getElementById('roadmap-canvas');
  if (!roadmapCanvas) return;

  const ctx = roadmapCanvas.getContext('2d');
  let W, H;
  let cameraX = 0, cameraY = 0;
  let targetCameraX = 0, targetCameraY = 0;
  let hoveredNode = null;
  let selectedNode = null;
  let particles = [];
  let time = 0;

  // Learning path nodes
  const nodes = [
    // === BOSHLANG'ICH YO'L ===
    { id: 'start', x: 200, y: 500, label: "Boshlash", icon: "🚀", completed: true, size: 50, color: '#00ff88', zone: 'start', desc: "Sayohatni boshlang!" },
    { id: 'python-basics', x: 450, y: 420, label: "Python Asoslari", icon: "🐍", completed: true, size: 45, color: '#00ff88', zone: 'python', desc: "O'zgaruvchilar, sikllar, funksiyalar" },
    { id: 'python-oop', x: 700, y: 350, label: "Python OOP", icon: "📦", completed: true, size: 40, color: '#00ff88', zone: 'python', desc: "Ob'yektga yo'naltirilgan dasturlash" },
    { id: 'python-projects', x: 950, y: 300, label: "Python Loyihalar", icon: "🔧", completed: false, size: 40, color: '#00d4ff', zone: 'python', desc: "Amaliy loyihalar va mashqlar", active: true },

    // === KIBERXAVFSIZLIK YO'LI ===
    { id: 'cyber-intro', x: 450, y: 600, label: "Kiberxavfsizlik", icon: "🔐", completed: true, size: 45, color: '#00ff88', zone: 'cyber', desc: "Asosiy tushunchalar va atamalar" },
    { id: 'crypto', x: 700, y: 550, label: "Kriptografiya", icon: "🔑", completed: false, size: 40, color: '#00d4ff', zone: 'crypto', desc: "Caesar, AES, RSA shifrlash", active: true },
    { id: 'network-basics', x: 950, y: 500, label: "Tarmoq asoslari", icon: "🌐", completed: false, size: 40, color: '#a855f7', zone: 'network', desc: "TCP/IP, DNS, HTTP", locked: true },
    { id: 'network-security', x: 1200, y: 450, label: "Tarmoq xavfsizligi", icon: "🛡️", completed: false, size: 40, color: '#a855f7', zone: 'network', desc: "Firewall, VPN, IDS", locked: true },

    // === LINUX YO'LI ===
    { id: 'linux-basics', x: 700, y: 700, label: "Linux asoslari", icon: "🐧", completed: false, size: 40, color: '#ff8c00', zone: 'linux', desc: "Terminal, fayllar, buyruqlar", locked: true },
    { id: 'kali-linux', x: 950, y: 680, label: "Kali Linux", icon: "🗡️", completed: false, size: 45, color: '#ff8c00', zone: 'linux', desc: "Penetration testing vositalari", locked: true },
    { id: 'pentesting', x: 1200, y: 620, label: "Pentesting", icon: "💉", completed: false, size: 40, color: '#ff4444', zone: 'advanced', desc: "Zaifliklarni topish va hisobot", locked: true },

    // === WEB YO'LI ===
    { id: 'web-basics', x: 450, y: 800, label: "Web asoslari", icon: "💻", completed: false, size: 40, color: '#00d4ff', zone: 'web', desc: "HTML, CSS, JavaScript", locked: true },
    { id: 'web-security', x: 700, y: 850, label: "Web xavfsizlik", icon: "🕸️", completed: false, size: 40, color: '#ff4444', zone: 'web', desc: "XSS, CSRF, SQL Injection", locked: true },

    // === USTALAR YO'LI ===
    { id: 'ctf-master', x: 1200, y: 800, label: "CTF Usta", icon: "🏆", completed: false, size: 50, color: '#ffd700', zone: 'master', desc: "Musobaqalarda g'olib", locked: true },
    { id: 'certification', x: 1450, y: 550, label: "Sertifikat", icon: "📜", completed: false, size: 50, color: '#ffd700', zone: 'master', desc: "Professional sertifikat", locked: true },
  ];

  // Connections between nodes
  const connections = [
    ['start', 'python-basics'],
    ['start', 'cyber-intro'],
    ['python-basics', 'python-oop'],
    ['python-oop', 'python-projects'],
    ['cyber-intro', 'crypto'],
    ['crypto', 'network-basics'],
    ['network-basics', 'network-security'],
    ['cyber-intro', 'linux-basics'],
    ['linux-basics', 'kali-linux'],
    ['kali-linux', 'pentesting'],
    ['cyber-intro', 'web-basics'],
    ['web-basics', 'web-security'],
    ['pentesting', 'ctf-master'],
    ['web-security', 'ctf-master'],
    ['network-security', 'certification'],
    ['ctf-master', 'certification'],
  ];

  // Zone labels
  const zones = [
    { name: "🐍 Python yo'li", x: 600, y: 250, color: '#00ff8844' },
    { name: "🔐 Kiberxavfsizlik", x: 600, y: 490, color: '#00d4ff44' },
    { name: "🐧 Linux yo'li", x: 850, y: 740, color: '#ff8c0044' },
    { name: "💻 Web yo'li", x: 550, y: 870, color: '#a855f744' },
    { name: "🏆 Ustalar", x: 1350, y: 700, color: '#ffd70044' },
  ];

  function resize() {
    const rect = roadmapCanvas.parentElement.getBoundingClientRect();
    W = roadmapCanvas.width = rect.width;
    H = roadmapCanvas.height = rect.height;
  }

  function getNodeById(id) {
    return nodes.find(n => n.id === id);
  }

  // Generate floating particles
  function spawnParticles() {
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * 1600,
        y: Math.random() * 1000,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.3 + 0.1,
      });
    }
  }

  function draw() {
    time += 0.016;
    ctx.clearRect(0, 0, W, H);
    ctx.save();

    // Smooth camera
    cameraX += (targetCameraX - cameraX) * 0.05;
    cameraY += (targetCameraY - cameraY) * 0.05;
    ctx.translate(-cameraX, -cameraY);

    // Draw particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -50) p.x = 1650;
      if (p.x > 1650) p.x = -50;
      if (p.y < -50) p.y = 1050;
      if (p.y > 1050) p.y = -50;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,255,136,${p.alpha})`;
      ctx.fill();
    });

    // Draw zone labels
    zones.forEach(z => {
      ctx.font = '14px Inter, sans-serif';
      ctx.fillStyle = z.color;
      ctx.fillText(z.name, z.x, z.y);
    });

    // Draw connections
    connections.forEach(([fromId, toId]) => {
      const from = getNodeById(fromId);
      const to = getNodeById(toId);
      if (!from || !to) return;

      ctx.beginPath();
      ctx.moveTo(from.x, from.y);

      // Curved path
      const midX = (from.x + to.x) / 2;
      const midY = (from.y + to.y) / 2 - 20;
      ctx.quadraticCurveTo(midX, midY, to.x, to.y);

      if (from.completed && to.completed) {
        ctx.strokeStyle = 'rgba(0,255,136,0.6)';
        ctx.lineWidth = 3;
        ctx.setLineDash([]);
      } else if (from.completed && !to.locked) {
        // Active path - animated dash
        ctx.strokeStyle = 'rgba(0,212,255,0.5)';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -time * 30;
      } else {
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 8]);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Draw nodes
    nodes.forEach(node => {
      const isHovered = hoveredNode === node;
      const pulse = node.active ? Math.sin(time * 3) * 5 : 0;
      const nodeSize = node.size + pulse + (isHovered ? 8 : 0);

      // Glow effect for active/completed nodes
      if (node.completed || node.active) {
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, nodeSize * 2);
        gradient.addColorStop(0, node.color + '30');
        gradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeSize * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, nodeSize, 0, Math.PI * 2);

      if (node.locked) {
        ctx.fillStyle = 'rgba(30,35,50,0.8)';
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      } else if (node.completed) {
        ctx.fillStyle = 'rgba(0,255,136,0.15)';
        ctx.strokeStyle = node.color;
      } else if (node.active) {
        ctx.fillStyle = 'rgba(0,212,255,0.15)';
        ctx.strokeStyle = node.color;
      } else {
        ctx.fillStyle = 'rgba(30,35,50,0.6)';
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      }

      ctx.lineWidth = isHovered ? 3 : 2;
      ctx.fill();
      ctx.stroke();

      // Icon
      ctx.font = `${nodeSize * 0.7}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = node.locked ? 'rgba(255,255,255,0.2)' : '#fff';
      ctx.fillText(node.locked ? '🔒' : node.icon, node.x, node.y);

      // Label
      ctx.font = `${isHovered ? 'bold ' : ''}12px Inter, sans-serif`;
      ctx.fillStyle = node.locked ? 'rgba(255,255,255,0.2)' : node.completed ? '#00ff88' : '#e8ecf1';
      ctx.fillText(node.label, node.x, node.y + nodeSize + 16);

      // Completion checkmark
      if (node.completed) {
        ctx.font = '14px serif';
        ctx.fillText('✅', node.x + nodeSize - 5, node.y - nodeSize + 5);
      }
    });

    // Tooltip for hovered node
    if (hoveredNode && !hoveredNode.locked) {
      const n = hoveredNode;
      const tw = ctx.measureText(n.desc).width + 24;
      const tx = n.x - tw / 2;
      const ty = n.y - n.size - 50;

      ctx.fillStyle = 'rgba(10,14,23,0.95)';
      ctx.strokeStyle = n.color + '60';
      ctx.lineWidth = 1;
      roundRect(ctx, tx, ty, tw, 30, 8);
      ctx.fill();
      ctx.stroke();

      ctx.font = '12px Inter, sans-serif';
      ctx.fillStyle = '#e8ecf1';
      ctx.textAlign = 'center';
      ctx.fillText(n.desc, n.x, ty + 18);
    }

    ctx.restore();
    requestAnimationFrame(draw);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // Mouse interaction
  function getMouseNode(e) {
    const rect = roadmapCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left + cameraX;
    const my = e.clientY - rect.top + cameraY;

    for (const node of nodes) {
      const dist = Math.sqrt((mx - node.x) ** 2 + (my - node.y) ** 2);
      if (dist < node.size + 10) return node;
    }
    return null;
  }

  roadmapCanvas.addEventListener('mousemove', (e) => {
    hoveredNode = getMouseNode(e);
    roadmapCanvas.style.cursor = hoveredNode && !hoveredNode.locked ? 'pointer' : 'grab';
  });

  roadmapCanvas.addEventListener('click', (e) => {
    const node = getMouseNode(e);
    if (node && !node.locked) {
      selectedNode = node;
      // Camera tracking animation
      targetCameraX = node.x - W / 2;
      targetCameraY = node.y - H / 2;
      // Show node info
      showNodeInfo(node);
    }
  });

  // Drag to pan
  let isDragging = false, dragStartX, dragStartY, camStartX, camStartY;
  roadmapCanvas.addEventListener('mousedown', (e) => {
    if (!hoveredNode) {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      camStartX = targetCameraX;
      camStartY = targetCameraY;
      roadmapCanvas.style.cursor = 'grabbing';
    }
  });
  window.addEventListener('mousemove', (e) => {
    if (isDragging) {
      targetCameraX = camStartX - (e.clientX - dragStartX);
      targetCameraY = camStartY - (e.clientY - dragStartY);
    }
  });
  window.addEventListener('mouseup', () => { isDragging = false; });

  function showNodeInfo(node) {
    const info = document.getElementById('roadmap-info');
    if (!info) return;

    const statusText = node.completed ? '✅ Tugatilgan' : node.active ? '🔵 Hozirgi' : '🔒 Qulflangan';
    const statusColor = node.completed ? 'var(--accent-green)' : node.active ? 'var(--accent-blue)' : 'var(--text-tertiary)';

    info.innerHTML = `
      <div style="display:flex;align-items:center;gap:var(--space-md);margin-bottom:var(--space-md);">
        <span style="font-size:2rem;">${node.icon}</span>
        <div>
          <h3 style="margin-bottom:4px;">${node.label}</h3>
          <span style="color:${statusColor};font-size:0.85rem;font-weight:600;">${statusText}</span>
        </div>
      </div>
      <p style="color:var(--text-secondary);margin-bottom:var(--space-md);font-size:0.95rem;">${node.desc}</p>
      ${node.completed ? '<a href="courses.html" class="btn btn-ghost btn-sm" style="width:100%;">📖 Qayta ko\'rish</a>' :
        node.active ? '<a href="courses.html" class="btn btn-primary btn-sm" style="width:100%;">▶ Davom ettirish</a>' :
        '<button class="btn btn-ghost btn-sm" style="width:100%;opacity:0.4;" disabled>🔒 Oldingi darslani tugating</button>'}
    `;
    info.style.display = 'block';
  }

  // Focus on active node
  function focusActiveNode() {
    const activeNode = nodes.find(n => n.active) || nodes[0];
    targetCameraX = activeNode.x - W / 2;
    targetCameraY = activeNode.y - H / 2;
  }

  // Init
  resize();
  spawnParticles();
  focusActiveNode();
  draw();
  window.addEventListener('resize', resize);
});
