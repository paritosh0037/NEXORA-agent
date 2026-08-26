import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 1000); // Wait for exit animation
    }, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const letters = "PROJECT LORA".split("");

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Scanline */}
          <motion.div
            initial={{ top: "-10%" }}
            animate={{ top: "110%" }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-1 bg-neon-green/30 blur-sm z-10 pointer-events-none"
          />

          <div className="flex space-x-2 text-white-soft text-4xl md:text-6xl font-bold tracking-widest relative">
            {/* Shimmer sweep */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-50 mix-blend-overlay z-10"
              style={{ width: "200%" }}
            />
            {letters.map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20, rotateX: 90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 200
                }}
                className={char === " " ? "w-4" : ""}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
              className="h-full bg-neon-green"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
