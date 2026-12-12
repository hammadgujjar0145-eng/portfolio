import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type { Group } from "three";

function Rig() {
  const group = useRef<Group>(null);
  const ring1 = useRef<Group>(null);
  const ring2 = useRef<Group>(null);

  useFrame((state, dt) => {
    if (group.current) {
      group.current.rotation.y += (state.pointer.x * 0.35 - group.current.rotation.y) * Math.min(1, dt * 3);
      group.current.rotation.x += (-state.pointer.y * 0.25 - group.current.rotation.x) * Math.min(1, dt * 3);
    }
    if (ring1.current) ring1.current.rotation.z += dt * 0.25;
    if (ring2.current) ring2.current.rotation.z -= dt * 0.15;
  });

  return (
    <group ref={group}>
      <group ref={ring1} rotation={[1.2, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[2.35, 0.012, 16, 160]} />
          <meshStandardMaterial color="#5b93ff" emissive="#3b74f0" emissiveIntensity={0.9} />
        </mesh>
        <mesh position={[2.35, 0, 0]}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshStandardMaterial color="#cfe0ff" emissive="#7aa7ff" emissiveIntensity={1.4} />
        </mesh>
      </group>
      <group ref={ring2} rotation={[1.0, -0.5, 0.4]}>
        <mesh>
          <torusGeometry args={[2.85, 0.01, 16, 180]} />
          <meshStandardMaterial color="#9b83ff" emissive="#7c5cf5" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[-2.85, 0, 0]}>
          <sphereGeometry args={[0.05, 24, 24]} />
          <meshStandardMaterial color="#e3dbff" emissive="#a58bff" emissiveIntensity={1.4} />
        </mesh>
      </group>

      <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[-2.6, 1.7, 0.4]}>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial color="#1b2340" metalness={0.8} roughness={0.25} emissive="#2a4fb8" emissiveIntensity={0.35} />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[2.7, -1.5, 0.6]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial color="#231b45" metalness={0.85} roughness={0.2} emissive="#5b3fd1" emissiveIntensity={0.35} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.4}>
        <mesh position={[2.3, 2.0, -0.4]}>
          <torusGeometry args={[0.25, 0.07, 16, 48]} />
          <meshStandardMaterial color="#1a2a55" metalness={0.8} roughness={0.2} emissive="#3b74f0" emissiveIntensity={0.3} />
        </mesh>
      </Float>
      <Float speed={1.3} rotationIntensity={0.9} floatIntensity={1.1}>
        <mesh position={[-2.4, -1.8, 0.2]}>
          <boxGeometry args={[0.45, 0.45, 0.45]} />
          <meshStandardMaterial color="#1c1838" metalness={0.8} roughness={0.25} emissive="#7c5cf5" emissiveIntensity={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 5]} intensity={40} color="#6aa0ff" />
      <pointLight position={[-4, -3, 4]} intensity={35} color="#9b7bff" />
      <Rig />
    </Canvas>
  );
}
