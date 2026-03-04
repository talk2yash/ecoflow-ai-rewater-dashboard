/**
 * ECOFLOW AI – ReWater Smart Process Dashboard
 * PlantModel – Professional Industrial Digital Twin (2026 Edition)
 *
 * Upgraded from 5 colored toy cubes to a full industrial-grade 3D scene:
 *  ✦ Realistic open-top concrete clarifier / aeration basin geometry
 *  ✦ Animated bridge-scraper arm across Primary clarifier (slow rotation)
 *  ✦ Rising aeration-bubble InstancedMesh in the Secondary basin
 *  ✦ Glowing UV-C lamp array in the Tertiary polishing unit
 *  ✦ Industrial piping (cylinder + flanges) connecting every stage
 *  ✦ Color-shifting flow-particle streams dirty-gray → clean-emerald
 *  ✦ PBR MeshStandardMaterial: concrete roughness=0.9, metallic pipes
 *  ✦ Animated water surface (Y-oscillation + transparency shimmer)
 *  ✦ Holographic 3D data labels fed from Zustand – live sensor values
 *  ✦ Color-coded status orbs (green / yellow / red)
 *  ✦ Small control hut buildings beside each tank for scale
 *  ✦ Catwalk walkways with handrail posts on top of each basin
 *  ✦ Industrial apron floor with road/grid markings
 *  ✦ Professional 3-point lighting (directional sun, sky fill, warm rim)
 *  ✦ Atmospheric fog for depth
 *  ✦ Sparkles shimmer on the clean-water clearwell output
 *
 * Exported surface: `PlantModel` — same name, same Canvas, same OrbitControls.
 * Drops in as a direct replacement for any page that imports it.
 */

import { useRef, useMemo, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore } from '@/stores/useAppStore';
import type { StageData } from '@/types';

// ─────────────────────────────────────────────────────────────────
// COLOUR PALETTE
// ─────────────────────────────────────────────────────────────────
const C = {
  concrete:      '#8b9aaa',
  concreteLight: '#a8b8c8',
  metal:         '#9ca3af',
  metalDark:     '#6b7280',
  pipe:          '#78909c',
  ground:        '#8896a6',
  water: {
    dirty:     '#4b5e6e',
    primary:   '#2563eb',
    secondary: '#0891b2',
    tertiary:  '#059669',
    clean:     '#34d399',
  },
  uv:            '#7c3aed',
  statusGreen:   '#22c55e',
  statusYellow:  '#f59e0b',
  statusRed:     '#ef4444',
};

// ─────────────────────────────────────────────────────────────────
// SHARED MATERIALS  (created once, reused across meshes)
// ─────────────────────────────────────────────────────────────────
const concreteMat = new THREE.MeshStandardMaterial({
  color: C.concrete, roughness: 0.92, metalness: 0.02, side: THREE.DoubleSide,
});
const concreteTopMat = new THREE.MeshStandardMaterial({
  color: C.concreteLight, roughness: 0.88, metalness: 0.02,
});
const metalMat = new THREE.MeshStandardMaterial({
  color: C.metal, roughness: 0.35, metalness: 0.78,
});
const metalDarkMat = new THREE.MeshStandardMaterial({
  color: C.metalDark, roughness: 0.40, metalness: 0.80,
});
const pipeMat = new THREE.MeshStandardMaterial({
  color: C.pipe, roughness: 0.30, metalness: 0.85,
});
const groundMat = new THREE.MeshStandardMaterial({
  color: '#7a8fa0', roughness: 0.98, metalness: 0.0,
});

// ─────────────────────────────────────────────────────────────────
// HELPER – lerp between two hex colours by t ∈ [0, 1]
// ─────────────────────────────────────────────────────────────────
function lerpColor(hexA: string, hexB: string, t: number): string {
  const a = new THREE.Color(hexA);
  const b = new THREE.Color(hexB);
  return '#' + a.lerp(b, t).getHexString();
}

// ─────────────────────────────────────────────────────────────────
// CONCRETE OPEN-TOP TANK
// 4 walls + floor, no lid – visually realistic clarifier/basin shell
// ─────────────────────────────────────────────────────────────────
interface TankProps {
  position: [number, number, number];
  width: number;   // X extent
  depth: number;   // Z extent
  height: number;  // Y extent
  wallThick?: number;
}

function ConcreteOpenTank({ position, width, depth, height, wallThick = 0.18 }: TankProps) {
  return (
    <group position={position}>
      {/* Floor slab */}
      <mesh receiveShadow material={concreteMat}>
        <boxGeometry args={[width, wallThick, depth]} />
      </mesh>
      {/* Front wall (−Z outer face) */}
      <mesh position={[0, height / 2, -(depth / 2) + wallThick / 2]}
            castShadow receiveShadow material={concreteMat}>
        <boxGeometry args={[width, height, wallThick]} />
      </mesh>
      {/* Back wall (+Z outer face) */}
      <mesh position={[0, height / 2, (depth / 2) - wallThick / 2]}
            castShadow receiveShadow material={concreteMat}>
        <boxGeometry args={[width, height, wallThick]} />
      </mesh>
      {/* Left wall (−X) */}
      <mesh position={[-(width / 2) + wallThick / 2, height / 2, 0]}
            castShadow receiveShadow material={concreteMat}>
        <boxGeometry args={[wallThick, height, depth]} />
      </mesh>
      {/* Right wall (+X) */}
      <mesh position={[(width / 2) - wallThick / 2, height / 2, 0]}
            castShadow receiveShadow material={concreteMat}>
        <boxGeometry args={[wallThick, height, depth]} />
      </mesh>
      {/* Coping cap (top edge) */}
      <mesh position={[0, height + 0.05, 0]} material={concreteTopMat}>
        <boxGeometry args={[width + 0.06, 0.10, depth + 0.06]} />
      </mesh>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// ANIMATED WATER SURFACE
// Oscillating Y position + opacity shimmer to simulate water motion
// ─────────────────────────────────────────────────────────────────
interface WaterSurfaceProps {
  position: [number, number, number];
  width: number;
  depth: number;
  color?: string;
  flowRate?: number; // 0–1, drives oscillation amplitude
}

function WaterSurface({ position, width, depth, color = C.water.primary, flowRate = 0.5 }: WaterSurfaceProps) {
  const meshRef   = useRef<THREE.Mesh>(null);
  const matRef    = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (meshRef.current)
      meshRef.current.position.y = position[1] + Math.sin(t * 0.75) * 0.022 * flowRate;
    if (matRef.current)
      matRef.current.opacity = 0.70 + Math.sin(t * 1.4) * 0.06;
  });

  return (
    <mesh ref={meshRef} position={position} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width - 0.44, depth - 0.44, 8, 8]} />
      <meshStandardMaterial
        ref={matRef}
        color={color}
        roughness={0.06}
        metalness={0.05}
        transparent
        opacity={0.70}
      />
    </mesh>
  );
}

// ─────────────────────────────────────────────────────────────────
// BRIDGE SCRAPER  (Primary Clarifier)
// Slow-rotating bridge arm with squeegee blades – classic clarifier
// ─────────────────────────────────────────────────────────────────
interface BridgeScraperProps {
  position: [number, number, number];
  width: number;
  speed?: number; // rad/s
}

function BridgeScraper({ position, width, speed = 0.09 }: BridgeScraperProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current)
      groupRef.current.rotation.y = clock.elapsedTime * speed;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Horizontal bridge beam */}
      <mesh material={metalMat} castShadow>
        <boxGeometry args={[width * 0.90, 0.08, 0.18]} />
      </mesh>
      {/* Support columns at each end */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * width * 0.43, -0.25, 0]}>
          <mesh material={metalDarkMat}>
            <cylinderGeometry args={[0.06, 0.07, 0.50, 8]} />
          </mesh>
          {/* Squeegee blade at foot */}
          <mesh position={[0, -0.29, 0]} material={metalDarkMat}>
            <boxGeometry args={[0.12, 0.06, 0.22]} />
          </mesh>
        </group>
      ))}
      {/* Handrail tube */}
      <mesh position={[0, 0.18, 0]} material={metalMat}>
        <boxGeometry args={[width * 0.86, 0.04, 0.04]} />
      </mesh>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// AERATION BUBBLES  (Secondary)
// InstancedMesh – hundreds of small rising spheres within basin
// ─────────────────────────────────────────────────────────────────
interface BubbleFieldProps {
  position: [number, number, number];
  width: number;
  depth: number;
  count?: number;
  intensity?: number; // 0–1
}

function BubbleField({ position, width, depth, count = 300, intensity = 0.75 }: BubbleFieldProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy   = useMemo(() => new THREE.Object3D(), []);

  const bubbles = useMemo(() =>
    Array.from({ length: count }, () => ({
      x:     (Math.random() - 0.5) * (width - 0.6),
      z:     (Math.random() - 0.5) * (depth - 0.6),
      y:     Math.random() * 1.2,
      speed: (0.18 + Math.random() * 0.32) * intensity,
      phase: Math.random() * Math.PI * 2,
      r:     0.025 + Math.random() * 0.03,
    })),
    [count, width, depth, intensity],
  );

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const t = performance.now() * 0.001;
    bubbles.forEach((b, i) => {
      b.y += b.speed * delta * 60 * 0.016;
      if (b.y > 1.35) b.y = 0;
      dummy.position.set(
        position[0] + b.x + Math.sin(t * 0.8 + b.phase) * 0.04,
        position[1] + b.y,
        position[2] + b.z + Math.cos(t * 0.7 + b.phase) * 0.04,
      );
      dummy.scale.setScalar(b.r * (1 + Math.sin(t + b.phase) * 0.18));
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 5, 5]} />
      <meshStandardMaterial
        color="#93c5fd"
        transparent
        opacity={0.52}
        roughness={0.1}
        metalness={0}
      />
    </instancedMesh>
  );
}

// ─────────────────────────────────────────────────────────────────
// SURFACE AERATOR  (rotating paddle float)
// ─────────────────────────────────────────────────────────────────
function SurfaceAerator({ position }: { position: [number, number, number] }) {
  const hubRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (hubRef.current) hubRef.current.rotation.y = clock.elapsedTime * 2.4;
  });
  return (
    <group position={position}>
      <mesh material={metalMat}>
        <cylinderGeometry args={[0.05, 0.05, 0.68, 8]} />
      </mesh>
      <group ref={hubRef} position={[0, -0.18, 0]}>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i / 4) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.27, 0, Math.sin(angle) * 0.27]}
              rotation={[0, angle, 0]}
              material={metalDarkMat}
            >
              <boxGeometry args={[0.22, 0.06, 0.06]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// UV-C LAMP ARRAY  (Tertiary polishing channel)
// Glowing purple tubes with pulsing emissive intensity
// ─────────────────────────────────────────────────────────────────
function UVLampArray({ position }: { position: [number, number, number] }) {
  const lampCount = 6;
  // One shared pulsing material reference
  const glowMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (glowMatRef.current)
      glowMatRef.current.emissiveIntensity = 0.9 + Math.sin(clock.elapsedTime * 3.2) * 0.28;
  });

  return (
    <group position={position}>
      {/* Horizontal mounting rail */}
      <mesh position={[0, 0.55, 0]} material={metalMat}>
        <boxGeometry args={[0.10, 0.08, 3.2]} />
      </mesh>
      {/* Individual UV tubes */}
      {Array.from({ length: lampCount }, (_, i) => {
        const z = -1.3 + (i / (lampCount - 1)) * 2.6;
        return (
          <group key={i} position={[0, 0, z]}>
            <mesh>
              <cylinderGeometry args={[0.038, 0.038, 1.0, 8]} />
              <meshStandardMaterial
                ref={i === 0 ? glowMatRef : undefined}
                color="#c4b5fd"
                emissive="#7c3aed"
                emissiveIntensity={0.9}
                roughness={0.2}
                metalness={0.1}
                transparent
                opacity={0.88}
              />
            </mesh>
            {/* Metal end-caps */}
            {([0.52, -0.52] as const).map((y) => (
              <mesh key={y} position={[0, y, 0]} material={metalDarkMat}>
                <cylinderGeometry args={[0.06, 0.06, 0.06, 8]} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// INDUSTRIAL PIPE SEGMENT
// Oriented cylinder connecting two 3-D points + flange rings
// ─────────────────────────────────────────────────────────────────
interface PipeSegmentProps {
  start: [number, number, number];
  end:   [number, number, number];
  radius?: number;
}

function PipeSegment({ start, end, radius = 0.07 }: PipeSegmentProps) {
  const { mid, length, quaternion } = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const mid = s.clone().add(e).multiplyScalar(0.5);
    const length = s.distanceTo(e);
    const dir = e.clone().sub(s).normalize();
    const up  = new THREE.Vector3(0, 1, 0);
    const axis = up.clone().cross(dir).normalize();
    const angle = Math.acos(Math.min(1, up.dot(dir)));
    const quaternion = new THREE.Quaternion().setFromAxisAngle(axis, angle);
    return { mid, length, quaternion };
  }, [start, end]);

  return (
    <group position={mid.toArray() as [number, number, number]} quaternion={quaternion}>
      {/* Pipe body */}
      <mesh material={pipeMat} castShadow>
        <cylinderGeometry args={[radius, radius, length, 10]} />
      </mesh>
      {/* Flanges at each end */}
      {([-length / 2, length / 2] as const).map((y, i) => (
        <mesh key={i} position={[0, y, 0]} material={metalMat}>
          <cylinderGeometry args={[radius * 1.7, radius * 1.7, 0.05, 10]} />
        </mesh>
      ))}
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// FLOW PARTICLES  (pipe stream)
// InstancedMesh: particles travel start→end, colour lerps dirty→clean
// ─────────────────────────────────────────────────────────────────
interface FlowParticlesProps {
  start:       [number, number, number];
  end:         [number, number, number];
  dirtyColor:  string;
  cleanColor:  string;
  count?:      number;
  speed?:      number; // units/s along the pipe
}

function FlowParticles({ start, end, dirtyColor, cleanColor, count = 32, speed = 0.68 }: FlowParticlesProps) {
  const meshRef  = useRef<THREE.InstancedMesh>(null);
  const dummy    = useMemo(() => new THREE.Object3D(), []);
  const startV   = useMemo(() => new THREE.Vector3(...start), [start]);
  const endV     = useMemo(() => new THREE.Vector3(...end),   [end]);

  // Each particle gets a unique starting offset so they are spread along the pipe
  const progress = useRef<number[]>(Array.from({ length: count }, (_, i) => i / count));

  const colors = useMemo(
    () => Array.from({ length: count }, (_, i) => new THREE.Color(lerpColor(dirtyColor, cleanColor, i / count))),
    [count, dirtyColor, cleanColor],
  );

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    progress.current.forEach((t, i) => {
      const next = (t + delta * speed) % 1;
      progress.current[i] = next;

      const pos = startV.clone().lerp(endV, next);
      dummy.position.copy(pos);
      dummy.scale.setScalar(0.055 + Math.sin(next * 12) * 0.01);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
      meshRef.current!.setColorAt(i, colors[i]);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 5, 5]} />
      <meshStandardMaterial roughness={0.1} metalness={0} transparent opacity={0.90} />
    </instancedMesh>
  );
}

// ─────────────────────────────────────────────────────────────────
// SMALL CONTROL HUT  (gives scale + industrial authenticity)
// ─────────────────────────────────────────────────────────────────
function ControlHut({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.40, 0]} castShadow receiveShadow material={concreteMat}>
        <boxGeometry args={[0.80, 0.80, 0.70]} />
      </mesh>
      {/* Metal roof */}
      <mesh position={[0, 0.88, 0]} material={metalDarkMat}>
        <boxGeometry args={[0.90, 0.08, 0.80]} />
      </mesh>
      {/* Door */}
      <mesh position={[0, 0.25, 0.36]} material={metalMat}>
        <boxGeometry args={[0.22, 0.46, 0.02]} />
      </mesh>
      {/* Window (blue tinted glass) */}
      <mesh position={[0.22, 0.52, 0.36]}>
        <boxGeometry args={[0.18, 0.18, 0.02]} />
        <meshStandardMaterial color="#bfdbfe" roughness={0.1} transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// CATWALK / WALKWAY  (on top of tank walls)
// ─────────────────────────────────────────────────────────────────
function Walkway({ position, width }: { position: [number, number, number]; width: number }) {
  const postCount = Math.max(2, Math.floor(width / 0.65) + 1);
  return (
    <group position={position}>
      {/* Grating platform */}
      <mesh material={metalDarkMat}>
        <boxGeometry args={[width, 0.04, 0.34]} />
      </mesh>
      {/* Handrail posts */}
      {Array.from({ length: postCount }, (_, i) => {
        const x = -width / 2 + i * (width / (postCount - 1));
        return (
          <mesh key={i} position={[x, 0.30, 0]} material={metalMat}>
            <cylinderGeometry args={[0.018, 0.018, 0.60, 5]} />
          </mesh>
        );
      })}
      {/* Top rail */}
      <mesh position={[0, 0.58, 0]} material={metalMat}>
        <boxGeometry args={[width, 0.03, 0.03]} />
      </mesh>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// INDUSTRIAL FLOOR  (concrete apron + striped markings)
// ─────────────────────────────────────────────────────────────────
function PlantFloor() {
  return (
    <>
      {/* Main concrete apron */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow material={groundMat}>
        <planeGeometry args={[42, 16]} />
      </mesh>
      {/* Yellow safety lane lines */}
      {([-4.8, 0, 4.8] as const).map((z, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, z]}>
          <planeGeometry args={[40, 0.07]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.98} />
        </mesh>
      ))}
      {/* Centre axis line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <planeGeometry args={[40, 0.09]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.98} />
      </mesh>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────
// STATUS ORB  (floating glowing sphere, colour-coded)
// ─────────────────────────────────────────────────────────────────
interface StatusOrbProps {
  position: [number, number, number];
  status: StageData['status'];
}

function StatusOrb({ position, status }: StatusOrbProps) {
  const color =
    status === 'running' ? C.statusGreen :
    status === 'warning' ? C.statusYellow :
    C.statusRed;
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (matRef.current)
      matRef.current.emissiveIntensity = 0.65 + Math.sin(clock.elapsedTime * 2.5) * 0.2;
  });
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.10, 13, 13]} />
      <meshStandardMaterial ref={matRef} color={color} emissive={color} emissiveIntensity={0.65} />
    </mesh>
  );
}

// ─────────────────────────────────────────────────────────────────
// INLET SCREENING CHAMBER
// ─────────────────────────────────────────────────────────────────
function InletChamber({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <ConcreteOpenTank position={[0, 0, 0]} width={1.6} depth={1.6} height={1.2} wallThick={0.14} />
      {/* Mechanical screen bars */}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[-0.63 + i * 0.18, 0.65, -0.7]} material={metalDarkMat} castShadow>
          <boxGeometry args={[0.04, 1.18, 0.04]} />
        </mesh>
      ))}
      {/* Screen frame horizontal rails */}
      <mesh position={[0, 1.22, -0.70]} material={metalMat}>
        <boxGeometry args={[1.48, 0.06, 0.06]} />
      </mesh>
      <mesh position={[0, 0.08, -0.70]} material={metalMat}>
        <boxGeometry args={[1.48, 0.06, 0.06]} />
      </mesh>
      {/* Inlet pipe from the left */}
      <PipeSegment start={[-2.1, 0.50, 0]} end={[-0.88, 0.50, 0]} radius={0.10} />
      {/* Water */}
      <WaterSurface position={[0, 0, 0]} width={1.6} depth={1.6} color={C.water.dirty} flowRate={0.4} />
      {/* Floating label */}
      <Float speed={0.6} floatIntensity={0.14}>
        <Text position={[0, 2.0, 0]} fontSize={0.22} color="#475569"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.014}>
          ⌘ INLET
        </Text>
        <Text position={[0, 1.72, 0]} fontSize={0.14} color="#64748b"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.010}>
          Screening / Grit Chamber
        </Text>
      </Float>
      <StatusOrb position={[0.55, 1.62, 0]} status="running" />
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// PRIMARY CLARIFIER
// Large rectangular sedimentation tank, rotating bridge scraper
// ─────────────────────────────────────────────────────────────────
interface PrimaryProps {
  position: [number, number, number];
  flowRate: number;
  tss: number;
  status: StageData['status'];
}

function PrimaryClarifier({ position, flowRate, tss, status }: PrimaryProps) {
  const flowNorm = Math.min(flowRate / 200, 1);
  return (
    <group position={position}>
      <ConcreteOpenTank position={[0, 0, 0]} width={3.6} depth={2.6} height={1.5} wallThick={0.18} />
      {/* Sludge settled layer */}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[3.2, 0.08, 2.22]} />
        <meshStandardMaterial color="#4a5568" roughness={0.98} transparent opacity={0.55} />
      </mesh>
      <WaterSurface position={[0, 0, 0]} width={3.6} depth={2.6} color={C.water.primary} flowRate={flowNorm} />
      {/* Rotating bridge scraper */}
      <BridgeScraper position={[0, 1.62, 0]} width={3.4} speed={0.085} />
      {/* Walkway catwalk */}
      <Walkway position={[0, 1.74, 1.44]} width={3.6} />
      {/* Control hut */}
      <ControlHut position={[2.1, 0, 1.7]} />
      {/* Sludge withdrawal pipe (bottom) */}
      <PipeSegment start={[0, -0.20, 0.8]} end={[0, -0.20, 2.2]} radius={0.055} />
      {/* Data overlay */}
      <Float speed={0.8} floatIntensity={0.12}>
        <Text position={[0, 2.45, 0]} fontSize={0.23} color="#1e40af"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.014}>
          ① PRIMARY CLARIFIER
        </Text>
        <Text position={[0, 2.14, 0]} fontSize={0.145} color="#3b82f6"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.010}>
          {`TSS: ${tss.toFixed(0)} mg/L  •  Flow: ${flowRate.toFixed(0)} m³/h`}
        </Text>
      </Float>
      <StatusOrb position={[1.55, 2.14, 0]} status={status} />
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// SECONDARY AERATION BASIN
// Widest tank, 3 surface aerators, ~300 rising bubbles
// ─────────────────────────────────────────────────────────────────
interface SecondaryProps {
  position: [number, number, number];
  flowRate: number;
  cod: number;
  dissolvedOxygen: number;
  status: StageData['status'];
}

function SecondaryBasin({ position, flowRate, cod, dissolvedOxygen, status }: SecondaryProps) {
  const flowNorm       = Math.min(flowRate / 200, 1);
  const aerationLevel  = Math.min(dissolvedOxygen / 8, 1);

  return (
    <group position={position}>
      <ConcreteOpenTank position={[0, 0, 0]} width={4.2} depth={3.0} height={1.6} wallThick={0.20} />
      <WaterSurface position={[0, 0, 0]} width={4.2} depth={3.0} color={C.water.secondary} flowRate={flowNorm} />
      {/* Aeration bubbles in the water volume */}
      <BubbleField position={[0, 0.10, 0]} width={3.8} depth={2.6} count={300} intensity={aerationLevel} />
      {/* Surface aerator units */}
      {([-1.2, 0, 1.2] as const).map((x) => (
        <SurfaceAerator key={x} position={[x, 1.58, 0]} />
      ))}
      {/* Concrete baffle wall dividing anoxic/aerobic zones */}
      <mesh position={[0.55, 0.82, 0]} material={concreteMat}>
        <boxGeometry args={[0.15, 1.62, 2.82]} />
      </mesh>
      {/* Catwalks on both long sides */}
      <Walkway position={[0, 1.80, 1.64]} width={4.2} />
      <Walkway position={[0, 1.80, -1.64]} width={4.2} />
      {/* DO probe */}
      <mesh position={[-1.4, 0.88, -0.6]} material={metalDarkMat}>
        <cylinderGeometry args={[0.024, 0.024, 1.38, 6]} />
      </mesh>
      {/* Control hut */}
      <ControlHut position={[2.5, 0, 2.1]} />
      {/* Data overlay */}
      <Float speed={0.7} floatIntensity={0.14}>
        <Text position={[0, 2.68, 0]} fontSize={0.23} color="#065f46"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.014}>
          ② AERATION BASIN
        </Text>
        <Text position={[0, 2.36, 0]} fontSize={0.145} color="#059669"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.010}>
          {`COD: ${cod.toFixed(0)} mg/L  •  DO: ${dissolvedOxygen.toFixed(1)} mg/L`}
        </Text>
      </Float>
      <StatusOrb position={[1.85, 2.36, 0]} status={status} />
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// TERTIARY POLISHING + UV-C MODULE
// Two filter tanks flanking a UV-C lamp channel
// ─────────────────────────────────────────────────────────────────
interface TertiaryProps {
  position: [number, number, number];
  totalNitrogen: number;
  totalPhosphorus: number;
  status: StageData['status'];
}

function TertiaryModule({ position, totalNitrogen, totalPhosphorus, status }: TertiaryProps) {
  return (
    <group position={position}>
      {/* Left filter tank */}
      <ConcreteOpenTank position={[-0.92, 0, 0]} width={1.6} depth={2.4} height={1.4} wallThick={0.15} />
      {/* Right filter tank */}
      <ConcreteOpenTank position={[0.92, 0, 0]} width={1.6} depth={2.4} height={1.4} wallThick={0.15} />
      {/* Filter media bed in each tank */}
      {[-0.92, 0.92].map((x, i) => (
        <mesh key={i} position={[x, 0.20, 0]}>
          <boxGeometry args={[1.30, 0.18, 2.10]} />
          <meshStandardMaterial color="#d1fae5" roughness={0.95} metalness={0} />
        </mesh>
      ))}
      {/* Water – increasingly clean */}
      <WaterSurface position={[-0.92, 0, 0]} width={1.6} depth={2.4} color={C.water.tertiary} flowRate={0.6} />
      <WaterSurface position={[0.92, 0, 0]} width={1.6} depth={2.4} color={C.water.clean}    flowRate={0.6} />
      {/* UV-C channel */}
      <UVLampArray position={[0, 0.85, 0]} />
      {/* UV point glow light */}
      <pointLight position={[0, 1.2, 0]} color="#a855f7" intensity={2.8} distance={3.8} />
      {/* Cross manifold */}
      <PipeSegment start={[-0.12, 0.68, 0]} end={[0.12, 0.68, 0]} radius={0.055} />
      {/* Control hut */}
      <ControlHut position={[1.85, 0, 1.65]} />
      {/* Data overlay */}
      <Float speed={0.9} floatIntensity={0.13}>
        <Text position={[0, 2.58, 0]} fontSize={0.22} color="#4c1d95"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.014}>
          ③ TERTIARY / UV-C
        </Text>
        <Text position={[0, 2.28, 0]} fontSize={0.145} color="#7c3aed"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.010}>
          {`TN: ${totalNitrogen.toFixed(1)} mg/L  •  TP: ${totalPhosphorus.toFixed(1)} mg/L`}
        </Text>
      </Float>
      <StatusOrb position={[1.2, 2.28, 0]} status={status} />
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// TREATED OUTPUT CLEARWELL
// Clean water storage with weir overflow + outlet pump
// ─────────────────────────────────────────────────────────────────
interface ClearwellProps {
  position: [number, number, number];
  recoveryPercent: number;
}

function Clearwell({ position, recoveryPercent }: ClearwellProps) {
  return (
    <group position={position}>
      {/* Clearwell concrete shell */}
      <ConcreteOpenTank position={[0, 0, 0]} width={1.8} depth={2.0} height={1.3} wallThick={0.14} />
      {/* Crystal-clear water surface */}
      <WaterSurface position={[0, 0, 0]} width={1.8} depth={2.0} color={C.water.clean} flowRate={0.3} />
      {/* Overflow weir notch */}
      <mesh position={[0.84, 1.22, 0]} material={metalMat}>
        <boxGeometry args={[0.06, 0.18, 0.50]} />
      </mesh>
      {/* Outlet pipe to the right */}
      <PipeSegment start={[0.95, 0.54, 0]} end={[2.3, 0.54, 0]} radius={0.09} />
      {/* Pump housing */}
      <mesh position={[1.52, 0.14, 0]} castShadow material={metalDarkMat}>
        <boxGeometry args={[0.40, 0.30, 0.30]} />
      </mesh>
      {/* Sparkle shimmer for visual delight */}
      <Sparkles count={28} scale={[1.4, 0.5, 1.8]} size={1.3} speed={0.18} color="#34d399" position={[0, 1.26, 0]} />
      {/* Data overlay */}
      <Float speed={0.65} floatIntensity={0.12}>
        <Text position={[0, 2.25, 0]} fontSize={0.22} color="#065f46"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.014}>
          ✓ TREATED OUTPUT
        </Text>
        <Text position={[0, 1.97, 0]} fontSize={0.145} color="#059669"
              anchorX="center" anchorY="middle" outlineColor="#fff" outlineWidth={0.010}>
          {`Recovery: ${recoveryPercent.toFixed(1)}%`}
        </Text>
      </Float>
      <StatusOrb position={[0.82, 1.97, 0]} status="running" />
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────
// MAIN SCENE
// Connects all stages and pipes; reads from Zustand store
// ─────────────────────────────────────────────────────────────────
function PlantScene() {
  const { currentReading, kpis, stages } = useAppStore();
  const { flowRate, cod, tss, dissolvedOxygen, totalNitrogen, totalPhosphorus } = currentReading;
  const { recoveryPercent } = kpis;

  const getStatus = useCallback(
    (id: StageData['id']): StageData['status'] =>
      stages.find((s) => s.id === id)?.status ?? 'running',
    [stages],
  );

  return (
    <>
      {/* ── 3-POINT LIGHTING RIG ── */}
      <ambientLight intensity={1.0} color="#deeeff" />
      <directionalLight
        position={[10, 16, 8]}
        intensity={2.0}
        color="#fff8f0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={60}
        shadow-camera-left={-24}
        shadow-camera-right={24}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
      />
      {/* Cool sky fill */}
      <directionalLight position={[-8, 10, -6]} intensity={0.55} color="#c7e8ff" />
      {/* Warm groundlight rim */}
      <pointLight position={[0, 0.8, 0]} intensity={0.35} color="#fef3c7" distance={30} />

      {/* ── ATMOSPHERE ── */}
      <fog attach="fog" args={['#dbeafe', 24, 55]} />

      {/* ── GROUND ── */}
      <PlantFloor />

      {/* ── PROCESS STAGES ── (left → right: dirty → clean) */}
      <InletChamber position={[-14.0, 0, 0]} />
      <PrimaryClarifier
        position={[-8.2, 0, 0]}
        flowRate={flowRate}
        tss={tss}
        status={getStatus('primary')}
      />
      <SecondaryBasin
        position={[-1.6, 0, 0]}
        flowRate={flowRate}
        cod={cod}
        dissolvedOxygen={dissolvedOxygen}
        status={getStatus('secondary')}
      />
      <TertiaryModule
        position={[6.4, 0, 0]}
        totalNitrogen={totalNitrogen}
        totalPhosphorus={totalPhosphorus}
        status={getStatus('tertiary')}
      />
      <Clearwell position={[12.2, 0, 0]} recoveryPercent={recoveryPercent} />

      {/* ── PIPING + FLOW PARTICLE STREAMS ── */}
      {/* Inlet → Primary */}
      <PipeSegment start={[-12.2, 0.50, 0]} end={[-10.1, 0.50, 0]} radius={0.08} />
      <FlowParticles start={[-12.2, 0.58, 0]} end={[-10.1, 0.58, 0]}
        dirtyColor={C.water.dirty} cleanColor={C.water.primary} count={26} speed={0.60} />

      {/* Primary → Secondary */}
      <PipeSegment start={[-6.4, 0.52, 0]} end={[-3.7, 0.52, 0]} radius={0.10} />
      <FlowParticles start={[-6.4, 0.62, 0]} end={[-3.7, 0.62, 0]}
        dirtyColor={C.water.primary} cleanColor={C.water.secondary} count={30} speed={0.65} />

      {/* Secondary → Tertiary */}
      <PipeSegment start={[0.5, 0.54, 0]} end={[5.1, 0.54, 0]} radius={0.09} />
      <FlowParticles start={[0.5, 0.64, 0]} end={[5.1, 0.64, 0]}
        dirtyColor={C.water.secondary} cleanColor={C.water.tertiary} count={28} speed={0.70} />

      {/* Tertiary → Clearwell */}
      <PipeSegment start={[7.8, 0.52, 0]} end={[11.3, 0.52, 0]} radius={0.08} />
      <FlowParticles start={[7.8, 0.62, 0]} end={[11.3, 0.62, 0]}
        dirtyColor={C.water.tertiary} cleanColor={C.water.clean} count={22} speed={0.75} />

      {/* Sludge return line (underfloor, back of plant) */}
      <PipeSegment start={[-8.2, -0.28, 1.9]} end={[-14.0, -0.28, 1.9]} radius={0.055} />
      <PipeSegment start={[-1.6, -0.28, 1.9]} end={[-8.2, -0.28, 1.9]} radius={0.055} />

      {/* ── ORBIT CONTROLS (identical to original) ── */}
      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        maxPolarAngle={Math.PI / 2.1}
        minDistance={5}
        maxDistance={32}
        target={[-0.5, 0.5, 0]}
        autoRotate
        autoRotateSpeed={0.35}
      />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────
// EXPORTED COMPONENT
// Same name + Canvas configuration as the original file.
// Pages that import `PlantModel` need zero changes.
// ─────────────────────────────────────────────────────────────────
export function PlantModel() {
  return (
    <div className="w-full h-[260px] sm:h-[400px] md:h-[540px] rounded-xl overflow-hidden border border-gray-200">
      <Canvas
        camera={{ position: [0, 10, 18], fov: 52 }}
        shadows
        gl={{ antialias: true }}
        style={{ background: 'linear-gradient(175deg, #dbeafe 0%, #eff6ff 40%, #f0fdf4 100%)' }}
      >
        <PlantScene />
      </Canvas>
    </div>
  );
}
