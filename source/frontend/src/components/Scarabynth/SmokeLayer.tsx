import React from 'react';
import { motion, MotionValue } from 'framer-motion';

interface Props {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}

export const SmokeLayer: React.FC<Props> = ({ mouseX, mouseY }) => {
  // Volumetric smoke using layered CSS radial gradients with multiply blend mode
  const smokePuffs = Array.from({ length: 8 }).map((_, i) => {
    const size = 200 + Math.random() * 300;
    const left = 30 + Math.random() * 40; // concentrated in middle
    const top = 30 + Math.random() * 40;
    const duration = 10 + Math.random() * 10;
    const delay = Math.random() * 5;

    return (
      <motion.div
        key={i}
        className="absolute rounded-full mix-blend-screen opacity-30 pointer-events-none filter blur-[40px]"
        style={{
          width: size,
          height: size,
          left: `${left}%`,
          top: `${top}%`,
          x: '-50%',
          y: '-50%',
          background: `radial-gradient(circle, rgba(147,51,234,0.4) 0%, rgba(74,0,128,0.1) 50%, transparent 80%)`,
        }}
        animate={{
          y: ['-50%', '-70%', '-50%'],
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    );
  });

  return (
    <motion.div 
      className="absolute inset-0 z-[5] overflow-hidden"
      style={{
        x: mouseX ? mouseX : 0,
        y: mouseY ? mouseY : 0
      }}
    >
      {smokePuffs}
    </motion.div>
  );
};
