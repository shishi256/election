import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Box, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function BallotBox() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.5}>
      <group ref={meshRef}>
        {/* Main box */}
        <RoundedBox args={[2, 1.5, 1.5]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color="#6366f1"
            metalness={0.3}
            roughness={0.2}
            transparent
            opacity={0.85}
          />
        </RoundedBox>
        
        {/* Slot on top */}
        <RoundedBox args={[1.2, 0.08, 0.15]} radius={0.02} position={[0, 0.79, 0]}>
          <meshStandardMaterial color="#1e1b4b" metalness={0.5} roughness={0.3} />
        </RoundedBox>

        {/* Ballot paper floating above */}
        <Float speed={3} floatIntensity={0.5}>
          <Box args={[0.8, 1, 0.02]} position={[0, 1.5, 0]} rotation={[0, 0, -0.1]}>
            <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.8} />
          </Box>
          {/* Checkmark on ballot */}
          <Box args={[0.15, 0.15, 0.03]} position={[0.1, 1.3, 0.02]}>
            <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.5} />
          </Box>
        </Float>

        {/* Glow effect */}
        <Sphere args={[1.8, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#6366f1"
            transparent
            opacity={0.05}
            side={THREE.BackSide}
          />
        </Sphere>
      </group>
    </Float>
  );
}

function ParticleField() {
  const count = 200;
  const mesh = useRef();

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      
      const colorChoice = Math.random();
      if (colorChoice < 0.33) {
        colors[i * 3] = 0.39; colors[i * 3 + 1] = 0.4; colors[i * 3 + 2] = 0.95; // indigo
      } else if (colorChoice < 0.66) {
        colors[i * 3] = 0.13; colors[i * 3 + 1] = 0.83; colors[i * 3 + 2] = 0.93; // cyan
      } else {
        colors[i * 3] = 0.66; colors[i * 3 + 1] = 0.33; colors[i * 3 + 2] = 0.97; // purple
      }
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function GlowingSphere() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
    }
  });

  return (
    <Float speed={1.5} floatIntensity={2}>
      <Sphere ref={meshRef} args={[0.6, 64, 64]} position={[-3, 1, -2]}>
        <MeshDistortMaterial
          color="#22d3ee"
          transparent
          opacity={0.3}
          distort={0.4}
          speed={2}
          metalness={0.2}
          roughness={0.1}
        />
      </Sphere>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      pointerEvents: 'none',
    }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
        <pointLight position={[-5, 3, -5]} intensity={0.5} color="#6366f1" />
        <pointLight position={[5, -3, 5]} intensity={0.3} color="#22d3ee" />
        
        <BallotBox />
        <ParticleField />
        <GlowingSphere />
      </Canvas>
    </div>
  );
}
