'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface AIAvatar3DProps {
  isThinking?: boolean;
}

// Simple fallback avatar (no GLB loading)
function FallbackAvatar({ isThinking }: { isThinking?: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const pulseRef = useRef(0);

  useFrame((state) => {
    if (meshRef.current) {
      // Smooth rotation
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;

      // Pulsing effect when thinking
      if (isThinking) {
        pulseRef.current += 0.05;
        const scale = 1 + Math.sin(pulseRef.current) * 0.1;
        meshRef.current.scale.set(scale, scale, scale);
      } else {
        meshRef.current.scale.set(1, 1, 1);
      }
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <dodecahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={isThinking ? "#ff6b35" : "#00d4ff"}
          wireframe={false}
          metalness={0.8}
          roughness={0.2}
          emissive={isThinking ? "#ff6b35" : "#00d4ff"}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Inner rotating shape */}
      <mesh rotation={[0, 0, 0]}>
        <icosahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          wireframe={true}
          opacity={0.3}
          transparent
        />
      </mesh>
    </group>
  );
}

// Lighting setup (replaces Environment component)
function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#00d4ff" />
      <hemisphereLight intensity={0.3} groundColor="#444" />
    </>
  );
}

function AIAvatar3D({ isThinking = false }: AIAvatar3DProps) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <SceneLighting />
          <FallbackAvatar isThinking={isThinking} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default AIAvatar3D;
