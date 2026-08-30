/**
 * The Dual World Continuous Path Canvas Engine
 * Harsh Pandey Portfolio — "FROM REAL LIFE TO DIGITAL"
 * 
 * Visual Progression on Scroll & Parallax:
 * - Upper Sections (Hero, About, Mindset, Education): Physical Athletic Track / Organic Perspective Path (Warm Amber / Charcoal)
 * - Middle Sections (Skills, Transition): Geometric Grid & Architectural Circuit Traces
 * - Lower Sections (Cybersecurity, Work, Beyond, Connect): High-Precision Network Topology & Defensive Core Nodes (Electric Cyan / Precision Blue)
 */

class DualWorldPathCanvas {
  constructor() {
    this.container = document.getElementById('webgl-canvas-container');
    if (!this.container) return;

    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.container.appendChild(this.canvas);

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.mouseX = 0;
    this.mouseY = 0;
    this.targetMouseX = 0;
    this.targetMouseY = 0;
    this.scrollY = 0;

    this.particles = [];
    this.particleCount = window.innerWidth < 768 ? 25 : 50;
    this.lanes = 5;
    this.animFrameId = null;

    this.isVisible = true;
    this.resizeTimeout = null;

    this.init();
  }

  init() {
    this.resize();
    this.createDataNodes();
    this.bindEvents();
    this.resume();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.scale(this.dpr, this.dpr);
  }

  createDataNodes() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 1.5 + 0.6,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: -Math.random() * 0.4 - 0.1,
        alpha: Math.random() * 0.4 + 0.1,
        pulseSpeed: Math.random() * 0.015 + 0.008,
        isNetworkNode: Math.random() > 0.65
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      if (this.resizeTimeout) clearTimeout(this.resizeTimeout);
      this.resizeTimeout = setTimeout(() => this.resize(), 100);
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      this.targetMouseX = (e.clientX - this.width / 2) * 0.04;
      this.targetMouseY = (e.clientY - this.height / 2) * 0.04;
    }, { passive: true });

    window.addEventListener('scroll', () => {
      this.scrollY = window.scrollY || window.pageYOffset;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
      } else {
        this.resume();
      }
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

  render() {
    if (!this.isVisible) return;
    // Smooth spring damping for cursor parallax
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Scroll progress normalized from 0 (top/hero) to 1 (bottom/contact)
    const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1200);
    const scrollProgress = Math.min(Math.max(this.scrollY / maxScroll, 0), 1);

    // 1. Draw continuous transforming path (Physical Track -> Grid -> Circuit -> Network)
    this.drawContinuousEvolvingPath(ctx, scrollProgress);

    // 2. Draw subtle floating data packets / system telemetry nodes
    this.drawSystemDataNodes(ctx, scrollProgress);

    this.animFrameId = requestAnimationFrame(() => this.render());
  }

  drawContinuousEvolvingPath(ctx, progress) {
    const time = Date.now() * 0.001;
    const originX = this.width * 0.5 + this.mouseX * 0.8;
    const originY = this.height * 0.25 + this.mouseY * 0.5;
    const bottomY = this.height + 60;

    // Transition Weights
    // progress < 0.35: Physical Track Dominant
    // 0.35 <= progress < 0.65: Architectural Grid & Circuit
    // progress >= 0.65: Pure Network Topology
    const physicalWeight = Math.max(0, 1 - progress * 2);
    const digitalWeight = Math.min(1, progress * 1.6);

    for (let i = 0; i < this.lanes; i++) {
      const laneNorm = (i - (this.lanes - 1) / 2) / (this.lanes / 2);

      // Top perspective anchor
      const topSpread = laneNorm * (this.width * (0.08 + (1 - physicalWeight) * 0.15));
      const topX = originX + topSpread;
      const topY = originY;

      // Bottom perspective spread
      const btmSpread = laneNorm * (this.width * (0.65 - (1 - physicalWeight) * 0.15));
      const btmX = originX + btmSpread;
      const btmY = bottomY;

      // Control points for curvature:
      // In physical mode, slight athletic stadium bend. In digital mode, crisp geometric alignment.
      const curveOffset = Math.sin(time * 0.4 + i * 0.5) * 12 * physicalWeight;
      const cp1X = originX + (topSpread + btmSpread) * 0.5 + curveOffset;
      const cp1Y = originY + (bottomY - originY) * 0.48;

      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(cp1X, cp1Y, btmX, btmY);

      // Color Transition: Warm Track Amber/Bronze -> Electric Cyan/Blue
      const grad = ctx.createLinearGradient(topX, topY, btmX, btmY);
      
      const r1 = Math.round(217 * physicalWeight + 0 * digitalWeight);
      const g1 = Math.round(119 * physicalWeight + 229 * digitalWeight);
      const b1 = Math.round(6 * physicalWeight + 255 * digitalWeight);
      const alphaTop = 0.05 + digitalWeight * 0.08;

      const r2 = Math.round(251 * physicalWeight + 56 * digitalWeight);
      const g2 = Math.round(191 * physicalWeight + 189 * digitalWeight);
      const b2 = Math.round(36 * physicalWeight + 248 * digitalWeight);
      const alphaBtm = 0.12 + digitalWeight * 0.15;

      grad.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, ${alphaTop})`);
      grad.addColorStop(0.5, `rgba(0, 229, 255, ${0.08 + digitalWeight * 0.18})`);
      grad.addColorStop(1, `rgba(${r2}, ${g2}, ${b2}, ${alphaBtm})`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1 + (i === 2 ? 0.8 : 0.2) + digitalWeight * 0.3;
      ctx.stroke();

      // Horizontal Cross-Ticks (Athletic Track Distance Markers / Digital Clock Dividers)
      if (i < this.lanes - 1) {
        const nextLaneNorm = (i + 1 - (this.lanes - 1) / 2) / (this.lanes / 2);
        const tickSteps = 5;

        for (let s = 1; s < tickSteps; s++) {
          const t = s / tickSteps;
          const tickY = originY + (bottomY - originY) * Math.pow(t, 1.6);
          const xA = originX + (topSpread + (btmSpread - topSpread) * t);
          const nextTopSpread = nextLaneNorm * (this.width * (0.08 + (1 - physicalWeight) * 0.15));
          const nextBtmSpread = nextLaneNorm * (this.width * (0.65 - (1 - physicalWeight) * 0.15));
          const xB = originX + (nextTopSpread + (nextBtmSpread - nextTopSpread) * t);

          ctx.beginPath();
          ctx.moveTo(xA, tickY);
          ctx.lineTo(xB, tickY);
          
          if (progress < 0.4) {
            // Warm track line ticks
            ctx.strokeStyle = `rgba(245, 158, 11, ${0.04 + (1 - t) * 0.05})`;
          } else {
            // Digital circuit interconnects
            ctx.strokeStyle = `rgba(0, 229, 255, ${0.05 + digitalWeight * 0.07})`;
          }
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }
  }

  drawSystemDataNodes(ctx, progress) {
    const time = Date.now() * 0.001;
    const digitalWeight = Math.min(1, progress * 1.5);

    for (let p of this.particles) {
      p.y += p.speedY;
      p.x += p.speedX;

      if (p.y < 0) {
        p.y = this.height;
        p.x = Math.random() * this.width;
      }
      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;

      const alpha = Math.abs(Math.sin(time * p.pulseSpeed * 25 + p.x)) * p.alpha;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

      if (p.isNetworkNode) {
        // Digital Network Node (Cyan glow in digital sections, warm bronze in top)
        if (progress < 0.35) {
          ctx.fillStyle = `rgba(245, 158, 11, ${alpha + 0.15})`;
        } else {
          ctx.fillStyle = `rgba(0, 229, 255, ${alpha + 0.2 + digitalWeight * 0.2})`;
          ctx.shadowColor = '#00e5ff';
          ctx.shadowBlur = 4;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      } else {
        // Ambient Particle
        ctx.fillStyle = `rgba(240, 244, 255, ${alpha * 0.75})`;
        ctx.fill();
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.dualWorldCanvas = new DualWorldPathCanvas();
  }
});
