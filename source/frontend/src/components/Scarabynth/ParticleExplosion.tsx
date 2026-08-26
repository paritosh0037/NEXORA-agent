import React, { useRef, useEffect } from 'react';
import { MotionValue } from 'framer-motion';

interface Props {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}

export const ParticleExplosion: React.FC<Props> = ({ mouseX, mouseY }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    
    let animationFrameId: number;
    let isTabVisible = true;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    resize();

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const numParticles = 600;
    interface Particle {
      x: number;
      y: number;
      z: number;
      baseX: number;
      baseY: number;
      baseZ: number;
      color: string;
      length: number;
    }
    const particles: Particle[] = [];
    
    // Hacker green palette
    const colors = ['#39ff14', '#00ff66', '#00ff33', '#004411', '#c2ffd0'];

    // Fibonacci sphere distribution
    for (let i = 0; i < numParticles; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / numParticles);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      
      const x = Math.sin(phi) * Math.cos(theta);
      const y = Math.sin(phi) * Math.sin(theta);
      const z = Math.cos(phi);
      
      particles.push({
        x, y, z,
        baseX: x, baseY: y, baseZ: z,
        color: colors[Math.floor(Math.random() * colors.length)],
        length: Math.random() * 6 + 3
      });
    }

    let rotationX = 0;
    let rotationY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let autoRotate = 0;

    const render = () => {
      if (isTabVisible) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const radius = Math.min(canvas.width, canvas.height) * 0.45;
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;

        autoRotate += 0.002;

        if (mouseX && mouseY) {
           targetRotationY = mouseX.get() * Math.PI * 0.5 + autoRotate;
           targetRotationX = mouseY.get() * Math.PI * 0.5;
        } else {
           targetRotationY = autoRotate;
        }

        rotationX += (targetRotationX - rotationX) * 0.05;
        rotationY += (targetRotationY - rotationY) * 0.05;

        const cosX = Math.cos(rotationX);
        const sinX = Math.sin(rotationX);
        const cosY = Math.cos(rotationY);
        const sinY = Math.sin(rotationY);

        particles.forEach(p => {
          // Rotate around X
          const y1 = p.baseY * cosX - p.baseZ * sinX;
          const z1 = p.baseY * sinX + p.baseZ * cosX;
          
          // Rotate around Y
          const x2 = p.baseX * cosY + z1 * sinY;
          const z2 = -p.baseX * sinY + z1 * cosY;
          const y2 = y1;
          
          // Perspective projection
          const perspective = 1000 / (1000 + z2 * radius);
          const px = cx + x2 * radius * perspective;
          const py = cy + y2 * radius * perspective;
          
          // Tangent calculation
          const tx = z2;
          const ty = 0;
          const tz = -x2;
          
          const tangentLen = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1;
          
          const segmentScale = p.length * perspective;
          const dx = (tx / tangentLen) * segmentScale;
          const dy = (ty / tangentLen) * segmentScale;
          
          ctx.beginPath();
          ctx.moveTo(px - dx, py - dy);
          ctx.lineTo(px + dx, py + dy);
          
          const depth = (z2 + 1) / 2;
          const alpha = Math.max(0.05, Math.min(1, depth * 0.8 + 0.2));
          
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 1.5 * perspective;
          ctx.lineCap = 'round';
          ctx.stroke();
        });
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mouseX, mouseY]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      style={{ willChange: 'transform' }}
    />
  );
};
