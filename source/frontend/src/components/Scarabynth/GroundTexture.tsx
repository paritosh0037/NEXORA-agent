import React from 'react';
import { motion, MotionValue } from 'framer-motion';

interface Props {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}

export const GroundTexture: React.FC<Props> = ({ mouseX, mouseY }) => {
  return (
    <motion.div 
      className="absolute bottom-0 w-full h-[25vh] z-10 overflow-hidden"
      style={{
        x: mouseX ? mouseX : 0,
        y: mouseY ? mouseY : 0
      }}
    >
      {/* Dark gradient base */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: 'radial-gradient(ellipse at center top, transparent 0%, #0d0d0d 100%)'
        }}
      />
      
      {/* Purple reflection glow from explosion */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[15vh] opacity-30 mix-blend-screen pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center bottom, #7c3aed 0%, transparent 70%)'
        }}
      />

      {/* Pebbles via CSS box-shadow - simulated with pseudo elements in CSS or multiple divs */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44IiBudW1PY3RhdmVzPSI0IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI24pIiBvcGFjaXR5PSIwLjA1Ii8+PC9zdmc+')] mix-blend-overlay opacity-50" />
      
      {/* Simple decorative sprigs in corners */}
      <div className="absolute bottom-4 left-8 w-6 h-12 border-l border-b border-[#a855f7] rounded-bl-full opacity-20 transform -rotate-12" />
      <div className="absolute bottom-4 right-8 w-6 h-12 border-r border-b border-[#a855f7] rounded-br-full opacity-20 transform rotate-12" />
    </motion.div>
  );
};
