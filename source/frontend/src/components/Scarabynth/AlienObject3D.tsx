import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Cylinder } from '@react-three/drei';
import { MotionValue } from 'framer-motion';

// Custom vertex shader for organic displacement
const materialShader = {
  uniforms: {
    uTime: { value: 0 }
  },
  vertexShader: `
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vPosition;
    
    // Perlin noise function for displacement
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
    
    float snoise(vec3 v) { 
      const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
      const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i  = floor(v + dot(v, C.yyy) );
      vec3 x0 = v - i + dot(i, C.xxx) ;
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min( g.xyz, l.zxy );
      vec3 i2 = max( g.xyz, l.zxy );
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod289(i); 
      vec4 p = permute( permute( permute( 
                 i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
               + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
               + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
      float n_ = 0.142857142857; // 1.0/7.0
      vec3  ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)
      vec4 x = x_ *ns.x + ns.yyyy;
      vec4 y = y_ *ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4( x.xy, y.xy );
      vec4 b1 = vec4( x.zw, y.zw );
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
      vec3 p0 = vec3(a0.xy,h.x);
      vec3 p1 = vec3(a0.zw,h.y);
      vec3 p2 = vec3(a1.xy,h.z);
      vec3 p3 = vec3(a1.zw,h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3) ) );
    }

    void main() {
      vUv = uv;
      vPosition = position;
      
      // Calculate displacement using noise and time
      float noise = snoise(position * 2.0 + uTime * 0.5);
      vec3 displaced = position + normal * noise * 0.2;
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      // Base dark metallic color
      vec3 baseColor = vec3(0.01, 0.03, 0.01);
      // Emissive green glow from center
      float glow = max(0.0, 1.0 - length(vPosition) * 0.8);
      vec3 emissive = vec3(0.0, 0.6, 0.15) * glow * (0.8 + 0.2 * sin(uTime * 2.0));
      
      gl_FragColor = vec4(baseColor + emissive, 1.0);
    }
  `
};

const BiomechRose = ({ mouseX, mouseY }: { mouseX?: MotionValue<number>, mouseY?: MotionValue<number> }) => {
  const groupRef = useRef<THREE.Group>(null);
  const shaderMaterialRef = useRef<THREE.ShaderMaterial>(null);
  
  // Custom uniforms
  const uniforms = useRef({
    uTime: { value: 0 }
  });

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      
      // Mouse parallax
      if (mouseX && mouseY) {
        const targetX = mouseY.get() * 0.3;
        const targetY = mouseX.get() * 0.3;
        groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
        groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
      }
    }
    if (shaderMaterialRef.current) {
      shaderMaterialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Base organic sphere */}
      <mesh>
        <icosahedronGeometry args={[1.5, 32]} />
        <shaderMaterial 
          ref={shaderMaterialRef}
          vertexShader={materialShader.vertexShader}
          fragmentShader={materialShader.fragmentShader}
          uniforms={uniforms.current}
        />
      </mesh>
      
      {/* Wireframe overlay layer */}
      <mesh scale={[1.02, 1.02, 1.02]}>
        <icosahedronGeometry args={[1.5, 4]} />
        <meshBasicMaterial color="#00ff41" wireframe transparent opacity={0.2} />
      </mesh>

      {/* 8 Tendrils/Petals */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 1.6;
        return (
          <group key={i} rotation={[Math.PI / 4, angle, 0]} position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}>
            <Cylinder args={[0.02, 0.08, 2, 6]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color="#051005" metalness={0.95} roughness={0.05} emissive="#005511" emissiveIntensity={0.6} />
            </Cylinder>
            <pointLight position={[0, 0, 1]} color="#00ff41" intensity={1} distance={2} />
          </group>
        );
      })}

      {/* Internal core light */}
      <pointLight color="#00ff33" intensity={3} distance={2} />
      
      {/* Orbiting lights */}
      <OrbitingLight color="#00ff41" intensity={2} radius={3} speed={1} axis="y" />
      <OrbitingLight color="#00ff66" intensity={1} radius={2.5} speed={-1.5} axis="x" />
    </group>
  );
};

interface OrbitingLightProps {
  color: string;
  intensity: number;
  radius: number;
  speed: number;
  axis: 'x' | 'y';
}
const OrbitingLight = ({ color, intensity, radius, speed, axis }: OrbitingLightProps) => {
  const lightRef = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (lightRef.current) {
      const t = state.clock.elapsedTime * speed;
      if (axis === 'y') {
        lightRef.current.position.x = Math.sin(t) * radius;
        lightRef.current.position.z = Math.cos(t) * radius;
      } else {
        lightRef.current.position.y = Math.sin(t) * radius;
        lightRef.current.position.z = Math.cos(t) * radius;
      }
    }
  });
  return <pointLight ref={lightRef} color={color} intensity={intensity} distance={5} />;
};

export const AlienObject3D = ({ mouseX, mouseY }: { mouseX?: MotionValue<number>, mouseY?: MotionValue<number> }) => {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.1} />
        <BiomechRose mouseX={mouseX} mouseY={mouseY} />
      </Canvas>
    </div>
  );
};
