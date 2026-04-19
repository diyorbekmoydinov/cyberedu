// ========================================
// HunterEdu.uz — Matrix Rain Animation
// ========================================

class MatrixRain {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.characters = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF{}[]<>/\\|=+-*&^%$#@!';
    this.fontSize = 14;
    this.columns = 0;
    this.drops = [];
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.animate();
  }

  resize() {
    this.canvas.width = this.canvas.parentElement.offsetWidth;
    this.canvas.height = this.canvas.parentElement.offsetHeight;
    this.columns = Math.floor(this.canvas.width / this.fontSize);
    this.drops = Array(this.columns).fill(1).map(() => Math.random() * -100);
  }

  draw() {
    this.ctx.fillStyle = 'rgba(10, 14, 23, 0.05)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.font = this.fontSize + 'px JetBrains Mono, monospace';

    for (let i = 0; i < this.drops.length; i++) {
      const char = this.characters[Math.floor(Math.random() * this.characters.length)];
      const x = i * this.fontSize;
      const y = this.drops[i] * this.fontSize;

      // Gradient from bright green to dim
      const alpha = Math.random() * 0.5 + 0.5;
      this.ctx.fillStyle = `rgba(0, 255, 136, ${alpha})`;
      this.ctx.fillText(char, x, y);

      // Trail effect - dimmer character above
      if (Math.random() > 0.95) {
        this.ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
        this.ctx.fillText(char, x, y);
      }

      if (y > this.canvas.height && Math.random() > 0.975) {
        this.drops[i] = 0;
      }
      this.drops[i]++;
    }
  }

  animate() {
    this.draw();
    requestAnimationFrame(() => this.animate());
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('matrix-canvas')) {
    new MatrixRain('matrix-canvas');
  }
});
