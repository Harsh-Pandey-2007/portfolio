/**
 * Signature Story Transition Canvas — "THE MINDSET"
 * Sequence: RUN -> DISCIPLINE -> LEARN -> BUILD -> SECURE
 * Connecting athletic endurance directly with systems architecture.
 */

class StoryMindsetCanvas {
  constructor() {
    this.canvas = document.getElementById('story-canvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.activePhase = 0; // 0: RUN, 1: DISCIPLINE, 2: LEARN, 3: BUILD, 4: SECURE
    this.phaseProgress = 0;
    this.targetPhase = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.isVisible = true;
    this.animFrameId = null;
    this.resizeTimeout = null;

    this.init();
  }

  init() {
    this.resize();
    this.bindEvents();
    this.setupIntersectionObserver();
    this.resume();
  }

  resize() {
    if (!this.canvas || !this.canvas.parentElement) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = rect.width || 800;
    this.height = rect.height || 240;

    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.scale(this.dpr, this.dpr);
  }

  setupIntersectionObserver() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.resume();
          } else {
            this.pause();
          }
        });
      }, { threshold: 0.05 });

      observer.observe(this.canvas);
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      if (this.resizeTimeout) clearTimeout(this.resizeTimeout);
      this.resizeTimeout = setTimeout(() => this.resize(), 100);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
      } else {
        this.resume();
      }
    });

    // Interactive Phase Cards click/hover
    const cards = document.querySelectorAll('.mindset-phase-card');
    cards.forEach((card, index) => {
      card.addEventListener('mouseenter', () => {
        this.setPhase(index);
      });
      card.addEventListener('click', () => {
        this.setPhase(index);
      });
    });
  }

  pause() {
    this.isVisible = false;
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  resume() {
    if (this.isVisible && this.animFrameId) return;
    this.isVisible = true;
    this.render();
  }

  setPhase(index) {
    this.targetPhase = index;
    // Highlight UI card
    const cards = document.querySelectorAll('.mindset-phase-card');
    cards.forEach((c, idx) => {
      if (idx === index) {
        c.style.borderColor = idx < 2 ? '#fbbf24' : 'var(--accent-cyan)';
        c.style.background = idx < 2 ? 'rgba(217, 119, 6, 0.08)' : 'rgba(0, 229, 255, 0.08)';
      } else {
        c.style.borderColor = 'var(--border-subtle)';
        c.style.background = 'var(--bg-card)';
      }
    });

    // Update sequence bar highlights
    const seqItems = document.querySelectorAll('.mindset-seq-item');
    seqItems.forEach((item, idx) => {
      if (idx === index) {
        item.style.color = index < 2 ? '#fbbf24' : 'var(--accent-cyan)';
      } else {
        item.style.color = 'var(--text-secondary)';
      }
    });
  }

  render() {
    if (!this.isVisible) return;
    // Smooth transition between phases
    this.phaseProgress += (this.targetPhase - this.phaseProgress) * 0.08;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const time = Date.now() * 0.002;
    const centerY = this.height / 2;

    // Draw background subtle telemetry grid
    this.drawGrid(ctx);

    // Draw Dynamic Wave / State representation based on phaseProgress
    this.drawPhaseVisual(ctx, time, centerY);

    this.animFrameId = requestAnimationFrame(() => this.render());
  }

  drawGrid(ctx) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let x = 0; x < this.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = 0; y < this.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }
  }

  drawPhaseVisual(ctx, time, centerY) {
    const p = Math.max(0, Math.min(this.phaseProgress, 4));

    ctx.beginPath();
    ctx.lineWidth = 2.5;

    // Gradient transitions from warm amber (athletics) to cyan (defensive systems)
    const grad = ctx.createLinearGradient(0, 0, this.width, 0);
    if (p < 2) {
      grad.addColorStop(0, '#f59e0b');
      grad.addColorStop(0.5, '#fbbf24');
      grad.addColorStop(1, '#38bdf8');
    } else {
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(0.5, '#00e5ff');
      grad.addColorStop(1, '#ffffff');
    }
    ctx.strokeStyle = grad;

    for (let x = 0; x <= this.width; x += 4) {
      const normX = x / this.width;

      // 0: RUN (Smooth cadence stride)
      const wave0 = Math.sin(normX * 6 - time * 2) * 45;

      // 1: DISCIPLINE (Endurance rhythm / pulse cadence)
      const wave1 = Math.sin(normX * 16 - time * 3) * (normX > 0.35 && normX < 0.65 ? 55 : 18);

      // 2: LEARN (Smooth algorithmic curve / logarithmic progression)
      const wave2 = Math.sin(normX * 8 - time * 2) * 35 + Math.cos(normX * 4 + time) * 15;

      // 3: BUILD (Binary stepped clock / digital square architecture)
      const wave3 = (Math.sin(normX * 10 - time * 2) > 0 ? 32 : -32);

      // 4: SECURE (Defensive envelope / cryptographic boundary)
      const wave4 = Math.sin(normX * 8 + time) * Math.cos(normX * 4 - time) * 38;

      let yOffset = 0;
      if (p <= 1) {
        yOffset = wave0 * (1 - p) + wave1 * p;
      } else if (p <= 2) {
        const localP = p - 1;
        yOffset = wave1 * (1 - localP) + wave2 * localP;
      } else if (p <= 3) {
        const localP = p - 2;
        yOffset = wave2 * (1 - localP) + wave3 * localP;
      } else {
        const localP = p - 3;
        yOffset = wave3 * (1 - localP) + wave4 * localP;
      }

      const y = centerY + yOffset;

      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    // Draw active key telemetry nodes along the line
    const nodeCount = 5;
    for (let i = 1; i < nodeCount; i++) {
      const nodeX = (this.width / nodeCount) * i;
      const normX = nodeX / this.width;
      let yOffset = Math.sin(normX * 6 - time * 2) * 40 * (1 - p / 4) + Math.sin(normX * 8 + time) * 30 * (p / 4);
      const nodeY = centerY + yOffset;

      ctx.beginPath();
      ctx.arc(nodeX, nodeY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = p < 2 ? '#fbbf24' : '#00e5ff';
      ctx.shadowColor = p < 2 ? '#fbbf24' : '#00e5ff';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.mindsetCanvas = new StoryMindsetCanvas();
});
