import React, { useEffect, useRef } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

export const ParticleField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useMousePosition();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);
    resize();

    const isMobile = width < 768;
    const numParticles = isMobile ? 60 : 180;
    const colors = ['#60a5fa', '#a78bfa', '#f59e0b', '#ffffff'];

    class Particle {
      x: number; y: number; vx: number; vy: number; radius: number; color: string;
      baseOpacity: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1;
        this.vy = (Math.random() - 0.5) * 1;
        this.radius = Math.random() * 3 + 1; // 1-4px
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.baseOpacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw(ctx: CanvasRenderingContext2D, opacity: number = this.baseOpacity) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    const particles = Array.from({ length: numParticles }, () => new Particle());

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();

        // Mouse interaction
        const dx = mousePos.x - p1.x;
        const dy = mousePos.y - p1.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);
        
        let currentOpacity = p1.baseOpacity;
        if (distToMouse < 80 && !isMobile) {
          // Attract and glow
          p1.vx += dx * 0.001;
          p1.vy += dy * 0.001;
          currentOpacity = 1;
        }

        p1.draw(ctx, currentOpacity);

        // Connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p1.color;
            ctx.globalAlpha = (1 - dist / 120) * 0.2; // low opacity HUD line
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mousePos.x, mousePos.y]); // Rerender when mouse updates frequently (could optimize by storing mouse in a ref)

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
      style={{ willChange: 'transform' }}
    />
  );
};
