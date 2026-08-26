import React from 'react';

interface Props {
  text: string;
  onClick?: () => void;
  className?: string;
}

export const GlowButton: React.FC<Props> = ({ text, onClick, className = '' }) => {
  return (
    <button 
      onClick={onClick}
      className={`group relative px-0 py-2 text-white font-sans font-thin text-sm uppercase tracking-[0.2em] overflow-hidden ${className}`}
    >
      <span className="relative z-10">{text}</span>
      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/30" />
      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
    </button>
  );
};
