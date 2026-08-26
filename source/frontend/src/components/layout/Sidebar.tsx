import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Activity, ShieldAlert, FileText, Network, ScrollText, Settings, Shield } from 'lucide-react';
import { cn } from '../../utils/cn';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Threat Monitor', href: '/dashboard/threats', icon: ShieldAlert },
  { name: 'Agent Status', href: '/dashboard/agents', icon: Activity },
  { name: 'Incident Reports', href: '/dashboard/reports', icon: FileText },
  { name: 'Trust Chain', href: '/dashboard/trust-chain', icon: Network },
  { name: 'Audit Logs', href: '/dashboard/logs', icon: ScrollText },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <aside 
      className={cn("h-full glass-panel border-r border-white/10 flex flex-col z-20 transition-all duration-500", isCollapsed ? "w-20" : "w-64")}
      onMouseEnter={() => setIsCollapsed(false)}
      onMouseLeave={() => setIsCollapsed(true)}
    >
      <div className={cn("flex flex-col border-b border-white/5 relative transition-all duration-500", isCollapsed ? "p-4 items-center" : "p-6")}>
        <div className={cn("flex items-center", isCollapsed ? "justify-center" : "gap-3")}>
          <Shield className="w-8 h-8 flex-shrink-0 text-neon-cyan drop-shadow-[0_0_8px_rgba(0,255,102,0.8)] animate-pulse-slow" />
          <h1 className={cn("text-xl font-bold tracking-wider text-glow-cyan whitespace-nowrap transition-all duration-300 overflow-hidden", isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>
            SENTINEL<span className="text-white">MIND</span>
          </h1>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center rounded-lg transition-all duration-300 relative group overflow-hidden',
                isActive
                  ? 'bg-neon-cyan/10 text-neon-cyan shadow-[inset_2px_0_0_0_rgba(0,255,102,1)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5',
                isCollapsed ? 'justify-center p-3' : 'px-4 py-3'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-green/20 to-transparent rounded-lg opacity-50 blur-sm -z-10" />
                )}
                <item.icon className={cn('w-5 h-5 flex-shrink-0', isActive && 'text-neon-green drop-shadow-[0_0_5px_rgba(0,255,102,1)]')} />
                <span className={cn('font-medium whitespace-nowrap transition-all duration-300', isCollapsed ? 'w-0 opacity-0 ml-0' : 'w-auto opacity-100 ml-3', isActive && 'text-glow-green')}>
                  {item.name}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 flex justify-center">
        {isCollapsed ? (
          <div className="relative flex h-3 w-3 mt-2 mb-2" title="System SECURE">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-green"></span>
          </div>
        ) : (
          <div className="bg-surface/50 rounded-lg p-4 border border-neon-cyan/20 relative overflow-hidden group w-full transition-all duration-300">
            <div className="absolute inset-0 bg-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center justify-between mb-2 relative z-10">
              <span className="text-xs text-gray-400">System Status</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
              </span>
            </div>
            <div className="text-sm font-bold text-glow-green text-neon-green relative z-10">SECURE</div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
