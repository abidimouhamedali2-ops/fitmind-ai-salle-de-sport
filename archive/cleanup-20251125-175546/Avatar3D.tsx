'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';

// Fallback component when 3D fails
function AvatarFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-2xl">
      <img 
        src="/images/avatar-temp.jpg" 
        alt="Fitness Avatar" 
        className="w-full h-full object-cover rounded-2xl"
        onError={(e) => {
          // If image fails, show a placeholder
          e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"%3E%3Crect width="200" height="200" fill="%23f97316"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial" font-size="20" font-weight="bold"%3EFitMind%3C/text%3E%3C/svg%3E';
        }}
      />
    </div>
  );
}

// 3D Avatar component with error handling
function Avatar3DInner() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial 
        color="#f97316" 
        metalness={0.3}
        roughness={0.4}
        emissive="#f97316"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

// Main Avatar3D component
export function Avatar3D({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Suspense fallback={<AvatarFallback />}>
        <Canvas
          camera={{ position: [0, 0, 3], fov: 50 }}
          className="w-full h-full"
          gl={{ antialias: true, alpha: true }}
        >
          <PerspectiveCamera makeDefault position={[0, 0, 3]} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} />
          
          <Avatar3DInner />
          
          <OrbitControls 
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={2}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 3}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}
