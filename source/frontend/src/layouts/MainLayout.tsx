import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import MatrixRain from '../components/ui/MatrixRain';
import { motion } from 'framer-motion';
import { useState } from 'react';

const MainLayout = () => {
  const [shouldAnimate] = useState(() => {
    if (typeof window !== 'undefined') {
      const played = sessionStorage.getItem('dashboardIntroPlayed');
      if (!played) {
        sessionStorage.setItem('dashboardIntroPlayed', 'true');
        return true;
      }
    }
    return false;
  });

  const getAnimProps = (delay: number, yOffset = 0, xOffset = -20) => {
    if (!shouldAnimate) return {};
    return {
      initial: { opacity: 0, x: xOffset, y: yOffset },
      animate: { opacity: 1, x: 0, y: 0 },
      transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }
    };
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background scanlines">
      <MatrixRain />
      
      <motion.div {...getAnimProps(0.1)} className="z-20 h-full">
        <Sidebar />
      </motion.div>
      
      <div className="flex flex-col flex-1 z-10 relative">
        <motion.div {...getAnimProps(0.2, -20, 0)}>
          <Navbar />
        </motion.div>
        
        <motion.main {...getAnimProps(0.3, 20, 0)} className="flex-1 overflow-x-hidden overflow-y-auto p-6 relative">
          {/* Main content with page transitions handled per page */}
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
};

export default MainLayout;
