/**
 * Cybersecurity Defensive Topology & Network Visualizer
 * Renders an interactive structured digital system with connected nodes,
 * defense rings, packet streams, and a central protected core.
 */

class SecurityTelemetryHUD {
  constructor() {
    this.canvas = document.getElementById('security-topology-canvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.nodes = [];
    this.packets = [];
    this.hoveredNode = null;
    this.rotation = 0;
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
    this.width = rect.width || 500;
    this.height = rect.height || 260;

    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.scale(this.dpr, this.dpr);
    this.createTopology();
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

  createTopology() {
    const cx = this.width / 2;
    const cy = this.height / 2;
    const rOuter = Math.min(this.width, this.height) * 0.38;
    const rInner = rOuter * 0.55;

    this.nodes = [];

    // Outer Perimeter Defense Nodes
    const outerLabels = [
      { id: 'AUTH', label: 'Identity & Auth' },
      { id: 'NET_INSP', label: 'Packet Telemetry' },
      { id: 'MEM_GUARD', label: 'C++ Memory Bounds' },
      { id: 'LOGIC_GATE', label: 'Systems Logic' },
      { id: 'TRAFFIC', label: 'Network Gateway' },
      { id: 'CRYPTO', label: 'Data Integrity' }
    ];

    const outerCount = outerLabels.length;
    for (let i = 0; i < outerCount; i++) {
      const angle = (i / outerCount) * Math.PI * 2;
      this.nodes.push({
        id: outerLabels[i].id,
        label: outerLabels[i].label,
        angle: angle,
        radius: rOuter,
        x: cx + Math.cos(angle) * rOuter,
        y: cy + Math.sin(angle) * rOuter,
        isCore: false
      });
    }

    // Inner Ring Security Gateways
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
      this.nodes.push({
        id: `GATE_${i+1}`,
        label: `Shield Node 0${i+1}`,
        angle: angle,
        radius: rInner,
        x: cx + Math.cos(angle) * rInner,
        y: cy + Math.sin(angle) * rInner,
        isShield: true
      });
    }

    // Central Protected Core
    this.nodes.push({
      id: 'SEC_CORE',
      label: 'PROTECTED SYSTEM CORE',
      x: cx,
      y: cy,
      isCore: true
    });

    // Simulated Traffic Packets
    this.packets = [];
    for (let i = 0; i < 8; i++) {
      this.packets.push({
        sourceIdx: i % outerCount,
        targetIdx: 6 + (i % 3),
        progress: Math.random(),
        speed: 0.006 + Math.random() * 0.005
      });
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

    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      let found = null;
      for (let node of this.nodes) {
        const dx = node.x - mx;
        const dy = node.y - my;
        if (Math.sqrt(dx * dx + dy * dy) < 18) {
          found = node;
          break;
        }
      }
      this.hoveredNode = found;
      this.canvas.style.cursor = found ? 'pointer' : 'default';
    });
  }

  render() {
    if (!this.isVisible) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const time = Date.now() * 0.001;
    const cx = this.width / 2;
    const cy = this.height / 2;
    const core = this.nodes[this.nodes.length - 1];

    // 1. Draw Defense Rings
    const maxR = Math.min(this.width, this.height) * 0.38;
    
    // Outer perimeter ring
    ctx.beginPath();
    ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Middle shield ring (dashed)
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * 0.55, 0, Math.PI * 2);
    ctx.setLineDash([4, 6]);
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.2)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Draw Network Interconnect Lines
    for (let i = 0; i < 6; i++) {
      const outerNode = this.nodes[i];
      const nextOuter = this.nodes[(i + 1) % 6];
      const shieldNode = this.nodes[6 + (i % 3)];

      // Outer perimeter link
      ctx.beginPath();
      ctx.moveTo(outerNode.x, outerNode.y);
      ctx.lineTo(nextOuter.x, nextOuter.y);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inward pathway
      ctx.beginPath();
      ctx.moveTo(outerNode.x, outerNode.y);
      ctx.lineTo(shieldNode.x, shieldNode.y);
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Shield to Core pathway
      ctx.beginPath();
      ctx.moveTo(shieldNode.x, shieldNode.y);
      ctx.lineTo(core.x, core.y);
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // 3. Animate Data Packets along pathways
    for (let pkt of this.packets) {
      pkt.progress += pkt.speed;
      if (pkt.progress > 1) pkt.progress = 0;

      const src = this.nodes[pkt.sourceIdx];
      const tgt = this.nodes[pkt.targetIdx];

      if (src && tgt) {
        const px = src.x + (tgt.x - src.x) * pkt.progress;
        const py = src.y + (tgt.y - src.y) * pkt.progress;

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#00e5ff';
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // 4. Draw Nodes
    for (let node of this.nodes) {
      const isHovered = this.hoveredNode === node;

      if (node.isCore) {
        // Protected Core Pulse
        const corePulse = Math.sin(time * 3) * 2;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 16 + corePulse, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 229, 255, 0.15)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = '#00e5ff';
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.fillStyle = isHovered ? '#ffffff' : '#00e5ff';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, node.x, node.y + 24);
      } else if (node.isShield) {
        // Shield node
        ctx.beginPath();
        ctx.arc(node.x, node.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);
        ctx.strokeStyle = isHovered ? '#ffffff' : 'rgba(56, 189, 248, 0.4)';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        // Perimeter node
        ctx.beginPath();
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? '#ffffff' : '#94a3b8';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, 8, 0, Math.PI * 2);
        ctx.strokeStyle = isHovered ? '#00e5ff' : 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillStyle = isHovered ? '#00e5ff' : '#64748b';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, node.x, node.y + (node.y > cy ? 16 : -10));
      }
    }

    this.animFrameId = requestAnimationFrame(() => this.render());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.securityTopology = new SecurityTelemetryHUD();
});
