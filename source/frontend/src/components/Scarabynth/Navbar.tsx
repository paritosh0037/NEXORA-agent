import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] px-10 py-6 transition-all duration-500 ${scrolled ? 'bg-black/30 backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="flex justify-between items-center w-full max-w-[1600px] mx-auto text-white">
        <div className="flex gap-8 text-[0.75rem] tracking-[0.1em] font-sans font-thin uppercase">
          {['Work', 'Case Study', 'About Us', 'Studio'].map((item) => (
            <a key={item} href="#" className="relative group overflow-hidden pb-1">
              {item}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-6 text-[0.75rem] tracking-[0.1em] font-sans font-thin uppercase">
          <div className="cursor-pointer hover:text-purple-soft transition-colors">
            Let's Build Something Extraordinary →
          </div>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors flex items-center justify-center pointer-events-auto"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </div>
    </nav>
  );
};
