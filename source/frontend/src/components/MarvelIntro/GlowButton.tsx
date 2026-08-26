import React from 'react';
import { motion } from 'framer-motion';

export const GlowButton: React.FC<{ text: string; onClick?: () => void }> = ({ text, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      className="relative px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white font-bold tracking-[0.2em] rounded-sm overflow-hidden group"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
      style={{
        boxShadow: '0 0 0px transparent'
      }}
    >
      <span className="relative z-10">{text}</span>
      
      {/* Neon Glow Hover Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: 'inset 0 0 20px #7c3aed, 0 0 60px #7c3aed' }}
      />

      {/* Shimmer sweep on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
    </motion.button>
  );
};
