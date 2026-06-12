/* ===========================
   Animated Blockchain Background
   Canvas-based floating nodes & connections
   =========================== */

class BlockchainBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.nodes = [];
    this.nodeCount = 0;
    this.connectionDistance = 200;
    this.animationId = null;
    this.mouse = { x: -1000, y: -1000 };

    this.resize();
    this.createNodes();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.nodeCount = Math.floor((this.width * this.height) / 25000);
    this.nodeCount = Math.max(20, Math.min(this.nodeCount, 80));
  }

  createNodes() {
    this.nodes = [];
    for (let i = 0; i < this.nodeCount; i++) {
      this.nodes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        pulsePhase: Math.random() * Math.PI * 2,
        type: Math.random() > 0.7 ? 'block' : 'node',
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.createNodes();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }

  drawNode(node, time) {
    const pulse = Math.sin(time * 0.002 + node.pulsePhase) * 0.5 + 0.5;
    const alpha = 0.3 + pulse * 0.4;

    if (node.type === 'block') {
      // Draw a small square "block"
      const size = node.radius * 3;
      this.ctx.save();
      this.ctx.translate(node.x, node.y);
      this.ctx.rotate(time * 0.0005 + node.pulsePhase);
      this.ctx.strokeStyle = `rgba(0, 212, 255, ${alpha * 0.6})`;
      this.ctx.lineWidth = 1;
      this.ctx.strokeRect(-size / 2, -size / 2, size, size);
      this.ctx.fillStyle = `rgba(0, 212, 255, ${alpha * 0.15})`;
      this.ctx.fillRect(-size / 2, -size / 2, size, size);
      this.ctx.restore();
    } else {
      // Draw a glowing circle node
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(123, 47, 247, ${alpha * 0.8})`;
      this.ctx.fill();

      // Glow
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius * 3, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(123, 47, 247, ${alpha * 0.08})`;
      this.ctx.fill();
    }
  }

  drawConnections(time) {
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const dx = this.nodes[i].x - this.nodes[j].x;
        const dy = this.nodes[i].y - this.nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.connectionDistance) {
          const alpha = (1 - dist / this.connectionDistance) * 0.15;

          this.ctx.beginPath();
          this.ctx.moveTo(this.nodes[i].x, this.nodes[i].y);
          this.ctx.lineTo(this.nodes[j].x, this.nodes[j].y);
          this.ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();

          // Animated data packet
          if (dist < this.connectionDistance * 0.5 && Math.random() > 0.997) {
            const progress = (time * 0.001) % 1;
            const px = this.nodes[i].x + (this.nodes[j].x - this.nodes[i].x) * progress;
            const py = this.nodes[i].y + (this.nodes[j].y - this.nodes[i].y) * progress;
            this.ctx.beginPath();
            this.ctx.arc(px, py, 2, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 212, 255, 0.8)`;
            this.ctx.fill();
          }
        }
      }
    }
  }

  updateNodes() {
    for (const node of this.nodes) {
      node.x += node.vx;
      node.y += node.vy;

      // Subtle mouse interaction
      const dx = this.mouse.x - node.x;
      const dy = this.mouse.y - node.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        node.vx -= dx * 0.00003;
        node.vy -= dy * 0.00003;
      }

      // Boundary wrapping
      if (node.x < 0) node.x = this.width;
      if (node.x > this.width) node.x = 0;
      if (node.y < 0) node.y = this.height;
      if (node.y > this.height) node.y = 0;

      // Speed dampening
      node.vx *= 0.999;
      node.vy *= 0.999;
    }
  }

  animate() {
    const time = performance.now();

    this.ctx.clearRect(0, 0, this.width, this.height);

    this.drawConnections(time);

    for (const node of this.nodes) {
      this.drawNode(node, time);
    }

    this.updateNodes();

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
}

export function initBlockchainBackground() {
  return new BlockchainBackground('blockchain-bg');
}
