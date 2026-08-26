import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['MISSIONS', 'HEROES', 'ARCHIVES', 'INTEL'];

  return (
    <>
      <motion.nav
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          scrolled 
            ? 'bg-black/60 backdrop-blur-lg border-purple-glow/50 shadow-[0_0_15px_rgba(124,58,237,0.3)]' 
            : 'bg-black/20 backdrop-blur-md border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-widest text-white relative group cursor-pointer">
            <span className="relative z-10">SENTINEL</span>
            <span className="text-red-marvel relative z-10">MIND</span>
            <div className="absolute inset-0 bg-red-marvel/20 filter blur-md animate-pulse-glow" />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {links.map((link) => (
              <a key={link} href="#" className="relative text-white/80 hover:text-white text-sm font-bold tracking-widest group">
                {link}
                <span className="absolute -bottom-2 left-1/2 w-0 h-0.5 bg-cyan-neon group-hover:w-full group-hover:left-0 transition-all duration-300 ease-out shadow-[0_0_10px_#06b6d4]" />
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-bg-deep/95 backdrop-blur-xl flex flex-col items-center justify-center"
        >
          <button 
            className="absolute top-6 right-6 text-white"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={32} />
          </button>
          
          <div className="flex flex-col space-y-8 text-center">
            {links.map((link, i) => (
              <motion.a
                key={link}
                href="#"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-3xl font-black tracking-widest text-white hover:text-cyan-neon transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link}
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
};
