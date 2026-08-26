import React, { useRef } from 'react';
import { motion, MotionValue, useTransform, useMotionValue } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AlienObject3D } from './AlienObject3D';
import { GlowButton } from './GlowButton';

interface Props {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}

export const TypographyHero: React.FC<Props> = ({ mouseX, mouseY }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const defaultMouseX = useMotionValue(0);
  const defaultMouseY = useMotionValue(0);
  const mX = mouseX || defaultMouseX;
  const mY = mouseY || defaultMouseY;

  const x1 = useTransform(mX, [-1, 1], [-25, 25]);
  const y1 = useTransform(mY, [-1, 1], [-25, 25]);
  const x2 = useTransform(mX, [-1, 1], [-35, 35]);
  const y2 = useTransform(mY, [-1, 1], [-35, 35]);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">

      {/* Front Text Layer (Z-10) */}
      <motion.div
        className="absolute inset-0 z-10 flex flex-col justify-between p-12 md:p-24 pointer-events-none"
        style={{
          x: mouseX ? x1 : 0,
          y: mouseY ? y1 : 0,
        }}
      >
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          viewport={{ once: true }}
          className="text-white font-editorial font-black leading-[0.8] tracking-tighter text-[clamp(4.5rem,11vw,9.5rem)]"
        >
          SECURITY
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          viewport={{ once: true }}
          className="text-white font-editorial font-black leading-[0.8] tracking-tighter text-[clamp(4.5rem,11vw,9.5rem)] self-end"
        >
          LORA
        </motion.div>
      </motion.div>

      {/* 3D Alien Object (Z-0) */}
      <motion.div
        initial={{ y: 80, scale: 0.8, opacity: 0 }}
        whileInView={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 1 }}
        viewport={{ once: true }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <React.Suspense fallback={null}>
          <AlienObject3D mouseX={mouseX} mouseY={mouseY} />
        </React.Suspense>
      </motion.div>

      {/* Front Text Layer (Z-20) */}
      <motion.div
        className="absolute inset-0 z-20 flex flex-col justify-between p-12 md:p-24 pointer-events-none"
        style={{
          x: mouseX ? x2 : 0,
          y: mouseY ? y2 : 0,
        }}
      >
        <div className="flex justify-between items-start w-full">
          {/* Empty spacer to align 'OF' */}
          <div className="w-1/2">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              viewport={{ once: true }}
              className="text-white font-editorial font-black leading-[0.8] tracking-tighter text-[clamp(4.5rem,11vw,9.5rem)] mt-[25vh] ml-[45%]"
            >
              OF
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            viewport={{ once: true }}
            className="text-right text-white font-sans font-thin uppercase tracking-[0.2em] text-[clamp(0.7rem,1.2vw,1rem)]"
          >
            <div>BUILT FOR</div>
            <div>THE FUTURE</div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          viewport={{ once: true }}
          className="flex flex-col items-start"
        >
          <div className="text-white font-sans font-thin uppercase tracking-[0.2em] text-[clamp(0.7rem,1.2vw,1rem)] mb-4">
            <div>WE TRANSCEND</div>
            <div>DIMENSIONS</div>
          </div>
          <div className="pointer-events-auto">
            <GlowButton text="GET STARTED →" onClick={() => navigate('/dashboard')} />
          </div>
        </motion.div>

      </motion.div>

    </div>
  );
};
