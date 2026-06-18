"use client";
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { useRef } from 'react';

function ProceduralCar({ activeService }) {
  const carRef = useRef();

  useFrame((state) => {
    // Elegant slow automatic rotation
    if (carRef.current) {
      carRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  // Dynamic visual feedback based on active tab selection
  const isPPF = activeService === 'ppf';
  const isTint = activeService === 'tint';
  const isWash = activeService === 'wash';

  return (
    <group ref={carRef}>
      {/* Lower Main Chassis Block */}
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[4, 0.6, 1.8]} />
        <meshStandardMaterial 
          color={isPPF ? "#E5C158" : "#1A1A1A"} 
          roughness={isWash ? 0.01 : isPPF ? 0.05 : 0.1} 
          metalness={0.9} 
        />
      </mesh>

      {/* Upper Cabin Block */}
      <mesh castShadow position={[0.2, 0.85, 0]}>
        <boxGeometry args={[2.2, 0.45, 1.5]} />
        <meshStandardMaterial 
          color={isPPF ? "#E5C158" : "#1A1A1A"} 
          roughness={0.1} 
          metalness={0.9} 
        />
      </mesh>

      {/* Windows Front/Back/Sides */}
      <mesh position={[0.2, 0.86, 0]}>
        <boxGeometry args={[2.22, 0.38, 1.52]} />
        <meshStandardMaterial 
          color={isTint ? "#000000" : "#111111"} 
          transparent 
          opacity={isTint ? 0.98 : 0.6} 
          roughness={0.0}
        />
      </mesh>

      {/* Glowing Headlights */}
      <mesh position={[1.98, 0.45, 0.6]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial color={isWash ? "#E5C158" : "#FFFFFF"} />
      </mesh>
      <mesh position={[1.98, 0.45, -0.6]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial color={isWash ? "#E5C158" : "#FFFFFF"} />
      </mesh>

      {/* Wheels */}
      {[-1.2, 1.2].map((x, i) => 
        [-0.92, 0.92].map((z, j) => (
          <mesh key={`${i}-${j}`} position={[x, 0.25, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.35, 0.35, 0.25, 24]} />
            <meshStandardMaterial color="#0A0A0A" roughness={0.5} />
          </mesh>
        ))
      )}

      {/* Premium Ambient Aura Shield (Emulating active PPF/Wash protection shield) */}
      {isPPF && (
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[4.4, 1.2, 2.2]} />
          <meshStandardMaterial 
            color="#D4AF37" 
            transparent 
            opacity={0.15} 
            wireframe
          />
        </mesh>
      )}
    </group>
  );
}

export default function CarScene({ activeService }) {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas presets="night" camera={{ position: [5, 3, 5], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={1.5} castShadow />
        <Stage environment="city" intensity={0.5} contactShadow={{ opacity: 0.7, blur: 2 }}>
          <ProceduralCar activeService={activeService} />
        </Stage>
        <OrbitControls enableWindowScroll={false} enableZoom={false} maxPolarAngle={Math.PI / 2 - 0.05} />
      </Canvas>
    </div>
  );
}
