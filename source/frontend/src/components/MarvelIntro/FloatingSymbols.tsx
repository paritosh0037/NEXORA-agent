import React from 'react';
import { motion } from 'framer-motion';
import { Hexagon, Zap, Shield, Target, Sparkles, Fingerprint } from 'lucide-react';

export const FloatingSymbols: React.FC = () => {
  const symbols = [
    { Icon: Hexagon, x: '10%', y: '20%', size: 40, delay: 0, duration: 5 },
    { Icon: Zap, x: '85%', y: '15%', size: 30, delay: 1, duration: 6 },
    { Icon: Shield, x: '75%', y: '80%', size: 50, delay: 2, duration: 7 },
    { Icon: Target, x: '15%', y: '75%', size: 35, delay: 0.5, duration: 4 },
    { Icon: Sparkles, x: '50%', y: '10%', size: 45, delay: 1.5, duration: 8 },
    { Icon: Fingerprint, x: '90%', y: '50%', size: 60, delay: 0.8, duration: 9 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {symbols.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-purple-glow opacity-[0.1]"
          style={{ left: item.x, top: item.y }}
          animate={{
            y: [-20, 20, -20],
            rotate: [-15, 15, -15],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <item.Icon size={item.size} />
        </motion.div>
      ))}
    </div>
  );
};
