import React, { useRef, useState } from 'react';
import { useLenis } from '../../hooks/useLenis';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import { Navbar } from './Navbar';
import { MouseTracker } from './MouseTracker';
import { NoiseOverlay } from './NoiseOverlay';
import { GridOverlay } from './GridOverlay';
import { ExplosionScene } from './ExplosionScene';
import { TypographyHero } from './TypographyHero';
import { LoadingScreen } from '../MarvelIntro/LoadingScreen';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ScarabynthApp: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Initialize Lenis smooth scroll
  useLenis();
  
  // Initialize global mouse parallax
  const { x, y } = useMouseParallax();

  return (
    <div className="relative bg-[#030303] text-white font-sans selection:bg-purple-glow/30" ref={containerRef}>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <NoiseOverlay />
          <GridOverlay />
          <MouseTracker />
          <Navbar />
          
          <div className="relative w-full h-full">
            <ExplosionScene mouseX={x} mouseY={y} />
            
            {/* Spacer to push Scene 2 down so it reveals on scroll */}
            <div className="h-[100vh]" />
            
            {/* Scene 2  */}
            <div className="relative w-full h-screen">
              <TypographyHero mouseX={x} mouseY={y} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
