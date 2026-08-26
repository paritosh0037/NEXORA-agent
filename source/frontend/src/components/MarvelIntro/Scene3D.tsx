import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMousePosition } from '../../hooks/useMousePosition';

const Tesseract = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.LineSegments>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
      meshRef.current.rotation.x += delta * 0.2;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= delta * 0.2;
      wireframeRef.current.rotation.x -= delta * 0.1;
    }
  });

  // Tesseract (Cube)
  const geo = useMemo(() => new THREE.BoxGeometry(3, 3, 3), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geo), [geo]);

  return (
    <group>
      <mesh ref={meshRef} geometry={geo}>
        {/* Loki Green / Tesseract Blue-Green glow */}
        <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.8} toneMapped={false} transparent opacity={0.9} />
      </mesh>
      <lineSegments ref={wireframeRef} geometry={edges} scale={1.2}>
        {/* Gold accents for Loki */}
        <lineBasicMaterial color="#eab308" transparent opacity={0.6} />
      </lineSegments>
      <lineSegments geometry={edges} scale={1.5}>
        <lineBasicMaterial color="#22c55e" transparent opacity={0.2} />
      </lineSegments>
    </group>
  );
};

const MagicalDebris = () => {
  const groupRef = useRef<THREE.Group>(null);
  const debris = useMemo(() => {
    return Array.from({ length: 100 }, () => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      ] as [number, number, number],
      scale: Math.random() * 0.15 + 0.05,
    }));
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {debris.map((item, i) => (
        <mesh key={i} position={item.position} scale={item.scale}>
          <octahedronGeometry args={[1, 0]} />
          {/* Gold and Green debris */}
          <meshStandardMaterial 
            color={i % 2 === 0 ? "#eab308" : "#22c55e"} 
            emissive={i % 2 === 0 ? "#ca8a04" : "#16a34a"} 
            emissiveIntensity={0.8} 
            toneMapped={false} 
          />
        </mesh>
      ))}
    </group>
  );
};

const CameraRig = () => {
  const mousePos = useMousePosition();
  useFrame((state) => {
    const targetX = (mousePos.x / window.innerWidth - 0.5) * 3;
    const targetY = (mousePos.y / window.innerHeight - 0.5) * 3;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, -targetY, 0.05);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
};

export const Scene3D: React.FC = () => {
  const isMobile = window.innerWidth < 768;

  if (isMobile) return null; // Disable on mobile for performance

  return (
    <div className="absolute inset-0 z-10 pointer-events-none opacity-80">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.4} />
        {/* Magical Green and Gold Lights */}
        <pointLight position={[5, 5, 5]} color="#22c55e" intensity={3} />
        <pointLight position={[-5, -5, -5]} color="#eab308" intensity={2} />
        <pointLight position={[0, 0, 5]} color="#22c55e" intensity={2} />
        
        <Tesseract />
        <MagicalDebris />
        <CameraRig />
      </Canvas>
    </div>
  );
};

export default Scene3D;
