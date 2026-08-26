import React, { useEffect, useState } from 'react';
import { motion, MotionValue } from 'framer-motion';

interface Props {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}

export const FloatingCounter: React.FC<Props> = ({ mouseX, mouseY }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Animate to 73 over 2s
    let startTime: number | null = null;
    const duration = 2000;
    
    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // easeOutExpo
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOut * 73));
      
      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };
    
    requestAnimationFrame(animateCount);
  }, []);

  return (
    <motion.div 
      className="absolute bottom-[20vh] left-[5vw] z-50 flex flex-col pl-6 border-l-2 border-white/20"
      style={{
        x: mouseX ? mouseX : 0,
        y: mouseY ? mouseY : 0
      }}
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <div className="text-white font-sans font-thin text-[4rem] leading-none mb-2 tracking-tighter">
        +{count}
      </div>
      <div className="text-white/50 font-sans text-xs tracking-widest uppercase">
        Projects
      </div>
    </motion.div>
  );
};
