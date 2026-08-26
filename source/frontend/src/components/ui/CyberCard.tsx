import { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface CyberCardProps {
  children: ReactNode;
  title?: string;
  className?: string;
  glowColor?: 'cyan' | 'red' | 'green' | 'purple';
  cornerDecorations?: boolean;
}

const glowVariants = {
  cyan: 'hover:border-neon-cyan/50 hover:shadow-[0_0_20px_rgba(0,255,102,0.15)] group-hover:text-neon-cyan',
  red: 'hover:border-neon-red/50 hover:shadow-[0_0_20px_rgba(255,51,0,0.15)] group-hover:text-neon-red',
  green: 'hover:border-neon-green/50 hover:shadow-[0_0_20px_rgba(57,255,20,0.15)] group-hover:text-neon-green',
  purple: 'hover:border-neon-purple/50 hover:shadow-[0_0_20px_rgba(0,255,102,0.15)] group-hover:text-neon-purple',
};

const CyberCard = ({ children, title, className, glowColor = 'cyan', cornerDecorations = true }: CyberCardProps) => {
  return (
    <div className={cn('glass-panel rounded-xl relative group transition-all duration-300', glowVariants[glowColor], className)}>
      {cornerDecorations && (
        <>
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/20 rounded-tl-xl group-hover:border-neon-cyan transition-colors" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/20 rounded-tr-xl group-hover:border-neon-cyan transition-colors" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/20 rounded-bl-xl group-hover:border-neon-cyan transition-colors" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/20 rounded-br-xl group-hover:border-neon-cyan transition-colors" />
        </>
      )}
      
      {title && (
        <div className="px-5 py-3 border-b border-white/10 flex justify-between items-center">
          <h3 className="font-semibold tracking-wide text-gray-200 group-hover:text-white transition-colors">
            {title}
          </h3>
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-neon-cyan/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-neon-cyan/80" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-neon-cyan" />
          </div>
        </div>
      )}
      <div className="p-5">
        {children}
      </div>
    </div>
  );
};

export default CyberCard;
