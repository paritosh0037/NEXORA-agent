import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMousePosition } from '../../hooks/useMousePosition';

const Galaxy = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const mousePos = useMousePosition();

  // Create a 3D galaxy point cloud
  const { positions, colors } = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorInside = new THREE.Color('#f59e0b'); // Golden/Orange core
    const colorOutside = new THREE.Color('#1e1b4b'); // Deep space blue edges

    for (let i = 0; i < count; i++) {
      // Create a rough spiral/cluster shape
      const radius = Math.random() * 25;
      const spinAngle = radius * 0.5;
      const branchAngle = ((i % 3) / 3) * Math.PI * 2;
      
      const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 3;
      const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 3;
      const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 3;

      positions[i * 3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
      positions[i * 3 + 1] = randomY; // Flatter Y axis for a disk shape
      positions[i * 3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

      // Color based on radius (closer = orange, further = dark)
      const mixedColor = colorInside.clone().lerp(colorOutside, radius / 25);
      
      // Randomly make some particles bright white for stars
      if (Math.random() > 0.95) {
        colors[i * 3] = 1;
        colors[i * 3 + 1] = 1;
        colors[i * 3 + 2] = 1;
      } else {
        colors[i * 3] = mixedColor.r;
        colors[i * 3 + 1] = mixedColor.g;
        colors[i * 3 + 2] = mixedColor.b;
      }
    }

    return { positions, colors };
  }, []);

  useFrame((_state, delta) => {
    if (pointsRef.current) {
      // Slow rotation
      pointsRef.current.rotation.y -= delta * 0.05;
      pointsRef.current.rotation.z -= delta * 0.02;

      // Subtle parallax response to mouse
      const targetX = (mousePos.x / window.innerWidth - 0.5) * 2;
      const targetY = (mousePos.y / window.innerHeight - 0.5) * 2;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, targetY * 0.2, 0.05);
      pointsRef.current.rotation.y = THREE.MathUtils.lerp(pointsRef.current.rotation.y, targetX * 0.2, 0.05);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

export const GalaxyBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
      <Canvas camera={{ position: [0, 5, 20], fov: 60 }}>
        <color attach="background" args={['transparent']} />
        
        {/* Core glowing light to simulate the nebula */}
        <pointLight position={[0, 0, 0]} color="#f59e0b" intensity={50} distance={50} />
        
        <Galaxy />
      </Canvas>
    </div>
  );
};

export default GalaxyBackground;
