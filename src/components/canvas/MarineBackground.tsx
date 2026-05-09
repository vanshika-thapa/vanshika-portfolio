import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import * as THREE from 'three';

function ParticleSwarm({ ...props }: any = {}) {
  const ref = useRef<any>(null);
  
  const sphere = useMemo(() => {
    const data = random.inSphere(new Float32Array(5000), { radius: 3 });
    return data as Float32Array;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
      
      // Add subtle wave effect based on time
      const time = state.clock.getElapsedTime();
      ref.current.position.y = Math.sin(time * 0.5) * 0.1;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#67e8f9"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function CyberGrid() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (gridRef.current) {
      // Create a moving forward effect
      const time = state.clock.getElapsedTime();
      gridRef.current.position.z = (time * 0.5) % 1;
    }
  });

  return (
    <group position={[0, -2, 0]} rotation={[0, 0, 0]}>
      <gridHelper
        ref={gridRef}
        args={[20, 40, '#06b6d4', '#1e293b']}
        position={[0, 0, 0]}
      />
      {/* Fog to fade out the grid in the distance */}
      <fog attach="fog" args={['#020617', 5, 15]} />
    </group>
  );
}

export default function MarineBackground() {
  return (
    <div className="w-full h-full absolute inset-0 bg-marine-950">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <color attach="background" args={['#020617']} />
        <ambientLight intensity={0.5} />
        <ParticleSwarm />
        <CyberGrid />
      </Canvas>
    </div>
  );
}
