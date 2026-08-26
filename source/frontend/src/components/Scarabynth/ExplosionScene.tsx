import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { ParticleExplosion } from './ParticleExplosion';
import { SmokeLayer } from './SmokeLayer';
import { GroundTexture } from './GroundTexture';

interface Props {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}

export const ExplosionScene: React.FC<Props> = ({ mouseX, mouseY }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Fade out and scale down as we scroll from 0 to 30%
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.3]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.3], [1, 1, 0]);

  return (
    <motion.div 
      ref={containerRef}
      className="absolute top-0 left-0 w-full h-[150vh]"
      style={{ zIndex: 10 }}
    >
      <motion.div 
        className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center bg-[#030303]"
        style={{ scale, opacity }}
      >
        <SmokeLayer mouseX={mouseX} mouseY={mouseY} />
        <ParticleExplosion />
        
        {/* Central floating text */}
        <motion.div 
          className="relative z-20 max-w-4xl px-8 text-center"
          style={{
            x: mouseX ? mouseX : 0,
            y: mouseY ? mouseY : 0
          }}
        >
          <h2 className="text-white font-sans font-thin text-xs md:text-sm tracking-[0.15em] leading-relaxed uppercase drop-shadow-lg">
            SCARABYNTH IS A CREATIVE STUDIO AT THE INTERSECTION OF ART AND TECHNOLOGY INSPIRED BY THE RESILIENCE AND BEAUTY OF NATURE.
          </h2>
        </motion.div>

        <GroundTexture mouseX={mouseX} mouseY={mouseY} />
      </motion.div>
    </motion.div>
  );
};
