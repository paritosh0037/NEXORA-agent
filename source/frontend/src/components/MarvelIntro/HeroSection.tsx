import React, { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LoadingScreen } from './LoadingScreen';
import { useMousePosition } from '../../hooks/useMousePosition';
import { GalaxyBackground } from './GalaxyBackground';

export const HeroSection: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const mousePos = useMousePosition();

  // Calculate 3D rotation based on mouse position
  const mouseX = mousePos.x ? (mousePos.x / window.innerWidth - 0.5) * 2 : 0;
  const mouseY = mousePos.y ? (mousePos.y / window.innerHeight - 0.5) * 2 : 0;

  const systemStatus = ['MONITORING', 'DETECTION', 'ROOT CAUSE', 'VALIDATOR', 'RESPONSE', 'ORCHESTRATOR'];

  return (
    <div className="relative bg-[#050505] text-white min-h-screen font-sans overflow-hidden">
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <div className="relative h-screen w-full flex flex-col justify-between p-8">
          
          {/* Top Navbar Area */}
          <header className="relative z-20 flex justify-between items-center w-full max-w-7xl mx-auto">
            <div className="text-2xl font-black tracking-widest flex items-center gap-1">
              SENTINEL<span className="text-[#00ff66]">+</span>MIND
            </div>
          </header>

          {/* Main Cinematic Center with 3D Parallax */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ perspective: '1200px' }}>
            <motion.main 
              animate={{ 
                rotateX: mouseY * -15, 
                rotateY: mouseX * 15 
              }}
              transition={{ type: "spring", stiffness: 150, damping: 30 }}
              className="relative flex flex-col items-center justify-center w-full h-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              
              {/* 3D Galaxy Background (Pushed Back) */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, translateZ: -200 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 w-[150vw] h-[150vw] md:w-[100vw] md:h-[100vw]"
              >
                <Suspense fallback={null}>
                  <GalaxyBackground />
                </Suspense>
              </motion.div>

              {/* Central Glowing Halo behind text */}
              <div className="absolute w-[60vw] h-[60vw] bg-[#00ff66] rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none z-0" style={{ transform: 'translateZ(-50px)' }} />

              {/* Title Text (Pulled Forward) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, translateZ: 50 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="relative z-10 flex flex-col items-center pointer-events-auto"
              >
                <p className="text-[10px] tracking-[0.5em] text-[#f59e0b] uppercase font-bold mb-4 opacity-80">
                  NEBULA INFRASTRUCTURE // STELLAR ENGINE
                </p>
                <h1 
                  className="text-[10vw] md:text-[120px] font-semibold leading-none tracking-[0.1em] text-white/90 select-none"
                  style={{ fontFamily: "'Rajdhani', 'Oswald', sans-serif" }}
                >
                  SYSTEM ONLINE
                </h1>

                {/* Sub-navigation buttons */}
                <div className="flex flex-wrap justify-center gap-2 mt-8 max-w-3xl">
                  {systemStatus.map((item) => (
                    <motion.button
                      key={item}
                      whileHover={{ scale: 1.05, backgroundColor: 'rgba(0, 255, 102, 0.2)' }}
                      className="px-4 py-2 border border-[#00ff66]/30 bg-black/40 backdrop-blur-sm text-[10px] font-bold tracking-widest text-white/70 hover:text-[#00ff66] transition-colors"
                    >
                      <span className="text-[#00ff66] mr-2">◧</span>{item}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

            </motion.main>
          </div>

          {/* Bottom Overlay Area */}
          <footer className="relative z-20 flex justify-between items-end w-full max-w-7xl mx-auto pb-4">
            <div className="max-w-sm">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#ff3300] mb-2 uppercase">
                <span>[+]</span> SENTINEL PROTOCOL STORY
              </div>
              <p className="text-[10px] md:text-xs text-gray-400 leading-relaxed uppercase tracking-wider">
                Part A... The ultimate real-time AI security monitoring platform joins the fray to protect the infrastructure from advanced threats.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <button 
                onClick={() => navigate('/')}
                className="group flex items-center gap-4 px-6 py-3 border border-gray-600 rounded-full hover:border-white transition-colors"
              >
                <span className="text-xs font-bold tracking-widest uppercase">Enter Universe</span>
                <span className="text-lg leading-none group-hover:translate-x-1 transition-transform">↗</span>
              </button>
              
              {/* Decorative graphic bottom right */}
              <div className="w-16 h-16 rounded-full border-2 border-[#ff3300] flex items-center justify-center relative">
                <span className="text-xs font-black">01</span>
                <div className="absolute inset-0 bg-[#ff3300] mix-blend-overlay rotate-45 transform origin-center scale-x-150"></div>
              </div>
            </div>
          </footer>
          
          {/* Subtle grid/dots overlay */}
          <div className="absolute inset-x-0 top-1/2 h-8 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiMzMzMiLz48L3N2Zz4=')] opacity-30 z-0 pointer-events-none translate-y-20"></div>

        </div>
      )}
    </div>
  );
};

export default HeroSection;
