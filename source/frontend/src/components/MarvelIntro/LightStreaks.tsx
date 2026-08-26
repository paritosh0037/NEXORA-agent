import React from 'react';
import { motion } from 'framer-motion';

export const LightStreaks: React.FC = () => {
  const streaks = [
    { color: 'bg-white', top: '10%', delay: 0 },
    { color: 'bg-cyan-neon', top: '25%', delay: 0.5 },
    { color: 'bg-gold-energy', top: '40%', delay: 1.2 },
    { color: 'bg-purple-glow', top: '55%', delay: 0.3 },
    { color: 'bg-white', top: '70%', delay: 0.8 },
    { color: 'bg-cyan-neon', top: '85%', delay: 1.5 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {streaks.map((streak, i) => (
        <motion.div
          key={i}
          className={`absolute left-0 h-[1px] w-[150vw] opacity-10 ${streak.color}`}
          style={{ top: streak.top, transformOrigin: 'left' }}
          initial={{ x: '-100%', rotate: -15 }}
          animate={{ x: '150vw' }}
          transition={{
            duration: 8,
            delay: streak.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          whileHover={{
            opacity: 0.3,
            transition: { duration: 0.2 }
          }}
        />
      ))}
      {streaks.map((streak, i) => (
        <motion.div
          key={`rev-${i}`}
          className={`absolute right-0 h-[2px] w-[150vw] opacity-10 ${streak.color}`}
          style={{ top: streak.top, transformOrigin: 'right' }}
          initial={{ x: '100%', rotate: 15 }}
          animate={{ x: '-150vw' }}
          transition={{
            duration: 10,
            delay: streak.delay + 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};
