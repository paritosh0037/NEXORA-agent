import React from 'react';

export const GridOverlay: React.FC = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{
        backgroundImage: `
          repeating-linear-gradient(rgba(255,255,255,0.025) 0 1px, transparent 1px 100%),
          repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 100%)
        `,
        backgroundSize: '60px 60px'
      }}
    />
  );
};
