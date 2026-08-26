import { useEffect, useRef } from 'react';
import PageTransition from '../components/ui/PageTransition';
import CyberCard from '../components/ui/CyberCard';

const TrustChain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Simple particle network animation
    let animationFrameId: number;
    let particles: { x: number, y: number, vx: number, vy: number }[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = 500;
        initParticles();
      }
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < 50; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 1,
          vy: (Math.random() - 0.5) * 1
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ff66';
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.2)';

      // Update positions
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ff66';
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Trust Chain Visualizer</h1>
        <p className="text-gray-400">Real-time inter-agent communication topology</p>
      </div>

      <CyberCard className="overflow-hidden p-0">
        <div className="relative w-full bg-[#050a05] rounded-xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-cyan/5 via-transparent to-transparent pointer-events-none"></div>
          <canvas ref={canvasRef} className="w-full h-[500px] cursor-crosshair" />
          
          <div className="absolute bottom-4 left-4 flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-neon-cyan shadow-[0_0_8px_#00ff66]"></div>
              <span className="text-xs text-gray-400">Secure Node</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-neon-red shadow-[0_0_8px_#ff003c]"></div>
              <span className="text-xs text-gray-400">Compromised</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-neon-cyan/50"></div>
              <span className="text-xs text-gray-400">Trusted Link</span>
            </div>
          </div>
        </div>
      </CyberCard>
    </PageTransition>
  );
};

export default TrustChain;
