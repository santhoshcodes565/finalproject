import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { Float, Environment, ContactShadows, OrbitControls } from '@react-three/drei';

interface Product3DProps {
  imageUrl: string;
}

const ProductScene: React.FC<Product3DProps> = ({ imageUrl }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, imageUrl);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle auto-rotation
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[3, 4, 0.1]} />
        <meshStandardMaterial 
          map={texture} 
          roughness={0.3} 
          metalness={0.1}
        />
      </mesh>
      {/* Back side of the card */}
      <mesh position={[0, 0, -0.06]}>
        <boxGeometry args={[3, 4, 0.01]} />
        <meshStandardMaterial color="#1A3C2E" />
      </mesh>
    </Float>
  );
};

export const Product3D: React.FC<Product3DProps> = ({ imageUrl }) => {
  return (
    <div className="w-full h-full min-h-[300px] cursor-grab active:cursor-grabbing">
      <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <ProductScene imageUrl={imageUrl} />
          <Environment preset="city" />
          <OrbitControls enableZoom={false} autoRotate={false} />
        </Suspense>
        
        <ContactShadows 
          position={[0, -2.5, 0]} 
          opacity={0.4} 
          scale={10} 
          blur={2} 
          far={4.5} 
        />
      </Canvas>
    </div>
  );
};
