/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * MoleculePopup – Simple 3D molecule visualization using Three.js.
 * Shows when hovering over contaminant parameters (COD, TSS, pH molecules).
 */
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';

function Molecule({ color = '#00ff9d' }: { color?: string }) {
  return (
    <Float speed={3} floatingRange={[-0.1, 0.1]}>
      <group>
        {/* Central atom */}
        <mesh>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} transparent opacity={0.8} />
        </mesh>
        {/* Orbital atoms */}
        {[0, 1, 2, 3].map((i) => {
          const angle = (i / 4) * Math.PI * 2;
          return (
            <group key={i}>
              <mesh position={[Math.cos(angle) * 0.8, Math.sin(angle) * 0.8, 0]}>
                <sphereGeometry args={[0.2, 12, 12]} />
                <meshStandardMaterial
                  color={i % 2 === 0 ? '#00f0ff' : '#ff6b6b'}
                  emissive={i % 2 === 0 ? '#00f0ff' : '#ff6b6b'}
                  emissiveIntensity={0.2}
                  transparent
                  opacity={0.7}
                />
              </mesh>
              {/* Bond line */}
              <mesh
                position={[Math.cos(angle) * 0.4, Math.sin(angle) * 0.4, 0]}
                rotation={[0, 0, angle]}
              >
                <cylinderGeometry args={[0.03, 0.03, 0.6, 6]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
              </mesh>
            </group>
          );
        })}
      </group>
    </Float>
  );
}

export function MoleculePopup({ color }: { color?: string }) {
  return (
    <div className="w-24 h-24">
      <Canvas camera={{ position: [0, 0, 2.5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[2, 2, 2]} intensity={0.8} />
        <Molecule color={color} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={4} />
      </Canvas>
    </div>
  );
}
