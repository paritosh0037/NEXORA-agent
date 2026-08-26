import React, { useEffect, useState } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

export const MouseTrail: React.FC = () => {
  const mousePos = useMousePosition();
  const [trail, setTrail] = useState<{x: number, y: number}[]>([]);
  const MAX_TRAIL_LENGTH = 20;

  useEffect(() => {
    // We update the trail on mouse move. To do staggered lag, we just keep a history of positions.
    setTrail((prev) => {
      const newTrail = [{ x: mousePos.x, y: mousePos.y }, ...prev];
      if (newTrail.length > MAX_TRAIL_LENGTH) {
        newTrail.length = MAX_TRAIL_LENGTH;
      }
      return newTrail;
    });
  }, [mousePos.x, mousePos.y]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {trail.map((pos, index) => {
        const size = Math.max(8 - index * 0.3, 2); // 8px -> ~2px
        const opacity = Math.max(0.8 - index * 0.04, 0); // 0.8 -> 0
        return (
          <div
            key={index}
            className="absolute rounded-full"
            style={{
              left: pos.x,
              top: pos.y,
              width: size,
              height: size,
              opacity,
              background: 'radial-gradient(circle, #a78bfa 0%, transparent 100%)',
              transform: 'translate(-50%, -50%)',
              transition: 'opacity 30ms linear'
            }}
          />
        );
      })}
    </div>
  );
};
