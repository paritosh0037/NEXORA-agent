import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useMousePosition } from '../../hooks/useMousePosition';

export const AnimatedBackground: React.FC = () => {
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

    const stars = Array.from({ length: 300 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2,
      opacity: Math.random(),
      twinkleSpeed: Math.random() * 0.05 + 0.01,
    }));

    const draw = () => {
      ctx.fillStyle = '#020502'; // bg-deep
      ctx.fillRect(0, 0, width, height);

      stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
        star.opacity += (Math.random() - 0.5) * star.twinkleSpeed;
        if (star.opacity > 1) star.opacity = 1;
        if (star.opacity < 0) star.opacity = 0;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const parallaxX = (mousePos.x / window.innerWidth - 0.5) * 40; // max ±20px (multiplied by 2 for effect)
  const parallaxY = (mousePos.y / window.innerHeight - 0.5) * 40;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#020502]">
      <motion.canvas
        ref={canvasRef}
        className="absolute inset-0"
        animate={{ x: -parallaxX, y: -parallaxY }}
        transition={{ type: "spring", damping: 50, stiffness: 400 }}
      />
      
      {/* Portal Conic Gradient */}
      <motion.div
        animate={{ rotate: 360, x: -parallaxX * 0.5, y: -parallaxY * 0.5 }}
        transition={{ rotate: { duration: 20, repeat: Infinity, ease: "linear" }, x: { type: "spring" }, y: { type: "spring" } }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] rounded-full opacity-30 mix-blend-screen"
        style={{
          background: 'conic-gradient(from 0deg, transparent, #00ff66, #39ff14, #00cc33, transparent)'
        }}
      />
      
      {/* Pulsing Concentric Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] border border-purple-glow/20 rounded-full animate-ripple" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30vw] h-[30vw] border border-cyan-neon/20 rounded-full animate-ripple" style={{ animationDelay: '0.5s' }} />

      {/* Dynamic Gradient Orbs */}
      <motion.div
        animate={{
          y: [0, -50, 0],
          x: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] bg-cyan-neon rounded-full mix-blend-screen filter blur-[100px] opacity-20"
      />
      <motion.div
        animate={{
          y: [0, 50, 0],
          x: [0, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-purple-glow rounded-full mix-blend-screen filter blur-[120px] opacity-20"
      />
    </div>
  );
};
