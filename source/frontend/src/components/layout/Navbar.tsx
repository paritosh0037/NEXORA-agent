import { Bell, Search, UserCircle, Terminal, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    // Check initial state from document or localStorage (if implemented later)
    if (document.documentElement.classList.contains('light-theme')) {
      setIsLight(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isLight) {
      document.documentElement.classList.remove('light-theme');
      setIsLight(false);
    } else {
      document.documentElement.classList.add('light-theme');
      setIsLight(true);
    }
  };
  return (
    <header className="h-16 glass-panel border-b border-white/10 flex items-center justify-between px-6 z-20">
      <div className="flex items-center flex-1">
        <div className="relative w-64 group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-500 group-hover:text-neon-cyan transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-1.5 border border-white/10 rounded-md leading-5 bg-background/50 text-gray-300 placeholder-gray-500 focus:outline-none focus:bg-surface focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:shadow-[0_0_10px_rgba(0,255,102,0.2)] transition-all sm:text-sm"
            placeholder="Search threats, IP, or agents..."
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={toggleTheme} className="p-2 text-gray-400 hover:text-neon-cyan transition-colors relative group">
          {isLight ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </button>

        <button className="p-2 text-gray-400 hover:text-neon-cyan transition-colors relative group">
          <Terminal className="h-5 w-5" />
          <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-neon-cyan rounded-full animate-pulse"></div>
        </button>
        
        <button className="p-2 text-gray-400 hover:text-neon-cyan transition-colors relative group">
          <Bell className="h-5 w-5" />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-neon-red rounded-full shadow-[0_0_5px_rgba(255,0,60,0.8)]"></div>
        </button>

        <div className="h-8 w-px bg-white/10 mx-2"></div>

        <button className="flex items-center gap-2 hover:bg-white/5 p-1.5 rounded-md transition-colors">
          <UserCircle className="h-6 w-6 text-gray-400" />
          <div className="flex flex-col items-start">
            <span className="text-sm font-medium text-gray-200">Admin</span>
            <span className="text-xs text-gray-500">Security Clearance Level 5</span>
          </div>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
